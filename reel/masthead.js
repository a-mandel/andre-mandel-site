/* A Mandel masthead: his logo, small, in the top right corner. The sumi A with MANDEL underneath, spaced as on the letterhead.
   One hairline leaves the tail of the A, runs the edge of the phone clockwise and comes home as the crossbar of the A.
   Needs Tenor Sans on the page.
   const m = masthead(svgElement);
   m.layout({ w, h, top });        call on load and on resize. top: safe area inset. size: height of the A, 78 px unless given.
   corner: 120 in layout keeps only the piece of frame beside the logo, that many pixels long,
   with a dark metal cap that fills the corner to the right of the A, so the logo sits on the corner of whatever is behind it.
   open: true leaves out the cap, for a logo that floats over a full bleed picture.
   m.progress(0.42);               0 to 1, lights the line.
   m.hold(0, spin, lean);          0 holds the logo large in the middle with no line, 1 is home in the corner. spin and lean in radians.
   m.color("#1B1A18");             ink on paper, or #F3EFE6 on film. */
function masthead(svg) {
  const A = "M859.5 1052.7C855.1 1051.0 826.7 1036.4 819.0 1032.0C815.4 1029.9 810.5 1027.1 808.0 1025.8C805.5 1024.4 795.9 1018.9 786.5 1013.5C777.1 1008.0 766.5 1002.0 762.9 1000.0C759.3 998.1 748.8 991.5 739.6 985.5C730.5 979.5 711.8 967.2 698.2 958.2C684.6 949.2 668.8 938.9 663.0 935.2C652.0 928.3 637.2 917.3 633.0 912.9C631.6 911.5 628.2 908.6 625.5 906.4C622.8 904.3 617.3 899.8 613.4 896.5C609.6 893.2 604.2 888.7 601.5 886.5C593.5 879.9 580.9 869.2 574.1 863.2C570.5 860.1 566.2 856.4 564.5 855.0C553.5 846.2 525.9 819.0 503.5 795.0C483.3 773.2 478.9 768.8 469.0 759.9C463.1 754.6 459.6 750.6 457.7 746.9C451.0 733.4 445.5 724.0 441.2 718.5C432.1 706.7 425.8 700.1 422.7 699.1C418.8 697.8 403.7 697.5 395.4 698.5C390.4 699.1 388.7 698.9 385.9 697.4C381.0 694.8 353.1 694.9 341.5 697.6C334.3 699.3 328.6 699.5 284.0 699.5C229.0 699.6 233.3 699.1 218.1 706.9C213.9 709.0 208.8 711.5 206.8 712.3C204.2 713.5 202.4 715.2 200.9 718.2C198.7 722.5 198.7 722.8 198.8 771.0C198.9 797.7 199.4 828.5 200.1 839.5C201.3 861.3 200.8 907.8 199.1 944.0C198.4 956.4 197.6 976.7 197.2 989.2C196.5 1011.3 196.4 1011.9 194.1 1014.4C190.7 1018.0 185.0 1019.3 175.3 1018.7C160.4 1017.8 159.3 1015.9 158.6 990.0C158.4 979.8 157.6 961.6 157.0 949.5C156.1 933.6 156.0 910.6 156.6 866.5C157.1 833.0 157.5 783.3 157.5 756.2C157.5 706.8 157.5 706.8 154.7 704.4C152.9 702.9 150.6 702.0 148.4 702.0C143.8 702.0 137.9 698.9 134.9 694.8C131.4 690.2 125.3 674.0 123.6 665.0C121.4 653.6 122.1 652.9 135.0 653.7C146.4 654.4 148.8 653.6 151.5 648.6C153.3 645.3 153.3 646.4 149.7 627.0C145.9 607.5 144.5 588.7 144.5 560.0C144.5 529.7 144.9 526.4 149.7 516.7C151.0 514.1 153.2 508.4 154.6 504.0C157.4 495.5 169.2 476.0 172.9 474.1C178.7 471.0 183.3 473.5 193.0 485.0C201.6 495.3 203.7 498.8 204.8 505.1C205.4 508.1 206.6 512.5 207.5 515.0C215.2 535.9 215.6 541.4 211.0 559.6C209.2 566.7 208.0 574.2 208.0 578.0C208.0 581.6 207.5 587.6 206.9 591.5C206.4 595.4 205.5 603.0 205.0 608.5C204.5 614.0 203.4 620.3 202.6 622.5C200.1 629.1 200.5 640.2 203.2 642.7C215.6 653.9 241.2 657.4 282.8 653.5C292.9 652.6 302.3 652.1 303.7 652.5C305.1 652.8 311.9 653.7 318.8 654.5C325.8 655.3 335.2 656.4 339.8 657.1C344.4 657.7 353.8 658.0 360.7 657.8C373.2 657.5 373.2 657.5 376.1 654.2C378.3 651.7 379.0 650.0 379.0 646.7C379.0 641.9 378.7 641.5 350.5 605.5C339.4 591.2 323.2 569.2 311.9 553.0C310.2 550.5 303.7 541.3 297.5 532.5C288.8 520.1 272.0 491.8 272.0 489.5C272.0 489.3 266.8 479.4 260.5 467.5C254.2 455.6 249.0 445.5 249.0 445.0C249.0 443.5 242.2 428.3 233.7 410.9C205.4 353.0 202.9 347.6 200.0 338.5C195.1 323.3 176.0 288.7 161.2 268.3C149.9 252.9 143.8 243.4 136.5 230.1C133.6 224.8 130.2 218.5 128.8 216.0C112.0 185.5 111.6 184.4 111.2 160.3C110.9 141.1 110.9 141.1 114.0 135.7C116.3 131.6 117.0 129.1 117.0 125.2C117.0 119.3 118.8 115.0 127.0 102.0C141.6 78.7 142.9 77.5 153.4 77.5C159.2 77.6 161.7 78.2 167.0 80.6C176.8 85.2 178.8 86.0 187.1 88.5C197.5 91.6 200.2 93.2 204.1 98.2C205.9 100.6 212.6 107.7 219.1 114.0C233.0 127.7 235.2 132.1 233.0 141.5C231.1 149.4 232.9 176.4 236.3 191.0C237.1 194.6 238.1 205.0 238.4 214.2C239.0 229.0 239.4 231.8 241.9 239.2C243.5 243.8 246.9 254.0 249.5 262.0C254.6 277.7 259.7 290.3 266.4 303.8C268.8 308.6 272.3 316.6 274.0 321.5C275.8 326.4 282.6 341.3 289.1 354.5C300.2 377.1 304.0 384.2 317.0 406.5C319.9 411.4 324.7 420.4 327.7 426.5C330.7 432.6 333.7 438.2 334.4 439.0C337.9 443.0 350.0 463.7 357.4 478.2C362.0 487.2 368.3 498.7 371.4 503.9C374.6 509.1 378.0 515.4 379.0 517.9C382.1 525.6 383.2 527.4 400.2 554.0C402.2 557.0 406.1 563.8 409.0 569.0C414.3 578.6 425.0 595.0 438.4 614.0C446.3 625.1 451.9 633.1 459.7 644.4C467.4 655.5 464.1 654.7 505.5 655.4C545.6 656.1 557.2 657.3 559.5 660.9C560.2 662.2 559.3 662.3 552.4 662.0C548.9 661.9 547.0 662.3 546.1 663.4C543.8 666.1 545.3 667.5 550.5 667.5C557.4 667.5 557.0 669.0 549.0 674.4C541.0 679.8 541.1 679.7 544.8 681.1C547.5 682.2 547.5 682.2 543.2 686.0C538.5 690.2 523.5 697.9 518.2 698.7C514.3 699.4 514.1 700.9 517.6 704.1C519.1 705.4 523.5 711.3 527.4 717.1C531.5 723.4 539.9 733.6 547.5 741.6C578.9 775.1 637.4 834.0 652.0 847.0C657.8 852.1 663.0 856.8 663.5 857.4C664.0 858.1 672.6 866.2 682.5 875.5C692.4 884.8 704.8 896.5 710.0 901.6C715.2 906.6 722.7 913.5 726.7 916.9C730.6 920.2 734.2 923.4 734.5 924.0C734.8 924.5 738.8 928.1 743.4 931.9C747.9 935.7 753.0 940.1 754.6 941.7C757.9 945.0 774.0 958.8 780.3 963.8C782.6 965.6 786.8 969.3 789.5 972.0C792.2 974.7 796.2 978.2 798.2 979.7C800.2 981.2 806.5 986.4 812.2 991.2C828.1 1004.6 842.3 1016.0 856.8 1027.0C870.0 1037.1 870.0 1037.1 870.0 1043.5C870.0 1049.6 868.6 1053.0 866.0 1053.0C865.5 1053.0 864.6 1053.2 863.8 1053.4C863.1 1053.7 861.1 1053.3 859.5 1052.7Z";
  const BOX = { x0: 110.9, x1: 870.0, y0: 77.5, y1: 1053.7 }, TIP = [870.0, 1037.1], BAR = [122.5, 672];
  const NS = "http://www.w3.org/2000/svg", id = "am" + Math.random().toString(36).slice(2, 7);
  const add = (tag, at, into = svg) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); into.append(e); return e; };
  svg.replaceChildren(); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "A Mandel");
  const grad = add("linearGradient", { id, gradientUnits: "userSpaceOnUse" }, add("defs", {}));
  [[0, "#E9DCC8"], [.5, "#C79A66"], [1, "#9C7347"]].forEach(([o, c]) => add("stop", { offset: o, "stop-color": c }, grad));
  const frame = add("g", {}), logo = add("g", {});
  const line = { pathLength: 100, fill: "none" };
  /* the corner piece: the frame is only drawn beside the logo, and fades out both ways */
  const fades = [0, 1].map(i => { const gr = add("linearGradient", { id: id + i, gradientUnits: "userSpaceOnUse" }, svg.querySelector("defs"));
    [[0, .95], [.35, .7], [1, 0]].forEach(([o, a]) => add("stop", { offset: o, "stop-color": i ? "#C79A66" : "#E9DCC8", "stop-opacity": a }, gr)); return gr; });
  const arms = [0, 1].map(i => add("path", { fill: "none", stroke: `url(#${id + i})`, "stroke-width": 1.4 }, frame));
  /* the metal cap on the corner of the cube: the long leg of the A is its cut edge */
  const cap = add("path", { fill: "#1a1714" }, frame), brim = add("path", { fill: "none", stroke: "#E9DCC8", "stroke-opacity": .8, "stroke-width": 1.4 }, frame);
  const rest = add("path", { ...line, stroke: "currentColor", "stroke-opacity": .42, "stroke-width": 1 }, frame);
  const lit = add("path", { ...line, stroke: `url(#${id})`, "stroke-width": 1.8 }, frame);
  const head = add("path", { ...line, stroke: "currentColor", "stroke-width": 2 }, frame);
  const mark = add("path", { d: A, fill: "currentColor", "fill-rule": "evenodd" }, logo);
  const name = add("text", { fill: "currentColor", style: "font-family:'Tenor Sans',Optima,sans-serif" }, logo); name.textContent = "MANDEL";
  const f = n => n.toFixed(1);
  let home = null, pose = [1, 0, 0];
  const api = {
    layout({ w, h, top = 0, size = 78, inset = 22, base = inset, radius = 30, corner = 0, open = false }) {
      const k = size / (BOX.y1 - BOX.y0), wide = (BOX.x1 - BOX.x0) * k;
      const r = w - inset, b = h - base, R = radius, x = r - 9 - wide, y = top;
      const tx = x + (TIP[0] - BOX.x0) * k, ty = y + (TIP[1] - BOX.y0) * k;
      const bx = x + (BAR[0] - BOX.x0) * k, by = y + (BAR[1] - BOX.y0) * k;
      const arc = (px, py) => `A${R} ${R} 0 0 1 ${f(px)} ${f(py)}`;
      const d = `M${f(tx - 2)} ${f(ty)}Q${f(r)} ${f(ty + 5)} ${f(r)} ${f(ty + 24)}V${f(b - R)}${arc(r - R, b)}H${inset + R}${arc(inset, b - R)}V${f(by + R)}${arc(inset + R, by)}H${f(bx + 3)}`;
      /* the same outline as a shape for the picture: the slant of the A cuts its top right corner */
      const at = (px, py) => `${f(x + (px - BOX.x0) * k)} ${f(y + (py - BOX.y0) * k)}`;
      const shape = `M${inset} ${f(by + R)}${arc(inset + R, by)}L${at(480, 672)}L${at(528, 760)}L${at(650, 884)}L${at(760, 970)}L${f(tx - 2)} ${f(ty)}Q${f(r)} ${f(ty + 5)} ${f(r)} ${f(ty + 24)}V${f(b - R)}${arc(r - R, b)}H${inset + R}${arc(inset, b - R)}Z`;
      const reach = [[bx, by, bx - corner, by], [tx, ty, r, ty + corner * 1.25]];
      [...arms, cap, brim].forEach(p => p.style.display = corner ? "" : "none");
      if (open) cap.style.display = brim.style.display = "none";
      [rest, lit, head].forEach(p => p.style.visibility = corner ? "hidden" : "");
      if (corner) {
        arms[0].setAttribute("d", `M${f(bx + 3)} ${f(by)}H${f(bx - corner)}`);
        arms[1].setAttribute("d", `M${f(tx - 2)} ${f(ty)}Q${f(r)} ${f(ty + 5)} ${f(r)} ${f(ty + 24)}V${f(ty + corner * 1.25)}`);
        cap.setAttribute("d", `M${at(430, 672)}L${at(528, 770)}L${at(650, 890)}L${at(760, 975)}L${f(tx - 2)} ${f(ty)}Q${f(r)} ${f(ty + 5)} ${f(r)} ${f(ty + 24)}V${f(by)}Z`);
        brim.setAttribute("d", `M${at(430, 672)}H${f(r)}V${f(ty + 24)}`);
        reach.forEach((v, i) => ["x1", "y1", "x2", "y2"].forEach((a, j) => fades[i].setAttribute(a, f(v[j] + (j === 3 && !i ? .1 : 0)))));
      }
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`); svg.setAttribute("width", w); svg.setAttribute("height", h);
      [rest, lit, head].forEach(p => p.setAttribute("d", d));
      for (const [a, v] of [["x1", w], ["y1", h * .12], ["x2", 0], ["y2", h]]) grad.setAttribute(a, v);
      mark.setAttribute("transform", `translate(${(x - BOX.x0 * k).toFixed(3)} ${(y - BOX.y0 * k).toFixed(3)}) scale(${k.toFixed(5)})`);
      name.style.fontSize = f(size * .122) + "px";
      name.setAttribute("x", f(x + wide * .035)); name.setAttribute("y", f(y + size * 1.145));
      name.setAttribute("textLength", f(wide * .965)); name.setAttribute("lengthAdjust", "spacing");
      home = { w, h, x: x + wide / 2, y: y + size * .585, k: Math.min(w * .36, h * .24, 150) / wide };
      api.hold(...pose);
      return { logo: { l: x, t: y, w: wide, h: size * 1.17 }, ruleX: inset + 12, ruleY: by, right: x - 12, bottom: b, under: y + size * 1.145, shape, box: { l: inset, t: by, r, b } };   // hang the chapter menu from here
    },
    progress(p) {
      const n = Math.max(0, Math.min(1, p)) * 100, on = n > 0, tip = on && n < 100;
      lit.style.display = on ? "" : "none"; head.style.display = tip ? "" : "none";
      lit.setAttribute("stroke-dasharray", `${n.toFixed(2)} 200`);
      head.setAttribute("stroke-dasharray", `${Math.min(2.5, n).toFixed(2)} 200`); head.setAttribute("stroke-dashoffset", -Math.max(0, n - 2.5).toFixed(2));
    },
    hold(k, spin = 0, lean = 0) {
      pose = [k, spin, lean];
      if (!home) return;
      const at = (a, b) => a + (b - a) * k, s = at(home.k, 1);
      if (k === 1) logo.removeAttribute("transform");
      else logo.setAttribute("transform", `translate(${at(home.w / 2, home.x).toFixed(2)} ${at(home.h / 2, home.y).toFixed(2)}) rotate(${(lean * 57.3).toFixed(2)}) scale(${(s * Math.cos(spin)).toFixed(4)} ${s.toFixed(4)}) translate(${-home.x.toFixed(2)} ${-home.y.toFixed(2)})`);
      frame.style.opacity = (k * k).toFixed(3);
    },
    color(c) { svg.style.color = c; }
  };
  api.color("#F3EFE6"); api.progress(0);
  return api;
}
