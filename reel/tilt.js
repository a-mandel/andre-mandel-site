/* Tilt to look around. Two parts, no libraries.
   tiltSense(): reads how the phone leans and recentres itself slowly, so any way of holding it is straight ahead.
   depthLens(canvas): redraws the film so near things move more than far ones. Every clip carries its depth
   in a strip under the picture (900 x 1600 picture, 900 x 400 depth), so picture and depth never drift apart. */
function tiltSense() {
  const RAD = Math.PI / 180, REACH = 13 * RAD;         // a lean of about 13 degrees is most of the way
  const s = { alive: false, x: 0, y: 0, start, step };
  let raw = null, base = null, on = false;
  function hear(e) {
    if (e.beta == null || e.gamma == null) return;
    const b = e.beta * RAD, g = e.gamma * RAD;
    const across = Math.asin(Math.max(-1, Math.min(1, Math.cos(b) * Math.sin(g)))), along = Math.atan2(Math.sin(b), Math.cos(b) * Math.cos(g));
    const held = (screen.orientation && screen.orientation.angle) || +window.orientation || 0;
    raw = held === 90 ? [along, -across] : held === 270 || held === -90 ? [-along, across] : [across, along];
    s.alive = true;
  }
  function start() { if (!on) { on = true; addEventListener('deviceorientation', hear); } }
  function step(dt) {
    if (!raw) return;
    if (!base || Math.abs(raw[1] - base[1]) > 1.2) base = raw.slice();
    const slow = 1 - Math.exp(-dt / 3500), quick = 1 - Math.exp(-dt / 85);
    base = base.map((v, i) => v + (raw[i] - v) * slow);
    s.x += (Math.tanh((raw[0] - base[0]) / REACH) - s.x) * quick;
    s.y += (Math.tanh((raw[1] - base[1]) / REACH) - s.y) * quick;
  }
  return s;
}

function depthLens(canvas) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: true });
  if (!gl) return null;
  const VERT = 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0.,1.);}';
  const FRAG = `precision highp float;varying vec2 u;uniform sampler2D film;uniform vec2 lean,cut;uniform float zoom;
    float near(vec2 q){return texture2D(film,vec2(q.x,.8+.2*clamp(q.y,.02,.98))).r-.42;}
    void main(){
      vec2 p=(u-.5)*cut*zoom+.5,q=p;
      for(int i=0;i<5;i++)q=p-lean*near(q);
      q=clamp(q,.002,.998);
      gl_FragColor=vec4(texture2D(film,vec2(q.x,min(q.y*.8,.7985))).rgb,1.);
    }`;
  const made = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, made(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, made(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
  const uni = n => gl.getUniformLocation(prog, n), LEAN = uni('lean'), CUT = uni('cut'), ZOOM = uni('zoom');
  let film = 9 / 16;             // the shape of the picture
  return {
    fit(w, h, dp, shape) { film = shape; canvas.width = Math.round(w * dp); canvas.height = Math.round(h * dp); gl.viewport(0, 0, canvas.width, canvas.height); },
    /* x, y: -1 to 1. amount: 0 to 1, how far the effect has eased in */
    draw(video, x, y, amount) {
      if (!video || video.readyState < 2 || !video.videoWidth) return false;
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video); } catch { return false; }
      const wide = canvas.width / canvas.height;
      gl.uniform2f(CUT, Math.min(1, wide / film), Math.min(1, film / wide));
      gl.uniform2f(LEAN, x * amount * .045, -y * amount * .022);
      gl.uniform1f(ZOOM, 1 - .03 * amount);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return true;
    }
  };
}
