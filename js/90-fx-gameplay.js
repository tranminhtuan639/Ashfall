// LAN_CAMPAIGN_FULL
  var Sv = {};
  br(Sv, { create: () => Cf, showcase: () => JR });
  function yv(i) {
    let n = new Float32Array(4096),
      s = i >>> 0,
      o = () => {
        ((s |= 0), (s = (s + 1831565813) | 0));
        let l = Math.imul(s ^ (s >>> 15), 1 | s);
        return (
          (l = (l + Math.imul(l ^ (l >>> 7), 61 | l)) ^ l),
          ((l ^ (l >>> 14)) >>> 0) / 4294967296
        );
      };
    for (let l = 0; l < 4096; l++) n[l] = o();
    let r = (l, c) => {
      let u = Math.floor(l),
        h = Math.floor(c),
        f = l - u,
        p = c - h;
      ((f = f * f * (3 - 2 * f)), (p = p * p * (3 - 2 * p)));
      let d = u & 63,
        v = (u + 1) & 63,
        g = (h & 63) * 64,
        x = ((h + 1) & 63) * 64,
        y = n[g + d],
        b = n[g + v],
        m = n[x + d],
        A = n[x + v];
      return y + (b - y) * f + (m - y + (y - b - m + A) * f) * p;
    };
    return {
      noise: r,
      fbm: (l, c, u = 4) => {
        let h = 0,
          f = 0.5,
          p = 0;
        for (let d = 0; d < u; d++)
          ((h += r(l, c) * f),
            (p += f),
            (l = l * 2.03 + 17.1),
            (c = c * 2.03 + 9.7),
            (f *= 0.5));
        return h / p;
      },
      rnd: o,
    };
  }
  var To = (i, e, t) => {
      let n = (t - i) / (e - i);
      return ((n = n < 0 ? 0 : n > 1 ? 1 : n), n * n * (3 - 2 * n));
    },
    Wc = 4,
    H1 = 2;
  function Bb(i = 128) {
    let e = i * Wc,
      t = i * H1,
      n = new Uint8Array(e * t * 4),
      s = yv(9173),
      o = new Float32Array(i * i),
      r = new Float32Array(i * i),
      a = new Float32Array(i * i);
    for (let c = 0; c < Wc * H1; c++) {
      let u = c % Wc,
        h = Math.floor(c / Wc),
        f = c * 13.37 + 3.1,
        p = c * 7.77 + 1.3;
      for (let d = 0; d < i; d++)
        for (let v = 0; v < i; v++) {
          let g = ((v + 0.5) / i) * 2 - 1,
            x = ((d + 0.5) / i) * 2 - 1,
            y = 1 - To(0.78, 0.98, Math.max(Math.abs(g), Math.abs(x))),
            b,
            m,
            A;
          if (c === 6) {
            let M = x * 0.5 + 0.5,
              E = 0.16 + 0.5 * M * M,
              w = (s.fbm(g * 2 + f, M * 2 + p, 3) - 0.5) * 0.25,
              S = 1 - To(E * 0.3, E, Math.abs(g + w * M)),
              z = s.fbm(g * 9 + f, M * 2.2 + p, 4),
              H =
                1 - To(0.55, 0.95, M - (s.noise(g * 6 + f, 3.3) - 0.5) * 0.35),
              O = To(0, 0.12, M);
            ((b = S * H * O * To(0.22, 0.7, z + 0.25 * (1 - M))),
              (m = S * H),
              (A = b * 0.5));
          } else {
            let M = c === 7,
              E = M ? 0.3 : 0.6,
              w = (s.fbm(g * 1.4 + f, x * 1.4 + p, 3) - 0.5) * E,
              S = (s.fbm(g * 1.4 + p + 5.2, x * 1.4 + f + 1.7, 3) - 0.5) * E,
              z = g + w,
              H = x + S,
              O = Math.sqrt(z * z + H * H),
              q = (s.fbm(z * 2.2 + f, H * 2.2 + p, 3) - 0.5) * 0.6,
              U = 1 - To(0, M ? 0.84 : 0.8, O + q),
              T = s.fbm(z * 4.2 + f * 2, H * 4.2 + p * 2, 5),
              D = U * (M ? 0.8 + 0.7 * T : 0.25 + 1.5 * T);
            ((b = To(M ? 0.02 : 0.06, M ? 0.7 : 0.95, D)),
              (m = U),
              (A =
                U * 0.55 +
                U * s.fbm(z * 3.1 + f * 3, H * 3.1 + p * 3, 3) * 0.9));
          }
          let _ = d * i + v;
          ((r[_] = b * y), (a[_] = m), (o[_] = A * y));
        }
      for (let d = 0; d < i; d++)
        for (let v = 0; v < i; v++) {
          let g = Math.max(0, v - 2),
            x = Math.min(i - 1, v + 2),
            y = Math.max(0, d - 2),
            b = Math.min(i - 1, d + 2),
            m = ((o[d * i + x] - o[d * i + g]) * i) / 8,
            A = ((o[b * i + v] - o[y * i + v]) * i) / 8,
            _ = 0.55,
            M = -m * _,
            E = -A * _,
            w = 1 / Math.sqrt(M * M + E * E + 1);
          ((M *= w), (E *= w));
          let S = ((h * i + d) * e + u * i + v) * 4,
            z = d * i + v;
          ((n[S] = Math.round((M * 0.5 + 0.5) * 255)),
            (n[S + 1] = Math.round((E * 0.5 + 0.5) * 255)),
            (n[S + 2] = Math.min(255, a[z] * 255)),
            (n[S + 3] = Math.min(255, r[z] * 255)));
        }
    }
    let l = new ui(n, e, t, _n, yi);
    return (
      (l.magFilter = Zt),
      (l.minFilter = Ln),
      (l.generateMipmaps = !0),
      (l.wrapS = l.wrapT = Bi),
      (l.colorSpace = hi),
      (l.needsUpdate = !0),
      l
    );
  }
  var Af = 4,
    bv = 2,
    oo = 0,
    _v = 1,
    n0 = 2,
    OR = 3,
    Mv = 4,
    V1 = 5,
    Gc = 6,
    W1 = 7;
  function Ob(i = 128) {
    let e = i * Af,
      t = i * bv,
      n = new Uint8Array(e * t * 4),
      s = yv(4441),
      o = [0, 1].map(() => {
        let a = 7 + Math.floor(s.rnd() * 4),
          l = [];
        for (let c = 0; c < a; c++)
          l.push({
            a: (c / a + (s.rnd() - 0.5) * 0.12) * Math.PI * 2,
            l: 0.35 + s.rnd() * 0.6,
            w: 0.018 + s.rnd() * 0.05,
            g: 0.5 + s.rnd() * 0.5,
          });
        return l;
      });
    for (let a = 0; a < 8; a++) {
      let l = a % Af,
        c = Math.floor(a / Af);
      for (let u = 0; u < i; u++)
        for (let h = 0; h < i; h++) {
          let f = ((h + 0.5) / i) * 2 - 1,
            p = ((u + 0.5) / i) * 2 - 1,
            d = Math.sqrt(f * f + p * p),
            v = 1 - To(0.86, 0.99, Math.max(Math.abs(f), Math.abs(p))),
            g = 0;
          if (a === oo) {
            let b = Math.max(0, 1 - d);
            g = b * b * b * 0.75 + Math.exp(-d * d * 22) * 0.5;
          } else if (a === _v) {
            let b = Math.pow(Math.max(0, 1 - f * f), 1.5);
            g = Math.exp(-(p * p) / (0.42 * 0.42)) * b;
          } else if (a === n0 || a === OR) {
            let b = o[a - n0],
              m = Math.atan2(p, f);
            for (let A of b) {
              let _ = Math.abs(m - A.a) % (Math.PI * 2);
              _ > Math.PI && (_ = Math.PI * 2 - _);
              let M = Math.sin(Math.min(_, 1.5)) * d;
              _ < 1.5 &&
                (g +=
                  A.g *
                  Math.exp(-(M * M) / (A.w * A.w * (0.4 + d))) *
                  Math.pow(Math.max(0, 1 - d / A.l), 1.4));
            }
            g =
              g * (0.7 + 0.6 * s.fbm(f * 5 + a * 9, p * 5, 3)) +
              Math.exp(-d * d * 70) * 1.2 +
              Math.max(0, 1 - d * 2.2) * 0.06;
          } else if (a === Mv) {
            let b = Math.atan2(p, f),
              m =
                0.78 +
                (s.noise(Math.cos(b) * 2 + 5, Math.sin(b) * 2 + 5) - 0.5) *
                  0.04;
            g =
              Math.exp(-((d - m) * (d - m)) / (0.03 * 0.03)) *
                (0.6 +
                  0.4 * s.noise(Math.cos(b) * 5 + 9, Math.sin(b) * 5 + 9)) +
              0.05 * To(0.2, 0.78, d) * (1 - To(0.78, 0.8, d));
          } else if (a === V1) {
            let b = (s.fbm(f * 1.6 + 3.3, p * 1.6 + 8.1, 3) - 0.5) * 0.5,
              m = (s.fbm(f * 1.6 + 7.7, p * 1.6 + 2.2, 3) - 0.5) * 0.5,
              A = f + b,
              _ = p + m,
              M = Math.sqrt(A * A + _ * _),
              E = 1 - To(0, 0.84, M),
              w = s.fbm(A * 4 + 1.1, _ * 4 + 6.6, 5);
            g = To(0.04, 0.9, E * (0.3 + 1.4 * w)) * (0.45 + 0.75 * E);
          } else if (a === Gc) g = 1 - To(0.3, 0.62, d);
          else if (a === W1) {
            let b = f * 0.5 + 0.5,
              m = 0.22 + 0.3 * b,
              A = Math.exp(-(p * p) / (m * m)) * Math.pow(b, 1.8),
              _ = (f - 0.8) / 0.16;
            (f > 0.8 && (A *= Math.max(0, 1 - _ * _)), (g = A * 1.15));
          }
          g *= v;
          let x = Math.max(0, Math.min(255, g * 255)),
            y = ((c * i + u) * e + l * i + h) * 4;
          ((n[y] = n[y + 1] = n[y + 2] = x), (n[y + 3] = 255));
        }
    }
    let r = new ui(n, e, t, _n, yi);
    return (
      (r.magFilter = Zt),
      (r.minFilter = Ln),
      (r.generateMipmaps = !0),
      (r.wrapS = r.wrapT = Bi),
      (r.colorSpace = hi),
      (r.needsUpdate = !0),
      r
    );
  }
  var dl = 4,
    xv = 2,
    da = {
      bullet_metal: [0, 1],
      bullet_concrete: [2, 3],
      bullet_wood: [4],
      scorch: [5],
      soot: [6],
      bullet_glass: [7],
    };
  function Hb(i = 256) {
    let e = i * dl,
      t = i * xv,
      n = document.createElement("canvas");
    ((n.width = e), (n.height = t));
    let s = document.createElement("canvas");
    ((s.width = e), (s.height = t));
    let o = document.createElement("canvas");
    ((o.width = e), (o.height = t));
    let r = n.getContext("2d"),
      a = s.getContext("2d"),
      l = o.getContext("2d", { willReadFrequently: !0 });
    ((l.fillStyle = "rgb(128,128,128)"), l.fillRect(0, 0, e, t));
    let c = (_, M) => {
        let E = l.createRadialGradient(0, 0, 0, 0, 0, M);
        for (let [w, S] of _) E.addColorStop(w, `rgb(${S},${S},${S})`);
        ((l.fillStyle = E),
          l.beginPath(),
          l.arc(0, 0, M, 0, Math.PI * 2),
          l.fill());
      },
      h = yv(77123).rnd;
    ((a.fillStyle = "rgb(0,235,0)"), a.fillRect(0, 0, e, t));
    let f = Math.PI * 2,
      p = (_, M, E, w = 22, S = 1) => {
        _.beginPath();
        for (let z = 0; z < w; z++) {
          let H = (z / w) * f,
            O = M * (1 + (h() - 0.5) * E),
            q = Math.cos(H) * O,
            U = Math.sin(H) * O * S;
          z ? _.lineTo(q, U) : _.moveTo(q, U);
        }
        _.closePath();
      },
      d = (_, M, E, w, S, z, H) => {
        _.beginPath();
        let O = E,
          q = M;
        _.moveTo(Math.cos(q) * O, Math.sin(q) * O);
        let U = 5 + Math.floor(h() * 4);
        for (let T = 1; T <= U; T++)
          ((O = E + ((w - E) * T) / U),
            (q += (h() - 0.5) * S),
            _.lineTo(Math.cos(q) * O, Math.sin(q) * O));
        ((_.strokeStyle = H),
          (_.lineWidth = z),
          (_.lineCap = "round"),
          (_.lineJoin = "round"),
          _.stroke());
      },
      v = (_, M) => {
        let E = ((_ % dl) + 0.5) * i,
          w = (Math.floor(_ / dl) + 0.5) * i,
          S = i / 2;
        for (let z of [r, a, l])
          (z.save(),
            z.beginPath(),
            z.rect(E - S, w - S, i, i),
            z.clip(),
            z.translate(E, w));
        (M(S), r.restore(), a.restore(), l.restore());
      },
      g = (_, M, E, w) => {
        let S = _.createRadialGradient(0, 0, M, 0, 0, E);
        for (let [z, H] of w) S.addColorStop(z, H);
        return S;
      };
    for (let _ of da.bullet_metal)
      v(_, (M) => {
        ((r.fillStyle = g(r, M * 0.1, M * 0.6, [
          [0, "rgba(14,13,12,0.4)"],
          [0.5, "rgba(18,17,16,0.14)"],
          [1, "rgba(20,20,20,0)"],
        ])),
          r.fillRect(-M, -M, 2 * M, 2 * M));
        let E = 6 + Math.floor(h() * 5);
        for (let T = 0; T < E; T++) {
          let D = h() * f;
          d(
            r,
            D,
            M * 0.2,
            M * (0.38 + h() * 0.45),
            0.3,
            0.8 + h() * 1,
            "rgba(8,8,8,0.55)",
          );
        }
        let w = M * (0.24 + h() * 0.08),
          S = 0.7 + h() * 0.5,
          z = h() * f,
          H = (T, D, C, G, j, N) => {
            for (let F of [r, a]) (F.save(), F.translate(T, D), F.rotate(G));
            let Q = [];
            for (let F = 0; F < N; F++) Q.push(1 + (h() - 0.5) * j);
            let K = (F, X) => {
              F.beginPath();
              for (let ne = 0; ne < N; ne++) {
                let re = (ne / N) * f,
                  $ = C * Q[ne] * X,
                  ue = Math.cos(re) * $,
                  me = Math.sin(re) * $ * S;
                ne ? F.lineTo(ue, me) : F.moveTo(ue, me);
              }
              F.closePath();
            };
            (K(r, 1),
              (r.lineJoin = "miter"),
              (r.strokeStyle = "rgba(92,54,36,0.95)"),
              (r.lineWidth = Math.max(1.5, C * 0.14)),
              r.stroke());
            let ie = 150 + Math.floor(h() * 50);
            (K(r, 1),
              (r.fillStyle = g(r, 0, C * 1.2, [
                [0, `rgb(${ie - 30},${ie - 26},${ie - 20})`],
                [0.7, `rgb(${ie + 30},${ie + 33},${ie + 36})`],
                [1, `rgb(${ie},${ie + 3},${ie + 6})`],
              ])),
              r.fill(),
              K(a, 1),
              (a.fillStyle = "rgb(0,85,255)"),
              a.fill(),
              r.restore(),
              a.restore());
          };
        H(0, 0, w, z, 0.75, 11);
        let O = 2 + Math.floor(h() * 4);
        for (let T = 0; T < O; T++) {
          let D = h() * f,
            C = w * (1 + h() * 0.7);
          H(
            Math.cos(D) * C,
            Math.sin(D) * C,
            w * (0.15 + h() * 0.3),
            h() * f,
            0.8,
            7,
          );
        }
        for (let T = 0; T < 9; T++) {
          let D = h() * f,
            C = w * 0.3,
            G = w * (0.6 + h() * 0.3);
          (r.beginPath(),
            r.moveTo(Math.cos(D) * C, Math.sin(D) * C),
            r.lineTo(Math.cos(D + 0.1) * G, Math.sin(D + 0.1) * G),
            (r.strokeStyle =
              h() < 0.5 ? "rgba(245,246,248,0.7)" : "rgba(70,72,76,0.5)"),
            (r.lineWidth = 0.8),
            r.stroke());
        }
        let q = M * (0.1 + h() * 0.025),
          U = 8 + Math.floor(h() * 5);
        for (let T = 0; T < U; T++) {
          if (h() < 0.15) continue;
          let D = ((T + (h() - 0.5) * 0.6) / U) * f,
            C = q * (1.25 + h() * 0.9),
            G = 0.16 + h() * 0.16,
            j = 205 + Math.floor(h() * 50);
          (r.beginPath(),
            r.moveTo(Math.cos(D - G) * q * 0.9, Math.sin(D - G) * q * 0.9),
            r.lineTo(Math.cos(D) * C, Math.sin(D) * C),
            r.lineTo(Math.cos(D + G) * q * 0.9, Math.sin(D + G) * q * 0.9),
            r.closePath(),
            (r.fillStyle = `rgb(${j},${j},${Math.min(255, j + 4)})`),
            r.fill(),
            (r.strokeStyle = "rgba(40,40,42,0.6)"),
            (r.lineWidth = 0.7),
            r.stroke());
        }
        (a.beginPath(),
          a.arc(0, 0, q * 1.8, 0, f),
          (a.fillStyle = "rgb(0,60,255)"),
          a.fill(),
          p(r, q, 0.3, 11),
          (r.fillStyle = g(r, 0, q, [
            [0, "#000000"],
            [0.8, "#040404"],
            [1, "#141414"],
          ])),
          r.fill(),
          c(
            [
              [0, 0],
              [0.26, 10],
              [0.36, 240],
              [0.5, 200],
              [0.62, 100],
              [1, 128],
            ],
            q * 3.4,
          ),
          p(a, q, 0.1, 11),
          (a.fillStyle = "rgb(0,250,0)"),
          a.fill());
      });
    for (let _ of da.bullet_concrete)
      v(_, (M) => {
        ((r.fillStyle = g(r, M * 0.2, M * 0.9, [
          [0, "rgba(186,180,168,0.22)"],
          [0.6, "rgba(180,175,165,0.07)"],
          [1, "rgba(170,165,155,0)"],
        ])),
          r.fillRect(-M, -M, 2 * M, 2 * M));
        let E = 4 + Math.floor(h() * 4);
        for (let O = 0; O < E; O++) {
          let q = h() * f,
            U = M * (0.5 + h() * 0.42);
          (d(r, q, M * 0.25, U, 0.35, 1.3 + h() * 1.3, "rgba(20,19,18,0.75)"),
            h() < 0.5 &&
              d(
                r,
                q + (h() - 0.5) * 0.6,
                U * 0.7,
                U * 1.05,
                0.6,
                0.9,
                "rgba(20,19,18,0.5)",
              ));
        }
        let w = M * (0.33 + h() * 0.09),
          S = 12,
          z = [];
        for (let O = 0; O < S; O++) z.push(1 + (h() - 0.5) * 0.6);
        let H = (O, q, U, T) => {
          O.beginPath();
          for (let D = 0; D < S; D++) {
            let C = (D / S) * f,
              G = w * z[D] * q;
            D
              ? O.lineTo(Math.cos(C) * G + U, Math.sin(C) * G + T)
              : O.moveTo(Math.cos(C) * G + U, Math.sin(C) * G + T);
          }
          O.closePath();
        };
        (H(r, 1.05, 1.5, 1.5),
          (r.fillStyle = "rgba(22,21,20,0.8)"),
          r.fill(),
          H(r, 1, 0, 0),
          (r.fillStyle = g(r, w * 0.1, w * 1.1, [
            [0, "#35332f"],
            [0.4, "#6f6b63"],
            [0.8, "#8f8b82"],
            [1, "#9a968c"],
          ])),
          r.fill(),
          H(r, 0.97, -1, -1),
          (r.strokeStyle = "rgba(206,201,190,0.55)"),
          (r.lineWidth = 1.2),
          r.stroke());
        for (let O = 0; O < 6; O++) {
          let q = h() * f;
          d(r, q, w * 0.2, w * 0.9, 0.5, 1, "rgba(28,27,25,0.5)");
        }
        for (let O = 0; O < 60; O++) {
          let q = h() * f,
            U = Math.sqrt(h()) * w * 0.85;
          ((r.fillStyle =
            h() < 0.55 ? "rgba(36,34,32,0.6)" : "rgba(196,191,180,0.6)"),
            r.beginPath(),
            r.arc(Math.cos(q) * U, Math.sin(q) * U, 0.7 + h() * 2, 0, f),
            r.fill());
        }
        (p(r, w * 0.3, 0.45, 9),
          (r.fillStyle = g(r, 0, w * 0.33, [
            [0, "#060606"],
            [0.7, "#161514"],
            [1, "#2c2a27"],
          ])),
          r.fill(),
          c(
            [
              [0, 0],
              [0.24, 20],
              [0.3, 70],
              [0.8, 112],
              [0.88, 150],
              [1, 128],
            ],
            w * 1.15,
          ));
        for (let O = 0; O < 22; O++) {
          let q = h() * f,
            U = w * (1.15 + h() * 1.3);
          ((r.fillStyle =
            h() < 0.5 ? "rgba(190,185,175,0.45)" : "rgba(30,29,27,0.45)"),
            r.beginPath(),
            r.arc(Math.cos(q) * U, Math.sin(q) * U, 0.6 + h() * 1.6, 0, f),
            r.fill());
        }
      });
    for (let _ of da.bullet_wood)
      v(_, (M) => {
        (p(r, M * 0.27, 0.7, 11, 1.45),
          (r.fillStyle = "rgba(206,182,140,0.85)"),
          r.fill());
        for (let E = 0; E < 46; E++) {
          let w = (h() - 0.5) * M * 0.62,
            S = M * (0.25 + h() * 0.6) * (1 - Math.abs(w) / (M * 0.4)),
            z = (h() - 0.5) * M * 0.2;
          (r.beginPath(),
            r.moveTo(w, z - S),
            r.lineTo(w + (h() - 0.5) * 5, z + S),
            (r.strokeStyle =
              h() < 0.5 ? "rgba(236,216,172,0.85)" : "rgba(88,62,38,0.7)"),
            (r.lineWidth = 0.8 + h() * 2.2),
            r.stroke());
        }
        (p(r, M * 0.1, 0.5, 9, 1.1),
          (r.fillStyle = g(r, 0, M * 0.12, [
            [0, "#050403"],
            [0.8, "#140f0a"],
            [1, "#3a2a1a"],
          ])),
          r.fill(),
          c(
            [
              [0, 0],
              [0.5, 30],
              [0.8, 140],
              [1, 128],
            ],
            M * 0.17,
          ));
      });
    for (let _ of da.scorch)
      v(_, (M) => {
        ((r.fillStyle = g(r, 0, M * 0.98, [
          [0, "rgba(6,5,5,0.92)"],
          [0.3, "rgba(10,9,8,0.85)"],
          [0.55, "rgba(22,18,15,0.5)"],
          [0.8, "rgba(30,24,20,0.16)"],
          [1, "rgba(30,24,20,0)"],
        ])),
          r.fillRect(-M, -M, 2 * M, 2 * M));
        for (let E = 0; E < 90; E++) {
          let w = h() * f,
            S = M * (0.1 + h() * 0.3),
            z = M * (0.5 + h() * 0.46);
          (r.beginPath(),
            r.moveTo(Math.cos(w - 0.03) * S, Math.sin(w - 0.03) * S),
            r.lineTo(Math.cos(w) * z, Math.sin(w) * z),
            r.lineTo(Math.cos(w + 0.03) * S, Math.sin(w + 0.03) * S),
            r.closePath(),
            (r.fillStyle = `rgba(8,7,6,${0.12 + h() * 0.3})`),
            r.fill());
        }
        for (let E = 0; E < 60; E++) {
          let w = h() * f,
            S = M * (0.15 + h() * 0.6);
          ((r.fillStyle =
            h() < 0.3 ? "rgba(150,140,128,0.25)" : "rgba(0,0,0,0.4)"),
            r.beginPath(),
            r.arc(Math.cos(w) * S, Math.sin(w) * S, 1 + h() * 4, 0, f),
            r.fill());
        }
      });
    for (let _ of da.soot)
      v(_, (M) => {
        for (let E = 0; E < 14; E++) {
          let w = h() * f,
            S = h() * M * 0.3,
            z = M * (0.15 + h() * 0.3),
            H = Math.cos(w) * S,
            O = Math.sin(w) * S,
            q = r.createRadialGradient(H, O, 0, H, O, z);
          (q.addColorStop(0, "rgba(8,8,8,0.4)"),
            q.addColorStop(1, "rgba(8,8,8,0)"),
            (r.fillStyle = q),
            r.fillRect(-M, -M, 2 * M, 2 * M));
        }
        (p(r, M * 0.1, 0.4, 12), (r.fillStyle = "rgba(0,0,0,0.9)"), r.fill());
      });
    for (let _ of da.bullet_glass)
      v(_, (M) => {
        ((r.fillStyle = g(r, 0, M * 0.5, [
          [0, "rgba(235,240,242,0.55)"],
          [1, "rgba(235,240,242,0)"],
        ])),
          r.fillRect(-M, -M, 2 * M, 2 * M));
        for (let E = 0; E < 13; E++) {
          let w = ((E + h() * 0.6) / 13) * f;
          d(
            r,
            w,
            M * 0.07,
            M * (0.5 + h() * 0.45),
            0.12,
            0.9 + h(),
            "rgba(240,246,248,0.85)",
          );
        }
        for (let E = 0; E < 3; E++) {
          let w = M * (0.2 + E * 0.17 + h() * 0.05);
          for (let S = 0; S < 9; S++) {
            if (h() < 0.45) continue;
            let z = (S / 9) * f;
            (r.beginPath(),
              r.arc(0, 0, w, z, z + 0.5),
              (r.strokeStyle = "rgba(240,246,248,0.6)"),
              (r.lineWidth = 1),
              r.stroke());
          }
        }
        (p(r, M * 0.07, 0.3, 10), (r.fillStyle = "#060606"), r.fill());
      });
    let x = new xs(n);
    ((x.colorSpace = Vn), (x.anisotropy = 4));
    let y = new xs(s);
    y.colorSpace = hi;
    let b = 2 / i,
      m = (_) => {
        let M = _ % dl,
          E = Math.floor(_ / dl);
        return [
          (M + b) / dl,
          1 - (E + 1 - b) / xv,
          (M + 1 - b) / dl,
          1 - (E + b) / xv,
        ];
      },
      A = null;
    try {
      let _ = l.getImageData(0, 0, e, t),
        M = _.data;
      if (M && M.length === e * t * 4) {
        let E = l.createImageData(e, t),
          w = E.data,
          S = 5 / 255;
        for (let z = 0; z < t; z++) {
          let H = Math.max(0, z - 1) * e,
            O = Math.min(t - 1, z + 1) * e;
          for (let q = 0; q < e; q++) {
            let U = Math.max(0, q - 1),
              T = Math.min(e - 1, q + 1),
              D = (M[(z * e + T) * 4] - M[(z * e + U) * 4]) * S,
              C = (M[(O + q) * 4] - M[(H + q) * 4]) * S,
              G = 1 / Math.sqrt(D * D + C * C + 1),
              j = (z * e + q) * 4;
            ((w[j] = (-D * G * 0.5 + 0.5) * 255),
              (w[j + 1] = (C * G * 0.5 + 0.5) * 255),
              (w[j + 2] = (G * 0.5 + 0.5) * 255),
              (w[j + 3] = 255));
          }
        }
        (l.putImageData(E, 0, 0), (A = new xs(o)), (A.colorSpace = hi));
      }
    } catch {
      A = null;
    }
    return { map: x, orm: y, nrm: A, uv: m };
  }
  var HR = `
attribute vec4 aPos;    // xyz centre, w size (m)
attribute vec4 aAxis;   // mode 1: stretch axis (length = streak length); mode 2: plane normal; w = roll (rad)
attribute vec4 aCol;    // rgb (HDR), a
attribute vec4 aMisc;   // x atlas frame, y mode (0 billboard, 1 velocity-stretched, 2 surface-aligned), z age 0..1, w sun visibility
uniform vec2 uAtlas;
uniform float uPx;      // world size of one pixel at distance 1
varying vec2 vUv;
varying vec4 vCol;
varying vec3 vOff;
varying vec3 vToCam;
varying vec3 vInfo;     // view z, age, shade
varying float vSoftD;
varying vec3 vT;
varying vec3 vB;
void main() {
  vec2 c = position.xy;
  vec3 center = aPos.xyz; float size = aPos.w; float mode = aMisc.y;
  vec3 camR = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camU = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 toCam = cameraPosition - center; float dist = length(toCam); toCam /= max(dist, 1e-4);
  float sn = sin(aAxis.w), cs = cos(aAxis.w);
  vec2 rc = vec2(c.x * cs - c.y * sn, c.x * sn + c.y * cs);
  vec3 off; float comp = 1.0;
  if (mode < 0.5) {
    off = (camR * rc.x + camU * rc.y) * size;
    vT = camR * cs + camU * sn; vB = camU * cs - camR * sn;
  } else if (mode < 1.5) {
    float len = length(aAxis.xyz); vec3 d = aAxis.xyz / max(len, 1e-5);
    vec3 side = cross(d, toCam); float sl = length(side); side = sl > 1e-3 ? side / sl : camR;
    float w = max(size, dist * uPx * 1.4); comp = size / w;
    if (aMisc.w > 1.5) w = min(w, dist * uPx * aMisc.w);       // additive only: cap on-screen width (tracers near the lens)
    off = d * (c.x * max(len, w)) + side * (c.y * w);
    vT = d; vB = side;
  } else {
    vec3 n = normalize(aAxis.xyz);
    vec3 t = normalize(abs(n.y) > 0.9 ? cross(n, vec3(1.0, 0.0, 0.0)) : cross(vec3(0.0, 1.0, 0.0), n));
    vec3 b = cross(n, t);
    off = (t * rc.x + b * rc.y) * size;
    vT = t * cs + b * sn; vB = b * cs - t * sn;
  }
  vec4 mv = viewMatrix * vec4(center + off, 1.0);
  gl_Position = projectionMatrix * mv;
  float f = floor(aMisc.x + 0.5);
  float col = mod(f, uAtlas.x), row = floor(f / uAtlas.x);
  vUv = (vec2(col, row) + c + 0.5) / uAtlas;
  vCol = vec4(aCol.rgb * comp, aCol.a);
  vOff = off / max(size, 1e-4);
  vToCam = toCam;
  vInfo = vec3(mv.z, aMisc.z, aMisc.w);
  vSoftD = clamp(size * 0.4, 0.04, 0.7);
}`,
    Xb = `
uniform sampler2D uTex;
uniform sampler2D uDepth;
uniform vec2 uRes;
uniform vec2 uNearFar;
uniform float uSoft;
varying vec2 vUv;
varying vec4 vCol;
varying vec3 vOff;
varying vec3 vToCam;
varying vec3 vInfo;
varying float vSoftD;
varying vec3 vT;
varying vec3 vB;
float softFade() {
  float s = 1.0;
  if (uSoft > 0.5) {
    float d = texture2D(uDepth, gl_FragCoord.xy / uRes).x;
    float zs = (uNearFar.x * uNearFar.y) / ((uNearFar.y - uNearFar.x) * d - uNearFar.y);
    s = clamp((vInfo.x - zs) / vSoftD, 0.0, 1.0);
  }
  return s;
}`,
    VR =
      Xb +
      `
uniform vec3 uSun, uSunDir, uAmbLo, uAmbHi;
void main() {
  vec4 t = texture2D(uTex, vUv);
  float er = vInfo.y * 0.45;                                  // wisps erode as the puff ages
  float a = smoothstep(er, er + (vInfo.z > 1.5 ? 0.38 : 0.6), t.a) * vCol.a;   // fire lobes: denser body, crisper edge
  a *= softFade() * smoothstep(0.2, 0.9, -vInfo.x);           // soft intersection + fade right at the lens
  if (a < 0.004) discard;
  vec3 V = normalize(vToCam);
  vec3 q = vOff * 2.0; float r2 = min(dot(q, q), 1.0);
  vec3 Ns = q + V * (sqrt(1.0 - r2) * 0.9 + 0.05);            // overall sphere normal
  vec2 tn = t.rg * 2.0 - 1.0;                                 // billow normal from the flipbook
  vec3 Nb = vT * tn.x + vB * tn.y + V * sqrt(max(1.0 - dot(tn, tn), 0.0));
  vec3 N = normalize(Ns * 0.55 + Nb);
  float wrap = clamp((dot(N, uSunDir) + 0.45) / 1.45, 0.0, 1.0);
  float back = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 5.0);   // looking into the sun: forward scatter through thin edges
  float thin = 1.0 - t.b * smoothstep(0.0, 0.5, a);
  float hot = step(1.5, vInfo.z), shade = vInfo.z - 2.0 * hot;      // aMisc.w >= 2: emissive fire lobe (colour = emission)
  vec3 sun = uSun * (wrap * wrap * 0.85 + back * (0.15 + 1.3 * thin)) * shade;
  vec3 amb = mix(uAmbLo, uAmbHi, N.y * 0.5 + 0.5) * (1.0 - 0.35 * t.b);
  vec3 col = vCol.rgb * (amb + sun);
  if (hot > 0.5) {
    // alpha-blended fire: hot dense cores, dim orange skin, soot underneath. Because it is NOT additive, overlapping lobes
    // keep their shape and smoke in front can occlude them.
    float lump = clamp(dot(tn, vec2(0.6, 0.8)) * 0.6 + 0.5, 0.0, 1.0);
    float core = t.b * t.b * smoothstep(0.15, 0.9, t.a);
    vec3 fire = vCol.rgb * (0.10 + 1.7 * core) * (0.45 + 1.1 * lump);
    col = vec3(0.045, 0.042, 0.04) * (amb + sun) + fire;
  }
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb *= gl_FragColor.a;                         // premultiply after the (possibly no-op) output transform
}`,
    WR =
      Xb +
      `
void main() {
  float t = texture2D(uTex, vUv).r;
  float k = t * vCol.a * softFade();
  if (k < 0.002) discard;
  gl_FragColor = vec4(vCol.rgb * k, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
    Vb = new Ae();
  function Ev(
    i,
    e,
    {
      lit: t,
      tex: n,
      cols: s,
      rows: o,
      renderOrder: r,
      sun: a,
      sunDir: l,
      ambLo: c,
      ambHi: u,
    },
  ) {
    let h = new ea();
    (h.setAttribute(
      "position",
      new et(
        new Float32Array([
          -0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0,
        ]),
        3,
      ),
    ),
      h.setIndex([0, 1, 2, 0, 2, 3]));
    let f = (S) => {
        let z = new zs(new Float32Array(e * 4), 4);
        return (z.setUsage(bo), h.setAttribute(S, z), z);
      },
      p = f("aPos"),
      d = f("aAxis"),
      v = f("aCol"),
      g = f("aMisc");
    h.instanceCount = 0;
    let x = {
      uTex: { value: n },
      uAtlas: { value: new Ae(s, o) },
      uPx: { value: 0.001 },
      uDepth: { value: null },
      uRes: { value: new Ae(1, 1) },
      uNearFar: { value: new Ae(0.08, 900) },
      uSoft: { value: 0 },
    };
    t &&
      Object.assign(x, {
        uSun: { value: a },
        uSunDir: { value: l },
        uAmbLo: { value: c },
        uAmbHi: { value: u },
      });
    let y = new zn({
      uniforms: x,
      vertexShader: HR,
      fragmentShader: t ? VR : WR,
      transparent: !0,
      depthWrite: !1,
      depthTest: !0,
      side: Sn,
      fog: !1,
      blending: Sh,
      blendEquation: nr,
      blendSrc: G0,
      blendDst: t ? w0 : G0,
      blendSrcAlpha: Th,
      blendDstAlpha: G0,
    });
    y.name = t ? "fx_lit" : "fx_add";
    let b = new Qe(h, y);
    ((b.frustumCulled = !1),
      (b.renderOrder = r),
      (b.castShadow = !1),
      (b.receiveShadow = !1),
      (b.matrixAutoUpdate = !1),
      (b.name = y.name),
      (b.onBeforeRender = (S, z, H) => {
        let O = S.getRenderTarget(),
          q;
        O ? (q = O.height) : (S.getDrawingBufferSize(Vb), (q = Vb.y));
        let U = H.projectionMatrix.elements;
        x.uPx.value = 2 / (Math.max(U[5], 0.001) * Math.max(q, 1));
        let T = i.render,
          D = T && T.depthTexture;
        D &&
        D.image &&
        H === i.camera &&
        T.depthTextureIsLive !== !0 &&
        i.params.fxsoft !== "0"
          ? ((x.uDepth.value = D),
            (x.uSoft.value = 1),
            T.resolution && T.resolution.x > 0
              ? x.uRes.value.set(T.resolution.x, T.resolution.y)
              : x.uRes.value.set(D.image.width || 1, D.image.height || 1),
            x.uNearFar.value.set(H.near, H.far))
          : ((x.uDepth.value = null), (x.uSoft.value = 0));
      }));
    let m = p.array,
      A = d.array,
      _ = v.array,
      M = g.array,
      E = {
        mesh: b,
        cap: e,
        n: 0,
        P: m,
        A,
        C: _,
        M,
        begin() {
          E.n = 0;
        },
        push(S, z, H, O, q, U, T, D, C, G, j, N, Q, K, ie, F) {
          let X = E.n;
          if (X >= e) return !1;
          let ne = X * 4;
          return (
            (m[ne] = S),
            (m[ne + 1] = z),
            (m[ne + 2] = H),
            (m[ne + 3] = O),
            (A[ne] = q),
            (A[ne + 1] = U),
            (A[ne + 2] = T),
            (A[ne + 3] = D),
            (_[ne] = C),
            (_[ne + 1] = G),
            (_[ne + 2] = j),
            (_[ne + 3] = N),
            (M[ne] = Q),
            (M[ne + 1] = K),
            (M[ne + 2] = ie),
            (M[ne + 3] = F),
            (E.n = X + 1),
            !0
          );
        },
        end: null,
      },
      w = [p, d, v, g];
    return (
      (E.end = () => {
        let S = E.n;
        if (((h.instanceCount = S), (b.visible = S > 0), !!S))
          for (let z = 0; z < 4; z++) {
            let H = w[z];
            (H.clearUpdateRanges(),
              H.addUpdateRange(0, S * 4),
              (H.needsUpdate = !0));
          }
      }),
      E
    );
  }
  var qc = 1,
    Xc = 2,
    GR = 4,
    Rf = class {
      constructor(e, t) {
        ((this.cap = e), (this.sorted = t), (this.n = 0), (this.freeTop = e));
        let n = () => new Float32Array(e);
        ((this.px = n()),
          (this.py = n()),
          (this.pz = n()),
          (this.vx = n()),
          (this.vy = n()),
          (this.vz = n()),
          (this.age = n()),
          (this.life = n()),
          (this.s0 = n()),
          (this.s1 = n()),
          (this.sk = n()),
          (this.rot = n()),
          (this.rotv = n()),
          (this.r = n()),
          (this.g = n()),
          (this.b = n()),
          (this.a = n()),
          (this.drag = n()),
          (this.grav = n()),
          (this.wind = n()),
          (this.turb = n()),
          (this.seed = n()),
          (this.fin = n()),
          (this.fout = n()),
          (this.stretch = n()),
          (this.shade = n()),
          (this.key = n()),
          (this.gy = n()),
          (this.frame = new Uint8Array(e)),
          (this.mode = new Uint8Array(e)),
          (this.flags = new Uint8Array(e)),
          (this.ramp = new Uint8Array(e)),
          (this.order = new Uint16Array(e)),
          (this.free = new Uint16Array(e)));
        for (let s = 0; s < e; s++) this.free[s] = e - 1 - s;
      }
      clear() {
        ((this.n = 0), (this.freeTop = this.cap));
        for (let e = 0; e < this.cap; e++) this.free[e] = this.cap - 1 - e;
      }
      emit(e, t, n, s, o, r, a, l, c) {
        if (this.freeTop === 0) return -1;
        let u = this.free[--this.freeTop];
        return (
          (this.order[this.n++] = u),
          (this.px[u] = e),
          (this.py[u] = t),
          (this.pz[u] = n),
          (this.vx[u] = s),
          (this.vy[u] = o),
          (this.vz[u] = r),
          (this.age[u] = -1),
          (this.life[u] = a),
          (this.s0[u] = l),
          (this.s1[u] = c),
          (this.sk[u] = 2),
          (this.rot[u] = 0),
          (this.rotv[u] = 0),
          (this.r[u] = 1),
          (this.g[u] = 1),
          (this.b[u] = 1),
          (this.a[u] = 1),
          (this.drag[u] = 0),
          (this.grav[u] = 0),
          (this.wind[u] = 0),
          (this.turb[u] = 0),
          (this.seed[u] = Math.random() * 100),
          (this.fin[u] = 0),
          (this.fout[u] = 0.5),
          (this.stretch[u] = 0.02),
          (this.shade[u] = 1),
          (this.key[u] = 0),
          (this.gy[u] = 0),
          (this.frame[u] = 0),
          (this.mode[u] = 0),
          (this.flags[u] = 0),
          (this.ramp[u] = 0),
          u
        );
      }
      update(e, t, n, s, o) {
        let {
            px: r,
            py: a,
            pz: l,
            vx: c,
            vy: u,
            vz: h,
            age: f,
            life: p,
            order: d,
            flags: v,
          } = this,
          g = n.x,
          x = n.y,
          y = n.z,
          b = 0,
          m = this.n;
        for (let A = 0; A < m; A++) {
          let _ = d[A];
          if (f[_] < 0) f[_] = 0;
          else {
            if (((f[_] += e), f[_] >= p[_])) {
              this.free[this.freeTop++] = _;
              continue;
            }
            let M = 1 - Math.exp(-this.drag[_] * e),
              E = this.wind[_];
            ((c[_] += (s.x * E - c[_]) * M),
              (u[_] += (s.y * E - u[_]) * M),
              (h[_] += (s.z * E - h[_]) * M),
              (u[_] -= this.grav[_] * e));
            let w = this.turb[_];
            if (w > 0) {
              let H = this.seed[_];
              ((c[_] += Math.sin(a[_] * 2.3 + H + o * 1.7) * w * e),
                (h[_] += Math.cos(r[_] * 1.9 + H * 1.3 + o * 1.3) * w * e),
                (u[_] +=
                  Math.sin(l[_] * 2.1 + H * 0.7 + o * 2.1) * w * 0.4 * e));
            }
            ((r[_] += c[_] * e),
              (a[_] += u[_] * e),
              (l[_] += h[_] * e),
              (this.rot[_] += this.rotv[_] * e));
            let S = v[_],
              z = this.gy[_] + 0.012;
            if (S && a[_] < z) {
              if (S & Xc) {
                this.free[this.freeTop++] = _;
                continue;
              }
              S & qc
                ? ((a[_] = z),
                  u[_] < 0 &&
                    ((u[_] = -u[_] * (0.25 + (this.seed[_] % 1) * 0.3)),
                    (c[_] *= 0.65),
                    (h[_] *= 0.65)))
                : S & GR && ((a[_] = z), (c[_] = u[_] = h[_] = 0));
            }
          }
          if (this.sorted) {
            let M = r[_] - g,
              E = a[_] - x,
              w = l[_] - y;
            this.key[_] = M * M + E * E + w * w;
          }
          d[b++] = _;
        }
        if (((this.n = b), this.sorted && b > 1)) {
          let A = this.key;
          for (let _ = 1; _ < b; _++) {
            let M = d[_],
              E = A[M],
              w = _ - 1;
            for (; w >= 0 && A[d[w]] < E; ) ((d[w + 1] = d[w]), w--);
            d[w + 1] = M;
          }
        }
        for (let A = 0; A < b; A++) {
          let _ = d[A],
            M = f[_] / p[_],
            E = 1 - M,
            w = 1 - Math.pow(E, this.sk[_]),
            S = this.s0[_] + (this.s1[_] - this.s0[_]) * w,
            z = this.a[_],
            H = this.fin[_],
            O = this.fout[_];
          if ((H > 0 && M < H && (z *= M / H), M > O)) {
            let Q = 1 - (M - O) / (1 - O);
            z *= Q * Q * (3 - 2 * Q);
          }
          let q = this.r[_],
            U = this.g[_],
            T = this.b[_],
            D = this.ramp[_];
          if (D === 1)
            ((q *= Math.pow(E, 0.5)),
              (U *= Math.pow(E, 1.4)),
              (T *= Math.pow(E, 3)));
          else if (D === 2) {
            let Q = 1 - Math.pow(M, 1.6),
              K = Q * Math.sqrt(Q);
            ((q *= K),
              (U *= (0.22 + 0.78 * Math.pow(Q, 1.3)) * K),
              (T *= (0.04 + 0.96 * Math.pow(Q, 3.5)) * K));
          } else if (D === 3) {
            let Q = 0.55 + 0.45 * Math.sin(o * 17 + this.seed[_] * 9);
            ((q *= Q), (U *= Q * (0.6 + 0.4 * E)), (T *= Q * E));
          }
          if (D === 4) {
            const fade = (1 - Math.pow(M, 1.6)) ** 1.5;
            q *= fade; U *= fade; T *= fade;
          }
          let C = this.mode[_],
            G = 0,
            j = 1,
            N = 0;
          if (C === 1) {
            let Q = this.stretch[_];
            ((G = c[_] * Q), (j = u[_] * Q), (N = h[_] * Q));
          }
          if (
            !t.push(
              r[_],
              a[_],
              l[_],
              S,
              G,
              j,
              N,
              this.rot[_],
              q,
              U,
              T,
              z,
              this.frame[_],
              C,
              M,
              this.shade[_],
            )
          )
            break;
        }
      }
    },
    q1 = class {
      constructor(e = 48) {
        ((this.cap = e), (this.n = 0));
        let t = () => new Float32Array(e);
        ((this.fx = t()),
          (this.fy = t()),
          (this.fz = t()),
          (this.dx = t()),
          (this.dy = t()),
          (this.dz = t()),
          (this.dist = t()),
          (this.speed = t()),
          (this.trav = t()),
          (this.len = t()),
          (this.width = t()),
          (this.r = t()),
          (this.g = t()),
          (this.b = t()),
          (this.frames = new Uint8Array(e)));
      }
      clear() {
        this.n = 0;
      }
      add(e, t, n, s, o, r, a) {
        let l = this.n;
        l >= this.cap ? (l = 0) : this.n++;
        let c = t.x - e.x,
          u = t.y - e.y,
          h = t.z - e.z,
          f = Math.sqrt(c * c + u * u + h * h);
        if (f < 0.001) {
          l === this.n - 1 && this.n--;
          return;
        }
        ((this.fx[l] = e.x),
          (this.fy[l] = e.y),
          (this.fz[l] = e.z),
          (this.dx[l] = c / f),
          (this.dy[l] = u / f),
          (this.dz[l] = h / f),
          (this.dist[l] = f),
          (this.speed[l] = r),
          (this.trav[l] = 0),
          (this.len[l] = Math.min(Math.max(r * 0.022, 2), 7)),
          (this.width[l] = a),
          (this.r[l] = n),
          (this.g[l] = s),
          (this.b[l] = o),
          (this.frames[l] = 0));
      }
      update(e, t, n, s) {
        let o = this.n;
        for (let r = 0; r < o; r++) {
          let a = this.speed[r],
            l = this.dist[r],
            c = this.len[r];
          this.frames[r] === 0
            ? (this.trav[r] = Math.min(
                l,
                a * Math.max(e, 0.008) * (0.35 + Math.random() * 0.4),
              ))
            : (this.trav[r] += a * e);
          let u = Math.min(this.trav[r], l),
            h = Math.max(0, this.trav[r] - c);
          if (h >= l) {
            if (this.frames[r] >= 2) {
              if ((o--, r !== o)) {
                for (let E of qR) this[E][r] = this[E][o];
                this.frames[r] = this.frames[o];
              }
              r--;
              continue;
            }
            ((h = Math.max(0, l - c * 0.5)), (u = l));
          }
          this.frames[r] = Math.min(250, this.frames[r] + 1);
          let f = (u + h) * 0.5,
            p = Math.max(u - h, 0.05),
            d = this.dx[r],
            v = this.dy[r],
            g = this.dz[r],
            x = this.width[r],
            y = this.fx[r] + d * f,
            b = this.fy[r] + v * f,
            m = this.fz[r] + g * f,
            A = this.r[r],
            _ = this.g[r],
            M = this.b[r];
          (t.push(y, b, m, x, d * p, v * p, g * p, 0, A, _, M, 1, n, 1, 0, 5),
            t.push(
              y,
              b,
              m,
              x * 6,
              d * p * 1.05,
              v * p * 1.05,
              g * p * 1.05,
              0,
              A * 0.04,
              _ * 0.032,
              M * 0.028,
              1,
              n,
              1,
              0,
              28,
            ),
            t.push(
              this.fx[r] + d * u,
              this.fy[r] + v * u,
              this.fz[r] + g * u,
              x * 5,
              0,
              1,
              0,
              0,
              A * 0.2,
              _ * 0.16,
              M * 0.12,
              1,
              s,
              0,
              0,
              1,
            ));
        }
        this.n = o;
      }
    },
    qR = [
      "fx",
      "fy",
      "fz",
      "dx",
      "dy",
      "dz",
      "dist",
      "speed",
      "trav",
      "len",
      "width",
      "r",
      "g",
      "b",
    ],
    ws = new Ye(),
    Oo = new Lt(),
    X1 = new W(),
    Y1 = new W(),
    Wb = new W();
  function XR() {
    let i = new un(1, 1, 1, 2, 1, 2),
      e = i.attributes.position,
      t = 1234.5,
      n = () => (
        (t = Math.sin(t * 12.9898 + 78.233) * 43758.5453),
        (t -= Math.floor(t)),
        t
      ),
      s = new Map();
    for (let o = 0; o < e.count; o++) {
      let r =
          e.getX(o).toFixed(3) +
          "," +
          e.getY(o).toFixed(3) +
          "," +
          e.getZ(o).toFixed(3),
        a = s.get(r);
      if (!a) {
        let l = e.getX(o),
          c = e.getY(o),
          u = e.getZ(o),
          f = Math.abs(l) > 0.49 && Math.abs(u) > 0.49 ? 0.72 + n() * 0.2 : 1;
        ((l = l * f + (n() - 0.5) * 0.14),
          (u = u * f + (n() - 0.5) * 0.14),
          (c = c * (0.8 + n() * 0.3) + (n() - 0.5) * 0.1),
          (a = [l, c, u]),
          s.set(r, a));
      }
      e.setXYZ(o, a[0], a[1], a[2]);
    }
    return ((i = i.toNonIndexed()), i.computeVertexNormals(), i);
  }
  var $1 = class {
      constructor(e, t = 256) {
        ((this.G = e), (this.cap = t), (this.next = 0), (this.live = 0));
        let n = new Qt({ color: 16777215, roughness: 0.82, metalness: 0.05 });
        n.name = "fx_debris";
        let s = (this.mesh = new Sr(XR(), n, t));
        (s.instanceMatrix.setUsage(bo),
          (s.instanceColor = new zs(new Float32Array(t * 3).fill(1), 3)),
          (s.frustumCulled = !1),
          (s.castShadow = !1),
          (s.receiveShadow = !0),
          (s.name = "fx_debris"));
        let o = () => new Float32Array(t);
        ((this.px = o()),
          (this.py = o()),
          (this.pz = o()),
          (this.vx = o()),
          (this.vy = o()),
          (this.vz = o()),
          (this.ax = o()),
          (this.ay = o()),
          (this.az = o()),
          (this.ang = o()),
          (this.spin = o()),
          (this.sx = o()),
          (this.sy = o()),
          (this.sz = o()),
          (this.age = o()),
          (this.life = o()),
          (this.floor = o()),
          (this.state = new Uint8Array(t)),
          ws.makeScale(0, 0, 0));
        for (let r = 0; r < t; r++) ws.toArray(s.instanceMatrix.array, r * 16);
        s.visible = !1;
      }
      clear() {
        (this.state.fill(0), ws.makeScale(0, 0, 0));
        for (let e = 0; e < this.cap; e++)
          ws.toArray(this.mesh.instanceMatrix.array, e * 16);
        ((this.mesh.instanceMatrix.needsUpdate = !0),
          (this.live = 0),
          (this.mesh.visible = !1));
      }
      add(e, t, n, s, o, r, a, l, c, u, h, f, p, d) {
        let v = this.next;
        ((this.next = (v + 1) % this.cap),
          (this.px[v] = e),
          (this.py[v] = t),
          (this.pz[v] = n),
          (this.vx[v] = s),
          (this.vy[v] = o),
          (this.vz[v] = r));
        let g = Math.random() - 0.5,
          x = Math.random() - 0.5,
          y = Math.random() - 0.5,
          b = Math.hypot(g, x, y) || 1;
        ((this.ax[v] = g / b),
          (this.ay[v] = x / b),
          (this.az[v] = y / b),
          (this.ang[v] = Math.random() * 6.28),
          (this.spin[v] = (Math.random() - 0.5) * 50),
          (this.sx[v] = a),
          (this.sy[v] = l),
          (this.sz[v] = c),
          (this.age[v] = 0),
          (this.life[v] = p),
          (this.floor[v] = d),
          (this.state[v] = 1));
        let m = this.mesh.instanceColor.array;
        ((m[v * 3] = u),
          (m[v * 3 + 1] = h),
          (m[v * 3 + 2] = f),
          (this.mesh.instanceColor.needsUpdate = !0));
      }
      update(e) {
        let t = this.state,
          n = this.mesh.instanceMatrix.array,
          s = 0,
          o = !1;
        for (let r = 0; r < this.cap; r++) {
          let a = t[r];
          if (!a) continue;
          this.age[r] += e;
          let l = this.life[r] - this.age[r];
          if (l <= 0) {
            ((t[r] = 0),
              ws.makeScale(0, 0, 0),
              ws.toArray(n, r * 16),
              (o = !0));
            continue;
          }
          if ((s++, a === 2 && l > 0.5)) continue;
          if (a === 1) {
            ((this.vy[r] -= 9.81 * e),
              (this.px[r] += this.vx[r] * e),
              (this.py[r] += this.vy[r] * e),
              (this.pz[r] += this.vz[r] * e),
              (this.ang[r] += this.spin[r] * e));
            let u =
              this.floor[r] +
              Math.min(this.sx[r], this.sy[r], this.sz[r]) * 0.5;
            this.py[r] < u &&
              this.vy[r] < 0 &&
              ((this.py[r] = u),
              this.vy[r] > -1.2
                ? ((t[r] = 2), (this.vx[r] = this.vy[r] = this.vz[r] = 0))
                : ((this.vy[r] = -this.vy[r] * 0.32),
                  (this.vx[r] *= 0.55),
                  (this.vz[r] *= 0.55),
                  (this.spin[r] *= 0.5)));
          }
          let c = l < 0.5 ? l / 0.5 : 1;
          (Wb.set(this.ax[r], this.ay[r], this.az[r]),
            Oo.setFromAxisAngle(Wb, this.ang[r]),
            X1.set(this.px[r], this.py[r], this.pz[r]),
            Y1.set(this.sx[r] * c, this.sy[r] * c, this.sz[r] * c),
            ws.compose(X1, Oo, Y1),
            ws.toArray(n, r * 16),
            (o = !0));
        }
        ((this.live = s),
          (this.mesh.visible = s > 0),
          o && (this.mesh.instanceMatrix.needsUpdate = !0));
      }
    },
    wv = { pos: new W(), surface: "concrete" },
    YR = new W(0, -1, 0),
    Gb = new W(),
    qb = new Lt(),
    G1 = new In();
  function $R() {
    let t = [
        [0, 0],
        [0.006076, 0],
        [0.0062, 0.0012],
        [0.005083999999999999, 0.0022],
        [0.005083999999999999, 0.0034],
        [0.006013999999999999, 0.0046],
        [0.005889999999999999, 0.036399999999999995],
        [0.004092, 0.0416],
        [0.003968, 0.052],
        [0.003224, 0.052],
        [0.0031, 0.044719999999999996],
      ],
      n = new ar(
        t.map((s) => new Ae(s[0], s[1] - 0.052 / 2)),
        10,
      );
    return (n.computeVertexNormals(), n);
  }
  var Z1 = class {
    constructor(e, t = 60) {
      ((this.G = e), (this.cap = t), (this.next = 0));
      let n;
      try {
        n = e.mats.get("brass");
      } catch {
        n = null;
      }
      (!n || !n.isMaterial) &&
        (n = new Qt({ color: 11570492, roughness: 0.3, metalness: 1 }));
      let s = (this.mesh = new Sr($R(), n, t));
      (s.instanceMatrix.setUsage(bo),
        (s.frustumCulled = !1),
        (s.castShadow = !1),
        (s.receiveShadow = !0),
        (s.name = "fx_shells"));
      let o = () => new Float32Array(t);
      ((this.px = o()),
        (this.py = o()),
        (this.pz = o()),
        (this.vx = o()),
        (this.vy = o()),
        (this.vz = o()),
        (this.qx = o()),
        (this.qy = o()),
        (this.qz = o()),
        (this.qw = o().fill(1)),
        (this.wx = o()),
        (this.wy = o()),
        (this.wz = o()),
        (this.age = o()),
        (this.rest = o()),
        (this.floor = o()),
        (this.state = new Uint8Array(t)),
        (this.bounces = new Uint8Array(t)),
        ws.makeScale(0, 0, 0));
      for (let r = 0; r < t; r++) ws.toArray(s.instanceMatrix.array, r * 16);
      ((s.visible = !1), (this.surface = new Array(t).fill("concrete")));
    }
    clear() {
      (this.state.fill(0), ws.makeScale(0, 0, 0));
      for (let e = 0; e < this.cap; e++)
        ws.toArray(this.mesh.instanceMatrix.array, e * 16);
      ((this.mesh.instanceMatrix.needsUpdate = !0), (this.mesh.visible = !1));
    }
    _floorAt(e) {
      let t = this.G.physics;
      if (
        ((this.floor[e] = 0), (this.surface[e] = "concrete"), t && t.raycast)
      ) {
        Gb.set(this.px[e], this.py[e] + 0.25, this.pz[e]);
        let n = t.raycast(Gb, YR, 6);
        n
          ? ((this.floor[e] = n.point.y),
            (this.surface[e] = n.surface || "concrete"))
          : (this.floor[e] = -50);
      }
    }
    add(e, t) {
      let n = this.next;
      ((this.next = (n + 1) % this.cap),
        (this.px[n] = e.x),
        (this.py[n] = e.y),
        (this.pz[n] = e.z),
        (this.vx[n] = t.x),
        (this.vy[n] = t.y),
        (this.vz[n] = t.z),
        G1.set(
          Math.random() * 6.28,
          Math.random() * 6.28,
          Math.random() * 6.28,
        ),
        Oo.setFromEuler(G1),
        (this.qx[n] = Oo.x),
        (this.qy[n] = Oo.y),
        (this.qz[n] = Oo.z),
        (this.qw[n] = Oo.w),
        (this.wx[n] = (Math.random() - 0.5) * 40),
        (this.wy[n] = (Math.random() - 0.5) * 20),
        (this.wz[n] = (Math.random() - 0.5) * 40),
        (this.age[n] = 0),
        (this.rest[n] = 0),
        (this.state[n] = 1),
        (this.bounces[n] = 0),
        this._floorAt(n));
    }
    update(e) {
      let t = this.state,
        n = this.mesh.instanceMatrix.array,
        s = 0,
        o = !1;
      for (let r = 0; r < this.cap; r++) {
        let a = t[r];
        if (!a) continue;
        (s++, (this.age[r] += e));
        let l = 1;
        if (a === 1) {
          ((this.vy[r] -= 9.81 * e),
            (this.px[r] += this.vx[r] * e),
            (this.py[r] += this.vy[r] * e),
            (this.pz[r] += this.vz[r] * e));
          let c = this.wx[r],
            u = this.wy[r],
            h = this.wz[r],
            f = this.qx[r],
            p = this.qy[r],
            d = this.qz[r],
            v = this.qw[r],
            g = 0.5 * e,
            x = f + g * (c * v + u * d - h * p),
            y = p + g * (u * v + h * f - c * d),
            b = d + g * (h * v + c * p - u * f),
            m = v - g * (c * f + u * p + h * d),
            A = 1 / (Math.hypot(x, y, b, m) || 1);
          ((this.qx[r] = x * A),
            (this.qy[r] = y * A),
            (this.qz[r] = b * A),
            (this.qw[r] = m * A));
          let _ = this.floor[r] + 0.0065;
          if (this.py[r] < _ && this.vy[r] < 0) {
            this.py[r] = _;
            let M = this.bounces[r]++;
            (M < 2 &&
              (wv.pos.set(this.px[r], this.py[r], this.pz[r]),
              (wv.surface = this.surface[r]),
              this.G.events.emit("shell:bounce", wv)),
              this.vy[r] > -0.9 || M >= 4
                ? ((t[r] = 2),
                  (this.vx[r] = this.vy[r] = this.vz[r] = 0),
                  G1.set(Math.PI / 2, 0, Math.random() * 6.28, "ZXY"),
                  Oo.setFromEuler(G1),
                  (this.qx[r] = Oo.x),
                  (this.qy[r] = Oo.y),
                  (this.qz[r] = Oo.z),
                  (this.qw[r] = Oo.w))
                : ((this.vy[r] = -this.vy[r] * (0.32 + Math.random() * 0.16)),
                  (this.vx[r] = this.vx[r] * 0.6 + (Math.random() - 0.5) * 0.6),
                  (this.vz[r] = this.vz[r] * 0.6 + (Math.random() - 0.5) * 0.6),
                  (this.wx[r] = (Math.random() - 0.5) * 50),
                  (this.wy[r] = (Math.random() - 0.5) * 30),
                  (this.wz[r] = (Math.random() - 0.5) * 50),
                  M === 0 && this._floorAt(r)));
          }
          this.age[r] > 8 && (t[r] = 2);
        } else {
          if (((this.rest[r] += e), this.rest[r] < 4 && this.rest[r] > e * 1.5))
            continue;
          if (this.rest[r] >= 4.7) {
            ((t[r] = 0),
              ws.makeScale(0, 0, 0),
              ws.toArray(n, r * 16),
              (o = !0));
            continue;
          }
          this.rest[r] >= 4 && (l = 1 - (this.rest[r] - 4) / 0.7);
        }
        (qb.set(this.qx[r], this.qy[r], this.qz[r], this.qw[r]),
          X1.set(this.px[r], this.py[r], this.pz[r]),
          Y1.set(l, l, l),
          ws.compose(X1, qb, Y1),
          ws.toArray(n, r * 16),
          (o = !0));
      }
      ((this.mesh.visible = s > 0),
        o && (this.mesh.instanceMatrix.needsUpdate = !0));
    }
  };
  var ZR = {
      bullet_metal: 0.25,
      bullet_concrete: 0.34,
      bullet_wood: 0.24,
      scorch: 2.4,
      soot: 0.3,
      bullet_glass: 0.3,
    },
    Yb = 14,
    j1 = class {
      constructor(e, t = 160) {
        ((this.cap = t), (this.next = 0), (this.count = 0));
        let n = (this.atlas = Hb(256)),
          s = new nt();
        ((this.pos = new et(new Float32Array(t * 12), 3)),
          this.pos.setUsage(bo),
          (this.nor = new et(new Float32Array(t * 12), 3)),
          this.nor.setUsage(bo),
          (this.uv = new et(new Float32Array(t * 8), 2)),
          this.uv.setUsage(bo),
          (this.col = new et(new Float32Array(t * 16), 4)),
          this.col.setUsage(bo),
          (this.baseA = new Float32Array(t)),
          s.setAttribute("position", this.pos),
          s.setAttribute("normal", this.nor),
          s.setAttribute("uv", this.uv),
          s.setAttribute("color", this.col));
        let o = new Uint16Array(t * 6);
        for (let l = 0; l < t; l++) {
          let c = l * 4,
            u = l * 6;
          ((o[u] = c),
            (o[u + 1] = c + 1),
            (o[u + 2] = c + 2),
            (o[u + 3] = c),
            (o[u + 4] = c + 2),
            (o[u + 5] = c + 3));
        }
        s.setIndex(new et(o, 1));
        let r = new Qt({
          map: n.map,
          roughnessMap: n.orm,
          metalnessMap: n.orm,
          roughness: 1,
          metalness: 1,
          transparent: !0,
          vertexColors: !0,
          depthWrite: !1,
          polygonOffset: !0,
          polygonOffsetFactor: -4,
          polygonOffsetUnits: -4,
        });
        (n.nrm && ((r.normalMap = n.nrm), (r.normalScale = new Ae(1, 1))),
          (r.name = "fx_decals"));
        let a = (this.mesh = new Qe(s, r));
        ((a.frustumCulled = !1),
          (a.castShadow = !1),
          (a.receiveShadow = !0),
          (a.renderOrder = -5),
          (a.matrixAutoUpdate = !1),
          (a.name = "fx_decals"),
          (a.visible = !1),
          (this.uvs = {}));
        for (let l in da) this.uvs[l] = da[l].map((c) => n.uv(c));
      }
      clear() {
        (this.col.array.fill(0),
          this.pos.array.fill(0),
          (this.col.needsUpdate = this.pos.needsUpdate = !0),
          (this.next = 0),
          (this.count = 0),
          (this.mesh.visible = !1));
      }
      add(e, t, n, s, o = 1, r = 1) {
        let a = this.uvs[n] || this.uvs.bullet_concrete,
          l = a[(Math.random() * a.length) | 0],
          c = (s || ZR[n] || 0.25) * (0.85 + Math.random() * 0.3) * 0.5,
          u = this.next;
        ((this.next = (u + 1) % this.cap),
          this.count < this.cap && this.count++);
        let h = t.x,
          f = t.y,
          p = t.z,
          d = Math.hypot(h, f, p) || 1;
        ((h /= d), (f /= d), (p /= d));
        let v, g, x;
        Math.abs(f) > 0.9
          ? ((v = 1), (g = 0), (x = 0))
          : ((v = -p), (g = 0), (x = h));
        let y = v * h + g * f + x * p;
        ((v -= h * y), (g -= f * y), (x -= p * y));
        let b = Math.hypot(v, g, x) || 1;
        ((v /= b), (g /= b), (x /= b));
        let m = f * x - p * g,
          A = p * v - h * x,
          _ = h * g - f * v,
          M =
            n === "bullet_wood"
              ? (Math.random() - 0.5) * 0.3
              : Math.random() * 6.283,
          E = Math.cos(M),
          w = Math.sin(M),
          S = (v * E + m * w) * c,
          z = (g * E + A * w) * c,
          H = (x * E + _ * w) * c,
          O = (m * E - v * w) * c,
          q = (A * E - g * w) * c,
          U = (_ * E - x * w) * c,
          T = 0.004 + (u % 7) * 3e-4,
          D = e.x + h * T,
          C = e.y + f * T,
          G = e.z + p * T,
          j = this.pos.array,
          N = this.nor.array,
          Q = this.uv.array,
          K = this.col.array,
          ie = u * 12;
        ((j[ie] = D - S - O),
          (j[ie + 1] = C - z - q),
          (j[ie + 2] = G - H - U),
          (j[ie + 3] = D + S - O),
          (j[ie + 4] = C + z - q),
          (j[ie + 5] = G + H - U),
          (j[ie + 6] = D + S + O),
          (j[ie + 7] = C + z + q),
          (j[ie + 8] = G + H + U),
          (j[ie + 9] = D - S + O),
          (j[ie + 10] = C - z + q),
          (j[ie + 11] = G - H + U));
        for (let F = 0; F < 4; F++)
          ((N[ie + F * 3] = h),
            (N[ie + F * 3 + 1] = f),
            (N[ie + F * 3 + 2] = p));
        ((ie = u * 8),
          (Q[ie] = l[0]),
          (Q[ie + 1] = l[1]),
          (Q[ie + 2] = l[2]),
          (Q[ie + 3] = l[1]),
          (Q[ie + 4] = l[2]),
          (Q[ie + 5] = l[3]),
          (Q[ie + 6] = l[0]),
          (Q[ie + 7] = l[3]),
          (ie = u * 16),
          (this.baseA[u] = r));
        for (let F = 0; F < 4; F++)
          ((K[ie + F * 4] = o),
            (K[ie + F * 4 + 1] = o),
            (K[ie + F * 4 + 2] = o),
            (K[ie + F * 4 + 3] = r));
        if (this.count >= this.cap)
          for (let F = 0; F < Yb; F++) {
            let X = (this.next + F) % this.cap,
              ne = (this.baseA[X] * (F + 1)) / (Yb + 1),
              re = X * 16;
            K[re + 3] = K[re + 7] = K[re + 11] = K[re + 15] = ne;
          }
        ((this.pos.needsUpdate =
          this.nor.needsUpdate =
          this.uv.needsUpdate =
          this.col.needsUpdate =
            !0),
          (this.mesh.visible = !0));
      }
    };
  var $b = 1400,
    Zb = 3200,
    ht = Math.random,
    Ze = (i, e) => i + (e - i) * Math.random(),
    Et = new W(),
    zt = new W(),
    J1 = new W(),
    qe = new W(),
    Es = new W(),
    Ho = new W(),
    Ei = new W(0, 1, 0),
    jR = new W(0, -1, 0),
    K1 = new Ve(),
    Ao = [1, 1, 1];
  function Yc(i, e, t, n) {
    return (
      i == null
        ? ((Ao[0] = e), (Ao[1] = t), (Ao[2] = n))
        : Array.isArray(i)
          ? ((Ao[0] = i[0]), (Ao[1] = i[1]), (Ao[2] = i[2]))
          : i.isColor
            ? ((Ao[0] = i.r), (Ao[1] = i.g), (Ao[2] = i.b))
            : (K1.set(i), (Ao[0] = K1.r), (Ao[1] = K1.g), (Ao[2] = K1.b)),
      Ao
    );
  }
  function ro(i, e, t) {
    let n = ht() * 2 - 1,
      s = ht() * 2 - 1,
      o = ht() * 2 - 1,
      r = Math.hypot(n, s, o) || 1,
      a = (e * Math.cbrt(ht())) / r;
    t.set(i.x + n * a, i.y + s * a, i.z + o * a);
    let l = t.length();
    return (l < 1e-4 ? t.copy(i) : t.multiplyScalar(1 / l), t);
  }
  async function Cf(i) {
    let e = i.scene || (i.render && i.render.scene),
      t = new W(-0.8, 0, 0.3),
      n = new W(Mn.color.r, Mn.color.g, Mn.color.b).multiplyScalar(
        (Mn.intensity / Math.PI) * 0.9,
      ),
      s = new W(
        en.zenith.r * 0.6 + en.horizonAway.r * 0.5 + en.fog.r * 0.25,
        en.zenith.g * 0.6 + en.horizonAway.g * 0.5 + en.fog.g * 0.25,
        en.zenith.b * 0.6 + en.horizonAway.b * 0.5 + en.fog.b * 0.25,
      ),
      o = new W(
        en.horizonAway.r * 0.3 + en.fog.r * 0.14,
        en.horizonAway.g * 0.3 + en.fog.g * 0.14,
        en.horizonAway.b * 0.3 + en.fog.b * 0.14,
      ),
      r = Ev(i, $b, {
        lit: !0,
        tex: Bb(128),
        cols: Wc,
        rows: H1,
        renderOrder: 10,
        sun: n,
        sunDir: Mn.dir.clone().normalize(),
        ambLo: o,
        ambHi: s,
      }),
      a = Ev(i, Zb, {
        lit: !1,
        tex: Ob(128),
        cols: Af,
        rows: bv,
        renderOrder: 20,
      }),
      l = new Rf($b, !0),
      c = new Rf(Zb - 160, !1),
      u = new q1(48),
      h = new $1(i, 256),
      f = new Z1(i, 60),
      p = new j1(i, 160),
      d = new wt();
    ((d.name = "fx"), d.add(p.mesh, h.mesh, f.mesh, r.mesh, a.mesh), e.add(d));
    let iceTint = 0,
      v = 0,
      g = -1,
      x = -1,
      y = () => i.render && i.render.lightPool,
      b = (ee, B, P, V, Y) => {
        let L = y();
        iceTint && typeof B === "number" && (B = ((B & 255) << 16) | (B & 65280) | ((B >> 16) & 255));
        L && L.flash(ee, B, P, V, Y);
      };
    function m(ee, B) {
      let P = i.physics;
      if (!P || !P.raycast) return 1;
      (Es.copy(ee), B && Es.addScaledVector(B, 0.08), (Es.y += 0.03));
      let V = null;
      try {
        V = P.raycast(Es, Mn.dir, 90);
      } catch {
        V = null;
      }
      return V ? 0.2 : 1;
    }
    function A(ee) {
      let B = i.physics;
      if (!B || !B.raycast) return 0;
      (Es.copy(ee), (Es.y += 0.1));
      let P = null;
      try {
        P = B.raycast(Es, jR, 12);
      } catch {
        P = null;
      }
      return P ? P.point.y : -50;
    }
    function _(ee, B, P, V, Y, L, Z, J, oe, fe, le, R, I, se, ae, k, ce, ve) {
      let _e = l.emit(ee, B, P, V, Y, L, Z, J, oe);
      return _e < 0
        ? -1
        : ((l.r[_e] = fe),
          (l.g[_e] = le),
          (l.b[_e] = R),
          (l.a[_e] = I),
          (l.shade[_e] = se),
          (l.drag[_e] = ae),
          (l.grav[_e] = -k),
          (l.wind[_e] = ce),
          (l.turb[_e] = 0.5),
          (l.rot[_e] = ht() * 6.283),
          (l.rotv[_e] = (ht() - 0.5) * 1.2),
          (l.frame[_e] = ve < 0 ? (ht() * 6) | 0 : ve),
          (l.fin[_e] = 0.06),
          (l.fout[_e] = 0.3),
          (l.sk[_e] = 2.5),
          _e);
    }
    function M(ee, B, P, V, Y, L, Z, J, oe, fe, le, R) {
      if (iceTint) { const t = oe; oe = le; le = t; fe *= 1.25; }
      let I = c.emit(ee, B, P, V, Y, L, Z, J, J * 0.5);
      return I < 0
        ? -1
        : ((c.mode[I] = 1),
          (c.frame[I] = _v),
          (c.stretch[I] = 0.03),
          (c.grav[I] = 9.81),
          (c.drag[I] = 0.9),
          (c.ramp[I] = iceTint ? 4 : 1),
          (c.r[I] = oe * 0.6),
          (c.g[I] = fe * 0.6),
          (c.b[I] = le * 0.6),
          (c.fout[I] = 0.55),
          (c.flags[I] = R),
          (c.sk[I] = 1),
          I);
    }
    function E(ee, B, P, V, Y, L, Z, J, oe, fe, le, R) {
      for (let I = 0; I < P; I++) {
        ro(B, L, qe);
        let se = Ze(V, Y) * (0.35 + 0.65 * ht());
        M(
          ee.x,
          ee.y,
          ee.z,
          qe.x * se,
          qe.y * se,
          qe.z * se,
          Ze(Z, J),
          Ze(0.01, 0.02),
          oe * Ze(0.6, 1.2),
          fe * Ze(0.6, 1.2),
          le,
          R,
        );
      }
    }
    function w(ee, B, P, V, Y, L, Z, J, oe, fe) {
      if (iceTint) { const t = Z; Z = oe; oe = t; J *= 1.1; }
      let le = c.emit(ee, B, P, 0, 0, 0, V, Y, L);
      return le < 0
        ? -1
        : ((c.frame[le] = fe),
          (c.r[le] = Z),
          (c.g[le] = J),
          (c.b[le] = oe),
          (c.fout[le] = 0.2),
          (c.rot[le] = ht() * 6.283),
          (c.sk[le] = 1.5),
          le);
    }
    function S(ee, B, P, V, Y, L, Z, J, oe) {
      if (iceTint) { const t = Z; Z = oe; oe = t; J *= 1.1; }
      let fe = c.emit(ee, B, P, 0, 0, 0, V, Y, L);
      return fe < 0
        ? -1
        : ((c.mode[fe] = 2),
          (c.frame[fe] = Mv),
          (c.r[fe] = Z),
          (c.g[fe] = J),
          (c.b[fe] = oe),
          (c.fout[fe] = 0.15),
          (c.fin[fe] = 0.08),
          (c.sk[fe] = 2.2),
          (c.rot[fe] = ht() * 6.283),
          fe);
    }
    function z(ee, B, P, V, Y, L, Z, J, oe, fe, le, R, I, se, ae, k) {
      for (let ce = 0; ce < P; ce++) {
        ro(B, ae, qe);
        let ve = Ze(V, Y),
          _e = Ze(0.8, 1.15);
        h.add(
          ee.x + qe.x * 0.02,
          ee.y + qe.y * 0.02,
          ee.z + qe.z * 0.02,
          qe.x * ve,
          qe.y * ve + 0.8,
          qe.z * ve,
          Ze(L, Z),
          Ze(J, oe),
          Ze(fe, le),
          R * _e,
          I * _e,
          se * _e,
          Ze(3.5, 6),
          k,
        );
      }
    }
    function H(ee, B, P = 12) {
      (zt.copy(B || Ei),
        zt.lengthSq() < 1e-6 && zt.copy(Ei),
        zt.normalize(),
        E(ee, zt, P, 5, 18, 0.6, 0.15, 0.5, 36, 22, 9, qc),
        w(ee.x, ee.y, ee.z, 0.05, 0.2, 0.35, 10, 6.5, 3, oo));
    }
    function O(ee, B = {}) {
      let P = B.size || 1,
        V = B.life || 2.5,
        Y = B.rise === void 0 ? 0.6 : B.rise,
        L = Yc(B.color, 0.32, 0.32, 0.33),
        Z = B.vel,
        J = m(ee, null),
        oe = B.count || 3;
      for (let fe = 0; fe < oe; fe++)
        _(
          ee.x + (ht() - 0.5) * 0.2 * P,
          ee.y + (ht() - 0.5) * 0.2 * P,
          ee.z + (ht() - 0.5) * 0.2 * P,
          (Z ? Z.x : 0) + (ht() - 0.5) * 0.4,
          (Z ? Z.y : 0) + ht() * 0.3,
          (Z ? Z.z : 0) + (ht() - 0.5) * 0.4,
          V * Ze(0.75, 1.2),
          P * 0.3,
          P * Ze(1, 1.5),
          L[0],
          L[1],
          L[2],
          B.alpha || 0.4,
          J,
          1.2,
          Y,
          1,
          -1,
        );
    }
    function q(ee, B, P = 1, V = 0.5, Y = 0.48, L = 0.45) {
      (Et.copy(B || Ei), Et.lengthSq() < 1e-6 && Et.copy(Ei), Et.normalize());
      let Z = m(ee, Et);
      for (let J = 0; J < 8; J++) {
        ro(Et, 0.5, qe);
        let oe = Ze(1, 4.5) * P,
          fe = Ze(0.85, 1.1);
        _(
          ee.x + Et.x * 0.03,
          ee.y + Et.y * 0.03,
          ee.z + Et.z * 0.03,
          qe.x * oe,
          qe.y * oe,
          qe.z * oe,
          Ze(0.5, 1.1),
          0.08 * P,
          Ze(0.35, 0.7) * P,
          V * fe,
          Y * fe,
          L * fe,
          0.9,
          Z,
          3.5,
          0.15,
          0.6,
          J < 3 ? 7 : -1,
        );
      }
      for (let J = 0; J < 2; J++)
        _(
          ee.x + Et.x * 0.15,
          ee.y + Et.y * 0.15,
          ee.z + Et.z * 0.15,
          Et.x * 0.5 + (ht() - 0.5) * 0.3,
          Et.y * 0.5 + 0.1,
          Et.z * 0.5 + (ht() - 0.5) * 0.3,
          Ze(2.2, 3.6),
          0.25 * P,
          Ze(0.9, 1.5) * P,
          V,
          Y,
          L,
          0.28,
          Z,
          1.5,
          0.1,
          1,
          -1,
        );
      return Z;
    }
    function U(ee, B = {}) {
      let P;
      if (B.color !== void 0) P = Yc(B.color, 0.4, 0.4, 0.4);
      else if (B.mat) {
        let oe = null;
        try {
          oe = typeof B.mat == "string" ? i.mats.get(B.mat) : B.mat;
        } catch {
          oe = null;
        }
        P = Yc(oe && oe.color ? oe.color : null, 0.4, 0.4, 0.4);
      } else P = Yc(null, 0.4, 0.39, 0.37);
      let V = P[0],
        Y = P[1],
        L = P[2],
        Z = B.size || 0.06,
        J = B.speed || 5;
      (Et.copy(B.normal || Ei).normalize(),
        z(
          ee,
          Et,
          Math.min(B.count || 6, 40),
          J * 0.4,
          J * 1.3,
          Z * 0.4,
          Z * 1.2,
          Z * 0.3,
          Z * 0.9,
          Z * 0.4,
          Z * 1.2,
          V,
          Y,
          L,
          B.spread || 1,
          A(ee),
        ));
    }
    function T(ee, B = 1) {
      let P = m(ee, Ei),
        V = ee.y;
      for (let fe = 0; fe < 5; fe++) {
        let le = Ze(0.35, 0.6) * B,
          R = _(
            ee.x + (ht() - 0.5) * 0.08 * B,
            V + 0.1 * B,
            ee.z + (ht() - 0.5) * 0.08 * B,
            (ht() - 0.5) * 0.5,
            Ze(1.6, 2.8) * Math.sqrt(B),
            (ht() - 0.5) * 0.5,
            Ze(0.4, 0.65),
            le * 0.3,
            le,
            0.72,
            0.78,
            0.84,
            0.95,
            P,
            0.5,
            -7,
            0,
            6,
          );
        R >= 0 &&
          ((l.rot[R] = (ht() - 0.5) * 0.3),
          (l.rotv[R] = 0),
          (l.turb[R] = 0),
          (l.sk[R] = 3),
          (l.fout[R] = 0.4));
      }
      for (let fe = 0; fe < 2; fe++)
        _(
          ee.x,
          V + 0.15 * B,
          ee.z,
          (ht() - 0.5) * 0.6,
          0.5,
          (ht() - 0.5) * 0.6,
          Ze(0.7, 1.1),
          0.2 * B,
          0.7 * B,
          0.7,
          0.75,
          0.8,
          0.14,
          P,
          2,
          0,
          0.8,
          -1,
        );
      let Y = 1.9 * P + 0.35,
        L = 1.5 * P + 0.45,
        Z = 1.05 * P + 0.55,
        J = Math.round(14 * Math.min(B, 1.6));
      for (let fe = 0; fe < J; fe++) {
        ro(Ei, 0.75, qe);
        let le = Ze(1.5, 4.8) * Math.sqrt(B),
          R = c.emit(
            ee.x,
            V + 0.03,
            ee.z,
            qe.x * le,
            Math.abs(qe.y) * le,
            qe.z * le,
            Ze(0.5, 1),
            Ze(0.012, 0.024),
            0.01,
          );
        R >= 0 &&
          ((c.mode[R] = 1),
          (c.frame[R] = Gc),
          (c.stretch[R] = 0.012),
          (c.grav[R] = 9.81),
          (c.drag[R] = 0.4),
          (c.r[R] = Y),
          (c.g[R] = L),
          (c.b[R] = Z),
          (c.fout[R] = 0.7),
          (c.flags[R] = Xc),
          (c.sk[R] = 1),
          (c.gy[R] = V));
      }
      S(
        ee.x,
        V + 0.012,
        ee.z,
        0.9,
        0.12 * B,
        1.5 * B,
        0.3 * P + 0.08,
        0.27 * P + 0.09,
        0.22 * P + 0.1,
      );
      let oe = S(
        ee.x,
        V + 0.012,
        ee.z,
        1.3,
        0.05 * B,
        1 * B,
        0.2 * P + 0.05,
        0.18 * P + 0.06,
        0.15 * P + 0.07,
      );
      oe >= 0 && (c.fin[oe] = 0.35);
    }
    let D = { p: new W() };
    function C(ee, B, P, V, Y) {
      (Et.copy(B || Ei),
        Et.lengthSq() < 1e-6 && Et.copy(Ei),
        Et.normalize(),
        V && V.lengthSq() > 1e-6
          ? zt.copy(V).normalize()
          : zt.copy(Et).negate(),
        J1.copy(zt)
          .addScaledVector(Et, -2 * zt.dot(Et))
          .normalize());
      let L = D.p.copy(ee);
      if (
        (Y && (P = "enemy"),
        P !== "enemy" &&
          P !== "water" &&
          Et.y > 0.7 &&
          i.ground &&
          i.ground.isPuddle)
      )
        try {
          i.ground.isPuddle(L.x, L.z) && L.y < 0.08 && (P = "water");
        } catch {}
      let J =
          (i.camera ? i.camera.position : Es.set(0, 0, 0)).distanceToSquared(
            L,
          ) > 3025,
        oe = J ? 0.5 : 1,
        fe = Et.x,
        le = Et.y,
        R = Et.z;
      switch (P) {
        case "metal": {
          (qe.copy(J1).addScaledVector(Et, 0.6).normalize(),
            zt.copy(qe),
            E(
              L,
              zt,
              Math.round(18 * oe),
              6,
              24,
              0.55,
              0.1,
              0.38,
              40,
              25,
              10.5,
              0,
            ),
            E(L, zt, 2 + ((ht() * 2) | 0), 9, 18, 0.9, 0.7, 1.3, 32, 18, 7, qc),
            w(
              L.x + fe * 0.03,
              L.y + le * 0.03,
              L.z + R * 0.03,
              0.05,
              0.25,
              0.45,
              16,
              11,
              5.5,
              oo,
            ),
            w(
              L.x + fe * 0.04,
              L.y + le * 0.04,
              L.z + R * 0.04,
              0.04,
              0.35,
              0.5,
              9,
              6,
              2.6,
              n0 + ((ht() * 2) | 0),
            ),
            v - g > 0.09 &&
              ((g = v),
              Es.copy(L).addScaledVector(Et, 0.12),
              b(Es, 16760944, 10, 5, 0.05)));
          let I = m(L, Et);
          for (let se = 0; se < 2; se++)
            _(
              L.x + fe * 0.04,
              L.y + le * 0.04,
              L.z + R * 0.04,
              fe * 0.8 + (ht() - 0.5) * 0.5,
              le * 0.8 + 0.2,
              R * 0.8 + (ht() - 0.5) * 0.5,
              Ze(0.5, 0.9),
              0.06,
              Ze(0.3, 0.5),
              0.4,
              0.4,
              0.41,
              0.4,
              I,
              2.5,
              0.3,
              0.8,
              -1,
            );
          (J ||
            z(
              L,
              Et,
              2,
              1.5,
              4,
              0.012,
              0.03,
              0.003,
              0.005,
              0.01,
              0.025,
              0.2,
              0.21,
              0.23,
              0.8,
              A(L),
            ),
            p.add(L, Et, "bullet_metal"));
          break;
        }
        case "wood": {
          let I = q(L, Et, 0.75, 0.5, 0.42, 0.32);
          (z(
            L,
            Et,
            J ? 3 : 7,
            2,
            6,
            0.004,
            0.009,
            0.03,
            0.1,
            0.004,
            0.012,
            0.62,
            0.5,
            0.33,
            0.7,
            A(L),
          ),
            I > 0.5 &&
              ht() < 0.3 &&
              w(L.x, L.y, L.z, 0.04, 0.1, 0.2, 3, 2, 1, oo),
            p.add(L, Et, "bullet_wood"));
          break;
        }
        case "water": {
          T(L, 1);
          break;
        }
        case "rubber":
        case "dirt": {
          let I = m(L, Et),
            se = P === "dirt",
            ae = se ? 0.3 : 0.14,
            k = se ? 0.25 : 0.14,
            ce = se ? 0.19 : 0.14;
          for (let ve = 0; ve < 5; ve++) {
            ro(Et, 0.6, qe);
            let _e = Ze(0.6, 2.6);
            _(
              L.x + fe * 0.03,
              L.y + le * 0.03,
              L.z + R * 0.03,
              qe.x * _e,
              qe.y * _e,
              qe.z * _e,
              Ze(0.5, 1),
              0.07,
              Ze(0.3, 0.55),
              ae,
              k,
              ce,
              0.85,
              I,
              3.5,
              0.1,
              0.6,
              ve < 2 ? 7 : -1,
            );
          }
          (z(
            L,
            Et,
            3,
            1.5,
            4,
            0.01,
            0.03,
            0.008,
            0.02,
            0.01,
            0.03,
            ae * 0.8,
            k * 0.8,
            ce * 0.8,
            0.7,
            A(L),
          ),
            p.add(L, Et, "soot", 0.2, 1, 0.8));
          break;
        }
        case "glass": {
          for (let I = 0; I < 12; I++) {
            ro(Et, 0.9, qe);
            let se = Ze(1.5, 6),
              ae = c.emit(
                L.x,
                L.y,
                L.z,
                qe.x * se,
                qe.y * se,
                qe.z * se,
                Ze(0.4, 0.9),
                Ze(0.012, 0.02),
                0.008,
              );
            ae >= 0 &&
              ((c.mode[ae] = 1),
              (c.frame[ae] = Gc),
              (c.stretch[ae] = 0.01),
              (c.grav[ae] = 9.81),
              (c.r[ae] = 2.6),
              (c.g[ae] = 2.7),
              (c.b[ae] = 2.8),
              (c.flags[ae] = Xc),
              (c.ramp[ae] = 3));
          }
          (z(
            L,
            Et,
            4,
            1.5,
            5,
            0.01,
            0.03,
            0.002,
            0.004,
            0.01,
            0.03,
            0.62,
            0.72,
            0.74,
            0.8,
            A(L),
          ),
            _(
              L.x,
              L.y,
              L.z,
              fe * 0.6,
              le * 0.6 + 0.2,
              R * 0.6,
              0.6,
              0.08,
              0.4,
              0.75,
              0.8,
              0.82,
              0.2,
              m(L, Et),
              2.5,
              0.2,
              0.8,
              -1,
            ),
            p.add(L, Et, "bullet_glass"));
          break;
        }
        case "enemy": {
          (qe.copy(J1).addScaledVector(Et, 0.8).normalize(),
            zt.copy(qe),
            E(
              L,
              zt,
              Math.round(13 * oe),
              5,
              20,
              0.9,
              0.12,
              0.45,
              42,
              29,
              14,
              0,
            ),
            E(L, zt, 2, 6, 12, 1, 0.6, 1.1, 32, 18, 7, qc),
            w(L.x, L.y, L.z, 0.06, 0.3, 0.55, 18, 12, 6, oo),
            w(L.x, L.y, L.z, 0.04, 0.3, 0.45, 8, 5, 2.4, n0 + ((ht() * 2) | 0)),
            v - g > 0.09 && ((g = v), b(L, 16756832, 8, 4.5, 0.05)));
          let I = m(L, Et);
          for (let se = 0; se < 2; se++)
            _(
              L.x,
              L.y,
              L.z,
              fe * 0.5 + (ht() - 0.5) * 0.4,
              le * 0.5 + 0.3,
              R * 0.5 + (ht() - 0.5) * 0.4,
              Ze(0.6, 1.1),
              0.06,
              Ze(0.3, 0.5),
              0.13,
              0.13,
              0.14,
              0.65,
              I,
              2.2,
              0.5,
              0.9,
              -1,
            );
          if (!J) {
            let se = ht() < 0.35;
            z(
              L,
              Et,
              3,
              2,
              6,
              0.012,
              0.035,
              0.004,
              0.008,
              0.012,
              0.03,
              0.6,
              se ? 0.2 : 0.62,
              se ? 0.05 : 0.64,
              0.8,
              A(L),
            );
          }
          break;
        }
        default: {
          (q(L, Et, 1, 0.52, 0.5, 0.47),
            z(
              L,
              Et,
              J ? 2 : 4,
              1.5,
              5.5,
              0.012,
              0.035,
              0.008,
              0.02,
              0.012,
              0.035,
              0.42,
              0.41,
              0.39,
              0.7,
              A(L),
            ),
            qe.copy(J1).addScaledVector(Et, 0.7).normalize(),
            zt.copy(qe));
          for (let I = 0; I < 4; I++) {
            ro(zt, 0.5, qe);
            let se = Ze(3, 9),
              ae = _(
                L.x,
                L.y,
                L.z,
                qe.x * se,
                qe.y * se,
                qe.z * se,
                Ze(0.25, 0.45),
                0.03,
                0.09,
                0.6,
                0.58,
                0.54,
                0.7,
                1,
                2,
                -6,
                0.2,
                7,
              );
            ae >= 0 && (l.turb[ae] = 0);
          }
          (ht() < 0.3 && E(L, zt, 3, 4, 10, 0.6, 0.08, 0.2, 26, 15, 6, 0),
            p.add(L, Et, "bullet_concrete"));
        }
      }
    }
    function G(ee, B, P = {}) {
      if (P.coreColor != null) {
        const core = Yc(P.coreColor, 1, 1, 1);
        u.add(ee, B, core[0] * 24, core[1] * 24, core[2] * 24, P.speed || 260, (P.width || 0.024) * .38);
      }
      let V = Yc(P.color, 1, 0.8, 0.46),
        Y = P.intensity || 16;
      if (
        (u.add(
          ee,
          B,
          V[0] * Y,
          V[1] * Y,
          V[2] * Y,
          P.speed || 260,
          P.width || 0.024,
        ),
        v - x > 0.07 && P.trail !== !1)
      ) {
        ((x = v), qe.subVectors(B, ee));
        let L = qe.length();
        if (L > 2) {
          qe.multiplyScalar(1 / L);
          let Z = 5,
            J = Math.min(L, 7),
            oe = m(ee, null);
          for (let fe = 0; fe < Z; fe++) {
            let le = 0.6 + ((fe + ht()) / Z) * (J - 0.6),
              R = _(
                ee.x + qe.x * le,
                ee.y + qe.y * le,
                ee.z + qe.z * le,
                qe.x * 0.6,
                0.05,
                qe.z * 0.6,
                Ze(0.45, 0.8),
                0.04,
                Ze(0.12, 0.2),
                0.6,
                0.6,
                0.62,
                0.1,
                oe,
                2,
                0.1,
                0.7,
                -1,
              );
            R >= 0 && (l.fin[R] = 0.25);
          }
        }
      }
    }
    function j(ee, B, P = {}) {
      let V = P.scale || 1;
      (zt.copy(B || Ei),
        zt.lengthSq() < 1e-6 && zt.set(0, 0, -1),
        zt.normalize());
      let Y = Yc(P.color, 1, 0.68, 0.32),
        L = ee.x,
        Z = ee.y,
        J = ee.z,
        oe = Y[0],
        fe = Y[1],
        le = Y[2];
      (w(
        L + zt.x * 0.1 * V,
        Z + zt.y * 0.1 * V,
        J + zt.z * 0.1 * V,
        0.045,
        0.75 * V,
        1.15 * V,
        34 * oe,
        34 * fe,
        34 * le,
        n0,
      ),
        w(
          L + zt.x * 0.14 * V,
          Z + zt.y * 0.14 * V,
          J + zt.z * 0.14 * V,
          0.035,
          0.5 * V,
          0.85 * V,
          22 * oe,
          22 * fe,
          22 * le,
          n0 + 1,
        ),
        w(
          L + zt.x * 0.05 * V,
          Z + zt.y * 0.05 * V,
          J + zt.z * 0.05 * V,
          0.045,
          0.13 * V,
          0.2 * V,
          22,
          22 * (fe + 0.25),
          22 * (le + 0.3),
          oo,
        ),
        w(L, Z, J, 0.05, 0.8 * V, 1.1 * V, 0.4 * oe, 0.4 * fe, 0.4 * le, oo));
      let R = c.emit(
        L + zt.x * 0.4 * V,
        Z + zt.y * 0.4 * V,
        J + zt.z * 0.4 * V,
        -zt.x,
        -zt.y,
        -zt.z,
        0.04,
        0.11 * V,
        0.14 * V,
      );
      R >= 0 &&
        ((c.mode[R] = 1),
        (c.frame[R] = W1),
        (c.stretch[R] = 0.9 * V),
        (c.r[R] = 18 * oe),
        (c.g[R] = 18 * fe),
        (c.b[R] = 18 * le),
        (c.fout[R] = 0.3));
      for (let I = 0; I < 3; I++) {
        ro(zt, 0.25, qe);
        let se = Ze(8, 22);
        M(
          L,
          Z,
          J,
          qe.x * se,
          qe.y * se,
          qe.z * se,
          Ze(0.08, 0.22),
          0.012,
          30,
          18,
          7,
          0,
        );
      }
      (_(
        L + zt.x * 0.2,
        Z + zt.y * 0.2,
        J + zt.z * 0.2,
        zt.x * 1.5,
        zt.y * 1.5 + 0.2,
        zt.z * 1.5,
        Ze(0.5, 0.9),
        0.08 * V,
        0.45 * V,
        0.5,
        0.5,
        0.52,
        0.16,
        1,
        3,
        0.3,
        0.8,
        -1,
      ),
        Es.copy(ee).addScaledVector(zt, 0.25),
        b(Es, 16756832, 16 * V, 7 * V, 0.05));
    }
    function N(ee, B) {
      f.add(ee, B);
    }
    let Q = { pos: new W(), size: 1 };
    function K(ee, B = 1, { customAudio = false } = {}) {
      let P = Math.max(0.4, Math.min(B, 4)),
        V = ee.x,
        Y = ee.y,
        L = ee.z,
        Z = Math.sqrt(P),
        J = A(ee),
        oe = Y - J < 1.4 * P,
        fe = m(ee, Ei);
      (Es.set(V, Y + 0.4, L),
        b(Es, 16769712, 320 * P, 10 + 9 * P, 0.08),
        b(Es, 16747056, 55 * P, 8 + 6 * P, 0.45));
      let le = Y + 0.35 * P;
      (w(V, le, L, 0.055, 1.5 * P, 2.3 * P, 16, 13.5, 9.5, oo),
        w(V, le, L, 0.05, 2.6 * P, 4.2 * P, 7, 5, 2.4, n0 + ((ht() * 2) | 0)),
        w(V, le, L, 0.3, 3.5 * P, 5.5 * P, 0.35, 0.2, 0.08, oo));
      let R = Math.round(13 + 5 * P);
      for (let ae = 0; ae < R; ae++) {
        (ro(Ei, 1.6, qe), oe && qe.y < -0.1 && (qe.y = -qe.y * 0.5));
        let k = Ze(2.2, 7.5) * Z,
          ce = Ze(0.7, 1.15),
          ve = l.emit(
            V + qe.x * 0.3 * P,
            le + qe.y * 0.3 * P,
            L + qe.z * 0.3 * P,
            qe.x * k,
            qe.y * k + 1.4,
            qe.z * k,
            Ze(0.55, 1.05),
            0.85 * P,
            Ze(1.8, 2.7) * P,
          );
        ve >= 0 &&
          ((l.frame[ve] = ae % 4 === 0 ? 7 : (ht() * 6) | 0),
          (l.ramp[ve] = 2),
          (l.r[ve] = 5.8 * ce),
          (l.g[ve] = 2.4 * ce),
          (l.b[ve] = 0.5 * ce),
          (l.a[ve] = 0.96),
          (l.shade[ve] = 2 + fe),
          (l.drag[ve] = 4),
          (l.grav[ve] = -2.6),
          (l.wind[ve] = 0.6),
          (l.turb[ve] = 1.5),
          (l.rot[ve] = ht() * 6.283),
          (l.rotv[ve] = (ht() - 0.5) * 2.5),
          (l.sk[ve] = 3),
          (l.fin[ve] = 0),
          (l.fout[ve] = 0.6));
      }
      for (let ae = 0; ae < 5; ae++) {
        ro(Ei, 1.4, qe);
        let k = Ze(2, 5) * Z,
          ce = c.emit(
            V + qe.x * 0.3 * P,
            le + qe.y * 0.3 * P,
            L + qe.z * 0.3 * P,
            qe.x * k,
            Math.abs(qe.y) * k + 1.2,
            qe.z * k,
            Ze(0.3, 0.55),
            0.6 * P,
            Ze(1.2, 1.8) * P,
          );
        ce >= 0 &&
          ((c.frame[ce] = V1),
          (c.ramp[ce] = 2),
          (c.r[ce] = 2.4),
          (c.g[ce] = 1.1),
          (c.b[ce] = 0.3),
          (c.drag[ce] = 4),
          (c.grav[ce] = -2.5),
          (c.rot[ce] = ht() * 6.283),
          (c.sk[ce] = 3),
          (c.fout[ce] = 0.4));
      }
      let I = Math.round(11 + 5 * P);
      for (let ae = 0; ae < I; ae++) {
        let k = ae % 2 === 0;
        (ro(Ei, 1.4, qe), oe && qe.y < 0 && (qe.y = -qe.y * 0.4));
        let ce = (k ? Ze(4.5, 9) : Ze(1.5, 5)) * Z,
          ve = Ze(0.04, 0.1),
          _e = k ? 0.75 : 0.3,
          Te = _(
            V + qe.x * _e * P,
            le + qe.y * _e * P,
            L + qe.z * _e * P,
            qe.x * ce,
            qe.y * ce + 0.8,
            qe.z * ce,
            Ze(2.8, 4.8),
            (k ? 0.8 : 1.2) * P,
            Ze(2.6, 4.2) * P,
            ve,
            ve * 0.95,
            ve * 0.9,
            k ? 0.7 : 0.8,
            fe,
            3.4,
            Ze(0.8, 1.7),
            1,
            ae % 3 === 0 ? 7 : -1,
          );
        Te >= 0 &&
          ((l.fin[Te] = k ? 0.025 : 0.16),
          (l.fout[Te] = 0.35),
          (l.turb[Te] = 1.2));
      }
      X(V, Y + 0.3 * P, L, "smolder", 1.3 + 0.3 * P, P, fe);
      let se = Math.min(90, Math.round(34 * P));
      for (let ae = 0; ae < se; ae++) {
        (ro(Ei, 1.5, qe), oe && qe.y < 0 && (qe.y = -qe.y));
        let k = Ze(6, 26) * Z,
          ce = M(
            V,
            Y + 0.05,
            L,
            qe.x * k,
            qe.y * k,
            qe.z * k,
            Ze(0.5, 1.5),
            Ze(0.014, 0.028),
            40,
            23,
            8,
            qc,
          );
        ce >= 0 && ((c.drag[ce] = 1.4), (c.stretch[ce] = 0.035));
      }
      for (let ae = 0; ae < 10 * P; ae++) {
        ro(Ei, 1.2, qe);
        let k = Ze(1, 5),
          ce = c.emit(
            V,
            Y + 0.3,
            L,
            qe.x * k,
            Math.abs(qe.y) * k + 1,
            qe.z * k,
            Ze(1.4, 3),
            0.035,
            0.02,
          );
        ce >= 0 &&
          ((c.frame[ce] = oo),
          (c.ramp[ce] = 3),
          (c.r[ce] = 9),
          (c.g[ce] = 4),
          (c.b[ce] = 1),
          (c.drag[ce] = 1.2),
          (c.grav[ce] = 0.6),
          (c.turb[ce] = 3),
          (c.wind[ce] = 1),
          (c.fout[ce] = 0.5));
      }
      if (oe) {
        let ae = J + 0.015;
        S(V, ae, L, 0.32, 0.6 * P, 9 * P, 1.6, 1.2, 0.75);
        let k = Math.round(12 + 3 * P);
        for (let ce = 0; ce < k; ce++) {
          let ve = ((ce + ht()) / k) * 6.283,
            _e = Ze(5, 10) * Z,
            Te = Ze(0.42, 0.55),
            Pe = _(
              V + Math.cos(ve) * 0.4 * P,
              ae + 0.2,
              L + Math.sin(ve) * 0.4 * P,
              Math.cos(ve) * _e,
              Ze(0.2, 0.9),
              Math.sin(ve) * _e,
              Ze(1.2, 2.2),
              0.4 * P,
              Ze(1.2, 1.9) * P,
              Te,
              Te * 0.96,
              Te * 0.9,
              0.26,
              fe,
              3,
              0.15,
              0.7,
              -1,
            );
          Pe >= 0 && (l.fin[Pe] = 0.1);
        }
        (Ho.set(V, J, L), p.add(Ho, Ei, "scorch", 2.3 * P, 1, 0.92));
      }
      (Ho.set(V, Math.max(Y, J + 0.1), L),
        z(
          Ho,
          Ei,
          Math.round(13 + 6 * P),
          4,
          13 * Z,
          0.04,
          0.13,
          0.025,
          0.08,
          0.04,
          0.13,
          0.07,
          0.066,
          0.062,
          1.1,
          J,
        ),
        Q.pos.copy(ee),
        (Q.size = B),
        (Q.customAudio = customAudio),
        i.events.emit("explosion", Q));
    }
    let ie = [];
    for (let ee = 0; ee < 24; ee++) {
      let B = {
        active: !1,
        kind: "steam",
        pos: new W(),
        acc: 0,
        acc2: 0,
        ttl: 1 / 0,
        scale: 1,
        shade: 1,
        t: 0,
        light: null,
        drop: -1,
      };
      ((B.stop = () => {
        ((B.active = !1), B.light && (B.light.release(), (B.light = null)));
      }),
        (B.setPos = (P) => {
          B.pos.copy(P);
        }),
        ie.push(B));
    }
    let F = { active: !1, pos: new W(), stop() {}, setPos() {} };
    function X(ee, B, P, V, Y, L, Z) {
      let J = null;
      for (let oe = 0; oe < ie.length; oe++)
        if (!ie[oe].active) {
          J = ie[oe];
          break;
        }
      if (!J) return F;
      if (
        ((J.active = !0),
        (J.kind = V),
        J.pos.set(ee, B, P),
        (J.acc = 0),
        (J.acc2 = 0),
        (J.ttl = Y),
        (J.scale = L),
        (J.t = 0),
        (J.drop = -1),
        (J.shade = Z === void 0 ? m(J.pos, null) : Z),
        V === "fire")
      ) {
        let oe = y();
        ((J.light = oe && oe.acquire ? oe.acquire() : null),
          J.light &&
            (J.light.light.color.set(16747066),
            (J.light.light.distance = 9),
            J.light.light.position.set(ee, B + 0.5, P)));
      }
      return J;
    }
    function ne(ee, B = "steam", P = {}) {
      return X(ee.x, ee.y, ee.z, B, P.ttl || 1 / 0, P.scale || 1, void 0);
    }
    function re(ee) {
      for (let B = 0; B < ie.length; B++) {
        let P = ie[B];
        if (!P.active) continue;
        if (((P.t += ee), P.t > P.ttl)) {
          P.stop();
          continue;
        }
        let V = P.pos.x,
          Y = P.pos.y,
          L = P.pos.z,
          Z = P.scale;
        if (P.kind === "steam")
          for (P.acc += ee * 13; P.acc > 1; ) {
            P.acc -= 1;
            let J = _(
              V + (ht() - 0.5) * 0.08,
              Y,
              L + (ht() - 0.5) * 0.08,
              (ht() - 0.5) * 0.4,
              Ze(1.4, 2.4),
              (ht() - 0.5) * 0.4,
              Ze(1.8, 3),
              0.12 * Z,
              Ze(0.8, 1.3) * Z,
              0.8,
              0.82,
              0.85,
              0.2,
              P.shade,
              1.3,
              0.5,
              1,
              -1,
            );
            J >= 0 && ((l.fin[J] = 0.12), (l.turb[J] = 0.9));
          }
        else if (P.kind === "smolder")
          for (P.acc += ee * 9 * (1 - P.t / P.ttl); P.acc > 1; ) {
            P.acc -= 1;
            let J = Ze(0.05, 0.11),
              oe = _(
                V + (ht() - 0.5) * 0.5 * Z,
                Y,
                L + (ht() - 0.5) * 0.5 * Z,
                (ht() - 0.5) * 0.6,
                Ze(1.2, 2.4),
                (ht() - 0.5) * 0.6,
                Ze(2.4, 3.8),
                0.5 * Z,
                Ze(1.6, 2.6) * Z,
                J,
                J,
                J,
                0.6,
                P.shade,
                1,
                0.9,
                1,
                -1,
              );
            oe >= 0 && ((l.fin[oe] = 0.12), (l.turb[oe] = 1));
          }
        else if (P.kind === "embers")
          for (P.acc += ee * 8; P.acc > 1; ) {
            P.acc -= 1;
            let J = c.emit(
              V + (ht() - 0.5) * 0.4 * Z,
              Y,
              L + (ht() - 0.5) * 0.4 * Z,
              (ht() - 0.5) * 0.6,
              Ze(0.6, 1.8),
              (ht() - 0.5) * 0.6,
              Ze(1.5, 3.2),
              Ze(0.02, 0.04),
              0.012,
            );
            J >= 0 &&
              ((c.frame[J] = oo),
              (c.ramp[J] = 3),
              (c.r[J] = 10),
              (c.g[J] = 4.2),
              (c.b[J] = 1),
              (c.drag[J] = 0.8),
              (c.grav[J] = -0.5),
              (c.turb[J] = 3.5),
              (c.wind[J] = 1),
              (c.fout[J] = 0.5));
          }
        else if (P.kind === "fire") {
          for (P.acc += ee * 24; P.acc > 1; ) {
            P.acc -= 1;
            let J = c.emit(
              V + (ht() - 0.5) * 0.3 * Z,
              Y + 0.1 * Z,
              L + (ht() - 0.5) * 0.3 * Z,
              (ht() - 0.5) * 0.5,
              Ze(1.2, 2.6) * Z,
              (ht() - 0.5) * 0.5,
              Ze(0.35, 0.65),
              0.45 * Z,
              Ze(0.2, 0.35) * Z,
            );
            J >= 0 &&
              ((c.frame[J] = V1),
              (c.ramp[J] = 2),
              (c.r[J] = 9),
              (c.g[J] = 5.5),
              (c.b[J] = 2.2),
              (c.drag[J] = 1),
              (c.rot[J] = ht() * 6.283),
              (c.rotv[J] = (ht() - 0.5) * 4),
              (c.fin[J] = 0.12),
              (c.fout[J] = 0.4),
              (c.wind[J] = 1),
              (c.turb[J] = 2));
          }
          for (P.acc2 += ee * 4; P.acc2 > 1; ) {
            P.acc2 -= 1;
            let J = Ze(0.05, 0.1),
              oe = _(
                V,
                Y + 0.8 * Z,
                L,
                (ht() - 0.5) * 0.4,
                Ze(1.2, 2),
                (ht() - 0.5) * 0.4,
                Ze(2.2, 3.4),
                0.3 * Z,
                Ze(1.1, 1.8) * Z,
                J,
                J,
                J,
                0.5,
                P.shade,
                0.9,
                0.8,
                1,
                -1,
              );
            oe >= 0 && ((l.fin[oe] = 0.2), (l.turb[oe] = 1));
            let fe = c.emit(
              V + (ht() - 0.5) * 0.3,
              Y + 0.3,
              L + (ht() - 0.5) * 0.3,
              ht() - 0.5,
              Ze(1.5, 3),
              ht() - 0.5,
              Ze(1, 2.2),
              0.03,
              0.012,
            );
            fe >= 0 &&
              ((c.frame[fe] = oo),
              (c.ramp[fe] = 3),
              (c.r[fe] = 10),
              (c.g[fe] = 4.2),
              (c.b[fe] = 1),
              (c.drag[fe] = 0.8),
              (c.grav[fe] = -0.6),
              (c.turb[fe] = 4),
              (c.wind[fe] = 1));
          }
          P.light &&
            (P.light.light.intensity =
              (14 + 6 * Math.sin(P.t * 23) + 4 * Math.sin(P.t * 37.7)) * Z);
        } else if (P.kind === "drip") {
          if (
            ((P.acc += ee * 1.6), P.drop >= 0 && ((P.drop -= ee), P.drop < 0))
          ) {
            let J = P.shade;
            S(
              V,
              0.014,
              L,
              0.8,
              0.05,
              0.55,
              0.4 * J + 0.14,
              0.36 * J + 0.16,
              0.3 * J + 0.18,
            );
            for (let oe = 0; oe < 3; oe++) {
              ro(Ei, 0.7, qe);
              let fe = c.emit(
                V,
                0.03,
                L,
                qe.x * 1.2,
                Math.abs(qe.y) * 1.6,
                qe.z * 1.2,
                0.35,
                0.012,
                0.008,
              );
              fe >= 0 &&
                ((c.mode[fe] = 1),
                (c.frame[fe] = Gc),
                (c.stretch[fe] = 0.012),
                (c.grav[fe] = 9.81),
                (c.r[fe] = 1.6 * J + 0.3),
                (c.g[fe] = 1.3 * J + 0.4),
                (c.b[fe] = 0.9 * J + 0.5),
                (c.flags[fe] = Xc));
            }
          }
          for (; P.acc > 1; ) {
            P.acc -= 1 + ht() * 0.6;
            let J = Math.sqrt((2 * Math.max(Y, 0.05)) / 9.81),
              oe = c.emit(V, Y, L, 0, -0.2, 0, J + 0.05, 0.014, 0.014);
            (oe >= 0 &&
              ((c.mode[oe] = 1),
              (c.frame[oe] = Gc),
              (c.stretch[oe] = 0.02),
              (c.grav[oe] = 9.81),
              (c.r[oe] = 1.4 * P.shade + 0.4),
              (c.g[oe] = 1.2 * P.shade + 0.5),
              (c.b[oe] = 0.9 * P.shade + 0.6),
              (c.flags[oe] = Xc),
              (c.fout[oe] = 0.98)),
              (P.drop = J));
          }
        }
      }
    }
    i.events.on("impact", (ee) => {
      if (!ee || !ee.point) return;
      // M416 ICE FX: A0-weapon-hud đặt i.iceFxUntil khi bắn súng băng; đạn của enemy/quái không bị tô màu
      const ice = !!(i.iceFxUntil > performance.now()) && ee.from !== "enemy" && ee.surface !== "enemy";
      if (ice && !ee.enemy) iceTint = 1;
      try {
        C(ee.point, ee.normal, ee.surface, ee.dir, ee.enemy);
      } finally {
        iceTint = 0;
      }
      if (ice) iceImpact(ee.point, ee.normal, ee.dir, { scale: ee.enemy ? 0.6 : 1 });
    });
    let $ = (ee, B) => {
      try {
        return !!(i.ground && i.ground.isPuddle && i.ground.isPuddle(ee, B));
      } catch {
        return !1;
      }
    };
    (i.events.on("player:step", (ee) => {
      let B = (ee && ee.pos) || (i.player && i.player.pos);
      B &&
        ((ee && ee.surface === "water") || $(B.x, B.z)) &&
        (Ho.set(B.x, Math.max(0, B.y), B.z),
        T(Ho, ee && ee.sprint ? 0.55 : 0.4));
    }),
      i.events.on("player:land", (ee) => {
        let B = i.player && i.player.pos;
        if (B) {
          if (
            (Ho.set(B.x, Math.max(0, B.y), B.z),
            (ee && ee.surface === "water") || $(B.x, B.z))
          )
            T(Ho, 0.9);
          else if (ee && ee.speed > 5) {
            let P = m(Ho, Ei);
            for (let V = 0; V < 6; V++) {
              let Y = ht() * 6.283;
              _(
                Ho.x + Math.cos(Y) * 0.2,
                Ho.y + 0.08,
                Ho.z + Math.sin(Y) * 0.2,
                Math.cos(Y) * 1.6,
                0.3,
                Math.sin(Y) * 1.6,
                Ze(0.7, 1.2),
                0.15,
                Ze(0.5, 0.8),
                0.45,
                0.44,
                0.42,
                0.22,
                P,
                3,
                0.1,
                0.8,
                -1,
              );
            }
          }
        }
      }));
    // ---- flameJet: continuous, AAA-style flame breath (called every frame while the jet is active) ----
    // Layers: (1) alpha-blended emissive fire lobes (hot core + orange skin + soot), (2) additive glow flipbooks so bloom
    // picks it up, (3) rising embers, (4) dark billowing smoke at the tail, (5) mouth flare, (6) flickering dynamic light
    // that follows the jet, (7) impact fire + scorch decal + lingering ground fire where the jet hits a surface.
    const jetAcc = [0, 0, 0, 0, 0], jetFwd = new W(), jetV = new W(), jetHit = new W(), jetN = new W();
    let jetLight = null, jetIdle = 9, jetT = 0, jetGround = 0, jetScorch = 0;
    function jetLobe(x, y, z, vx, vy, vz, life, s0, s1, core, rise, shade, purple, yellow, red) {
      const id = l.emit(x, y, z, vx, vy, vz, life, s0, s1);
      if (id < 0) return -1;
      const k = Ze(0.85, 1.15);
      l.frame[id] = ht() < 0.2 ? 7 : (ht() * 6) | 0;
      l.ramp[id] = purple ? 4 : 2;
      l.r[id] = (purple ? (core ? 6 : 3.4) : (core ? 8 : 5.6)) * k;
      l.g[id] = (purple ? (core ? 2.2 : .32) : (yellow ? (core ? 7 : 4.2) : red ? (core ? 1.45 : .38) : (core ? 5 : 2.3))) * k;
      l.b[id] = (purple ? (core ? 8 : 5.6) : (core ? 1.8 : .5)) * k;
      l.a[id] = 0.95;
      l.shade[id] = 2 + shade;
      l.drag[id] = core ? 1.2 : 1.6;
      l.grav[id] = -rise;
      l.wind[id] = 0.6;
      l.turb[id] = 1.8;
      l.rot[id] = ht() * 6.283;
      l.rotv[id] = (ht() - 0.5) * 3;
      l.sk[id] = 2;
      l.fin[id] = 0.05;
      l.fout[id] = 0.55;
      return id;
    }
    function flameJet(origin, dir, o = {}) {
      const dt = Math.min(o.dt || 1 / 60, 0.1), reach = Math.max(1, o.reach || 16);
      const scale = o.scale || 1, slope = o.slope || 0.27, purple = !!o.purple, yellow = !!o.yellow, red = !!o.red;
      jetFwd.copy(dir).normalize();
      jetIdle = 0;
      jetT += dt;
      const shade = m(origin, null);
      jetAcc[0] += dt * 95;
      jetAcc[1] += dt * 45;
      jetAcc[2] += dt * 70;
      jetAcc[3] += dt * 22;
      // (1) fire lobes
      while (jetAcc[0] >= 1) {
        jetAcc[0] -= 1;
        const core = ht() < 0.35;
        ro(jetFwd, slope * (core ? 0.7 : 1.5), jetV);
        const sp = reach * (core ? Ze(1.9, 2.8) : Ze(1.2, 2.2)), t = ht() * dt;
        jetLobe(origin.x + jetV.x * sp * t, origin.y + jetV.y * sp * t, origin.z + jetV.z * sp * t,
          jetV.x * sp, jetV.y * sp, jetV.z * sp,
          core ? Ze(0.3, 0.5) : Ze(0.55, 0.95), (core ? 0.9 : 1.2) * scale, (core ? 2.2 : 3.8) * scale,
          core, core ? 0.8 : 1.8, shade, purple, yellow, red);
      }
      // (2) additive glow
      while (jetAcc[1] >= 1) {
        jetAcc[1] -= 1;
        ro(jetFwd, slope, jetV);
        const sp = reach * Ze(1.2, 2.1);
        const id = c.emit(origin.x, origin.y, origin.z, jetV.x * sp, jetV.y * sp, jetV.z * sp,
          Ze(0.25, 0.45), 1.4 * scale, 4.2 * scale);
        if (id >= 0) {
          c.frame[id] = V1; c.ramp[id] = purple ? 4 : 2;
          c.r[id] = purple ? 1.9 : 2.6; c.g[id] = purple ? .35 : yellow ? 1.9 : red ? .28 : 1.15; c.b[id] = purple ? 3.1 : .3;
          c.drag[id] = 1.6; c.rot[id] = ht() * 6.283; c.rotv[id] = (ht() - 0.5) * 3;
          c.fin[id] = 0.1; c.fout[id] = 0.45; c.wind[id] = 1; c.turb[id] = 1.5;
        }
      }
      // (3) embers
      while (jetAcc[2] >= 1) {
        jetAcc[2] -= 1;
        ro(jetFwd, slope * 2.2, jetV);
        const sp = reach * Ze(0.9, 2.2);
        const id = c.emit(origin.x + jetFwd.x * 1.5, origin.y + jetFwd.y * 1.5, origin.z + jetFwd.z * 1.5,
          jetV.x * sp, jetV.y * sp, jetV.z * sp, Ze(1.1, 2.4), 0.09 * scale, 0.03 * scale);
        if (id >= 0) {
          c.frame[id] = oo; c.ramp[id] = 3;
          c.r[id] = purple ? 7 : 10; c.g[id] = purple ? 1.4 : yellow ? 7.2 : red ? 1.1 : 4.2; c.b[id] = purple ? 10 : 1;
          c.drag[id] = 0.8; c.grav[id] = -0.6; c.turb[id] = 4; c.wind[id] = 1; c.fout[id] = 0.5;
        }
        if (yellow && ht() < .45) {
          beamSpark(origin.x, origin.y, origin.z, jetV.x * sp, jetV.y * sp, jetV.z * sp,
            .14, .11 * scale, 2, 8, 6.5, .35);
        }
      }
      // (4) smoke from the tail of the jet
      while (jetAcc[3] >= 1) {
        jetAcc[3] -= 1;
        const d = reach * Ze(0.55, 1), g = Ze(0.04, 0.09);
        ro(jetFwd, slope * 1.2, jetV);
        const id = _(origin.x + jetFwd.x * d, origin.y + jetFwd.y * d, origin.z + jetFwd.z * d,
          jetFwd.x * 4 + (ht() - 0.5), jetFwd.y * 4 + Ze(0.5, 1.5), jetFwd.z * 4 + (ht() - 0.5),
          Ze(1.6, 2.6), 1.2 * scale, Ze(3.6, 5.2) * scale, g, g * 0.95, g * 0.9, 0.55, shade, 1.1, 0.9, 1, -1);
        if (id >= 0) { l.fin[id] = 0.2; l.turb[id] = 1; }
      }
      // (5) mouth flare
      w(origin.x + jetFwd.x * 0.4, origin.y + jetFwd.y * 0.4, origin.z + jetFwd.z * 0.4,
        0.07, 2.2 * scale, 3.4 * scale, purple ? 5 : 7, purple ? 2 : yellow ? 6.7 : red ? 1.25 : 4.2, purple ? 8 : 1.6, oo);
      // (6) dynamic light following the jet
      if (!jetLight) {
        const pool = y();
        jetLight = pool && pool.acquire ? pool.acquire() : null;
      }
      if (jetLight) {
        const L = jetLight.light, f = 0.85 + 0.15 * Math.sin(jetT * 61 + 1.3);
        if (purple) L.color.setRGB(.54, .11 + .04 * Math.sin(jetT * 47), 1);
        else if (yellow) L.color.setRGB(1, .72, .075);
        else if (red) L.color.setRGB(1, .12, .045);
        else L.color.setRGB(1, .42 + .1 * Math.sin(jetT * 47), .12);
        L.position.set(origin.x + jetFwd.x * reach * 0.4, origin.y + jetFwd.y * reach * 0.4, origin.z + jetFwd.z * reach * 0.4);
        L.distance = 30;
        L.intensity = 160 * f;
      }
      // (7) impact
      if (o.hit) {
        jetHit.copy(o.hit);
        if (o.normal && o.normal.isVector3) jetN.copy(o.normal); else jetN.set(0, 1, 0);
        jetAcc[4] += dt * 40;
        while (jetAcc[4] >= 1) {
          jetAcc[4] -= 1;
          ro(jetN, 1.1, jetV);
          const sp = Ze(2, 7);
          jetLobe(jetHit.x + jetN.x * 0.3, jetHit.y + jetN.y * 0.3, jetHit.z + jetN.z * 0.3,
            jetV.x * sp, jetV.y * sp + 1, jetV.z * sp, Ze(0.5, 0.9), 1.1 * scale, 3.2 * scale, ht() < 0.3, 2.2, shade, purple, yellow, red);
        }
        if ((jetScorch -= dt) <= 0) { jetScorch = 0.25; p.add(jetHit, jetN, "scorch", 3.2); }
        if (!purple && (jetGround -= dt) <= 0) { jetGround = 0.8; X(jetHit.x, jetHit.y, jetHit.z, "fire", 1.6, 2.2, shade); }
      }
    }
    // ---- beamJet: hạt + đèn + vết cháy cho tia sét năng lượng (gọi mỗi frame khi beam đang bắn) ----
    // Thân beam (shader plasma, sét ribbon) do module của boss vẽ; ở đây chỉ phát (1) tia lửa điện tạt ra từ thân beam,
    // (2) chấm sáng trôi dọc beam, (3) flare ở miệng, (4) 2 đèn động nhấp nháy, (5) chỗ chạm: tia lửa văng, khói, vết cháy.
    const beamAcc = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], beamFwd = new W(), beamU = new W(), beamR = new W(), beamV = new W(), beamP = new W();
    const beamHit = new W(), beamN = new W(), beamLights = [null, null];
    let beamIdle = 9, beamT = 0, beamScorch = 0;
    function hazeState() {   // trạng thái heat haze nằm trong game.render.post để pass render đọc được
      const ps = i.render && i.render.post;
      return ps ? (ps.haze || (ps.haze = { amount: 0, ampT: 0, a: new W(), b: new W(), width: 1 })) : null;
    }
    function beamLobe(x, y, z, vx, vy, vz, life, s0, s1, cr, cg, cb, rise, shade) {
      const id = l.emit(x, y, z, vx, vy, vz, life, s0, s1);
      if (id < 0) return -1;
      const k = Ze(0.85, 1.15);
      l.frame[id] = (ht() * 6) | 0;
      l.ramp[id] = 4;
      l.r[id] = cr * k; l.g[id] = cg * k; l.b[id] = cb * k;
      l.a[id] = 0.9; l.shade[id] = 2 + shade;
      l.drag[id] = 1.8; l.grav[id] = -rise; l.wind[id] = 0.6; l.turb[id] = 1.6;
      l.rot[id] = ht() * 6.283; l.rotv[id] = (ht() - 0.5) * 3;
      l.sk[id] = 2; l.fin[id] = 0.05; l.fout[id] = 0.55;
      return id;
    }
    function beamSpark(x, y, z, vx, vy, vz, life, size, grav, r, g, b) {
      const id = c.emit(x, y, z, vx, vy, vz, life, size, size * 0.25);
      if (id < 0) return -1;
      c.mode[id] = 1; c.frame[id] = Gc; c.stretch[id] = 0.012; c.grav[id] = grav;
      c.r[id] = r; c.g[id] = g; c.b[id] = b; c.flags[id] = Xc; c.ramp[id] = 3;
      return id;
    }
    function tintedSpark(yellow, x, y, z, vx, vy, vz, life, size, gravity, r, g, b) {
      return beamSpark(x, y, z, vx, vy, vz, life, size, gravity,
        yellow ? b : r, yellow ? r * 1.25 : g, yellow ? g * .22 : b);
    }
    function tintedLobe(yellow, x, y, z, vx, vy, vz, life, s0, s1, r, g, b, rise, shade) {
      return beamLobe(x, y, z, vx, vy, vz, life, s0, s1,
        yellow ? b : r, yellow ? r * 1.25 : g, yellow ? g * .22 : b, rise, shade);
    }
    function beamJet(origin, dir, o = {}) {
      const dt = Math.min(o.dt || 1 / 60, 0.1), len = Math.max(1, o.length || 20), sc = o.scale || 1;
      beamFwd.copy(dir).normalize();
      beamU.set(0, 1, 0);
      if (Math.abs(beamFwd.y) > 0.95) beamU.set(1, 0, 0);
      beamR.crossVectors(beamFwd, beamU).normalize();
      beamU.crossVectors(beamR, beamFwd).normalize();
      beamIdle = 0;
      beamT += dt;
      const hz = hazeState();   // heat haze: render đọc đoạn thẳng này
      if (hz) { hz.ampT = 1; hz.a.copy(origin); hz.b.copy(origin).addScaledVector(beamFwd, len); hz.width = 1.2 * sc; }
      const shade = m(origin, null), flick = 0.85 + 0.15 * Math.sin(beamT * 73 + 1.3);
      beamAcc[0] += dt * 150; beamAcc[1] += dt * 55; beamAcc[2] += dt * 20;
      // (1) tia lửa điện tạt ra khỏi thân beam
      while (beamAcc[0] >= 1) {
        beamAcc[0] -= 1;
        const sDist = len * ht(), a = ht() * 6.283, ca = Math.cos(a), sa = Math.sin(a);
        beamV.set(beamR.x * ca + beamU.x * sa, beamR.y * ca + beamU.y * sa, beamR.z * ca + beamU.z * sa);
        const out = Ze(10, 34) * sc * 0.6, along = Ze(-6, 14);
        tintedSpark(o.yellow, origin.x + beamFwd.x * sDist + beamV.x * 0.5 * sc, origin.y + beamFwd.y * sDist + beamV.y * 0.5 * sc,
          origin.z + beamFwd.z * sDist + beamV.z * 0.5 * sc,
          beamV.x * out + beamFwd.x * along, beamV.y * out + beamFwd.y * along + 1.5, beamV.z * out + beamFwd.z * along,
          Ze(0.18, 0.5), 0.07 * sc, 3.5, 4.6, 1.8, 7.4);
      }
      // (2) chấm sáng trôi dọc beam
      while (beamAcc[1] >= 1) {
        beamAcc[1] -= 1;
        const sDist = len * ht(), a = ht() * 6.283;
        const id = c.emit(origin.x + beamFwd.x * sDist + (beamR.x * Math.cos(a) + beamU.x * Math.sin(a)) * 0.9 * sc,
          origin.y + beamFwd.y * sDist + (beamR.y * Math.cos(a) + beamU.y * Math.sin(a)) * 0.9 * sc,
          origin.z + beamFwd.z * sDist + (beamR.z * Math.cos(a) + beamU.z * Math.sin(a)) * 0.9 * sc,
          beamFwd.x * 18, beamFwd.y * 18, beamFwd.z * 18, Ze(0.12, 0.26), 1.7 * sc, 0.5 * sc);
        if (id >= 0) {
          c.frame[id] = V1; c.ramp[id] = 4; c.r[id] = o.yellow ? 3.2 : 1.5; c.g[id] = o.yellow ? 1.5 : .45; c.b[id] = o.yellow ? .2 : 3.2;
          c.drag[id] = 0.5; c.fin[id] = 0.1; c.fout[id] = 0.5;
        }
      }
      // (2b) thân plasma dạng thể tích: cụm lobe flipbook chảy dọc beam (cùng kỹ thuật lớp lửa của flameJet),
      //      tàn điện bay chậm, khói ion hoá mờ và lưỡi plasma phụt ra từ miệng
      beamAcc[6] += dt * 95; beamAcc[7] += dt * 26; beamAcc[8] += dt * 9; beamAcc[10] += dt * 70;
      while (beamAcc[6] >= 1) {
        beamAcc[6] -= 1;
        const sDist = len * Math.pow(ht(), 1.25), a = ht() * 6.283, ca = Math.cos(a), sa = Math.sin(a), core = ht() < 0.4;
        beamV.set(beamR.x * ca + beamU.x * sa, beamR.y * ca + beamU.y * sa, beamR.z * ca + beamU.z * sa);
        const off = (core ? 0.12 : 0.3) * sc * ht(), out = Ze(0.2, 1.2), fw = Ze(14, 32);
        tintedLobe(o.yellow, origin.x + beamFwd.x * sDist + beamV.x * off, origin.y + beamFwd.y * sDist + beamV.y * off, origin.z + beamFwd.z * sDist + beamV.z * off,
          beamV.x * out + beamFwd.x * fw, beamV.y * out + beamFwd.y * fw, beamV.z * out + beamFwd.z * fw,
          core ? Ze(0.12, 0.22) : Ze(0.18, 0.32), (core ? 0.5 : 0.65) * sc, (core ? 1.0 : 1.5) * sc,
          core ? 6 : 3.0, core ? 2.4 : 0.7, core ? 8 : 5.2, 0.3, shade);
      }
      while (beamAcc[7] >= 1) {                                   // tàn điện trôi chậm quanh beam
        beamAcc[7] -= 1;
        const sDist = len * ht(), a = ht() * 6.283, ca = Math.cos(a), sa = Math.sin(a), rr = Ze(0.8, 2.4) * sc, sp = Ze(1, 4);
        const id = c.emit(origin.x + beamFwd.x * sDist + (beamR.x * ca + beamU.x * sa) * rr,
          origin.y + beamFwd.y * sDist + (beamR.y * ca + beamU.y * sa) * rr,
          origin.z + beamFwd.z * sDist + (beamR.z * ca + beamU.z * sa) * rr,
          (beamR.x * ca + beamU.x * sa) * sp + beamFwd.x * Ze(0, 6), (beamR.y * ca + beamU.y * sa) * sp + beamFwd.y * Ze(0, 6), (beamR.z * ca + beamU.z * sa) * sp + beamFwd.z * Ze(0, 6),
          Ze(1.1, 2.4), 0.09 * sc, 0.03 * sc);
        if (id >= 0) {
          c.frame[id] = oo; c.ramp[id] = 3; c.r[id] = o.yellow ? 10 : 7; c.g[id] = o.yellow ? 6 : 1.4; c.b[id] = o.yellow ? .7 : 10;
          c.drag[id] = 0.8; c.grav[id] = -0.6; c.turb[id] = 4; c.wind[id] = 1; c.fout[id] = 0.5;
        }
      }
      while (beamAcc[8] >= 1) {                                   // khói ion hoá mờ ở nửa sau beam
        beamAcc[8] -= 1;
        const d = len * Ze(0.3, 1), g = Ze(0.04, 0.08);
        ro(beamFwd, 0.5, beamV);
        const id = _(origin.x + beamFwd.x * d, origin.y + beamFwd.y * d, origin.z + beamFwd.z * d,
          beamFwd.x * 3 + (ht() - 0.5), beamFwd.y * 3 + Ze(0.3, 1.2), beamFwd.z * 3 + (ht() - 0.5),
          Ze(1.4, 2.2), 1.0 * sc, Ze(3, 4.6) * sc, g * 1.1, g * 0.8, g * 1.4, 0.32, shade, 1.1, 0.9, 1, -1);
        if (id >= 0) { l.fin[id] = 0.2; l.turb[id] = 1; }
      }
      while (beamAcc[10] >= 1) {                                  // lưỡi plasma phụt ra từ miệng
        beamAcc[10] -= 1;
        ro(beamFwd, 0.5, beamV);
        const sp = Ze(10, 24);
        tintedLobe(o.yellow, origin.x + beamFwd.x * 0.3, origin.y + beamFwd.y * 0.3, origin.z + beamFwd.z * 0.3,
          beamV.x * sp, beamV.y * sp, beamV.z * sp, Ze(0.18, 0.32), 1.1 * sc, 2.6 * sc, 6, 2.2, 8, 0.2, shade);
      }
      // (3) flare ở miệng
      w(origin.x + beamFwd.x * 0.4, origin.y + beamFwd.y * 0.4, origin.z + beamFwd.z * 0.4,
        0.07, 2.6 * sc, 4.2 * sc, (o.yellow ? 9 : 5.8) * flick, (o.yellow ? 5.8 : 2.2) * flick, (o.yellow ? .7 : 9) * flick, oo);
      // (4) đèn động: một ở giữa beam, một ở điểm chạm
      const pool = y();
      for (let k = 0; k < 2; k++) {
        if (k === 1 && !o.hit) continue;
        if (!beamLights[k]) beamLights[k] = pool && pool.acquire ? pool.acquire() : null;
        const bl = beamLights[k];
        if (!bl) continue;
        const L = bl.light;
        if (o.yellow) L.color.setRGB(1, .69, .09);
        else L.color.setRGB(0.62 + 0.1 * Math.sin(beamT * 41 + k), 0.28 + 0.1 * Math.sin(beamT * 37 + k * 2), 1);
        if (k === 0) {
          const d = Math.min(len * 0.45, 16);
          L.position.set(origin.x + beamFwd.x * d, origin.y + beamFwd.y * d, origin.z + beamFwd.z * d);
          L.distance = 46; L.intensity = 260 * flick;
        } else {
          L.position.set(o.hit.x, o.hit.y + 0.6, o.hit.z);
          L.distance = 34; L.intensity = 380 * (0.75 + 0.25 * Math.sin(beamT * 53));
        }
      }
      // (5) chỗ chạm
      if (o.hit) {
        beamAcc[9] += dt * 7;
        beamHit.copy(o.hit);
        if (o.normal && o.normal.isVector3) beamN.copy(o.normal); else beamN.set(0, 1, 0);
        beamAcc[3] += dt * 190; beamAcc[4] += dt * 26; beamAcc[5] += dt * 9;
        while (beamAcc[3] >= 1) {                                   // tia lửa văng
          beamAcc[3] -= 1;
          ro(beamN, 1.15, beamP);
          const sp = Ze(7, 30) * sc * 0.65;
          tintedSpark(o.yellow, beamHit.x + beamN.x * 0.3, beamHit.y + beamN.y * 0.3, beamHit.z + beamN.z * 0.3,
            beamP.x * sp, beamP.y * sp + 2, beamP.z * sp, Ze(0.35, 0.95), 0.08 * sc, 9.81, 5.4, 2, 7.6);
        }
        while (beamAcc[4] >= 1) {                                   // cầu sáng nổ tại điểm chạm
          beamAcc[4] -= 1;
          ro(beamN, 0.9, beamP);
          const sp = Ze(1, 5);
          tintedLobe(o.yellow, beamHit.x + beamN.x * 0.4, beamHit.y + beamN.y * 0.4, beamHit.z + beamN.z * 0.4,
            beamP.x * sp, beamP.y * sp + 1, beamP.z * sp, Ze(0.35, 0.7), 1.4 * sc, 3.6 * sc,
            ht() < 0.4 ? 5.2 : 2.4, ht() < 0.4 ? 2.2 : 0.8, ht() < 0.4 ? 9 : 5.2, 1.6, shade);
        }
        while (beamAcc[5] >= 1) {                                   // khói đen cháy xém bốc lên
          beamAcc[5] -= 1;
          const g = Ze(0.04, 0.08);
          _(beamHit.x + beamN.x * 0.5, beamHit.y + beamN.y * 0.5, beamHit.z + beamN.z * 0.5,
            (ht() - 0.5) * 3, Ze(2, 5), (ht() - 0.5) * 3, Ze(1.6, 2.6), 1.2 * sc, Ze(3.6, 5.4) * sc, g, g * 0.95, g * 0.9, 0.5, shade, 1.1, 0.9, 1, -1);
        }
        while (beamAcc[9] >= 1) {                                   // sóng bụi toả ra theo mặt đất
          beamAcc[9] -= 1;
          for (let q = 0; q < 6; q++) {
            ro(beamN, 3, beamP);
            const sp = Ze(6, 14), g = Ze(0.1, 0.14);
            _(beamHit.x + beamN.x * 0.3, beamHit.y + beamN.y * 0.3, beamHit.z + beamN.z * 0.3,
              beamP.x * sp, beamP.y * sp * 0.4 + 0.8, beamP.z * sp, Ze(1, 1.8), 0.9 * sc, Ze(3, 5) * sc, g * 1.1, g, g * 0.95, 0.45, shade, 1.4, 0.9, 1, -1);
          }
        }
        if ((beamScorch -= dt) <= 0) { beamScorch = 0.22; p.add(beamHit, beamN, "scorch", 4.4); }
      }
    }
    function beamCharge(origin, pr, o = {}) {
      const dt = Math.min(o.dt || 1 / 60, 0.1), r = o.radius || 1;
      beamIdle = 0;
      beamT += dt;
      const hz = hazeState();
      if (hz) { hz.ampT = 0.25 + 0.6 * pr; hz.a.copy(origin); hz.b.copy(origin); hz.width = r * 1.8 + 0.6; }
      const shade = m(origin, null), flick = 0.85 + 0.15 * Math.sin(beamT * 67);
      beamAcc[11] += dt * (14 + 70 * pr); beamAcc[12] += dt * (6 + 60 * pr);
      while (beamAcc[11] >= 1) {                                  // cụm plasma xoáy quanh cầu
        beamAcc[11] -= 1;
        beamP.set(ht() - 0.5, ht() - 0.5, ht() - 0.5).normalize();
        const sp = Ze(0.5, 3);
        tintedLobe(o.yellow, origin.x + beamP.x * r * 0.8, origin.y + beamP.y * r * 0.8, origin.z + beamP.z * r * 0.8,
          beamP.x * sp, beamP.y * sp, beamP.z * sp, Ze(0.25, 0.5), (0.5 * r + 0.2), (1.1 + 1.2 * pr) * r,
          ht() < 0.4 ? 6 : 3.4, ht() < 0.4 ? 2.2 : 0.32, ht() < 0.4 ? 8 : 5.6, 0, shade);
      }
      while (beamAcc[12] >= 1) {                                  // tia lửa điện bắn ra từ cầu
        beamAcc[12] -= 1;
        beamP.set(ht() - 0.5, ht() - 0.5, ht() - 0.5).normalize();
        const sp = Ze(6, 18) * (0.4 + pr);
        tintedSpark(o.yellow, origin.x + beamP.x * r, origin.y + beamP.y * r, origin.z + beamP.z * r,
          beamP.x * sp, beamP.y * sp, beamP.z * sp, Ze(0.15, 0.4), 0.06, 2, 3.5, 0.9, 7);
      }
      if (!beamLights[0]) { const pool = y(); beamLights[0] = pool && pool.acquire ? pool.acquire() : null; }
      const bl = beamLights[0];
      if (bl) {
        const L = bl.light;
        if (o.yellow) L.color.setRGB(1, .69, .09);
        else L.color.setRGB(0.6 + 0.1 * Math.sin(beamT * 41), 0.25 + 0.1 * Math.sin(beamT * 37), 1);
        L.position.set(origin.x, origin.y, origin.z);
        L.distance = 10 + 22 * pr; L.intensity = (30 + 240 * pr) * flick;
      }
    }
    // ===== SPINO FIRE BREATH =====
    // Hơi thở lửa của Spino. Thân lửa (shader) + quả cầu lửa + thảm lửa do AJ-spino-beam.js vẽ; ở đây phát phần THỂ TÍCH và VẬT LÝ:
    //  fireBreath: mỗi frame khi đang phun — lobe lửa flipbook chảy dọc thân (nóng/trắng ở miệng -> cam -> đỏ sẫm ở đuôi, bốc lên theo độ nguội),
    //              glow additive cho bloom, lõi trắng nóng, tàn lửa + tia lửa, khói đen ở đuôi/rìa, khói miệng, heat haze, 3 đèn động nhấp nháy,
    //              và fireSplash ở điểm chạm.
    //  fireSplash: lửa tràn mặt đất + cầu lửa cuộn bốc lên + tia lửa + khói đen + bụi xung kích + vết cháy + đám cháy lưu lại.
    //  fireBurst:  một phát nổ lửa lúc bắt đầu phun.   fireCharge: giai đoạn nạp (lửa bị hút vào miệng, than hồng, khói rỉ ra từ hàm).
    // Phát hạt theo kiểu làm tròn ngẫu nhiên (sfCount) nên gọi nhiều lần/frame (quạt roar) vẫn đúng mật độ.
    const sfFwd = new W(), sfU = new W(), sfR = new W(), sfV = new W(), sfP = new W(), sfQ = new W(), sfHit = new W(), sfN = new W(), sfLights = [null, null, null];
    const sfC = [0, 0, 0];
    let sfPur = false;   // true = lửa/plasma TÍM (beam tím); các hàm công khai đặt cờ này theo o.purple, màu lửa được đổi bằng sfT
    const sfT = [0, 0, 0];
    function sfTint(cr, cg, cb) {   // đổi màu lửa (đỏ-cam) sang tím điện; lửa thường trả nguyên
      if (!sfPur) { sfT[0] = cr; sfT[1] = cg; sfT[2] = cb; } else { sfT[0] = cr * 0.6; sfT[1] = cg * 0.28 + 0.1; sfT[2] = cr * 0.9 + 0.2; }
      return sfT;
    }
    let sfIdle = 9, sfTime = 0, sfScorch = -1e9, sfGround = -1e9;   // sfScorch/sfGround: mốc thời gian (ms) lần cuối đặt vết cháy / đám cháy
    const sfCount = (x) => { const n = Math.floor(x); return n + (ht() < x - n ? 1 : 0); };
    function sfBasis(dir) {
      sfU.set(0, 1, 0);
      if (Math.abs(dir.y) > 0.95) sfU.set(1, 0, 0);
      sfR.crossVectors(dir, sfU).normalize();
      sfU.crossVectors(sfR, dir).normalize();
    }
    // màu lobe theo vị trí dọc thân (f = 0 ở miệng .. 1 ở đuôi): trắng-vàng -> cam -> đỏ cam
    function sfColor(f, core) {
      const t = Math.min(1, f * 1.5);
      sfC[0] = 9 - 2.8 * t;
      sfC[1] = (core ? 6.6 : 4.4) - (core ? 3.8 : 3.1) * t;
      sfC[2] = (core ? 2.8 : 0.95) - (core ? 2.3 : 0.75) * t;
    }
    function sfLobe(x, y, z, vx, vy, vz, life, s0, s1, cr, cg, cb, rise, shade, drag) {
      const id = l.emit(x, y, z, vx, vy, vz, life, s0, s1);
      if (id < 0) return -1;
      const k = Ze(0.85, 1.15), tc = sfTint(cr, cg, cb);
      l.frame[id] = ht() < 0.2 ? 7 : (ht() * 6) | 0;
      l.ramp[id] = sfPur ? 4 : 2;
      l.r[id] = tc[0] * k; l.g[id] = tc[1] * k; l.b[id] = tc[2] * k;
      l.a[id] = 0.95; l.shade[id] = 2 + shade;
      l.drag[id] = drag; l.grav[id] = -rise; l.wind[id] = 0.5; l.turb[id] = 2.2;
      l.rot[id] = ht() * 6.283; l.rotv[id] = (ht() - 0.5) * 3.4;
      l.sk[id] = 2; l.fin[id] = 0.06; l.fout[id] = 0.55;
      return id;
    }
    function sfGlow(x, y, z, vx, vy, vz, life, s0, s1, cr, cg, cb, drag) {
      const id = c.emit(x, y, z, vx, vy, vz, life, s0, s1);
      if (id < 0) return -1;
      const tc = sfTint(cr, cg, cb);
      c.frame[id] = V1; c.ramp[id] = sfPur ? 4 : 2;
      c.r[id] = tc[0]; c.g[id] = tc[1]; c.b[id] = tc[2];
      c.drag[id] = drag; c.rot[id] = ht() * 6.283; c.rotv[id] = (ht() - 0.5) * 3;
      c.fin[id] = 0.1; c.fout[id] = 0.45; c.wind[id] = 1; c.turb[id] = 1.5;
      return id;
    }
    function sfEmber(x, y, z, vx, vy, vz, life, size, boost) {
      const id = c.emit(x, y, z, vx, vy, vz, life, size, size * 0.3);
      if (id < 0) return -1;
      const tc = sfTint(10 * boost, 4.2 * boost, 1 * boost);
      c.frame[id] = oo; c.ramp[id] = 3;
      c.r[id] = tc[0]; c.g[id] = tc[1]; c.b[id] = tc[2];
      c.drag[id] = 0.8; c.grav[id] = -0.6; c.turb[id] = 4; c.wind[id] = 1; c.fout[id] = 0.5;
      return id;
    }
    function sfSpark(x, y, z, vx, vy, vz, life, size, grav, cr, cg, cb) {
      const tc = sfTint(cr, cg, cb);
      return beamSpark(x, y, z, vx, vy, vz, life, size, grav, tc[0], tc[1], tc[2]);
    }
    function sfFlare(x, y, z, life, s0, s1, cr, cg, cb) {
      const tc = sfTint(cr, cg, cb);
      return w(x, y, z, life, s0, s1, tc[0], tc[1], tc[2], oo);
    }
    function sfSmoke(x, y, z, vx, vy, vz, life, s0, s1, dark, alpha, rise, shade) {
      const id = sfPur ? _(x, y, z, vx, vy, vz, life, s0, s1, dark * 1.1, dark * 0.8, dark * 1.4, alpha, shade, 1.1, rise, 1, -1)
        : _(x, y, z, vx, vy, vz, life, s0, s1, dark, dark * 0.95, dark * 0.9, alpha, shade, 1.1, rise, 1, -1);
      if (id >= 0) { l.fin[id] = 0.2; l.turb[id] = 1; }
      return id;
    }
    function sfLight(k, px, py, pz, hot, flick, dist, inten) {
      const pool = y();
      if (!sfLights[k]) sfLights[k] = pool && pool.acquire ? pool.acquire() : null;
      const slot = sfLights[k];
      if (!slot) return;
      const L = slot.light;
      if (sfPur) L.color.setRGB(0.58 + 0.1 * Math.sin(sfTime * 41 + k), 0.24 + 0.1 * Math.sin(sfTime * 37 + k * 2), 1);
      else if (hot) L.color.setRGB(1, 0.66 + 0.06 * Math.sin(sfTime * 43 + k), 0.2);
      else L.color.setRGB(1, 0.4 + 0.1 * Math.sin(sfTime * 47 + k * 2), 0.1);
      L.position.set(px, py, pz);
      L.distance = dist; L.intensity = inten * flick;
    }

    // ---- fireSplash: chỗ lửa đập xuống ----
    function fireSplash(pos, nrm, o = {}) {
      const dt = Math.min(o.dt || 1 / 60, 0.1), sc = o.scale || 1, sq = Math.sqrt(sc);
      sfPur = !!o.purple;
      sfHit.copy(pos);
      if (nrm && nrm.isVector3) sfN.copy(nrm); else sfN.set(0, 1, 0);
      const shade = m(sfHit, null);
      // (1) lửa tràn theo mặt đất
      for (let k = sfCount(dt * 130 * sc); k > 0; k--) {
        ro(sfN, 3.2, sfP);
        const sp = Ze(6, 15) * sq;
        const core = ht() < 0.35;
        sfLobe(sfHit.x + sfN.x * 0.35, sfHit.y + sfN.y * 0.35, sfHit.z + sfN.z * 0.35,
          sfP.x * sp, sfP.y * sp * 0.5 + 0.6, sfP.z * sp, Ze(0.45, 0.85), (core ? 0.8 : 1.1) * sc, (core ? 2.2 : 3.4) * sc,
          core ? 9 : 7.2, core ? 5.6 : 3.2, core ? 2 : 0.6, 1.0, shade, 1.5);
      }
      // (2) cầu lửa cuộn bốc lên
      for (let k = sfCount(dt * 42 * sc); k > 0; k--) {
        ro(sfN, 0.5, sfP);
        const sp = Ze(3, 10) * sq, core = ht() < 0.4;
        sfLobe(sfHit.x + sfN.x * 0.4, sfHit.y + sfN.y * 0.4, sfHit.z + sfN.z * 0.4,
          sfP.x * sp, sfP.y * sp, sfP.z * sp, Ze(0.6, 1.1), 1.8 * sc, Ze(4.2, 5.8) * sc,
          core ? 9 : 7, core ? 5.4 : 2.8, core ? 1.6 : 0.5, 2.4, shade, 1.4);
      }
      // (3) glow additive lớn cho bloom
      for (let k = sfCount(dt * 16 * sc); k > 0; k--) {
        ro(sfN, 0.8, sfP);
        const sp = Ze(1, 5) * sq;
        sfGlow(sfHit.x + sfN.x * 0.6, sfHit.y + sfN.y * 0.6, sfHit.z + sfN.z * 0.6, sfP.x * sp, sfP.y * sp, sfP.z * sp,
          Ze(0.25, 0.5), 3.4 * sc, 8 * sc, 2.8, 1.2, 0.25, 1.6);
      }
      // (4) tia lửa + (5) tàn lửa bốc lên
      for (let k = sfCount(dt * 110 * sc); k > 0; k--) {
        ro(sfN, 1.15, sfP);
        const sp = Ze(8, 32) * Math.pow(sc, 0.6);
        sfSpark(sfHit.x + sfN.x * 0.3, sfHit.y + sfN.y * 0.3, sfHit.z + sfN.z * 0.3, sfP.x * sp, sfP.y * sp + 2, sfP.z * sp,
          Ze(0.4, 1.1), 0.09 * sc, 9.81, 8, 4, 0.9);
      }
      for (let k = sfCount(dt * 30 * sc); k > 0; k--) {
        ro(sfN, 1.3, sfP);
        const sp = Ze(1, 5);
        sfEmber(sfHit.x + sfN.x * 0.4, sfHit.y + sfN.y * 0.4, sfHit.z + sfN.z * 0.4, sfP.x * sp, sfP.y * sp + 2, sfP.z * sp, Ze(1.1, 2.4), 0.1 * sc, 1);
      }
      // (6) khói đen bốc thành cột
      for (let k = sfCount(dt * 11 * sc); k > 0; k--) {
        const g = Ze(0.035, 0.07);
        sfSmoke(sfHit.x + sfN.x * 0.6, sfHit.y + sfN.y * 0.6, sfHit.z + sfN.z * 0.6, (ht() - 0.5) * 3, Ze(3, 7), (ht() - 0.5) * 3,
          Ze(1.8, 3), 1.8 * sc, Ze(5, 8) * sc, g, 0.6, 2.2, shade);
      }
      // (7) bụi xung kích toả theo mặt đất
      for (let k = sfCount(dt * 6 * sc); k > 0; k--) {
        for (let q = 0; q < 5; q++) {
          ro(sfN, 3, sfP);
          const sp = Ze(5, 12) * sq, g = Ze(0.1, 0.14);
          _(sfHit.x + sfN.x * 0.3, sfHit.y + sfN.y * 0.3, sfHit.z + sfN.z * 0.3, sfP.x * sp, sfP.y * sp * 0.4 + 0.8, sfP.z * sp,
            Ze(1, 1.8), 0.9 * sc, Ze(3, 5) * sc, g * 1.1, g, g * 0.95, 0.45, shade, 1.4, 0.9, 1, -1);
        }
      }
      // (8) vết cháy + đám cháy lưu lại trên mặt đất
      const now = performance.now();
      if (o.scorch !== false && now - sfScorch > 250) { sfScorch = now; p.add(sfHit, sfN, "scorch", 5.6 * sc); }
      if (o.ground !== false && now - sfGround > 900) { sfGround = now; X(sfHit.x, sfHit.y, sfHit.z, "fire", 4.5, 2.8 * sc, shade); }
    }

    // ---- fireBreath: gọi MỖI FRAME khi đang phun ----
    // o: { dt, length, front (độ dài đầu lửa đã lao tới), scale, spread, purple, hit (Vector3), normal, lite, ground, scorch }
    function fireBreath(origin, dir, o = {}) {
      const dt = Math.min(o.dt || 1 / 60, 0.1), len = Math.max(1, o.length || 20), front = Math.max(1, Math.min(len, o.front == null ? len : o.front));
      const gk = o.grow == null ? 1 : o.grow;   // 0..1: lửa đang bùng dần (ít hạt, hẹp hơn lúc mới phun)
      const sc = o.scale || 1, spread = (o.spread || 1) * sc * (0.6 + 0.4 * gk), lite = !!o.lite, dens = (lite ? 0.55 : 1) * (0.2 + 0.8 * gk);
      sfPur = !!o.purple;
      sfFwd.copy(dir).normalize();
      sfBasis(sfFwd);
      sfIdle = 0;
      sfTime += dt;
      const shade = m(origin, null), flick = 0.85 + 0.15 * Math.sin(sfTime * 71 + 1.3) + 0.06 * Math.sin(sfTime * 29);
      const rad = (s) => (0.28 + 0.1 * s) * spread;                          // bán kính thân lửa tại khoảng cách s
      // (1) lobe lửa chảy dọc thân
      for (let k = sfCount(dt * (110 + 6 * front) * dens); k > 0; k--) {
        const s = front * Math.pow(ht(), 1.2), f = s / len, r = rad(s), core = ht() < 0.38;
        const ang = ht() * 6.283, ca = Math.cos(ang), sa = Math.sin(ang);
        sfV.set(sfR.x * ca + sfU.x * sa, sfR.y * ca + sfU.y * sa, sfR.z * ca + sfU.z * sa);
        const off = r * (core ? 0.18 : 0.7) * Math.sqrt(ht()), out = Ze(0.2, 1.4) * (1 + s * 0.05), sp = Ze(15, 32) * (core ? 1.15 : 1);
        sfColor(f, core);
        sfLobe(origin.x + sfFwd.x * s + sfV.x * off, origin.y + sfFwd.y * s + sfV.y * off, origin.z + sfFwd.z * s + sfV.z * off,
          sfV.x * out + sfFwd.x * sp, sfV.y * out + sfFwd.y * sp, sfV.z * out + sfFwd.z * sp,
          core ? Ze(0.22, 0.38) : Ze(0.4, 0.75), (core ? 0.5 : 0.7) * sc + r * 0.55, (core ? 1.1 : 1.6) * sc + r * 1.25,
          sfC[0], sfC[1], sfC[2], 0.6 + 2.2 * f, shade, core ? 1.2 : 1.6);
      }
      // (2) glow additive (bloom)
      for (let k = sfCount(dt * (36 + 2 * front) * dens); k > 0; k--) {
        const s = front * Math.pow(ht(), 1.1), f = s / len, r = rad(s), ang = ht() * 6.283, ca = Math.cos(ang), sa = Math.sin(ang), off = r * 0.5 * ht(), sp = Ze(14, 26), fk = 1 - 0.5 * f;
        sfGlow(origin.x + sfFwd.x * s + (sfR.x * ca + sfU.x * sa) * off, origin.y + sfFwd.y * s + (sfR.y * ca + sfU.y * sa) * off, origin.z + sfFwd.z * s + (sfR.z * ca + sfU.z * sa) * off,
          sfFwd.x * sp, sfFwd.y * sp, sfFwd.z * sp, Ze(0.2, 0.4), 0.9 * sc + r * 0.7, 2 * sc + r * 1.6,
          2.8 * fk, 1.2 * fk, 0.25 * fk, 1.4);
      }
      // (3) lõi trắng nóng sát miệng
      if (!lite) for (let k = sfCount(dt * 60); k > 0; k--) {
        const s = Math.min(front, 14) * Math.pow(ht(), 1.5), ang = ht() * 6.283, off = 0.12 * sc * ht(), sp = Ze(30, 45);
        sfGlow(origin.x + sfFwd.x * s + (sfR.x * Math.cos(ang) + sfU.x * Math.sin(ang)) * off, origin.y + sfFwd.y * s + (sfR.y * Math.cos(ang) + sfU.y * Math.sin(ang)) * off,
          origin.z + sfFwd.z * s + (sfR.z * Math.cos(ang) + sfU.z * Math.sin(ang)) * off, sfFwd.x * sp, sfFwd.y * sp, sfFwd.z * sp,
          Ze(0.1, 0.2), 0.5 * sc, 1.2 * sc, 6, 4.6, 2.2, 0.5);
      }
      // (4) tàn lửa + tia lửa văng ra khỏi thân
      for (let k = sfCount(dt * (40 + 1.5 * front) * dens); k > 0; k--) {
        const s = front * ht(), r = rad(s), ang = ht() * 6.283, ca = Math.cos(ang), sa = Math.sin(ang), out = Ze(2, 9), sp = Ze(8, 30);
        sfV.set(sfR.x * ca + sfU.x * sa, sfR.y * ca + sfU.y * sa, sfR.z * ca + sfU.z * sa);
        sfEmber(origin.x + sfFwd.x * s + sfV.x * r * 0.5, origin.y + sfFwd.y * s + sfV.y * r * 0.5, origin.z + sfFwd.z * s + sfV.z * r * 0.5,
          sfV.x * out + sfFwd.x * sp, sfV.y * out + sfFwd.y * sp, sfV.z * out + sfFwd.z * sp, Ze(1.1, 2.4), 0.09 * sc, 1);
      }
      for (let k = sfCount(dt * 55 * dens); k > 0; k--) {
        const s = front * ht(), r = rad(s), ang = ht() * 6.283, ca = Math.cos(ang), sa = Math.sin(ang), out = Ze(6, 20) * sc, sp = Ze(-4, 16);
        sfV.set(sfR.x * ca + sfU.x * sa, sfR.y * ca + sfU.y * sa, sfR.z * ca + sfU.z * sa);
        sfSpark(origin.x + sfFwd.x * s + sfV.x * r * 0.6, origin.y + sfFwd.y * s + sfV.y * r * 0.6, origin.z + sfFwd.z * s + sfV.z * r * 0.6,
          sfV.x * out + sfFwd.x * sp, sfV.y * out + sfFwd.y * sp + 1.5, sfV.z * out + sfFwd.z * sp, Ze(0.25, 0.7), 0.08 * sc, 4, 8, 4, 0.8);
      }
      // (5) khói đen ở nửa sau thân và đuôi (lửa thật luôn có muội)
      for (let k = sfCount(dt * (10 + 0.7 * front) * dens); k > 0; k--) {
        const s = front * Ze(0.35, 1), r = rad(s), ang = ht() * 6.283, ca = Math.cos(ang), sa = Math.sin(ang), g = Ze(0.035, 0.07), off = r * Ze(0.5, 1.1);
        sfSmoke(origin.x + sfFwd.x * s + (sfR.x * ca + sfU.x * sa) * off, origin.y + sfFwd.y * s + (sfR.y * ca + sfU.y * sa) * off, origin.z + sfFwd.z * s + (sfR.z * ca + sfU.z * sa) * off,
          sfFwd.x * Ze(5, 12) + (ht() - 0.5), sfFwd.y * Ze(5, 12) + Ze(0.8, 2), sfFwd.z * Ze(5, 12) + (ht() - 0.5),
          Ze(1.6, 2.8), 1.2 * sc + r * 0.5, Ze(3.5, 5.5) * sc + r * 2, g, 0.5, 0.9, shade);
      }
      if (lite) return;
      // (6) miệng: flare + khói rỉ ra từ hàm
      sfFlare(origin.x + sfFwd.x * 0.4, origin.y + sfFwd.y * 0.4, origin.z + sfFwd.z * 0.4, 0.07, 2.6 * sc, 4.4 * sc,
        9 * flick, 4.6 * flick, 1.1 * flick);
      for (let k = sfCount(dt * 8); k > 0; k--) {
        const g = Ze(0.035, 0.07);
        ro(sfFwd, 1.6, sfP);
        sfSmoke(origin.x, origin.y, origin.z, sfP.x * Ze(2, 6), sfP.y * Ze(2, 6) + Ze(0.5, 1.5), sfP.z * Ze(2, 6), Ze(1.2, 2), 0.7 * sc, Ze(2, 3.4) * sc, g, 0.5, 0.8, shade);
      }
      // (7) heat haze dọc thân
      const hz = hazeState();
      if (hz) { hz.ampT = 1; hz.a.copy(origin); hz.b.copy(origin).addScaledVector(sfFwd, front); hz.width = 2.2 * spread + 0.6; }
      // (8) 3 đèn động nhấp nháy: miệng / giữa thân / điểm chạm (o.light === 0: tắt hẳn, dùng cho lửa đỏ)
      if (o.light === 0) {
        for (let k = 0; k < 3; k++) if (sfLights[k]) { sfLights[k].release(); sfLights[k] = null; }
      } else {
        sfLight(0, origin.x + sfFwd.x * 3, origin.y + sfFwd.y * 3, origin.z + sfFwd.z * 3, true, flick * (0.3 + 0.7 * gk), 36, 300);
        const mid = Math.min(front * 0.5, 22);
        sfLight(1, origin.x + sfFwd.x * mid, origin.y + sfFwd.y * mid, origin.z + sfFwd.z * mid, false, flick * (0.3 + 0.7 * gk), 50, 330);
        if (o.hit) sfLight(2, o.hit.x, o.hit.y + 0.7, o.hit.z, false, 0.75 + 0.25 * Math.sin(sfTime * 53), 40, 520);
        else if (sfLights[2]) { sfLights[2].release(); sfLights[2] = null; }
      }
      // (9) chỗ chạm
      if (o.hit) fireSplash(o.hit, o.normal, { dt, scale: sc, ground: o.ground, scorch: o.scorch, purple: sfPur });
    }

    // ---- fireBurst: phát nổ lửa lúc bắt đầu phun ----
    function fireBurst(origin, dir, o = {}) {
      const sc = o.scale || 1, shade = m(origin, null);
      sfPur = !!o.purple;
      sfFwd.copy(dir).normalize();
      sfBasis(sfFwd);
      for (let k = 0; k < 36; k++) {
        ro(sfFwd, 0.55, sfP);
        const sp = Ze(22, 60);
        sfColor(0, true);
        sfLobe(origin.x + sfFwd.x * 0.5, origin.y + sfFwd.y * 0.5, origin.z + sfFwd.z * 0.5, sfP.x * sp, sfP.y * sp, sfP.z * sp,
          Ze(0.3, 0.6), 1.2 * sc, Ze(3.4, 4.6) * sc, sfC[0], sfC[1], sfC[2], 1.0, shade, 1.3);
      }
      for (let k = 0; k < 30; k++) {
        ro(sfFwd, 1.6, sfP);
        const sp = Ze(8, 26);
        sfLobe(origin.x, origin.y, origin.z, sfP.x * sp, sfP.y * sp, sfP.z * sp, Ze(0.35, 0.7), 1.2 * sc, Ze(3.8, 5.4) * sc, 7.4, 3.4, 0.7, 1.4, shade, 1.5);
      }
      for (let k = 0; k < 70; k++) {
        ro(sfFwd, 1.2, sfP);
        const sp = Ze(15, 55);
        sfSpark(origin.x, origin.y, origin.z, sfP.x * sp, sfP.y * sp + 1, sfP.z * sp, Ze(0.3, 0.9), 0.09 * sc, 5, 9, 4.4, 0.9);
      }
      for (let k = 0; k < 24; k++) {
        ro(sfFwd, 1.5, sfP);
        const sp = Ze(3, 14);
        sfEmber(origin.x, origin.y, origin.z, sfP.x * sp, sfP.y * sp, sfP.z * sp, Ze(1.2, 2.6), 0.1 * sc, 1);
      }
      for (let k = 0; k < 8; k++) {
        const g = Ze(0.035, 0.07);
        ro(sfFwd, 2.2, sfP);
        sfSmoke(origin.x, origin.y, origin.z, sfP.x * Ze(3, 9), sfP.y * Ze(3, 9) + 1, sfP.z * Ze(3, 9), Ze(1.6, 2.6), 1.2 * sc, Ze(4, 6) * sc, g, 0.55, 0.9, shade);
      }
      sfFlare(origin.x + sfFwd.x * 0.6, origin.y + sfFwd.y * 0.6, origin.z + sfFwd.z * 0.6, 0.2, 4 * sc, 13 * sc, 12, 6.5, 1.8);
      if (o.light !== 0) b(origin, sfPur ? 0xa468ff : 0xff8a30, 1800, 90, 0.12);
    }

    // ---- fireCharge: nạp lửa (gọi mỗi frame, pr 0..1) ----
    function fireCharge(origin, pr, o = {}) {
      const dt = Math.min(o.dt || 1 / 60, 0.1), r = o.radius || 1;
      sfPur = !!o.purple;
      sfIdle = 0;
      sfTime += dt;
      if (o.aim && o.aim.isVector3) sfFwd.copy(o.aim).normalize(); else sfFwd.set(1, 0, 0);
      const hz = hazeState();
      if (hz) { hz.ampT = 0.2 + 0.55 * pr; hz.a.copy(origin); hz.b.copy(origin); hz.width = r * 1.8 + 0.8; }
      const shade = m(origin, null), flick = 0.85 + 0.15 * Math.sin(sfTime * 61);
      // lửa bị hút xoáy vào miệng
      for (let k = sfCount(dt * (18 + 140 * pr)); k > 0; k--) {
        sfV.set(ht() - 0.5, ht() - 0.5, ht() - 0.5).normalize();
        const R = Ze(2.2, 3.5 + 3.5 * pr), sp = Ze(7, 16);
        sfQ.crossVectors(sfV, sfFwd);
        const sw = Ze(3, 9);
        sfLobe(origin.x + sfV.x * R, origin.y + sfV.y * R, origin.z + sfV.z * R,
          -sfV.x * sp + sfQ.x * sw, -sfV.y * sp + sfQ.y * sw, -sfV.z * sp + sfQ.z * sw,
          Ze(0.18, 0.35), 0.45 + 0.3 * pr, 0.12, 8, 3.6, 0.8, 0, shade, 1.0);
      }
      // tàn lửa nhỏ bắn ra từ than hồng
      for (let k = sfCount(dt * (6 + 60 * pr)); k > 0; k--) {
        sfV.set(ht() - 0.5, ht() - 0.5, ht() - 0.5).normalize();
        const sp = Ze(5, 16) * (0.4 + pr);
        sfSpark(origin.x + sfV.x * r, origin.y + sfV.y * r, origin.z + sfV.z * r, sfV.x * sp, sfV.y * sp, sfV.z * sp, Ze(0.15, 0.4), 0.06, 2, 8, 3.6, 0.8);
      }
      // khói rỉ ra từ hàm
      for (let k = sfCount(dt * (6 + 22 * pr)); k > 0; k--) {
        const g = Ze(0.035, 0.07);
        sfV.set(ht() - 0.5, ht() * 0.4, ht() - 0.5);
        sfSmoke(origin.x + sfV.x * r, origin.y + sfV.y * r, origin.z + sfV.z * r, sfV.x * Ze(1, 3), Ze(1, 3), sfV.z * Ze(1, 3), Ze(1.2, 2.2), 0.5 + 0.4 * r, Ze(1.8, 3) + 0.8 * r, g, 0.5, 0.9, shade);
      }
      // than hồng bùng sáng ở miệng
      sfFlare(origin.x, origin.y, origin.z, 0.07, 0.8 * r + 0.3, 1.6 * r + 0.6, (3 + 6 * pr) * flick, (1.1 + 3.4 * pr) * flick, (0.2 + 0.8 * pr) * flick);
      if (o.light !== 0) sfLight(0, origin.x, origin.y, origin.z, pr > 0.6, flick, 10 + 24 * pr, 25 + 260 * pr);
    }

    // ===== M416 ICE FX =====
    // Sương băng = các hạt nước li ti lơ lửng: trắng ngả xanh, to, mờ, trôi chậm và CHÌM xuống (khí lạnh nặng hơn không khí).
    const ICE = {
      mist: [0.80, 0.93, 1.0],      // màu sương
      glow: 2.1,                    // nhân sáng (hạt lit bị ambient làm tối nên cần bù)
      flash: [0.28, 0.85, 1.0],     // màu lóe nòng
      shard: [4.5, 13, 18],         // màu mảnh băng (additive)
    };
    const iceV = new W(), iceR = new W(), iceU = new W(), iceP = new W(), iceQ = new W();
    function iceFrame(dir) {
      iceV.copy(dir);
      if (iceV.lengthSq() < 1e-6) iceV.set(0, 1, 0);
      iceV.normalize();
      iceU.set(0, 1, 0);
      if (Math.abs(iceV.y) > 0.95) iceU.set(1, 0, 0);
      iceR.crossVectors(iceV, iceU).normalize();
      iceU.crossVectors(iceR, iceV).normalize();
    }
    function mistPuff(x, y, z, vx, vy, vz, life, s0, s1, alpha, shade, sink, drag) {
      const k = Ze(0.92, 1.08) * ICE.glow;
      const id = _(x, y, z, vx, vy, vz, life, s0, s1,
        ICE.mist[0] * k, ICE.mist[1] * k, ICE.mist[2] * k, alpha, shade, drag, -sink, 0.3, -1);
      if (id >= 0) {
        l.turb[id] = 0.45; l.fin[id] = 0.14; l.fout[id] = 0.4; l.sk[id] = 1.7;
        l.rotv[id] = (ht() - 0.5) * 0.45;
      }
      return id;
    }
    function iceMist(origin, dir, o = {}) {
      const n = o.count || 3, size = o.size || 0.12, sp = o.speed === void 0 ? 1.6 : o.speed,
        spread = o.spread === void 0 ? 0.5 : o.spread, life = o.life || 1.4,
        alpha = o.alpha || 0.22, sink = o.sink === void 0 ? 0.25 : o.sink;
      iceFrame(dir);
      const shade = Math.max(0.6, m(origin, null));
      for (let k = 0; k < n; k++) {
        const a = ht() * 6.283, r = Math.sqrt(ht()) * spread, f = Ze(0.35, 1) * sp;
        const ca = Math.cos(a) * r, sa = Math.sin(a) * r;
        mistPuff(
          origin.x + iceV.x * Ze(0, 0.05) + (ht() - 0.5) * 0.03,
          origin.y + iceV.y * Ze(0, 0.05) + (ht() - 0.5) * 0.03,
          origin.z + iceV.z * Ze(0, 0.05) + (ht() - 0.5) * 0.03,
          (iceV.x + iceR.x * ca + iceU.x * sa) * f,
          (iceV.y + iceR.y * ca + iceU.y * sa) * f,
          (iceV.z + iceR.z * ca + iceU.z * sa) * f,
          life * Ze(0.75, 1.25), size * Ze(0.6, 1), size * Ze(3, 5), alpha * Ze(0.7, 1.1), shade, sink, 1.5);
      }
    }
    function iceShard(x, y, z, vx, vy, vz, life, size, boost) {
      const id = c.emit(x, y, z, vx, vy, vz, life, size, size * 0.4);
      if (id < 0) return -1;
      c.mode[id] = 1; c.frame[id] = _v; c.stretch[id] = 0.035; c.grav[id] = 7; c.drag[id] = 1.0;
      c.ramp[id] = 4; c.r[id] = ICE.shard[0] * boost; c.g[id] = ICE.shard[1] * boost; c.b[id] = ICE.shard[2] * boost;
      c.fout[id] = 0.5; c.flags[id] = Xc; c.sk[id] = 1;
      return id;
    }
    function iceGlint(x, y, z, life, size, boost) {
      const id = c.emit(x, y, z, 0, 0, 0, life, size, size * 0.3);
      if (id < 0) return -1;
      c.frame[id] = oo; c.r[id] = 5 * boost; c.g[id] = 15 * boost; c.b[id] = 20 * boost; c.ramp[id] = 4;
      c.fin[id] = 0.1; c.fout[id] = 0.5; c.rot[id] = ht() * 6.283; c.sk[id] = 1;
      return id;
    }
    function iceMuzzle(pos, dir, o = {}) {
      const ads = o.ads || 0, V = (o.scale || 1) * (1 - 0.5 * ads), f = ICE.flash;
      zt.copy(dir || Ei);
      if (zt.lengthSq() < 1e-6) zt.set(0, 0, -1);
      zt.normalize();
      const x = pos.x, y = pos.y, z = pos.z;
      w(x + zt.x * 0.07, y + zt.y * 0.07, z + zt.z * 0.07, 0.05, 0.22 * V, 0.34 * V, 22 * f[0], 22 * f[1], 22 * f[2], n0);
      w(x + zt.x * 0.04, y + zt.y * 0.04, z + zt.z * 0.04, 0.04, 0.10 * V, 0.16 * V, 20, 24, 26, oo);
      const R = c.emit(x + zt.x * 0.25 * V, y + zt.y * 0.25 * V, z + zt.z * 0.25 * V, -zt.x, -zt.y, -zt.z, 0.04, 0.07 * V, 0.09 * V);
      if (R >= 0) {
        c.mode[R] = 1; c.frame[R] = W1; c.stretch[R] = 0.7 * V;
        c.r[R] = 14 * f[0]; c.g[R] = 14 * f[1]; c.b[R] = 14 * f[2]; c.fout[R] = 0.3;
      }
      const ns = ads > 0.5 ? 2 : 4;
      for (let k = 0; k < ns; k++) {      // mảnh băng bắn ra khỏi nòng
        ro(zt, 0.35, iceP);
        const sp = Ze(5, 15);
        iceShard(x, y, z, iceP.x * sp, iceP.y * sp, iceP.z * sp, Ze(0.12, 0.3), 0.012, Ze(0.7, 1.1));
      }
      iceMist(pos, zt, {                  // luồng sương phụt ra theo hướng bắn
        count: ads > 0.5 ? 2 : 4, size: 0.09 * (1 - 0.3 * ads), speed: 3.2, spread: 0.6,
        life: 1.25, alpha: 0.26 * (1 - 0.5 * ads), sink: 0.22,
      });
    }
    function iceTrail(p0, p1) {           // đuôi sương mờ + lấp lánh dọc đường đạn
      iceQ.subVectors(p1, p0);
      const L = iceQ.length();
      if (L < 2.5) return;
      iceQ.multiplyScalar(1 / L);
      const len = Math.min(L, 18), shade = Math.max(0.6, m(p0, null));
      for (let k = 0; k < 3; k++) {
        const d = 1.4 + ((k + ht()) / 3) * (len - 1.4);
        mistPuff(p0.x + iceQ.x * d, p0.y + iceQ.y * d, p0.z + iceQ.z * d,
          iceQ.x * 0.4 + (ht() - 0.5) * 0.2, (ht() - 0.5) * 0.2, iceQ.z * 0.4 + (ht() - 0.5) * 0.2,
          Ze(0.7, 1.2), 0.05, Ze(0.28, 0.5), 0.10, shade, 0.1, 1.8);
      }
      if (ht() < 0.6) {
        const d = Ze(1.5, len);
        iceGlint(p0.x + iceQ.x * d, p0.y + iceQ.y * d, p0.z + iceQ.z * d, Ze(0.25, 0.5), Ze(0.03, 0.06), 1);
      }
    }
    // Gọi 1 lần cho mỗi viên: tia đạn cyan + lóe nòng + sương nòng + đuôi sương.
    function iceShot(origin, end, dir, o = {}) {
      G(origin, end, { color: o.tracer, coreColor: o.core, trail: false, intensity: 12, width: 0.02, speed: 300 });
      iceMuzzle(origin, dir, { ads: o.ads });
      iceTrail(origin, end);
    }
    // Điểm trúng: sương bung + lan sát mặt, mảnh băng văng theo hướng phản xạ, lấp lánh.
    function iceImpact(point, normal, dir, o = {}) {
      const sc = o.scale || 1;
      iceQ.copy(normal || Ei);
      if (iceQ.lengthSq() < 1e-6) iceQ.copy(Ei);
      iceQ.normalize();
      iceV.copy(dir && dir.lengthSq() > 1e-6 ? dir : iceQ).normalize();
      const d0 = iceV.dot(iceQ);
      iceV.addScaledVector(iceQ, -2 * d0).normalize();     // hướng phản xạ
      const px = point.x, py = point.y, pz = point.z, nx = iceQ.x, ny = iceQ.y, nz = iceQ.z;
      const shade = Math.max(0.6, m(point, iceQ));
      for (let k = 0; k < Math.round(5 * sc); k++) {
        ro(iceQ, 1.0, iceP);
        const sp = Ze(0.8, 3.2);
        mistPuff(px + nx * 0.12, py + ny * 0.12, pz + nz * 0.12, iceP.x * sp, iceP.y * sp + 0.3, iceP.z * sp,
          Ze(1.0, 1.8), 0.18 * sc, Ze(0.7, 1.2) * sc, 0.22, shade, 0.18, 1.4);
      }
      for (let k = 0; k < Math.round(4 * sc); k++) {       // sương lan sát mặt
        ro(iceQ, 3, iceP);
        iceP.addScaledVector(iceQ, -iceP.dot(iceQ));
        if (iceP.lengthSq() < 1e-4) continue;
        iceP.normalize();
        const sp = Ze(1.5, 4);
        mistPuff(px + nx * 0.06, py + ny * 0.06, pz + nz * 0.06, iceP.x * sp, iceP.y * sp, iceP.z * sp,
          Ze(1.2, 2.0), 0.15 * sc, Ze(0.8, 1.4) * sc, 0.18, shade, 0.1, 1.6);
      }
      for (let k = 0; k < Math.round(9 * sc); k++) {
        ro(iceV, 0.9, iceP);
        const sp = Ze(4, 13);
        iceShard(px + nx * 0.03, py + ny * 0.03, pz + nz * 0.03, iceP.x * sp, iceP.y * sp, iceP.z * sp,
          Ze(0.2, 0.5), 0.012, Ze(0.7, 1.1));
      }
      for (let k = 0; k < Math.round(5 * sc); k++) {
        ro(iceQ, 1.0, iceP);
        const r = Ze(0.05, 0.4);
        iceGlint(px + iceP.x * r, py + iceP.y * r, pz + iceP.z * r, Ze(0.3, 0.7), Ze(0.03, 0.07), 1);
      }
    }
    // ===== /M416 ICE FX =====
    function ue(ee) {
      (ee > 0 || (ee = 0), (v += ee), re(ee));
      jetIdle += ee;
      if (jetLight && jetIdle > 0.12) { jetLight.release(); jetLight = null; jetAcc.fill(0); }
      beamIdle += ee;
      sfIdle += ee;
      if (sfIdle > 0.12) { for (let k = 0; k < 3; k++) if (sfLights[k]) { sfLights[k].release(); sfLights[k] = null; } }
      { const hz = hazeState(); if (hz) hz.amount += (((beamIdle < 0.12 || sfIdle < 0.12) ? hz.ampT : 0) - hz.amount) * Math.min(1, ee * 10); }
      if (beamIdle > 0.12) { for (let k = 0; k < 2; k++) if (beamLights[k]) { beamLights[k].release(); beamLights[k] = null; } beamAcc.fill(0); }
      let B = i.camera ? i.camera.position : Es.set(0, 0, 0);
      (r.begin(),
        l.update(ee, r, B, t, v),
        r.end(),
        a.begin(),
        c.update(ee, a, B, t, v),
        u.update(ee, a, W1, oo),
        a.end(),
        h.update(ee),
        f.update(ee));
    }
    function me() {
      (l.clear(), c.clear(), u.clear(), h.clear(), f.clear(), p.clear());
      for (let ee of ie) ee.active && ee.stop();
      jetLight && (jetLight.release(), (jetLight = null));
      { const hz = hazeState(); if (hz) hz.amount = 0; }
      for (let k = 0; k < 2; k++) beamLights[k] && (beamLights[k].release(), (beamLights[k] = null));
      for (let k = 0; k < 3; k++) sfLights[k] && (sfLights[k].release(), (sfLights[k] = null));
      (r.begin(), r.end(), a.begin(), a.end());
    }
    return {
      iceMist,
      iceMuzzle,
      iceShot,
      iceImpact,
      flameJet,
      beamJet,
      beamCharge,
      fireBreath,
      fireCharge,
      fireBurst,
      fireSplash,
      update: ue,
      clear: me,
      muzzleFlash: j,
      tracer: G,
      impact: C,
      sparks: H,
      smoke: O,
      dust: q,
      explosion: K,
      shell: N,
      splash: T,
      addEmitter: ne,
      debris: U,
      decal(ee, B, P = "bullet_concrete", V) {
        (Et.copy(B || Ei), p.add(ee, Et, P, V));
      },
      wind: t,
      root: d,
      stats() {
        return {
          lit: l.n,
          add: c.n,
          tracers: u.n,
          debris: h.live,
          drawCalls: 5,
        };
      },
    };
  }
  function JR(i) {
    let e = i.fx,
      t = i.params.fxshow || "all",
      n = new wt(),
      s = (N, Q, K, ie, F) => {
        let X = new Qe(N, i.mats.get(Q));
        return (
          X.position.set(K, ie, F),
          (X.castShadow = X.receiveShadow = !0),
          n.add(X),
          X
        );
      };
    (s(Wi(2.6, 2.2, 0.3, 0.02), "concrete", -3.2, 1.1, 0),
      s(Wi(2.2, 2, 0.08, 0.01), "paint_blue", 0, 1, 0),
      s(Wi(1.2, 1.2, 1.2, 0.015), "wood_pallet", 3.2, 0.6, 0),
      i.scene.add(n),
      i.physics.addBox([-4.5, 0, -0.15], [-1.9, 2.2, 0.15], {
        surface: "concrete",
      }),
      i.physics.addBox([-1.1, 0, -0.04], [1.1, 2, 0.04], { surface: "metal" }),
      i.physics.addBox([2.6, 0, -0.6], [3.8, 1.2, 0.6], { surface: "wood" }));
    let o = (N, Q, K) => new W(N, Q, K),
      r = o(-6.5, 1.5, 7),
      a = o(6.5, 1.4, 7),
      l = o(5.2, 1.3, 3.2),
      c = o(-4.6, 1.35, 4.2),
      u = o(0, 0, 0),
      h = o(0, 0, 0),
      f = o(0, 0, 0),
      p = o(0, 1, 0),
      d = {
        point: o(0, 0, 0),
        normal: o(0, 1, 0),
        surface: "concrete",
        dir: o(0, 0, 0),
        enemy: null,
        from: "player",
      },
      v = Math.random,
      g = 0,
      x = 0,
      y = 0,
      b = 0,
      m = 0,
      A = 0.2,
      _ = 0,
      M = 3.4,
      E = !1,
      w = t === "all" || t === "impact",
      S = t === "all" || t === "explosion",
      z = t === "all" || t === "tracer",
      H = t === "explosion" ? 2.4 : 3.5;
    (t === "explosion" && (M = 0.6),
      (t === "all" || t === "impact") &&
        (e.addEmitter(o(-6.2, 0.05, -1.5), "steam"),
        e.addEmitter(o(5.6, 0, 1.6), "fire"),
        e.addEmitter(o(0.4, 2.6, 1.6), "drip")));
    function O(N) {
      let Q = y++ % 2 ? a : r;
      if (((d.enemy = null), (d.from = "player"), N === 5)) {
        (d.point.set(-1.5 + v() * 0.3, 2.5 + v() * 0.3, 0.8),
          d.normal.copy(Q).sub(d.point).normalize(),
          (d.surface = "enemy"),
          (d.enemy = {}),
          d.dir.copy(d.point).sub(Q).normalize(),
          e.tracer(Q, d.point),
          i.events.emit("impact", d));
        return;
      }
      (N === 0
        ? u.set(-3.2 + (v() - 0.5) * 2, 0.4 + v() * 1.5, 0)
        : N === 1 || N === 7
          ? u.set((v() - 0.5) * 1.8, 0.3 + v() * 1.5, 0)
          : N === 2
            ? u.set(3.2 + (v() - 0.5) * 0.9, 0.2 + v() * 0.9, 0.6)
            : N === 3
              ? u.set(-1.6 + (v() - 0.5) * 1.2, 0, 2.2 + v())
              : N === 4
                ? u.set(1.5 + (v() - 0.5) * 0.8, 0, 2.6 + v() * 0.8)
                : u.set(3.4 + (v() - 0.5), 0, 2.4 + v() * 0.6),
        h.copy(u).sub(Q).normalize());
      let K = i.physics.raycast(Q, h, 100);
      K &&
        (d.point.copy(K.point),
        d.normal.copy(K.normal),
        d.dir.copy(h),
        (d.surface = N === 4 ? "water" : N === 6 ? "dirt" : K.surface),
        e.tracer(Q, d.point),
        i.events.emit("impact", d));
    }
    let q = i.params.fxhold,
      U = o(0, 1.3, 3),
      T = o(1, 0, 0);
    function D(N) {
      if (
        ((g += N),
        q === "muzzle" &&
          (e.muzzleFlash(U, T, { scale: 1 }),
          (U.x = 2.5),
          T.set(-0.5, 0, 0.86),
          e.muzzleFlash(U, T, { scale: 1.6 }),
          (U.x = 0),
          T.set(1, 0, 0)),
        w)
      )
        for (m -= N; m <= 0; )
          ((m += t === "impact" ? 0.09 : 0.13), O(x++ % 8));
      if (
        (z &&
          ((A -= N),
          A <= 0 &&
            ((A += t === "tracer" ? 0.16 : 0.45),
            f.set(-5 + v() * 3, 1.2 + v() * 0.8, 6 + v() * 2),
            h.copy(f).sub(l).normalize(),
            e.muzzleFlash(l, h, { scale: 1 }),
            e.tracer(l, f, { color: 16730658, speed: 120 }),
            t === "tracer" &&
              (f.set(6, 1 + v() * 1.5, -6 - v() * 6),
              u.set(-7, 1.6, 6.5),
              e.tracer(u, f, { speed: 200 }))),
          (_ -= N),
          _ <= 0 &&
            ((_ += 0.22),
            f.set(1.6 + v() * 0.8, 1.6 + v() * 0.8, 0.4 + (v() - 0.5) * 0.8),
            e.shell(c, f))),
        S && ((M -= N), M <= 0))
      ) {
        M += H;
        let Q = +(i.params.fxsize || 0) || 1 + (b++ % 3);
        (f.set(t === "explosion" ? 0 : 7, 0.25, t === "explosion" ? 3.5 : -3.5),
          e.explosion(f, Q));
      }
    }
    let C = !1,
      G = e.update;
    e.update = (N) => {
      C || G(N);
    };
    let j = window.__setShot;
    return (
      j &&
        (window.__setShot = (N) => {
          if (N && N.fxage !== void 0) {
            (e.clear(),
              f.set(0, 0.25, 3.5),
              e.explosion(f, +(N.fxsize || 1.2)));
            let Q = +N.fxage;
            for (let K = 0; K < Q - 1e-6; K += 1 / 60) G(1 / 60);
            (G(0), (C = !0));
          }
          j(N);
        }),
      {
        cam: t === "explosion" ? [0, 2, 12.5] : [0.3, 1.6, 7.2],
        target: t === "explosion" ? [0, 2.2, 3.5] : [0.2, 1, 0],
        update(N) {
          if (!E) {
            E = !0;
            let Q = +(i.params.fxt || 0);
            for (let K = 0; K < Q; K += 1 / 30) (D(1 / 30), e.update(1 / 30));
          }
          C || D(N);
        },
      }
    );
  }
  var vt = Math.PI * 2;
  function ao(i) {
    let e = i >>> 0;
    return () => {
      ((e |= 0), (e = (e + 1831565813) | 0));
      let t = Math.imul(e ^ (e >>> 15), 1 | e);
      return (
        (t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t),
        ((t ^ (t >>> 14)) >>> 0) / 4294967296
      );
    };
  }
  function Kb(i) {
    let e = 2166136261;
    for (let t = 0; t < i.length; t++)
      ((e ^= i.charCodeAt(t)), (e = Math.imul(e, 16777619)));
    return e >>> 0;
  }
  var St = (i, e) => new Float32Array(Math.max(1, Math.round(i * e))),
    Xt = (i, e, t) => e + (t - e) * i(),
    Ns = (i) => 440 * Math.pow(2, (i - 69) / 12);
  function Qn(i, e, t) {
    let n = St(i, e);
    for (let s = 0; s < n.length; s++) n[s] = t() * 2 - 1;
    return n;
  }
  function Av(i, e, t, n) {
    let s = (vt * Math.max(10, Math.min(e, n * 0.47))) / n,
      o = Math.cos(s),
      r = Math.sin(s),
      a = r / (2 * t),
      l,
      c,
      u,
      h = 1 + a,
      f = -2 * o,
      p = 1 - a;
    return (
      i === "lp"
        ? ((l = (1 - o) / 2), (c = 1 - o), (u = l))
        : i === "hp"
          ? ((l = (1 + o) / 2), (c = -(1 + o)), (u = l))
          : ((l = a), (c = 0), (u = -a)),
      [l / h, c / h, u / h, f / h, p / h]
    );
  }
  function tn(i, e, t, n, s) {
    let [o, r, a, l, c] = Av(e, t, n, s),
      u = 0,
      h = 0;
    for (let f = 0; f < i.length; f++) {
      let p = i[f],
        d = o * p + u;
      ((u = r * p - l * d + h), (h = a * p - c * d), (i[f] = d));
    }
    return i;
  }
  function di(i, e, t, n, s, o = 1) {
    let r = i.length;
    for (let a = 0; a < o; a++) {
      let l = 0,
        c = 0,
        u = null;
      a > 0 && ((l = di.z1), (c = di.z2));
      let h = a === o - 1 ? i : null;
      for (let f = 0; f < r; f++) {
        (f & 31) === 0 &&
          (u = Av(e, t(f / r), typeof n == "function" ? n(f / r) : n, s));
        let p = i[f],
          d = u[0] * p + l;
        ((l = u[1] * p - u[3] * d + c),
          (c = u[2] * p - u[4] * d),
          h && (h[f] = d));
      }
      ((di.z1 = l), (di.z2 = c));
    }
    return i;
  }
  var Vo =
    (i, e, t = 1) =>
    (n) =>
      i * Math.pow(e / i, Math.pow(n, t));
  function lo(i, e, t) {
    for (let n = 0; n < i.length; n++) i[n] *= t(n / e);
    return i;
  }
  var co = (i, e = 0) =>
    e > 0
      ? (t) => (1 - Math.exp(-t / e)) * Math.exp(-t / i)
      : (t) => Math.exp(-t / i);
  function Se(i, e, t, n, s) {
    let o = Math.round(t * s),
      r = Math.min(e.length, i.length - o);
    for (let a = Math.max(0, -o); a < r; a++) i[o + a] += e[a] * n;
    return i;
  }
  function Us(i, e, t, n, s) {
    let o = i.length,
      r = Math.round(t * s) % o;
    r < 0 && (r += o);
    for (let a = 0; a < e.length; a++)
      ((i[r] += e[a] * n), ++r >= o && (r = 0));
    return i;
  }
  function Qb(i) {
    let e = 0;
    for (let t = 0; t < i.length; t++) {
      let n = Math.abs(i[t]);
      n > e && (e = n);
    }
    return e;
  }
  function ml(i, e) {
    for (let t = 0; t < i.length; t++) i[t] *= e;
    return i;
  }
  function Wo(i, e) {
    let t = 1 / Math.tanh(e);
    for (let n = 0; n < i.length; n++) i[n] = Math.tanh(i[n] * e) * t;
    return i;
  }
  function em(i, e, t, n) {
    let s = Math.min(i.length >> 1, Math.round(t * e)),
      o = Math.min(i.length >> 1, Math.round(n * e));
    for (let r = 0; r < s; r++) i[r] *= r / s;
    for (let r = 0; r < o; r++) {
      let a = r / o;
      i[i.length - 1 - r] *= a * a;
    }
    return i;
  }
  function at(i, e, t, n, s = {}) {
    let o = Qn(i, t, e);
    (s.hp && tn(o, "hp", s.hp, 0.707, i),
      s.lp && tn(o, "lp", s.lp, 0.707, i),
      s.bp && tn(o, "bp", s.bp, s.q || 1, i),
      lo(o, i, co(n, s.att || 0)));
    let r = Qb(o);
    return r > 0 ? ml(o, 1 / r) : o;
  }
  function ei(i, e, t, n, s, o, r = 6e-4) {
    let a = St(i, e),
      l = 0;
    for (let c = 0; c < a.length; c++) {
      let u = c / i;
      ((l += (vt * (n + (t - n) * Math.exp(-u / s))) / i),
        (a[c] = Math.sin(l) * Math.exp(-u / o) * (1 - Math.exp(-u / r))));
    }
    return a;
  }
  function jc(i, e, t, n, s = !0) {
    let o = St(i, e),
      r = 0,
      a = o.length;
    for (let l = 0; l < a; l++) {
      let c = l / a;
      ((r += (vt * t * Math.pow(n / t, c)) / i),
        (o[l] = Math.sin(r) * (s ? Math.sin(Math.PI * c) : 1)));
    }
    return o;
  }
  function dn(i, e, t, n) {
    let s = St(i, e);
    for (let [r, a, l] of t) {
      if (r > i * 0.46) continue;
      let c = (vt * r) / i,
        u = n ? n() * vt : 0,
        h = Math.exp(-1 / (a * i)),
        f = l;
      for (
        let p = 0;
        p < s.length &&
        ((s[p] += Math.sin(c * p + u) * f), (f *= h), !(f < 1e-5));
        p++
      );
    }
    let o = Math.min(s.length, Math.round(4e-4 * i));
    for (let r = 0; r < o; r++) s[r] *= r / o;
    return s;
  }
  function Jc(i, e, t, n, s = {}) {
    let o = St(i, t),
      r = s.from || 0,
      a = s.fall || 1;
    for (let l = 0; l < n; l++) {
      let c = r + (t - r - 0.02) * Math.pow(e(), a),
        u = Math.round(c * i),
        h = Math.round(Xt(e, s.minLen || 0.001, s.maxLen || 0.004) * i),
        f = Xt(e, 0.2, 1) * (s.ampFall ? Math.exp(-c / s.ampFall) : 1);
      for (let p = 0; p < h && u + p < o.length; p++)
        o[u + p] += (e() * 2 - 1) * f * Math.exp((-4 * p) / h);
    }
    return (
      s.hp && tn(o, "hp", s.hp, 0.707, i),
      s.lp && tn(o, "lp", s.lp, 0.707, i),
      s.bp && tn(o, "bp", s.bp, s.q || 1, i),
      o
    );
  }
  function Rv(i, e, t) {
    let n = i.length - e,
      s = new Float32Array(e);
    s.set(i.subarray(0, e));
    for (let o = 0; o < n; o++) {
      let r = (o + 0.5) / n,
        a = t ? Math.sin((r * Math.PI) / 2) : r,
        l = t ? Math.cos((r * Math.PI) / 2) : 1 - r;
      s[o] = i[o] * a + i[e + o] * l;
    }
    return s;
  }
  function Zc(i, e, t, n, s = 0.4) {
    let o = Qn(i, e + s, t);
    return (n(o), Rv(o, Math.round(i * e), !0));
  }
  function Q1(i, ...e) {
    let t = new Float32Array(i);
    for (let [n, s] of e)
      for (let o = 0; o < Math.min(i, n.length); o++) t[o] += n[o] * s;
    return t;
  }
  function KR(i, e, t) {
    let n = [1, 0.955, 1.045, 0.985][t & 3],
      s = [1, 1.12, 0.9, 1.05][t & 3],
      o = St(i, 0.32);
    (Se(o, at(i, e, 0.012, 0.0011, { hp: 2600 * s }), 0, 2.6, i),
      Se(o, at(i, e, 0.02, 0.003, { hp: 1200, lp: 8e3 }), 2e-4, 1.2, i),
      Se(o, ei(i, 0.11, 160 * n, 45 * n, 0.024, 0.03, 0.003), 0, 0.62, i),
      Se(
        o,
        at(i, e, 0.22, 0.03, { hp: 300 * n, lp: 2500 * n * s, att: 0.0012 }),
        0,
        1.5,
        i,
      ),
      Se(
        o,
        at(i, e, 0.09, 0.016, { bp: 760 * n, q: 2.2, att: 0.001 }),
        0,
        0.9,
        i,
      ),
      Se(o, at(i, e, 0.16, 0.04, { hp: 4800 }), 0.001, 0.34, i));
    let r = 0.035 + (t - 1.5) * 0.0015;
    return (
      Se(
        o,
        dn(
          i,
          0.05,
          [
            [2150 * n, 0.007, 1],
            [3420 * n, 0.006, 0.7],
            [5230, 0.004, 0.5],
            [880 * n, 0.012, 0.5],
          ],
          e,
        ),
        r,
        0.26,
        i,
      ),
      Se(o, at(i, e, 0.012, 0.002, { bp: 3100, q: 1.2 }), r, 0.3, i),
      Se(
        o,
        dn(
          i,
          0.05,
          [
            [1780 * n, 0.008, 1],
            [2890 * n, 0.006, 0.6],
            [640 * n, 0.02, 0.5],
          ],
          e,
        ),
        r + 0.027,
        0.17,
        i,
      ),
      Se(o, at(i, e, 0.01, 0.002, { bp: 2400, q: 1.2 }), r + 0.027, 0.16, i),
      Se(
        o,
        dn(
          i,
          0.2,
          [
            [712 * n, 0.05, 1],
            [1466 * n, 0.03, 0.4],
          ],
          e,
        ),
        r + 0.03,
        0.035,
        i,
      ),
      Wo(ml(o, 0.46), 1.5)
    );
  }
  function QR(i, e, t) {
    let n = (o) => {
        let r = ao(o),
          a = St(i, 1.55),
          l = t
            ? [
                [0.058, 0.5, 4200],
                [0.097, 0.4, 3300],
                [0.139, 0.28, 2500],
                [0.176, 0.2, 1900],
                [0.262, 0.1, 1300],
              ]
            : [
                [0.066, 0.52, 4600],
                [0.088, 0.34, 3600],
                [0.124, 0.3, 2700],
                [0.169, 0.22, 2e3],
                [0.231, 0.12, 1400],
              ];
        for (let [h, f, p] of l)
          Se(
            a,
            at(i, r, 0.09, 0.016, { hp: 420, lp: p }),
            h + Xt(r, -0.004, 0.004),
            f * Xt(r, 0.8, 1.1),
            i,
          );
        let c = Qn(i, 1.5, r);
        (di(c, "lp", Vo(3400, 380, 0.6), 0.6, i),
          tn(c, "hp", 130, 0.7, i),
          Se(a, lo(c, i, co(0.3, 0.05)), 0.03, 0.55, i));
        let u = Qn(i, 1.2, r);
        return (
          tn(u, "lp", 150, 0.7, i),
          Se(a, lo(u, i, co(0.26, 0.03)), 0.02, 0.9, i),
          a
        );
      },
      s = Math.floor(e() * 1e9);
    return [n(s), n(s + 77)];
  }
  function* e8(i, e, t) {
    let n = function* (o) {
        let r = ao(o),
          a = St(i, 2.3),
          l = Qn(i, 2.25, r);
        (di(l, "lp", Vo(2400, 260, 0.5), 0.7, i),
          Se(a, lo(l, i, co(0.42, 0.012)), 0.008, 0.6, i));
        for (let [u, h] of [
          [54, 1],
          [81, 0.8],
          [117, 0.6],
          [163, 0.45],
          [228, 0.3],
        ]) {
          let f = Qn(i, 2.2, r);
          (tn(f, "bp", u * (t ? 1.06 : 1), 9, i),
            Se(a, lo(f, i, co(0.5, 0.02)), 0.01, h * 2.4, i),
            yield);
        }
        let c = t ? 0.051 : 0.044;
        for (let u = 1; u < 9; u++)
          Se(
            a,
            at(i, r, 0.05, 0.009, { hp: 500, lp: 3800 / (1 + u * 0.35) }),
            c * u + Xt(r, -0.003, 0.003),
            0.42 * Math.pow(0.74, u),
            i,
          );
        return a;
      },
      s = Math.floor(e() * 1e9);
    return [yield* n(s), yield* n(s + 131)];
  }
  function t8(i, e) {
    let t = St(i, 0.13);
    return (
      Se(
        t,
        dn(
          i,
          0.05,
          [
            [2840, 0.004, 1],
            [4130, 0.004, 0.7],
            [6320, 0.003, 0.5],
            [1210, 0.008, 0.4],
          ],
          e,
        ),
        0,
        0.7,
        i,
      ),
      Se(t, at(i, e, 0.006, 0.0012, { hp: 2e3 }), 0, 0.6, i),
      Se(
        t,
        dn(
          i,
          0.08,
          [
            [930, 0.018, 1],
            [1870, 0.012, 0.5],
          ],
          e,
        ),
        0.016,
        0.16,
        i,
      ),
      Se(t, at(i, e, 0.004, 0.001, { hp: 3e3 }), 0.018, 0.2, i),
      t
    );
  }
  function e_(i, e, t, n, s, o) {
    let r = Qn(i, t, e);
    di(r, "bp", Vo(n, s), 1.6, i);
    let a = 0.5,
      l = 0.5;
    for (let c = 0; c < r.length; c++) {
      (c % Math.round(i / o) === 0 && (l = 0.25 + e() * 0.75),
        (a += (l - a) * 0.02));
      let u = c / r.length;
      r[c] *= a * Math.sin(Math.PI * Math.pow(u, 0.7));
    }
    return r;
  }
  function n8(i, e) {
    let t = St(i, 0.46);
    return (
      Se(
        t,
        dn(
          i,
          0.03,
          [
            [3300, 0.004, 1],
            [5100, 0.003, 0.6],
          ],
          e,
        ),
        0.004,
        0.45,
        i,
      ),
      Se(t, at(i, e, 0.005, 0.001, { hp: 2500 }), 0.004, 0.35, i),
      Se(t, e_(i, e, 0.17, 1700, 3400, 190), 0.03, 0.5, i),
      Se(t, at(i, e, 0.06, 0.012, { lp: 950 }), 0.2, 0.8, i),
      Se(
        t,
        dn(
          i,
          0.12,
          [
            [415, 0.03, 1],
            [1140, 0.018, 0.6],
            [2290, 0.01, 0.4],
            [3470, 0.006, 0.25],
          ],
          e,
        ),
        0.2,
        0.42,
        i,
      ),
      Se(t, at(i, e, 0.08, 0.02, { bp: 2600, q: 0.8 }), 0.215, 0.14, i),
      t
    );
  }
  function i8(i, e) {
    let t = St(i, 0.5);
    return (
      Se(t, e_(i, e, 0.14, 1250, 2900, 240), 0, 0.55, i),
      Se(
        t,
        dn(
          i,
          0.03,
          [
            [2600, 0.004, 1],
            [4300, 0.003, 0.5],
          ],
          e,
        ),
        0.05,
        0.2,
        i,
      ),
      Se(t, ei(i, 0.07, 190, 88, 0.02, 0.022), 0.15, 0.8, i),
      Se(t, at(i, e, 0.05, 0.008, { lp: 1600 }), 0.15, 0.8, i),
      Se(
        t,
        dn(
          i,
          0.1,
          [
            [655, 0.024, 1],
            [1710, 0.014, 0.6],
            [3120, 0.008, 0.4],
          ],
          e,
        ),
        0.15,
        0.4,
        i,
      ),
      Se(
        t,
        dn(
          i,
          0.04,
          [
            [3650, 0.005, 1],
            [5600, 0.004, 0.6],
            [2100, 0.007, 0.5],
          ],
          e,
        ),
        0.187,
        0.42,
        i,
      ),
      Se(t, at(i, e, 0.005, 0.001, { hp: 3e3 }), 0.187, 0.36, i),
      t
    );
  }
  function s8(i, e) {
    let t = St(i, 0.38);
    (Se(
      t,
      dn(
        i,
        0.03,
        [
          [2900, 0.005, 1],
          [4600, 0.004, 0.6],
        ],
        e,
      ),
      0,
      0.3,
      i,
    ),
      Se(t, at(i, e, 0.03, 0.01, { bp: 2200, q: 0.8 }), 0.004, 0.25, i));
    let n = 0.03;
    return (
      Se(t, at(i, e, 0.02, 0.004, { hp: 1200 }), n, 1, i),
      Se(t, ei(i, 0.06, 230, 105, 0.012, 0.018), n, 0.8, i),
      Se(
        t,
        dn(
          i,
          0.15,
          [
            [1310, 0.03, 1],
            [2460, 0.024, 0.8],
            [3920, 0.016, 0.6],
            [5640, 0.01, 0.45],
            [7900, 0.006, 0.3],
          ],
          e,
        ),
        n,
        0.36,
        i,
      ),
      Se(
        t,
        dn(
          i,
          0.3,
          [
            [722, 0.075, 1],
            [1451, 0.05, 0.35],
          ],
          e,
        ),
        n + 0.002,
        0.1,
        i,
      ),
      Wo(t, 1.3)
    );
  }
  function o8(i, e, t) {
    let n = St(i, 0.55),
      s = [1, 1.09, 0.93][t % 3],
      o = 0,
      r = 1,
      a = 2 + (t !== 1 ? 1 : 0);
    for (let l = 0; l < a; l++) {
      let c = s * Xt(e, 0.96, 1.05);
      (Se(
        n,
        dn(
          i,
          0.22,
          [
            [4180 * c, Xt(e, 0.03, 0.055), 1],
            [6830 * c, 0.03, 0.7],
            [9760 * c, 0.02, 0.5],
            [11900 * c, 0.012, 0.3],
            [2470 * c, 0.012, 0.3],
          ],
          e,
        ),
        o,
        r * 0.5,
        i,
      ),
        Se(n, at(i, e, 0.004, 8e-4, { hp: 3500 }), o, r * 0.5, i),
        (o += Xt(e, 0.085, 0.15) * (l ? 0.75 : 1)),
        (r *= Xt(e, 0.45, 0.62)));
    }
    return n;
  }
  function r8(i, e, t) {
    let n = St(i, 0.3),
      s = [1, 1.07, 0.94, 1.03][t & 3];
    (Se(n, ei(i, 0.06, 112 * s, 58 * s, 0.018, 0.02, 0.002), 0, 0.75, i),
      Se(n, at(i, e, 0.06, 0.016, { lp: 720 * s }), 0, 0.9, i),
      Se(
        n,
        at(i, e, 0.1, 0.028, { bp: 2500 * s, q: 0.7, att: 0.004 }),
        0.012,
        0.22,
        i,
      ));
    let o = at(i, e, 0.2, 0.05, { hp: 3800, att: 0.01 }),
      r = 1;
    for (let a = 0; a < o.length; a++)
      (a % 70 === 0 && (r = 0.3 + e() * 0.7), (o[a] *= r));
    return (Se(n, o, 0.02, 0.16, i), n);
  }
  function t_(i, e, t, n) {
    let s = St(i, t),
      o = Qn(i, t * 0.9, e);
    (di(o, "bp", Vo(1500, 520), 0.8, i),
      Se(s, lo(o, i, co(0.085 * n, 0.007)), 0, 0.9, i),
      Se(
        s,
        at(i, e, t * 0.8, 0.07 * n, { hp: 3e3, att: 0.012 }),
        0.01,
        0.25,
        i,
      ));
    let r = Math.round(5 * n);
    for (let a = 0; a < r; a++) {
      let l = Xt(e, 500, 1700);
      Se(
        s,
        jc(i, Xt(e, 0.008, 0.02), l, l * Xt(e, 1.3, 1.9)),
        Xt(e, 0.03, t * 0.6),
        Xt(e, 0.1, 0.3),
        i,
      );
    }
    return s;
  }
  function a8(i, e, t) {
    let n = t_(i, e, 0.46, 1 + t * 0.08);
    return (Se(n, ei(i, 0.06, 100, 55, 0.02, 0.02, 0.002), 0, 0.5, i), n);
  }
  function l8(i, e, t) {
    let n = St(i, 0.38),
      s = [1, 1.08, 0.92][t % 3];
    return (
      Se(n, ei(i, 0.06, 120, 62, 0.018, 0.02, 0.002), 0, 0.6, i),
      Se(n, at(i, e, 0.04, 0.008, { lp: 2400 }), 0, 0.6, i),
      Se(
        n,
        dn(
          i,
          0.36,
          [
            [178 * s, 0.09, 1],
            [412 * s, 0.075, 0.8],
            [733 * s, 0.06, 0.55],
            [1214 * s, 0.045, 0.4],
            [1958 * s, 0.03, 0.3],
            [3130 * s, 0.016, 0.18],
          ],
          e,
        ),
        0.001,
        0.3,
        i,
      ),
      Se(
        n,
        at(i, e, 0.08, 0.02, { bp: 3e3, q: 0.8, att: 0.003 }),
        0.01,
        0.1,
        i,
      ),
      n
    );
  }
  function c8(i, e) {
    let t = St(i, 0.45);
    (Se(t, ei(i, 0.14, 124, 44, 0.03, 0.045, 0.002), 0, 1, i),
      Se(t, at(i, e, 0.14, 0.035, { lp: 520 }), 0, 1, i),
      Se(
        t,
        at(i, e, 0.2, 0.06, { bp: 1500, q: 0.7, att: 0.01 }),
        0.01,
        0.16,
        i,
      ));
    for (let n of [0.022, 0.05, 0.088])
      Se(
        t,
        at(i, e, 0.012, 0.003, { bp: Xt(e, 2200, 4200), q: 2 }),
        n,
        Xt(e, 0.1, 0.22),
        i,
      );
    return (
      Se(t, at(i, e, 0.2, 0.05, { hp: 3500, att: 0.01 }), 0.015, 0.1, i),
      Wo(t, 1.2)
    );
  }
  function u8(i, e) {
    let t = St(i, 0.26);
    return (
      Se(t, at(i, e, 0.2, 0.05, { bp: 900, q: 0.7, att: 0.02 }), 0, 0.6, i),
      Se(
        t,
        at(i, e, 0.1, 0.025, { bp: 2600, q: 0.8, att: 0.004 }),
        0.005,
        0.35,
        i,
      ),
      Se(t, ei(i, 0.05, 95, 60, 0.02, 0.018, 0.003), 0, 0.4, i),
      t
    );
  }
  function h8(i, e) {
    let t = St(i, 0.5);
    return (
      Se(t, ei(i, 0.25, 92, 38, 0.04, 0.06, 0.0015), 0, 1.1, i),
      Se(t, at(i, e, 0.2, 0.04, { lp: 320 }), 0, 1.2, i),
      Se(t, at(i, e, 0.06, 0.01, { bp: 820, q: 1 }), 0, 0.55, i),
      Se(t, at(i, e, 0.03, 0.004, { hp: 1800, lp: 5e3 }), 0, 0.2, i),
      Wo(t, 1.6)
    );
  }
  function f8(i) {
    let e = St(i, 2.4);
    for (let t = 0; t < e.length; t++) {
      let n = t / i;
      e[t] =
        (Math.sin(vt * 3150 * n) +
          0.7 * Math.sin(vt * 4013 * n + 1) +
          0.35 * Math.sin(vt * 5310 * n + 2)) *
        (1 - Math.exp(-n / 0.12)) *
        Math.exp(-n / 0.55);
    }
    return e;
  }
  function d8(i, e, t) {
    let n = St(i, 0.5),
      s = [640, 880, 745][t % 3] * Xt(e, 0.97, 1.03);
    return (
      Se(n, at(i, e, 0.015, 0.003, { hp: 1500 }), 0, 1, i),
      Se(n, at(i, e, 0.04, 0.008, { lp: 1800 }), 0, 0.6, i),
      Se(
        n,
        dn(
          i,
          0.48,
          [1, 1.58, 2.24, 2.92, 3.71, 4.93, 6.31, 8.1].map((r, a) => [
            s * r,
            0.13 / (1 + a * 0.55),
            1 / (1 + a * 0.5),
          ]),
          e,
        ),
        5e-4,
        0.42,
        i,
      ),
      n
    );
  }
  function p8(i, e, t) {
    let n = St(i, 0.36),
      s = [1, 1.1, 0.9][t % 3];
    return (
      Se(n, at(i, e, 0.06, 0.013, { lp: 950 * s }), 0, 1.1, i),
      Se(n, ei(i, 0.05, 150 * s, 70, 0.012, 0.016), 0, 0.6, i),
      Se(n, at(i, e, 0.012, 0.002, { hp: 2e3 }), 0, 0.6, i),
      Se(n, at(i, e, 0.12, 0.024, { bp: 3500 * s, q: 0.7 }), 0.003, 0.3, i),
      Se(
        n,
        Jc(i, e, 0.34, 16, { from: 0.03, fall: 1.8, hp: 1800, ampFall: 0.1 }),
        0,
        0.35,
        i,
      ),
      n
    );
  }
  function m8(i, e, t) {
    let n = St(i, 0.26),
      s = t ? 1.14 : 1;
    return (
      Se(
        n,
        dn(
          i,
          0.2,
          [
            [238 * s, 0.03, 1],
            [512 * s, 0.022, 0.8],
            [893 * s, 0.016, 0.6],
            [1410 * s, 0.01, 0.4],
          ],
          e,
        ),
        0,
        0.6,
        i,
      ),
      Se(n, at(i, e, 0.03, 0.006, { lp: 2100 }), 0, 0.8, i),
      Se(n, at(i, e, 0.01, 0.002, { hp: 3e3 }), 0, 0.5, i),
      Se(
        n,
        Jc(i, e, 0.2, 6, { from: 0.01, fall: 2, bp: 2600, q: 1.5 }),
        0,
        0.3,
        i,
      ),
      n
    );
  }
  function g8(i, e, t) {
    let n = t_(i, e, 0.5, 0.8 + t * 0.2);
    return (Se(n, jc(i, 0.035, 420, 1150), 0, 0.5, i), n);
  }
  function v8(i, e, t) {
    let n = St(i, 0.3),
      s = [1, 1.12, 0.9][t % 3];
    (Se(n, at(i, e, 0.03, 0.007, { hp: 4e3 }), 0, 0.9, i),
      Se(
        n,
        dn(
          i,
          0.12,
          [
            [2920 * s, 0.022, 1],
            [4730 * s, 0.018, 0.8],
            [7310 * s, 0.012, 0.6],
            [1180 * s, 0.03, 0.5],
          ],
          e,
        ),
        0,
        0.4,
        i,
      ),
      Se(n, at(i, e, 0.05, 0.012, { bp: 320 * s, q: 1.5 }), 0, 0.9, i));
    let o = Qn(i, 0.06, e);
    tn(o, "bp", 2400, 1, i);
    for (let r = 0; r < o.length; r++) {
      let a = r / i;
      o[r] *= (Math.sin(vt * 118 * a) > 0.2 ? 1 : 0.1) * Math.exp(-a / 0.02);
    }
    return (
      Se(n, o, 0.004, 0.5, i),
      Se(
        n,
        Jc(i, e, 0.28, 10, { from: 0.02, fall: 1.6, hp: 5e3, ampFall: 0.08 }),
        0,
        0.3,
        i,
      ),
      n
    );
  }
  function x8(i, e) {
    let t = St(i, 0.45);
    Se(t, at(i, e, 0.01, 0.002, { hp: 2500 }), 0, 1, i);
    for (let n = 0; n < 9; n++) {
      let s = Xt(e, 3200, 9500);
      Se(
        t,
        dn(
          i,
          0.1,
          [
            [s, Xt(e, 0.01, 0.03), 1],
            [s * 1.47, 0.01, 0.5],
          ],
          e,
        ),
        Math.pow(e(), 2) * 0.3,
        Xt(e, 0.1, 0.35),
        i,
      );
    }
    return t;
  }
  function y8(i, e, t) {
    let n = St(i, 0.75),
      s = [3300, 2700, 3900][t % 3],
      o = [820, 1100, 700][t % 3],
      r = 0,
      a = Qn(i, 0.75, e);
    for (let l = 0; l < n.length; l++) {
      let c = l / i,
        u = o + (s - o) * Math.exp(-c / 0.16),
        h = 1 + 0.035 * Math.sin(vt * (18 + 30 * c) * c);
      ((r += (vt * u * h) / i),
        (n[l] =
          (Math.sin(r) + 0.3 * Math.sin(2 * r)) *
          (1 - Math.exp(-c / 0.004)) *
          Math.exp(-c / 0.19)));
    }
    return (
      di(a, "bp", (l) => o + (s - o) * Math.exp((-l * 0.75) / 0.16), 6, i),
      Se(n, lo(a, i, co(0.15, 0.003)), 0, 1.6, i),
      Se(n, at(i, e, 0.01, 0.002, { hp: 2500 }), 0, 0.7, i),
      n
    );
  }
  function b8(i, e, t) {
    let n = St(i, 0.3),
      s = Qn(i, 0.28, e),
      o = [5200, 4300, 6100][t % 3],
      r = [1300, 1e3, 1700][t % 3];
    di(s, "bp", Vo(o, r, 0.8), 3.5, i);
    for (let l = 0; l < s.length; l++) {
      let c = (l / i - 0.05) / (l / i < 0.05 ? 0.018 : 0.05);
      s[l] *= Math.exp(-c * c);
    }
    (Se(n, s, 0, 1, i),
      Se(n, at(i, e, 0.006, 8e-4, { hp: 3e3 }), 0.048, 0.25, i));
    let a = jc(i, 0.2, o * 0.5, r * 0.6);
    return (Se(n, a, 0, 0.03, i), n);
  }
  var Tv = (i, e) => Math.round(i * e) / e;
  function* _8(i, e) {
    let n = i * 2,
      s = new Float32Array(n),
      o = [
        [184, 2.5],
        [207.5, 3.5],
        [233, 2],
        [258.5, 4.5],
      ];
    for (let [l, c] of o) {
      let u = Tv(l, 2),
        h = Tv(c, 2),
        f = e() * vt,
        p = e() * vt;
      for (let d = 0; d < n; d++) {
        let v = d / i,
          g = vt * u * v + f;
        s[d] +=
          (Math.sin(g) +
            0.5 * Math.sin(2 * g + 1) +
            0.3 * Math.sin(3 * g + 2) +
            0.16 * Math.sin(4 * g) +
            0.08 * Math.sin(6 * g)) *
          (0.72 + 0.28 * Math.sin(vt * h * v + p)) *
          0.25;
      }
      yield;
    }
    let r = Zc(
        i,
        2,
        e,
        (l) => {
          (tn(l, "hp", 1100, 0.7, i), tn(l, "lp", 5200, 0.7, i));
        },
        0.25,
      ),
      a = Tv(46, 2);
    for (let l = 0; l < n; l++)
      s[l] += r[l] * (0.55 + 0.45 * Math.sin((vt * a * l) / i)) * 0.5;
    return s;
  }
  function M8(i, e) {
    let n = i * 2,
      s = new Float32Array(n);
    for (let r = 0; r < n; r++) {
      let a = r / i,
        l = 1.1 * Math.sin(vt * 0.5 * a) + 0.5 * Math.sin(vt * 1.5 * a + 1),
        c = vt * 310 * a + l,
        u = 0.7 + 0.3 * Math.sin(vt * 1.5 * a),
        h =
          (Math.sin(c) +
            0.45 * Math.sin(2 * c + l) +
            0.2 * Math.sin(4 * c + 0.5)) *
          0.3 *
          u,
        f = vt * 62 * a;
      ((h +=
        (Math.sin(f) +
          0.5 * Math.sin(2 * f) +
          0.33 * Math.sin(3 * f) +
          0.2 * Math.sin(5 * f)) *
        0.28),
        (s[r] = h));
    }
    let o = Zc(
      i,
      2,
      e,
      (r) => {
        (tn(r, "hp", 2800, 0.7, i), tn(r, "lp", 7e3, 0.7, i));
      },
      0.25,
    );
    for (let r = 0; r < n; r++)
      s[r] += o[r] * 0.12 * (0.6 + 0.4 * Math.sin((vt * 1.5 * r) / i + 2));
    return s;
  }
  function w8(i, e) {
    let n = i * 2,
      s = new Float32Array(n);
    for (let r = 0; r < n; r++) {
      let a = r / i,
        l = vt * 50 * a;
      s[r] =
        (Math.sin(l) * 0.5 +
          Math.sin(2 * l + 0.4) +
          0.5 * Math.sin(3 * l + 1) +
          0.3 * Math.sin(4 * l) +
          0.22 * Math.sin(6 * l + 2) +
          0.12 * Math.sin(10 * l)) *
          0.3 *
          (0.9 + 0.1 * Math.sin(vt * 0.5 * a)) +
        Math.sin(vt * 4100 * a) * 0.012 * (0.6 + 0.4 * Math.sin(vt * 1 * a)) +
        Math.sin(vt * 1250 * a + 0.6 * Math.sin(vt * 2 * a)) * 0.02;
    }
    let o = Zc(i, 2, e, (r) => tn(r, "bp", 2100, 1.2, i), 0.25);
    for (let r = 0; r < n; r++)
      s[r] +=
        o[r] * 0.16 * Math.pow(0.5 + 0.5 * Math.sin((vt * 100 * r) / i), 3);
    return s;
  }
  function E8(i, e, t) {
    let n = St(i, 0.3),
      s = t ? 1.07 : 1,
      o = 0;
    Se(n, at(i, e, 0.008, 0.0012, { hp: 3200 }), 0, 1.1, i);
    let r = St(i, 0.12);
    for (let a = 0; a < r.length; a++) {
      let l = a / i,
        c = (380 + 620 * Math.exp(-l / 0.018)) * s;
      o += c / i;
      let u = 2 * (o - Math.floor(o)) - 1;
      r[a] =
        (u + 0.5 * Math.sign(Math.sin(vt * o * 2.02))) * Math.exp(-l / 0.024);
    }
    return (
      tn(r, "bp", 1500 * s, 0.9, i),
      Se(n, r, 0, 1.5, i),
      Se(n, at(i, e, 0.08, 0.014, { bp: 2400 * s, q: 1.4 }), 0, 0.7, i),
      Se(n, ei(i, 0.05, 240, 120, 0.012, 0.014), 0, 0.5, i),
      Se(
        n,
        dn(
          i,
          0.05,
          [
            [3400 * s, 0.006, 1],
            [5200, 0.005, 0.6],
            [1900, 0.008, 0.5],
          ],
          e,
        ),
        0.021,
        0.2,
        i,
      ),
      Se(n, at(i, e, 0.15, 0.04, { hp: 6e3 }), 0.002, 0.1, i),
      Wo(ml(n, 0.6), 1.6)
    );
  }
  function S8(i, e, t) {
    let n = St(i, 0.48),
      s = t ? 0.94 : 1;
    return (
      Se(n, at(i, e, 0.012, 0.002, { hp: 1500, lp: 6e3 }), 0, 0.7, i),
      Se(n, ei(i, 0.3, 112 * s, 37 * s, 0.035, 0.07), 0, 1.4, i),
      Se(n, at(i, e, 0.3, 0.045, { hp: 90, lp: 900 * s }), 0, 1.2, i),
      Se(n, at(i, e, 0.12, 0.024, { bp: 420 * s, q: 1.6 }), 0, 1.2, i),
      Se(
        n,
        dn(
          i,
          0.12,
          [
            [310 * s, 0.03, 1],
            [642 * s, 0.022, 0.7],
            [985 * s, 0.016, 0.5],
            [2200, 0.006, 0.3],
          ],
          e,
        ),
        0.055,
        0.3,
        i,
      ),
      Se(n, at(i, e, 0.02, 0.004, { bp: 1800, q: 1 }), 0.055, 0.25, i),
      Wo(ml(n, 0.42), 1.8)
    );
  }
  function T8(i, e, t) {
    let n = St(i, 0.42),
      s = [1, 1.07, 0.93][t % 3];
    Se(n, jc(i, 0.035, 920 * s, 610 * s), 0, 0.06, i);
    let o = 0.03;
    return (
      Se(n, ei(i, 0.2, 84 * s, 41, 0.03, 0.05, 0.002), o, 1.1, i),
      Se(n, at(i, e, 0.12, 0.03, { lp: 360 }), o, 1.1, i),
      Se(n, at(i, e, 0.03, 0.006, { lp: 2600, hp: 500 }), o, 0.4, i),
      Se(
        n,
        dn(
          i,
          0.12,
          [
            [522 * s, 0.026, 1],
            [1133 * s, 0.02, 0.7],
            [1871 * s, 0.014, 0.5],
            [3040 * s, 0.008, 0.3],
          ],
          e,
        ),
        o,
        0.2,
        i,
      ),
      Se(n, at(i, e, 0.14, 0.04, { hp: 3e3, att: 0.006 }), o + 0.01, 0.06, i),
      Wo(n, 1.5)
    );
  }
  const bossMoveAudio = /*@inline:data/boss-move-audio.json*/ null;
  const bossMoveSample = name => () => Float32Array.from(
    new Int16Array(assetBytes(bossMoveAudio[name])), sample => sample / 32768);

  const gigaAudioSamples = /*@inline:data/giga-audio.json*/ null;

  function gigaSample(name) {
    return (rate, random, variant) => Float32Array.from(
      new Int16Array(assetBytes(gigaAudioSamples[name][variant])), value => value / 32768);
  }

  const spinoAudioSamples = /*@inline:data/spino-audio.json*/ null;

  function spinoSample(name) {
    return (rate, random, variant) => Float32Array.from(
      new Int16Array(assetBytes(spinoAudioSamples[name][variant])), value => value / 32768);
  }

  const sentryShotAudio = /*@inline:data/sentry-shot-audio.json*/ null;

  const mechaAudio = /*@inline:data/mecha-audio.json*/ null;
  function mechaSample(name) {
    return () => Float32Array.from(new Int16Array(assetBytes(mechaAudio[name])), sample => sample / 32768);
  }

  const victoryAudio = /*@inline:data/victory-audio.json*/ null;

  const characterDeathVoice = /*@inline:data/character-death-voice.json*/ null;
  const lowHealthVoice = /*@inline:data/low-health-voice.json*/ null;
  const gigaDuoVoice = /*@inline:data/giga-duo-voice.json*/ null;
  const handlerAudio = /*@inline:data/handler-audio.json*/ null;

  const playerAkAudio = /*@inline:data/player-ak-audio.json*/ null;

  function playerAkSample(name) {
    return (rate, random, variant) => Float32Array.from(
      new Int16Array(assetBytes(playerAkAudio[name][variant])), value => value / 32768);
  }

  function gigaFireNoise(rate, random) {
    const sound = Qn(rate, 4, random);
    const hiss = Qn(rate, 4, random);
    tn(sound, "lp", 620, .707, rate);
    tn(hiss, "hp", 280, .707, rate);
    tn(hiss, "lp", 3200, .707, rate);
    for (let index = 0; index < sound.length; index++) {
      const time = index / rate;
      sound[index] = (sound[index] + .36 * hiss[index]) *
        (.86 + .09 * Math.sin(31 * time) + .05 * Math.sin(73 * time));
    }
    return sound;
  }

  function gigaFireIgnition(rate, random) {
    const sound = St(rate, .4);
    Se(sound, ei(rate, .3, 106, 38, .015, .07, .008), 0, .72, rate);
    Se(sound, at(rate, random, .4, .09, { lp: 2400, hp: 75, att: .02 }), 0, 1, rate);
    return sound;
  }

  function A8(i, e) {
    let t = St(i, 1.5),
      n = [0, 0, 0, 0];
    Se(t, at(i, e, 0.02, 0.004, { hp: 2500 }), 0, 0.9, i);
    let s = [184, 207, 233, 258];
    for (let a = 0; a < Math.round(1.1 * i); a++) {
      let l = a / i,
        c = Math.pow(0.16, l / 1) * (1 + 0.06 * Math.sin(vt * (9 - 5 * l) * l)),
        u = 0;
      for (let f = 0; f < 4; f++)
        ((n[f] += (vt * s[f] * c) / i),
          (u +=
            Math.sin(n[f]) +
            0.5 * Math.sin(2 * n[f]) +
            0.3 * Math.sin(3 * n[f])));
      let h = 0.6 + 0.4 * Math.sign(Math.sin(vt * (26 - 16 * l) * l));
      t[a] += u * 0.16 * h * Math.exp(-l / 0.55) * (1 - Math.exp(-l / 0.01));
    }
    let o = Qn(i, 1, e);
    (di(o, "bp", Vo(3200, 500), 1, i),
      Se(t, lo(o, i, co(0.35, 0.01)), 0, 0.3, i));
    let r = 0.72;
    return (
      Se(t, at(i, e, 0.2, 0.035, { lp: 3e3 }), r, 1, i),
      Se(t, ei(i, 0.12, 130, 55, 0.02, 0.035), r, 0.8, i),
      Se(
        t,
        dn(
          i,
          0.4,
          [
            [705, 0.07, 1],
            [1490, 0.05, 0.7],
            [2610, 0.035, 0.5],
            [4020, 0.02, 0.3],
          ],
          e,
        ),
        r,
        0.28,
        i,
      ),
      Se(
        t,
        Jc(i, e, 0.7, 26, {
          from: 0.02,
          fall: 1.7,
          hp: 1500,
          ampFall: 0.2,
          maxLen: 0.008,
        }),
        r,
        0.5,
        i,
      ),
      Se(
        t,
        dn(
          i,
          0.2,
          [
            [1900, 0.03, 1],
            [3350, 0.02, 0.6],
          ],
          e,
        ),
        r + 0.19,
        0.14,
        i,
      ),
      Wo(t, 1.4)
    );
  }
  function R8(i, e) {
    let t = St(i, 1.9),
      n = 0,
      s = 0,
      o = St(i, 1.3);
    for (let r = 0; r < o.length; r++) {
      let a = r / i,
        l = 30 + 112 * Math.pow(1 - a / 1.3, 1.6);
      ((n += l / i),
        (s += (180 + 1050 * Math.exp(-a / 0.3)) / i),
        (o[r] =
          (2 * (n - Math.floor(n)) - 1) *
            (1 - Math.exp(-a / 0.02)) *
            Math.pow(1 - a / 1.3, 0.7) +
          Math.sin(vt * s) * 0.25 * Math.exp(-a / 0.4)));
    }
    (di(o, "lp", Vo(1100, 160), 2.5, i),
      Se(t, o, 0, 0.55, i),
      Se(t, at(i, e, 0.03, 0.006, { hp: 2e3 }), 0, 0.5, i));
    for (let [r, a, l] of [
      [0.62, 1, 1],
      [0.84, 0.75, 1.22],
      [0.98, 0.5, 0.86],
      [1.17, 0.42, 1.4],
      [1.33, 0.22, 1.1],
    ])
      (Se(t, ei(i, 0.1, 105 * l, 48, 0.02, 0.035), r, a * 0.9, i),
        Se(t, at(i, e, 0.08, 0.016, { lp: 2400 }), r, a * 0.8, i),
        Se(
          t,
          dn(
            i,
            0.3,
            [
              [388 * l, 0.07, 1],
              [861 * l, 0.05, 0.7],
              [1540 * l, 0.035, 0.5],
              [2750 * l, 0.02, 0.35],
            ],
            e,
          ),
          r,
          a * 0.3,
          i,
        ));
    return (
      Se(
        t,
        Jc(i, e, 1, 22, {
          from: 0,
          fall: 1.2,
          hp: 1800,
          ampFall: 0.4,
          maxLen: 0.007,
        }),
        0.62,
        0.3,
        i,
      ),
      Wo(ml(t, 0.55), 1.5)
    );
  }
  function C8(i, e, t) {
    let n = St(i, 0.52),
      s = t ? 622 : 1320,
      o = s * 1.4142,
      r = 0,
      a = (l, c, u, h) => {
        let f = Math.round(c * i),
          p = Math.round(l * i);
        for (let d = 0; d < f; d++) {
          let v = d / f,
            g = d / i;
          r += (vt * u * (1 + h * v)) / i;
          let x = Math.sin(
            r + 1.6 * Math.sin(r * 0.25) + 0.4 * Math.sin(vt * 71 * g),
          );
          n[p + d] +=
            Math.tanh(x * 2.2) *
            Math.min(1, d / (0.004 * i), (f - d) / (0.012 * i));
        }
      };
    return (
      a(0, 0.09, s, 0),
      a(0.12, 0.17, o, -0.05),
      t && a(0.3, 0.2, s * 0.5, 0.5),
      tn(n, "bp", t ? 1100 : 2100, 0.6, i),
      Se(n, at(i, e, 0.4, 0.2, { hp: 4e3, att: 0.02 }), 0, 0.03, i),
      n
    );
  }
  function P8(i, e, t) {
    let n = St(i, 0.6),
      s = n.length,
      o = 0.55,
      r = 0,
      a = 0;
    for (let c = 0; c < s; c++) {
      let u = c / i,
        h = Math.min(1, u / o),
        f = Math.pow(h, 1.4) * (u < o ? 1 : Math.exp(-(u - o) / 0.008));
      if (t) {
        ((r += (170 + 380 * h * h) / i), (a += (680 + 900 * h) / i));
        let p = 2 * (r - Math.floor(r)) - 1;
        n[c] =
          (p * (0.7 + 0.3 * Math.sin(vt * 38 * u)) + 0.35 * Math.sin(vt * a)) *
          f;
      } else
        ((r += (620 + 1900 * h * h * h) / i),
          (a += ((1240 + 3800 * h * h * h) * 1.003) / i),
          (n[c] =
            (Math.sin(vt * r) +
              0.4 * Math.sin(vt * a) +
              0.25 * Math.sign(Math.sin(vt * r * 0.5))) *
            f *
            (0.8 + 0.2 * Math.sin(vt * (20 + 60 * h) * u))));
    }
    (tn(n, "lp", t ? 2600 : 7e3, 0.7, i), tn(n, "hp", t ? 120 : 400, 0.7, i));
    let l = t ? 7 : 5;
    for (let c = 0; c < l; c++) {
      let u = o * Math.sqrt(c / l);
      Se(
        n,
        dn(
          i,
          0.03,
          [
            [t ? 1500 : 3800, 0.004, 1],
            [t ? 2600 : 6100, 0.003, 0.6],
          ],
          e,
        ),
        u,
        0.12 + (0.2 * c) / l,
        i,
      );
    }
    return n;
  }
  function I8(i, e, t) {
    let n = St(i, 3),
      s = t ? 0.9 : 1;
    (Se(n, at(i, e, 0.03, 0.006, { hp: 1500 }), 0, 1.8, i),
      Se(n, ei(i, 1.6, 96 * s, 27, 0.16, 0.36, 0.001), 0, 0.85, i));
    let o = Qn(i, 1.6, e);
    (di(o, "lp", Vo(2800, 260, 0.5), 0.7, i),
      Se(n, lo(o, i, co(0.26, 0.002)), 0, 3.2, i));
    let r = Qn(i, 2.6, e);
    (tn(r, "lp", 120, 0.7, i),
      Se(n, lo(r, i, co(0.7, 0.03)), 0, 2.2, i),
      Se(n, at(i, e, 0.5, 0.09, { bp: 520 * s, q: 1.2 }), 0, 1.3, i),
      Se(
        n,
        Jc(i, e, 2.5, 120, {
          from: 0.25,
          fall: 1.5,
          hp: 1500,
          lp: 9e3,
          ampFall: 0.8,
          maxLen: 0.01,
        }),
        0,
        0.5,
        i,
      ));
    for (let a = 0; a < 7; a++) {
      let l = Xt(e, 900, 3600);
      Se(
        n,
        dn(
          i,
          0.2,
          [
            [l, Xt(e, 0.02, 0.06), 1],
            [l * 1.61, 0.02, 0.5],
          ],
          e,
        ),
        Xt(e, 0.4, 1.9),
        Xt(e, 0.03, 0.09),
        i,
      );
    }
    return Wo(ml(n, 0.36), 1.7);
  }
  function* D8(i, e, t) {
    let n = St(i, 6.5),
      s = Qn(i, 6.4, e);
    (yield, di(s, "lp", Vo(t ? 520 : 380, 70, 0.6), 0.7, i), yield);
    let o = [];
    for (let a = 0; a < 9; a++)
      o.push([Xt(e, 0.05, 3.6), Xt(e, 0.12, 0.5), Xt(e, 0.4, 1)]);
    for (let a = 0; a < s.length; a++) {
      let l = a / i,
        c = 0;
      for (let [u, h, f] of o) {
        let p = (l - u) / h;
        c += f * Math.exp(-p * p);
      }
      s[a] *= (0.25 + c) * Math.exp(-l / 1.9) * (1 - Math.exp(-l / 0.05));
    }
    (Se(n, s, 0, 1, i), yield);
    let r = Qn(i, 6, e);
    return (
      tn(r, "bp", 48, 1.2, i),
      Se(n, lo(r, i, co(2, 0.2)), 0.05, 3, i),
      t && Se(n, at(i, e, 0.3, 0.06, { hp: 300, lp: 2500 }), 0.02, 0.25, i),
      n
    );
  }
  var jb = [0, 1, 0.435, 0.268, 0.19, 0.145, 0.116, 0.097];
  function L8(i, e) {
    let t = St(i, 5),
      n = t.length;
    for (let s = 0; s < n; s++) {
      let o = s / i,
        r = 0.0025 * Math.sin(vt * 4.3 * o),
        a =
          Math.min(1, o / 0.45) *
          Math.min(1, (5 - o) / 1.5) *
          (o < 3.2 ? 1 : Math.exp(-(o - 3.2) / 0.7)),
        l = 0;
      for (let c = 1; c <= 7; c++)
        l += Math.sin(vt * 92.5 * c * o * (1 + r) + c) * jb[c];
      for (let c = 1; c <= 4; c++)
        l += 0.45 * Math.sin(vt * 138.6 * c * o + c * 2) * jb[c];
      t[s] = l * a;
    }
    return (tn(t, "lp", 520, 0.7, i), t);
  }
  function k8(i, e, t) {
    let n = St(i, 1.4),
      s = t ? 3 : 4,
      o = 0.02;
    for (let r = 0; r < s; r++) {
      let a = Xt(e, 0.17, 0.26) * (t ? 1.4 : 1),
        l = Math.round(a * i),
        c = Math.round(o * i),
        u = (t ? 1250 : 1550) * (1 - r * 0.04),
        h = 0;
      for (let f = 0; f < l && c + f < n.length; f++) {
        let p = f / l,
          d = u * (1 + 0.55 * Math.sin(Math.PI * Math.pow(p, 0.6)) - 0.25 * p);
        h += (vt * d) / i;
        let v = 1 + 0.3 * Math.sin((vt * 63 * f) / i);
        n[c + f] +=
          (Math.sin(h) +
            0.6 * Math.sin(2 * h + 0.5) +
            0.35 * Math.sin(3 * h) +
            0.15 * Math.sin(4 * h)) *
          v *
          Math.pow(Math.sin(Math.PI * p), 0.7) *
          (1 - r * 0.14);
      }
      o += a + Xt(e, 0.05, 0.12);
    }
    return (tn(n, "lp", 4200, 0.7, i), n);
  }
  function N8(i, e) {
    let t = St(i, 0.09);
    return (
      Se(
        t,
        dn(
          i,
          0.08,
          [
            [1820, 0.009, 1],
            [2730, 0.007, 0.6],
            [640, 0.012, 0.5],
          ],
          e,
        ),
        0,
        1,
        i,
      ),
      Se(t, at(i, e, 0.004, 0.001, { hp: 2500 }), 0, 0.5, i),
      t
    );
  }
  function B8(i, e) {
    let t = St(i, 0.06);
    return (
      Se(
        t,
        dn(
          i,
          0.05,
          [
            [3200, 0.008, 1],
            [4800, 0.005, 0.3],
          ],
          e,
        ),
        0,
        1,
        i,
      ),
      t
    );
  }
  function V8(i, e) {
    let s = Qn(i, 8.5, e),
      o = Float32Array.from(s);
    (di(
      s,
      "bp",
      (r) => {
        let a = r * 8.5;
        return (
          380 +
          190 * Math.sin((vt * a) / 8) +
          90 * Math.sin((vt * a) / 2.667 + 1)
        );
      },
      1.3,
      i,
    ),
      di(
        o,
        "bp",
        (r) => {
          let a = r * 8.5;
          return 1350 + 260 * Math.sin((vt * a) / 4 + 2);
        },
        9,
        i,
      ));
    for (let r = 0; r < s.length; r++) {
      let a = r / i;
      s[r] =
        s[r] * (0.7 + 0.3 * Math.sin((vt * a) / 8 + 0.5)) +
        o[r] * 0.22 * Math.pow(0.5 + 0.5 * Math.sin((vt * a) / 4 + 1), 2);
    }
    return Rv(s, i * 8, !0);
  }
  function n_(i, e, t) {
    let n = Math.round(0.42 * i),
      s = new Float32Array(n),
      o = 0,
      r = 0,
      a = 0,
      l = 0,
      c = 0;
    for (let u = 0; u < n; u++) {
      let h = u / i;
      ((o += e / i),
        (o -= Math.floor(o)),
        (r += (e * 0.5) / i),
        (r -= Math.floor(r)));
      let f = 2 * o - 1 + 0.4 * (r < 0.5 ? 1 : -1);
      ((u & 15) === 0 &&
        (c = 1 - Math.exp((-vt * (300 + 2600 * t * Math.exp(-h / 0.06))) / i)),
        (a += (f - a) * c),
        (l += (a - l) * c),
        (s[u] = l * Math.exp(-h / 0.1) * Math.min(1, u / 40)));
    }
    return em(s, i, 0, 0.03);
  }
  function $c(i, e, t) {
    let n = Math.round(t * i),
      s = new Float32Array(n),
      o = 0,
      r = 0,
      a = 0,
      l = 0,
      c = null;
    for (let u = 0; u < n; u++) {
      let h = u / i,
        f = u / n,
        p = Math.pow(Math.sin(Math.PI * Math.pow(f, 0.8)), 1.5),
        d = 1 + 0.004 * Math.sin(vt * 5.1 * h) * Math.min(1, h);
      ((o += (e * d) / i),
        (o -= Math.floor(o)),
        (r += (e * 1.004 * d) / i),
        (r -= Math.floor(r)),
        (u & 31) === 0 && (c = Av("lp", 240 + 1700 * p * p, 1.1, i)));
      let v = 2 * o - 1 + (2 * r - 1),
        g = c[0] * v + a;
      ((a = c[1] * v - c[3] * g + l),
        (l = c[2] * v - c[4] * g),
        (s[u] = g * p * 0.5));
    }
    return s;
  }
  function Pf(i, e, t) {
    let n = dn(i, t, [
        [e, t * 0.3, 1],
        [e * 2.003, t * 0.18, 0.4],
        [e * 3.01, t * 0.1, 0.18],
        [e * 4.2, t * 0.05, 0.1],
        [e * 0.5, t * 0.3, 0.25],
      ]),
      s = Math.round(0.006 * i);
    for (let o = 0; o < s; o++) n[o] *= o / s;
    return em(n, i, 0, 0.2);
  }
  function* Z8(i) {
    let e = St(i, 2.8);
    ([57, 62, 65, 69].forEach((t, n) => {
      (Se(e, Pf(i, Ns(t), 1.6), n * 0.15, 0.45 + n * 0.08, i),
        Se(e, n_(i, Ns(t), 1), n * 0.15, 0.3, i));
    }),
      Se(e, ei(i, 0.8, 73.4, 36.7, 0.1, 0.25, 0.002), 0.45, 0.7, i));
    for (let t of [50, 57, 62, 64])
      (Se(e, $c(i, Ns(t), 2.2), 0.45, 0.14, i), yield);
    return e;
  }
  function* j8(i) {
    let e = St(i, 4.2);
    (Se(e, ei(i, 1, 73.4, 36.7, 0.1, 0.3, 0.002), 0, 0.9, i),
      Se(e, ei(i, 1, 73.4, 36.7, 0.1, 0.3, 0.002), 0.6, 0.7, i));
    for (let t of [50, 57, 62, 65])
      (Se(e, $c(i, Ns(t), 1.5), 0, 0.16, i), yield);
    for (let t of [48, 55, 60, 64])
      (Se(e, $c(i, Ns(t), 1.4), 0.6, 0.16, i), yield);
    for (let t of [50, 57, 62, 65, 69])
      (Se(e, $c(i, Ns(t), 2.9), 1.2, 0.17, i), yield);
    return (
      [62, 65, 69, 74].forEach((t, n) =>
        Se(e, Pf(i, Ns(t), 2), 1.2 + n * 0.15, 0.4, i),
      ),
      e
    );
  }
  function* J8(i) {
    let e = St(i, 6);
    Se(e, ei(i, 1.4, 73.4, 36.7, 0.15, 0.4, 0.003), 0, 0.9, i);
    for (let [t, n] of [
      [38, 1],
      [50, 0.8],
      [57, 0.7],
      [62, 0.7],
      [66, 0.7],
      [69, 0.5],
    ])
      (Se(e, $c(i, Ns(t), 5.6), 0, 0.14 * n, i), yield);
    return (
      [62, 66, 69, 74, 78, 81].forEach((t, n) => {
        (Se(e, Pf(i, Ns(t), 3), 0.3 + n * 0.3, 0.42, i),
          Se(e, Pf(i, Ns(t), 3), 0.75 + n * 0.3, 0.12, i));
      }),
      e
    );
  }
  function K8(i, e) {
    let t = St(i, 3.8),
      n = t.length,
      s = [0, 0, 0];
    for (let o = 0; o < n; o++) {
      let r = o / i,
        a = Math.pow(2, -1.1 * Math.pow(r / 3.8, 0.7)),
        l = 0;
      ([73.42, 110, 146.83].forEach((c, u) => {
        ((s[u] += (c * a * (1 + u * 0.002)) / i),
          (s[u] -= Math.floor(s[u])),
          (l += (2 * s[u] - 1) * (u === 1 ? 0.6 : 1)));
      }),
        (t[o] =
          l * 0.3 * Math.pow(1 - r / 3.8, 1.3) * (1 - Math.exp(-r / 0.01))));
    }
    return (
      di(t, "lp", Vo(1500, 110, 0.7), 1.2, i),
      Se(t, ei(i, 1.2, 82, 30, 0.12, 0.35, 0.002), 0, 1, i),
      Se(t, at(i, e, 0.3, 0.06, { lp: 300 }), 0, 0.8, i),
      t
    );
  }
  function Q8(i, e) {
    let t = (n, s) => {
      let o = St(i, 1.4),
        r = [
          [0.062, 0.55],
          [0.089, 0.42],
          [0.118, 0.36],
          [0.151, 0.26],
          [0.178, 0.2],
          [0.243, 0.1],
        ];
      for (let [l, c] of r)
        Se(
          o,
          at(i, n, 0.01, 0.0018, { hp: 700, lp: 5500 }),
          l * (s ? 1.07 : 0.96) + Xt(n, 0, 0.006),
          c * Xt(n, 0.6, 1.15),
          i,
        );
      let a = Qn(i, 1.3, n);
      return (
        tn(a, "hp", 300, 0.7, i),
        di(a, "lp", Vo(6e3, 900, 0.6), 0.7, i),
        Se(o, lo(a, i, co(0.27, 0.04)), 0.04, 0.045, i),
        o
      );
    };
    return [t(ao(Math.floor(e() * 1e9)), 0), t(ao(Math.floor(e() * 1e9)), 1)];
  }
  function eC(i, e) {
    let t = (n, s) => {
      let o = St(i, 2.2),
        r = Qn(i, 2.18, n);
      (di(r, "lp", Vo(5200, 650, 0.5), 0.7, i),
        Se(o, lo(r, i, co(0.33, 0.006)), 0.012, 0.3, i));
      let a = Qn(i, 2.1, n);
      (tn(a, "lp", 260, 0.7, i), Se(o, lo(a, i, co(0.4, 0.01)), 0.012, 0.5, i));
      for (let [l, c] of [
        [0.018, 0.7],
        [0.031, 0.55],
        [0.047, 0.45],
        [0.093, 0.3],
        [0.139, 0.2],
      ])
        Se(
          o,
          at(i, n, 0.008, 0.0015, { lp: 4500 }),
          l * (s ? 1.09 : 0.95),
          c,
          i,
        );
      return o;
    };
    return [t(ao(Math.floor(e() * 1e9)), 0), t(ao(Math.floor(e() * 1e9)), 1)];
  }
  var ki = 44100,
    Xn = 32e3,
    pl = 22050,
    Go = {
      ...m416IceAudioDefinitions(),
      ankylo_spawn: { gen: mechaSample("ankylo_spawn"), n: 1, sr: 24000, peak: .9, bus: "world", max: 3, pri: 8, ref: 21, boot: true },
      ankylo_small_spawn: { gen: mechaSample("ankylo_small_spawn"), n: 1, sr: 24000, peak: .8, bus: "world", max: 4, pri: 6, ref: 12, boot: true },
      ankylo_death: { gen: mechaSample("ankylo_death"), n: 1, sr: 24000, peak: .94, bus: "world", max: 3, pri: 9, ref: 21, boot: true },
      raptor_spawn: { gen: mechaSample("raptor_spawn"), n: 1, sr: 24000, peak: .86, bus: "world", max: 3, pri: 7, ref: 17, boot: true },
      raptor_death: { gen: mechaSample("raptor_death"), n: 1, sr: 24000, peak: .9, bus: "world", max: 3, pri: 8, ref: 17, boot: true },
      sentry_shot: {
        gen: () => Float32Array.from(new Int16Array(assetBytes(sentryShotAudio)), sample => sample / 32768),
        n: 1, sr: Xn, peak: .9, bus: "world", max: 4, pri: 7, ref: 7, boot: true,
      },
      rifle_shot: {
        gen: playerAkSample("rifle_shot"),
        n: 3,
        sr: Xn,
        peak: 0.97,
        bus: "near",
        max: 5,
        pri: 9,
        boot: 1,
      },
      player_magin: { gen: playerAkSample("player_magin"), n: 1, sr: Xn, peak: .72, bus: "near", max: 1, pri: 8, boot: true },
      player_jump_grunt: { gen: playerAkSample("player_jump_grunt"), n: 2, sr: Xn, peak: .85, bus: "dry", max: 1, pri: 8, boot: true },
      player_pain_grunt: { gen: playerAkSample("player_pain_grunt"), n: 3, sr: Xn, peak: .9, bus: "dry", max: 1, pri: 9, boot: true },
      player_sprint_breath: { gen: playerAkSample("player_sprint_breath"), n: 1, sr: Xn, peak: .7, bus: "dry", loop: true, boot: true },
      player_regen_breath: { gen: playerAkSample("player_regen_breath"), n: 1, sr: Xn, peak: .7, bus: "dry", loop: true, boot: true },
      rifle_tail_out: {
        gen: QR,
        n: 2,
        sr: Xn,
        peak: 0.5,
        bus: "dry",
        max: 3,
        pri: 8,
        boot: 1,
      },
      rifle_tail_in: {
        gen: e8,
        n: 2,
        sr: Xn,
        peak: 0.62,
        bus: "dry",
        max: 3,
        pri: 8,
        boot: 1,
      },
      rifle_dry: {
        gen: t8,
        n: 1,
        sr: ki,
        peak: 0.5,
        bus: "near",
        max: 2,
        pri: 6,
        boot: 1,
      },
      reload_magout: {
        gen: n8,
        n: 1,
        sr: ki,
        peak: 0.6,
        bus: "near",
        max: 2,
        pri: 6,
      },
      reload_magin: {
        gen: i8,
        n: 1,
        sr: ki,
        peak: 0.65,
        bus: "near",
        max: 2,
        pri: 6,
      },
      reload_bolt: {
        gen: s8,
        n: 1,
        sr: ki,
        peak: 0.8,
        bus: "near",
        max: 2,
        pri: 6,
      },
      shell_bounce: {
        gen: o8,
        n: 3,
        sr: ki,
        peak: 0.3,
        bus: "world",
        max: 4,
        pri: 1,
        ref: 2,
        roll: 1,
      },
      step_concrete: {
        gen: r8,
        n: 4,
        sr: Xn,
        peak: 0.45,
        bus: "near",
        max: 3,
        pri: 3,
        boot: 1,
      },
      step_water: {
        gen: a8,
        n: 3,
        sr: Xn,
        peak: 0.5,
        bus: "near",
        max: 3,
        pri: 3,
        boot: 1,
      },
      step_metal: {
        gen: l8,
        n: 3,
        sr: Xn,
        peak: 0.5,
        bus: "near",
        max: 3,
        pri: 3,
        boot: 1,
      },
      land: { gen: c8, n: 1, sr: Xn, peak: 0.7, bus: "near", max: 2, pri: 4 },
      jump: { gen: u8, n: 1, sr: Xn, peak: 0.35, bus: "near", max: 2, pri: 3 },
      hurt: { gen: h8, n: 1, sr: Xn, peak: 0.85, bus: "dry", max: 2, pri: 8 },
      ear_ring: {
        gen: f8,
        n: 1,
        sr: pl,
        peak: 0.2,
        bus: "dry",
        max: 1,
        pri: 5,
      },
      impact_metal: {
        gen: d8,
        n: 3,
        sr: ki,
        peak: 0.7,
        bus: "world",
        max: 4,
        pri: 4,
        ref: 4,
        roll: 0.7,
      },
      impact_concrete: {
        gen: p8,
        n: 3,
        sr: ki,
        peak: 0.7,
        bus: "world",
        max: 4,
        pri: 4,
        ref: 4,
        roll: 0.7,
      },
      impact_wood: {
        gen: m8,
        n: 2,
        sr: ki,
        peak: 0.7,
        bus: "world",
        max: 3,
        pri: 4,
        ref: 4,
        roll: 0.7,
      },
      impact_water: {
        gen: g8,
        n: 2,
        sr: Xn,
        peak: 0.6,
        bus: "world",
        max: 3,
        pri: 4,
        ref: 4,
        roll: 0.7,
      },
      impact_enemy: {
        gen: v8,
        n: 3,
        sr: ki,
        peak: 0.75,
        bus: "world",
        max: 4,
        pri: 5,
        ref: 5,
        roll: 0.6,
      },
      impact_glass: {
        gen: x8,
        n: 1,
        sr: ki,
        peak: 0.6,
        bus: "world",
        max: 2,
        pri: 4,
        ref: 4,
        roll: 0.7,
      },
      whiz: {
        gen: b8,
        n: 3,
        sr: ki,
        peak: 0.5,
        bus: "world",
        max: 3,
        pri: 5,
        ref: 2.5,
        roll: 0.6,
      },
      ricochet: {
        gen: y8,
        n: 3,
        sr: ki,
        peak: 0.4,
        bus: "world",
        max: 2,
        pri: 3,
        ref: 5,
        roll: 0.6,
      },
      ankylosaurus_fire: {
        gen: S8,
        n: 2,
        sr: ki,
        peak: 0.95,
        bus: "world",
        max: 5,
        pri: 7,
        ref: 8,
        roll: 0.5,
      },
      giga_bite_v2: { gen: bossMoveSample("giga_bite_v2"), n: 1, sr: 24000, peak: .9, bus: "world", max: 6, pri: 8, ref: 14, boot: true },
      spino_death_v2: { gen: bossMoveSample("spino_death_v2"), n: 1, sr: 24000, peak: .92, bus: "world", max: 1, pri: 9, ref: 25, boot: true },
      spino_roar: { gen: spinoSample("spino_roar"), n: 2, sr: 24000, peak: .92, bus: "world", max: 1, pri: 9, ref: 18, boot: true },
      spino_death: { gen: spinoSample("spino_death"), n: 1, sr: 24000, peak: .9, bus: "world", max: 1, pri: 9, ref: 18, boot: true },
      spino_charge: { gen: spinoSample("spino_charge"), n: 1, sr: 24000, peak: .85, bus: "world", max: 1, pri: 9, ref: 16, boot: true },
      spino_beam_start: { gen: spinoSample("spino_beam_start"), n: 1, sr: 24000, peak: .94, bus: "world", max: 1, pri: 9, ref: 18, boot: true },
      spino_beam_loop: { gen: spinoSample("spino_beam_loop"), n: 1, sr: 24000, peak: .87, bus: "world", loop: true, ref: 18, boot: true },
      spino_beam_tail: { gen: spinoSample("spino_beam_tail"), n: 1, sr: 24000, peak: .83, bus: "world", max: 1, pri: 8, ref: 16, boot: true },
      giga_step: { gen: gigaSample("giga_step"), n: 4, sr: 24000, peak: .83, bus: "world", max: 3, pri: 5, ref: 9, boot: true },
      giga_roar: { gen: gigaSample("giga_roar"), n: 1, sr: 24000, peak: .92, bus: "world", max: 4, pri: 9, ref: 15, boot: true },
      giga_death: { gen: gigaSample("giga_death"), n: 1, sr: 24000, peak: .9, bus: "world", max: 1, pri: 9, ref: 15, boot: true },
      giga_foley: { gen: gigaSample("giga_foley"), n: 1, sr: 24000, peak: .65, bus: "world", loop: true, ref: 6, boot: true },
      giga_fire: { gen: gigaFireNoise, n: 1, sr: 24000, peak: .72, bus: "world", loop: true, ref: 10, boot: true },
      giga_ignite: { gen: gigaFireIgnition, n: 1, sr: 24000, peak: .8, bus: "world", max: 1, pri: 8, ref: 10, boot: true },
      ankylosaurus_step: {
        gen: T8,
        n: 3,
        sr: Xn,
        peak: 0.7,
        bus: "world",
        max: 4,
        pri: 3,
        ref: 5,
        roll: 0.8,
      },
      ankylosaurus_die: {
        gen: R8,
        n: 1,
        sr: Xn,
        peak: 0.9,
        bus: "world",
        max: 3,
        pri: 7,
        ref: 7,
        roll: 0.5,
      },
      telegraph: {
        gen: P8,
        n: 2,
        sr: Xn,
        peak: 0.42,
        bus: "world",
        max: 4,
        pri: 6,
        ref: 6,
        roll: 0.6,
      },
      alert: {
        gen: C8,
        n: 2,
        sr: Xn,
        peak: 0.5,
        bus: "world",
        max: 3,
        pri: 6,
        ref: 8,
        roll: 0.5,
      },
      explosion: {
        gen: I8,
        n: 2,
        sr: ki,
        peak: 0.97,
        bus: "world",
        max: 3,
        pri: 10,
        ref: 12,
        roll: 0.5,
      },
      thunder: { gen: D8, n: 2, sr: pl, peak: 0.8, bus: "dry", max: 2, pri: 6 },
      ui_click: {
        gen: N8,
        n: 1,
        sr: ki,
        peak: 0.3,
        bus: "dry",
        max: 2,
        pri: 9,
      },
      ui_hover: {
        gen: B8,
        n: 1,
        sr: ki,
        peak: 0.12,
        bus: "dry",
        max: 2,
        pri: 9,
      },
      objective: {
        gen: Z8,
        n: 1,
        sr: Xn,
        peak: 0.6,
        bus: "music",
        max: 1,
        pri: 9,
      },
      objective_all: {
        gen: j8,
        n: 1,
        sr: Xn,
        peak: 0.65,
        bus: "music",
        max: 1,
        pri: 9,
      },
      complete: {
        gen() {
          const samples = new Int16Array(assetBytes(victoryAudio));
          return [0, 1].map(channel => Float32Array.from(
            { length: samples.length / 2 }, (_, index) => samples[index * 2 + channel] / 32768));
        },
        n: 1,
        sr: Xn,
        peak: 0.82,
        bus: "dry",
        boot: true,
        max: 1,
        pri: 9,
      },
      death: {
        gen: () => Float32Array.from(new Int16Array(assetBytes(characterDeathVoice.pcm)), sample => sample / 32768),
        n: 1, sr: 24000, peak: .9, bus: "dry", max: 1, pri: 10, boot: true,
      },
      ankylosaurus_servo: {
        gen: M8,
        n: 1,
        sr: Xn,
        peak: 0.42,
        loop: 1,
        ref: 4,
        roll: 1,
      },
      wind: { gen: V8, n: 1, sr: pl, peak: 0.5, loop: 1 },
      ir_outdoor: { gen: Q8, n: 1, sr: ki, peak: 0.9, ir: 1 },
      ir_shed: { gen: eC, n: 1, sr: ki, peak: 0.9, ir: 1 },
    },
    i_ = {
      step: "step_concrete",
      impact: "impact_concrete",
      hurt: "hurt",
      objective_done: "objective",
      extraction: "complete",
      enemy_alert: "alert",
    },
    s_ = (i) => i && typeof i.next == "function";
  function o_(i, e, t) {
    let n = Array.isArray(e) ? e : [e];
    if (!i.loop)
      for (let r of n) em(r, t, i.ir ? 0 : 3e-4, i.ir ? 0.05 : 0.012);
    let s = 0;
    for (let r of n) s = Math.max(s, Qb(r));
    let o = s > 0 ? i.peak / s : 1;
    for (let r of n) ml(r, o);
    return { sr: t, ch: n, loop: !!i.loop };
  }
  function r_(i, e = 0, t) {
    let n = Go[i];
    if (!n) return null;
    let s = t || n.sr,
      o = e % n.n,
      r = n.gen(s, ao(Kb(i) + o * 7919), o);
    if (s_(r)) {
      let a;
      do a = r.next();
      while (!a.done);
      r = a.value;
    }
    return o_(n, r, s);
  }
  function a_(i, e = 0, t) {
    let n = Go[i];
    if (!n) return null;
    let s = t || n.sr,
      o = e % n.n,
      r = n.gen(s, ao(Kb(i) + o * 7919), o),
      a = null;
    return {
      step() {
        if (a) return a;
        if (s_(r)) {
          let l = r.next();
          if (!l.done) return null;
          r = l.value;
        }
        return (a = o_(n, r, s));
      },
    };
  }
  var pi = (i, e, t) => Math.min(t, Math.max(e, i)),
    Pv = (i, e, t) => {
      let n = pi((t - i) / (e - i), 0, 1);
      return n * n * (3 - 2 * n);
    },
    l_ = {
      metal: "impact_metal",
      concrete: "impact_concrete",
      wood: "impact_wood",
      water: "impact_water",
      glass: "impact_glass",
      dirt: "impact_concrete",
      rubber: "impact_wood",
    },
    Iv = {
      metal: "step_metal",
      water: "step_water",
      concrete: "step_concrete",
      wood: "step_concrete",
      dirt: "step_concrete",
      glass: "step_concrete",
      rubber: "step_concrete",
    },
    tC = new Set([
      "thunder",
      "objective",
      "objective_all",
      "complete",
      "death",
      "explosion",
      "rifle_tail_in",
      "ankylosaurus_die",
      "ear_ring",
    ]),
    nC = [
      "ir_outdoor",
      "ir_shed",
      "whiz",
      "reload_magout",
      "reload_magin",
      "reload_bolt",
      "shell_bounce",
      "impact_concrete",
      "impact_metal",
      "land",
      "jump",
      "hurt",
      "wind",
      "impact_enemy",
      "impact_wood",
      "impact_water",
      "impact_glass",
      "ricochet",
      "ankylosaurus_servo",
      "alert",
      "telegraph",
      "ankylosaurus_fire",
      "ankylosaurus_step",
      "ui_click",
      "ui_hover",
      "ankylosaurus_die",
      "explosion",
      "ear_ring",
      "death",
      "objective",
      "thunder",
      "objective_all",
      "complete",
    ];
  function iC() {
    let i = () => {},
      e = { setPos: i, setGain: i, setPitch: i, stop: i };
    return {
      silent: !0,
      update: i,
      resume: i,
      play: i,
      loop: () => e,
      setIntensity: i,
      setInterior: i,
      setVolume: i,
      setPaused: i,
      debug: () => ({ state: "none" }),
      names: Object.keys(Go),
      ready: Promise.resolve(),
    };
  }
  async function c_(i) {
    let e =
        typeof window < "u" &&
        (window.AudioContext || window.webkitAudioContext),
      t = null;
    try {
      e && (t = new e({ latencyHint: "interactive" }));
    } catch {
      t = null;
    }
    return t
      ? u_(i, t, null)
      : (console.warn("[audio] WebAudio unavailable \u2014 running silent"),
        iC());
  }
  function u_(i, e, t) {
    let n = i.events,
      s = Math.random,
      o = () => (t ? !0 : e.state === "running"),
      r = t ? t.bufs : new Map(),
      a = new Map(),
      l = 0,
      c = 0,
      u = 0;
    function h(te, he) {
      let pe = e.createBuffer(he.ch.length, he.ch[0].length, he.sr);
      for (let ye = 0; ye < he.ch.length; ye++)
        pe.getChannelData(ye).set(he.ch[ye]);
      (r.set(te, pe), c++);
      let ge = a.get(te);
      if (ge) {
        a.delete(te);
        for (let ye of ge)
          try {
            ye(pe);
          } catch (Le) {
            console.error("[audio] ready callback", Le);
          }
      }
      return pe;
    }
    let f = (te) => (Go[te].ir ? e.sampleRate : void 0);
    function p(te, he) {
      let pe = performance.now(),
        ge = h(te + "#" + he, r_(te, he, f(te)));
      return ((l += performance.now() - pe), ge);
    }
    let d = [],
      v = new Set();
    for (let te of [...nC, ...Object.keys(Go)]) {
      let he = Go[te];
      if (!(!he || v.has(te))) {
        v.add(te);
        for (let pe = 0; pe < he.n; pe++)
          r.has(te + "#" + pe) ||
            (he.boot
              ? p(te, pe)
              : d.push({ name: te, v: pe, k: te + "#" + pe, steps: null }));
      }
    }
    u = l;
    let g,
      x = new Promise((te) => {
        g = te;
      });
    function y() {
      let te = performance.now();
      for (; d.length; ) {
        let he = d[0];
        if (r.has(he.k)) {
          d.shift();
          continue;
        }
        he.steps || (he.steps = a_(he.name, he.v, f(he.name)));
        let pe = null;
        try {
          pe = he.steps.step();
        } catch (ge) {
          (console.error("[audio] synthesis failed for " + he.k, ge),
            d.shift());
          continue;
        }
        if (
          (pe && (h(he.k, pe), d.shift()),
          performance.now() - te > 6)
        )
          break;
      }
      ((l += performance.now() - te), d.length ? setTimeout(y, 12) : g());
    }
    t ? g() : setTimeout(y, 120);
    function b(te, he, pe) {
      let ge = te + "#" + he,
        ye = r.get(ge);
      if (ye) {
        pe(ye);
        return;
      }
      (a.has(ge) || a.set(ge, []), a.get(ge).push(pe));
      let Le = d.findIndex((ke) => ke.k === ge);
      if (Le > 0 && !d[Le].steps) {
        let [ke] = d.splice(Le, 1);
        d.splice(d[0] && d[0].steps ? 1 : 0, 0, ke);
      }
    }
    let m = (te) => {
        let he = e.createGain();
        return ((he.gain.value = te), he);
      },
      A = m(1),
      _ = e.createDynamicsCompressor(),
      M = m(0.45),
      E = e.createWaveShaper(),
      w = m(0.9);
    ((_.threshold.value = -10),
      (_.knee.value = 6),
      (_.ratio.value = 6),
      (_.attack.value = 0.002),
      (_.release.value = 0.14));
    {
      let he = new Float32Array(2049);
      for (let pe = 0; pe < 2049; pe++) {
        let ge = ((pe / 2048) * 2 - 1) * 2,
          ye = Math.abs(ge);
        he[pe] =
          Math.sign(ge) *
          (ye <= 0.6 ? ye : 0.6 + 0.4 * Math.tanh((ye - 0.6) / 0.4));
      }
      E.curve = he;
      try {
        E.oversample = "2x";
      } catch {}
    }
    (A.connect(_),
      _.connect(M),
      M.connect(E),
      E.connect(w),
      w.connect(e.destination));
    let S = e.createBiquadFilter();
    ((S.type = "lowpass"), (S.frequency.value = 2e4), (S.Q.value = 0.5));
    let z = m(1);
    (S.connect(z), z.connect(A));
    let H = {
      world: m(1),
      near: m(0.95),
      amb: m(0.55),
      dry: m(1),
      music: m(0.62),
    };
    (H.world.connect(S), H.near.connect(S), H.amb.connect(S), H.dry.connect(A));
    let O = m(1);
    (H.music.connect(O), O.connect(A));
    let q = m(1),
      U = m(1),
      T = m(0),
      D = e.createConvolver(),
      C = e.createConvolver(),
      G = m(0.75),
      j = m(0.95),
      N = m(0.9),
      Q = m(0.32),
      K = m(0.2);
    (H.world.connect(N),
      N.connect(q),
      H.near.connect(Q),
      Q.connect(q),
      q.connect(U),
      q.connect(T),
      U.connect(D),
      T.connect(C),
      D.connect(G),
      C.connect(j),
      G.connect(S),
      j.connect(S),
      H.music.connect(K),
      K.connect(C),
      b("ir_outdoor", 0, (te) => {
        D.buffer = te;
      }),
      b("ir_shed", 0, (te) => {
        C.buffer = te;
      }));
    const arenaMusic = t ? null : createArenaMusic(e, A);
    arenaMusic?.preload();
    if (!i.level?.stub) arenaMusic?.select("ambient");
    let spinoCharging = false;
    const handlerBuffers = new Map();
    const handlerGain = m(1.6);
    handlerGain.connect(H.dry);
    let handlerVoice = null;

    function stopHandlerSource() {
      const source = handlerVoice?.source;
      if (!source) return;
      handlerVoice.source = null;
      source.onended = null;
      source.stop();
      source.disconnect();
    }

    function stopHandlerVoice() {
      stopHandlerSource();
      handlerVoice = null;
    }

    function resumeHandlerVoice() {
      if (!handlerVoice || handlerVoice.source || !o()) return;
      const voice = handlerVoice;
      const source = e.createBufferSource();
      voice.source = source;
      voice.started = e.currentTime;
      source.buffer = voice.buffer;
      source.connect(handlerGain);
      source.onended = () => {
        source.disconnect();
        if (handlerVoice === voice) handlerVoice = null;
      };
      source.start(0, voice.offset);
    }

    function playHandlerVoice(key) {
      stopHandlerVoice();
      const clip = key === "lowHealth" ? lowHealthVoice : key === "purple" ? gigaDuoVoice : handlerAudio[key];
      if (!o() || !clip) return;
      if (!handlerBuffers.has(key)) {
        const samples = new Int16Array(assetBytes(clip.pcm));
        const buffer = e.createBuffer(1, samples.length, 24000);
        buffer.getChannelData(0).set(Float32Array.from(samples, (sample, index) => {
  const gain = key === "lowHealth" && index >= 70736 ? 0.7 : 1;
  return Math.max(-1, Math.min(1, sample * gain / 32768));
}));
        handlerBuffers.set(key, buffer);
      }
      handlerVoice = { buffer: handlerBuffers.get(key), offset: 0, source: null };
      resumeHandlerVoice();
    }

    function ie(te, he, pe, ge) {
      te.positionX
        ? ((te.positionX.value = he),
          (te.positionY.value = pe),
          (te.positionZ.value = ge))
        : te.setPosition(he, pe, ge);
    }
    function F(te) {
      let he = e.createPanner();
      return (
        (he.panningModel = te ? "HRTF" : "equalpower"),
        (he.distanceModel = "inverse"),
        (he.refDistance = 3),
        (he.rolloffFactor = 0.6),
        (he.maxDistance = 400),
        (he.coneInnerAngle = 360),
        he
      );
    }
    let X = { world: [], near: [], dry: [], music: [] };
    function ne(te, he) {
      let pe = {
        g: m(0),
        pan: null,
        src: null,
        end: 0,
        start: 0,
        name: "",
        pri: 0,
      };
      (he
        ? ((pe.pan = F(!1)), pe.g.connect(pe.pan), pe.pan.connect(H[te]))
        : pe.g.connect(H[te]),
        X[te].push(pe));
    }
    for (let te = 0; te < 22; te++) ne("world", !0);
    for (let te = 0; te < 12; te++) ne("near", !1);
    for (let te = 0; te < 8; te++) ne("dry", !1);
    for (let te = 0; te < 3; te++) ne("music", !1);
    let re = { x: 0, y: 1.7, z: 0 },
      $ = !1,
      ue = !1,
      me = 0.9,
      ee = (i.game && i.game.state) || "title",
      B = 0,
      P = 0,
      V = 0,
      Y = 0,
      L = 0,
      Z = 0,
      oe = 1,
      fe = 0,
      le = -9,
      R = -9,
      se = -9,
      ae = -9,
      k = -9,
      ve = -9,
      _e = -9,
      Te = -9,
      Pe = {},
      Re = { autoIntensity: !0 };
    function Fe(te, he, pe, ge) {
      let ye = null,
        Le = 0,
        ke = null,
        Ue = null;
      for (let ct = 0; ct < te.length; ct++) {
        let De = te[ct];
        if (De.end <= ge) {
          ye || (ye = De);
          continue;
        }
        (De.name === he && (Le++, (!ke || De.start < ke.start) && (ke = De)),
          (!Ue ||
            De.pri < Ue.pri ||
            (De.pri === Ue.pri && De.start < Ue.start)) &&
            (Ue = De));
      }
      return Le >= (pe.max || 4)
        ? ke
        : ye || (Ue && Ue.pri <= pe.pri ? Ue : null);
    }
    function ze(te, he) {
      if (i.character?.woodenHands &&
          (te === "jump" || te === "hurt" || te.startsWith("step_"))) return false;
      ((he = he || {}),
        (te = i_[te] || te),
        he.surface &&
          (te === "impact_concrete"
            ? (te = l_[he.surface] || te)
            : te === "step_concrete" && (te = Iv[he.surface] || te)));
      // Triple-T plays its own synthesized player sounds.
      if (i.character?.woodenHands &&
          ["player_jump_grunt", "player_pain_grunt"].includes(te)) return false;
      let pe = Go[te];
      if (!pe || pe.loop || pe.ir || !o()) return !1;
      let ge = he.variant;
      ge == null
        ? (ge = Pe[te] =
            ((Pe[te] || 0) + 1 + (pe.n > 2 && s() < 0.3 ? 1 : 0)) % pe.n)
        : (ge %= pe.n);
      let ye = r.get(te + "#" + ge);
      if (!ye) {
        if (tC.has(te)) {
          let Ht = e.currentTime;
          return (
            b(te, ge, () => {
              e.currentTime - Ht < 2.5 &&
                ze(te, Object.assign({}, he, { variant: ge }));
            }),
            !1
          );
        }
        ye = p(te, ge);
      }
      let Le = e.currentTime,
        ke = he.pos,
        Ue = !!ke && pe.bus === "world",
        ct = Ue ? X.world : X[pe.bus === "world" ? "near" : pe.bus],
        De = Fe(ct, te, pe, Le);
      if (!De) return !1;
      let it = Le + (he.delay || 0),
        gt = De.g.gain;
      if ((gt.cancelScheduledValues(Le), De.end > Le && De.src)) {
        gt.setTargetAtTime(0, Le, 0.004);
        try {
          De.src.stop(Le + 0.025);
        } catch {}
        it = Math.max(it, Le + 0.025);
      }
      let Ot = he.jitter != null ? he.jitter : 0.035,
        xn = pi((he.pitch || 1) * (1 + (s() * 2 - 1) * Ot), 0.25, 4);
      if (
        (gt.setValueAtTime(
          (he.gain != null ? he.gain : 1) * (1 - s() * 0.08),
          it,
        ),
        Ue)
      ) {
        let Ht = Array.isArray(ke) ? { x: ke[0], y: ke[1], z: ke[2] } : ke;
        (ie(De.pan, Ht.x || 0, Ht.y || 0, Ht.z || 0),
          (De.pan.refDistance = he.ref || pe.ref || 3),
          (De.pan.rolloffFactor =
            he.roll != null ? he.roll : pe.roll != null ? pe.roll : 0.6));
      }
      let $t = e.createBufferSource();
      return (
        ($t.buffer = ye),
        ($t.playbackRate.value = xn),
        $t.connect(De.g),
        ($t.onended = () => {
          try {
            $t.disconnect();
          } catch {}
        }),
        $t.start(it),
        (De.src = $t),
        (De.start = it),
        (De.end = it + ye.duration / xn + 0.03),
        (De.name = te),
        (De.pri = pe.pri || 0),
        !0
      );
    }
    let We = new Set(),
      Ne = new Set(),
      dt = () => {},
      xe = !1,
      Ie = { setPos: dt, setGain: dt, setPitch: dt, stop: dt, alive: !1 };
    function Be(te, he) {
      he = he || {};
      let pe = Go[te];
      if (!pe || !pe.loop) return Ie;
      let ge = te === "ankylosaurus_servo" && !he._auto;
      ge && !he.hrtf && (he = Object.assign({ hrtf: !0 }, he));
      let ye = {
          name: te,
          alive: !0,
          vT: 1,
          vC: 1,
          px: 0,
          py: 0,
          pz: 0,
          gT: he.gain != null ? he.gain : 1,
          gC: 0,
          pT: he.pitch || 1,
          pC: he.pitch || 1,
          src: null,
          g: m(0),
          pan: null,
          rate: he.fade || 6,
        },
        Le = ye.g;
      if (
        (he.pos &&
          ((ye.pan = F(!!he.hrtf)),
          (ye.pan.refDistance = he.ref || pe.ref || 3),
          (ye.pan.rolloffFactor =
            he.roll != null ? he.roll : pe.roll != null ? pe.roll : 0.6),
          ye.g.connect(ye.pan),
          (Le = ye.pan)),
        Le.connect(
          H[he.bus || (he.pos ? "world" : pe.music ? "music" : "amb")],
        ),
        (ye.setPos = (ke) => {
          ye.pan &&
            ke &&
            (Array.isArray(ke)
              ? ((ye.px = ke[0]), (ye.py = ke[1]), (ye.pz = ke[2]))
              : ((ye.px = ke.x || 0), (ye.py = ke.y || 0), (ye.pz = ke.z || 0)),
            Number.isFinite(ye.px + ye.py + ye.pz) &&
              ie(ye.pan, ye.px, ye.py, ye.pz));
        }),
        (ye.setGain = (ke) => {
          ye.gT = Math.max(0, +ke || 0);
        }),
        (ye.setPitch = (ke) => {
          ye.pT = pi(+ke || 1, 0.25, 4);
        }),
        (ye.stop = (ke) => {
          if (!ye.alive) return;
          ((ye.alive = !1), We.delete(ye), Ne.delete(ye));
          let Ue = ke ?? 0.18,
            ct = e.currentTime;
          try {
            (ye.g.gain.setValueAtTime(ye.gC, ct),
              ye.g.gain.linearRampToValueAtTime(0, ct + Ue),
              ye.src && ye.src.stop(ct + Ue + 0.03));
          } catch {}
          setTimeout(
            () => {
              try {
                (ye.src && ye.src.disconnect(),
                  ye.g.disconnect(),
                  ye.pan && ye.pan.disconnect());
              } catch {}
            },
            (Ue + 0.3) * 1e3,
          );
        }),
        he.pos && ye.setPos(he.pos),
        b(te, 0, (ke) => {
          if (!ye.alive) return;
          let Ue = e.createBufferSource();
          ((Ue.buffer = ke),
            (Ue.loop = !0),
            (Ue.playbackRate.value = ye.pC),
            Ue.connect(ye.g),
            Ue.start(0, he.offset != null ? he.offset : s() * ke.duration),
            (ye.src = Ue));
        }),
        We.add(ye),
        ge && (Ne.add(ye), !xe))
      ) {
        xe = !0;
        for (let ke of [...pn.keys()]) Rs(ke);
      }
      return ye;
    }
    const wind = Be("wind", { gain: 0, fade: 2 });
    let pt = 0.4, ut = 0.4, nn = 2;
    let pn = new Map(),
      Ti = 0;
    function ho(te) {
      !te ||
        xe ||
        pn.has(te) ||
        te.alive === !1 ||
        te.type !== "ankylosaurus" ||
        pn.set(te, {
          h: null,
          lx: te.pos ? te.pos.x : 0,
          ly: te.pos ? te.pos.y : 0,
          lz: te.pos ? te.pos.z : 0,
          sp: 0,
          d: 1e9,
          tune: 0.96 + s() * 0.1,
        });
    }
    function Rs(te) {
      let he = pn.get(te);
      he && (he.h && he.h.stop(0.12), pn.delete(te));
    }
    let Un = [];
    function zo(te) {
      if (((Ti -= te), Ti <= 0 && xe)) {
        ((Ti = 0.25), (Un.length = 0));
        for (let he of Ne)
          ((he.d = Math.hypot(he.px - re.x, he.py - re.y, he.pz - re.z)),
            Un.push(he));
        Un.sort((he, pe) => he.d - pe.d);
        for (let he = 0; he < Un.length; he++)
          Un[he].vT = he < 6 && Un[he].d < 90 ? 1 : 0;
      }
      if (Ti <= 0) {
        Ti = 0.25;
        let he = i.enemies && i.enemies.list;
        if (Array.isArray(he))
          for (let pe = 0; pe < he.length; pe++) {
            let ge = he[pe];
            ge && ge.alive !== !1 && !pn.has(ge) && ho(ge);
          }
        Un.length = 0;
        for (let [pe, ge] of pn) {
          if (pe.alive === !1 || (Array.isArray(he) && he.indexOf(pe) < 0)) {
            Rs(pe);
            continue;
          }
          let ye = pe.pos;
          ye &&
            ((ge.d = Math.hypot(ye.x - re.x, ye.y - re.y, ye.z - re.z)),
            Un.push(ge));
        }
        Un.sort((pe, ge) => pe.d - ge.d);
        for (let pe = 0; pe < Un.length; pe++) {
          let ge = Un[pe],
            ye = pe < 6 && ge.d < 90;
          ye && !ge.h
            ? (ge.h = Be("ankylosaurus_servo", {
                pos: [ge.lx, ge.ly, ge.lz],
                gain: 0,
                hrtf: !0,
                fade: 5,
                _auto: !0,
              }))
            : !ye && ge.h && (ge.h.stop(0.25), (ge.h = null));
        }
      }
      for (let [he, pe] of pn) {
        let ge = he.pos;
        if (ge) {
          if (te > 0) {
            let ye = Math.hypot(ge.x - pe.lx, ge.y - pe.ly, ge.z - pe.lz) / te;
            pe.sp += (Math.min(ye, 30) - pe.sp) * Math.min(1, te * 5);
          }
          pe.lx = ge.x;
          pe.ly = ge.y;
          pe.lz = ge.z;
          if (pe.h) {
            pe.h.setPos(ge);
            const speed = pi(pe.sp / 3, 0, 1);
            pe.h.setGain(.3 + .5 * speed);
            pe.h.setPitch(pe.tune * (.88 + .3 * speed));
          }
        }
      }
    }
    let Hn = (te) => (te && typeof te.x == "number" ? te : null);
    const usesIceRifle = () => i.character?.weapon?.audioProfile === "m416-ice";
    let iceShotVariant = 0, iceDryVariant = 0;
    function fo(te) {
      if (usesIceRifle()) {
        ze(P >= .5 ? "ice_tail_in" : "ice_tail_out", { gain: te * .58 });
        R = e.currentTime;
        return;
      }
      let he = P;
      (he < 0.95 && ze("rifle_tail_out", { gain: te * (1 - he), jitter: 0.03 }),
        he > 0.05 && ze("rifle_tail_in", { gain: te * he, jitter: 0.03 }),
        (R = e.currentTime));
    }
    let tripleTSounds;
    function setCharacter(character) {
      tripleTSounds?.setSprinting(false);
      if (character?.woodenHands) tripleTSounds ??= createTripleTSounds(e, H.dry, o);
      i.tripleTAudio = character?.woodenHands ? tripleTSounds : null;
    }
    n.on("player:step", event => i.tripleTAudio?.step(event?.sprint));
    n.on("player:jump", () => i.tripleTAudio?.jump());
    n.on("player:hit", event => i.tripleTAudio?.hurt(+event?.amount || 10));
    let ln = (te, he) => {
      n &&
        n.on &&
        n.on(te, (pe) => {
          try {
            he(pe || {});
          } catch (ge) {
            console.error("[audio] " + te, ge);
          }
        });
    };
    let lastPainGrunt = -Infinity, breathName = null, breathLoop = null;
    function setPlayerBreath(name) {
      if (i.character?.woodenHands && name === "player_sprint_breath") name = null;
      if (breathName === name) return;
      breathLoop?.stop(.16);
      breathName = name;
      breathLoop = name ? Be(name, { bus: "dry", gain: .58, fade: 8, offset: 0 }) : null;
    }
    (ln("weapon:fire", () => {
      if (usesIceRifle()) ze("ice_shot", {
        variant: iceShotVariant++ % m416IceAudioData.ice_shot.length, jitter: .012,
      });
      else       ze("rifle_shot", { variant: Math.floor(s() * 3), gain: 1, jitter: .012 });
      let te = e.currentTime;
      ((le = te),
        !usesIceRifle() && te - R > 0.28 && fo(1),
        Y > 0.3 && (Y = Math.min(1, Y + 0.015)));
    }),
      ln("weapon:dry", () => usesIceRifle()
        ? ze("ice_dry", { gain: .9, variant: iceDryVariant++ % m416IceAudioData.ice_dry.length })
        : ze("rifle_dry", { gain: 0.9 })),
      ln("weapon:reload", (te) => {
        if (usesIceRifle()) {
          const sound = { magout: "ice_magout", magin: "ice_magin", bolt: "ice_bolt" }[te.phase];
          if (sound) ze(sound);
          return;
        }
        te.phase === "magout"
          ? ze("reload_magout")
          : te.phase === "magin"
            ? ze("player_magin")
            : te.phase === "start" && ze("jump", { gain: 0.5, pitch: 1.3 });
      }),
      ln("weapon:melee", () => ze("jump", { gain: 0.9, pitch: 1.2 })),
      ln("impact", (te) => {
        let he = e.currentTime;
        if (he - se < 0.022) return;
        se = he;
        let pe = Hn(te.point),
          ge = te.surface;
        if (te.enemy) {
          ze("impact_enemy", {
            pos: pe,
            gain: te.part === "weak" ? 1 : 0.85,
            pitch: te.part === "weak" ? 1.25 : 1,
          });
          return;
        }
        if (
          te.from === "enemy" &&
          pe &&
          te.dir &&
          typeof te.dir.x == "number" &&
          he - Te > 0.09
        ) {
          let ye = te.dir,
            Le = ye.x * ye.x + ye.y * ye.y + ye.z * ye.z || 1,
            ke =
              ((re.x - pe.x) * ye.x +
                (re.y - pe.y) * ye.y +
                (re.z - pe.z) * ye.z) /
              Le;
          if (ke < -1.5) {
            let Ue = pe.x + ye.x * ke,
              ct = pe.y + ye.y * ke,
              De = pe.z + ye.z * ke,
              it = Math.hypot(re.x - Ue, re.y - ct, re.z - De);
            it < 3.2 &&
              ((Te = he),
              ze("whiz", {
                pos: { x: Ue, y: ct, z: De },
                gain: pi(1.15 - it / 3.5, 0.3, 1),
                jitter: 0.1,
              }));
          }
        }
        (ze(l_[ge] || "impact_concrete", {
          pos: pe,
          gain: te.from === "enemy" ? 0.8 : 0.9,
          pitch: ge === "dirt" ? 0.8 : ge === "rubber" ? 0.7 : 1,
          jitter: 0.07,
        }),
          he - ae > 0.22 &&
            ((ge === "metal" && s() < 0.24) ||
              (ge === "concrete" && s() < 0.07)) &&
            ((ae = he),
            ze("ricochet", {
              pos: pe,
              gain: 0.75,
              delay: 0.012,
              jitter: 0.12,
            })));
      }),
      ln("player:step", (te) => {
        let he = te.surface || "concrete";
        try {
          te.pos &&
            i.ground &&
            i.ground.isPuddle &&
            i.ground.isPuddle(te.pos.x, te.pos.z) &&
            (he = "water");
        } catch {}
        ze(Iv[he] || "step_concrete", {
          gain: (te.sprint ? 0.8 : 0.55) * (he === "water" ? 0.9 : 1),
          pitch: (te.sprint ? 1.05 : 1) * (he === "wood" ? 1.18 : 1),
          jitter: 0.06,
        });
      }),
      ln("player:jump", () => {
        ze("jump", { gain: .48 });
        ze("player_jump_grunt", { variant: Math.floor(s() * 2), gain: .92 });
      }),
      ln("player:land", (te) => {
        let he = pi(0.35 + (Math.abs(te.speed) || 4) / 10, 0.35, 1);
        (ze("land", { gain: he }),
          (te.surface === "water" || te.surface === "metal") &&
            ze(Iv[te.surface], { gain: he * 0.8, pitch: 0.9 }));
      }),
      ln("player:hit", (te) => {
        let he = +te.amount || 10,
          pe = e.currentTime;
        if (pe - lastPainGrunt >= 5 &&
            ze("player_pain_grunt", { variant: Math.floor(s() * 3), gain: .98, jitter: .015 })) {
          lastPainGrunt = pe;
        }
        (
          he >= 6 &&
            pe - k > 1.8 &&
            ((k = pe),
            ze("ear_ring", { gain: pi(he / 28, 0.3, 1), jitter: 0.02 })),
          (Z = Math.max(Z, pi(he / 40, 0.2, 0.7))),
          (Y = Math.min(1, Math.max(Y, 0.6) + 0.15)));
      }),
      ln("player:dead", () => {
        tripleTSounds?.setSprinting(false);
        ze("death", { gain: 1, jitter: 0 });
        Z = 1;
      }),
      ln("enemy:spawn", ({ enemy }) => {
        ho(enemy);
        if (enemy.type === "raptor") ze("raptor_spawn", { pos: enemy.pos, gain: 1.15 });
        if (enemy.type === "ankylosaurus") {
          const small = enemy.size === 1;
          ze(small ? "ankylo_small_spawn" : "ankylo_spawn", {
            pos: enemy.pos, gain: small ? .72 : 1.3,
            delay: small ? s() * .22 : 0,
          });
        }
      }),
      ln("raptor:charge", ({ pos }) => ze("telegraph", {
        pos, variant: 1, pitch: .58, gain: .9, ref: 13, jitter: 0,
      })),
      ln("enemy:alert", (te) => {
        Y = Math.max(Y, 0.6);
        let he = e.currentTime;
        if (he - ve < 0.12) return;
        ve = he;
        let pe = te.enemy || {};
        ze("alert", {
          pos: Hn(pe.pos) || Hn(te.pos),
          variant: pe.type === "ankylosaurus" ? 1 : 0,
          gain: 0.9,
        });
      }),
      ln("enemy:fire", (te) => {
        let he = te.type || (te.enemy && te.enemy.type),
          pe = Hn(te.pos) || (te.enemy && Hn(te.enemy.pos));
        if (he !== "ankylosaurus") return;
        (ze("ankylosaurus_fire", {
          pos: pe,
          gain: 1,
          jitter: 0.04,
        }),
          (Y = Math.min(1, Math.max(Y, 0.6) + 0.05)));
      }),
      ln("enemy:step", (te) => {
        if (te.crash) {
          (ze("ankylosaurus_step", { pos: Hn(te.pos), gain: 1, pitch: 0.72 }),
            ze("impact_metal", { pos: Hn(te.pos), gain: 0.8, pitch: 0.55 }));
          return;
        }
        if (te.ankylosaurus) {
          const scale = te.enemy.size;
          ze("ankylosaurus_step", { pos: Hn(te.pos), gain: scale > 1 ? 1.05 : .65,
            pitch: scale > 1 ? .66 : .96, ref: scale > 1 ? 10 : 5 });
          ze("impact_metal", { pos: Hn(te.pos), gain: scale > 1 ? .32 : .15,
            pitch: scale > 1 ? .67 : 1 });
          return;
        }
          ze("ankylosaurus_step", {
            pos: Hn(te.pos),
            gain: pi(0.6 + (+te.speed || 2) * 0.1, 0.6, 1),
            jitter: 0.06,
          });
      }),
      ln("enemy:telegraph", (te) => {
        let he = te.enemy || {},
          pe = te.type || he.type,
          ge = pi(+te.time || 0.55, 0.15, 1.5);
        (ze("telegraph", {
          pos: Hn(te.pos) || Hn(he.pos),
          variant: pe === "ankylosaurus" ? 1 : 0,
          pitch: 0.55 / ge,
          gain: te.melee ? 0.7 : 1,
          jitter: 0,
        }),
          (Y = Math.max(Y, 0.6)));
      }),
      ln("enemy:melee", (te) => {
        let he = Hn(te.pos) || (te.enemy && Hn(te.enemy.pos));
        (ze("ankylosaurus_step", { pos: he, gain: 1, pitch: 0.8 }),
          ze("impact_metal", { pos: he, gain: 0.9, pitch: 0.7 }),
          ze("hurt", { gain: 0.6 }));
      }),
      ln("enemy:killed", (te) => {
        let he = te.enemy,
          pe = te.type || (he && he.type),
          ge = Hn(te.pos) || (he && Hn(he.pos));
        if (pe === "giganotosaurus" || pe === "spinosaurus") return;
        if (he) Rs(he);
        if (pe === "raptor") {
          ze("raptor_death", { pos: ge, gain: 1.15, jitter: 0 });
          return;
        }
        if (pe === "ankylosaurus" && i.campaign) {
          if (he.size !== 1) ze("ankylo_death", { pos: ge, gain: 1.25, jitter: 0 });
          return;
        }
        if (pe !== "ankylosaurus") return;
        ze("ankylosaurus_die", {
            pos: ge,
            gain: 1,
            jitter: 0.05,
          });
      }),
      ln("explosion", (te) => {
        let he = pi(+te.size || 1, 0.3, 3),
          pe = Hn(te.pos);
        if (
          (!te.customAudio && ze("explosion", {
            pos: pe,
            gain: pi(0.6 + 0.25 * he, 0.5, 1.1),
            pitch: pi(1.12 - 0.1 * he, 0.8, 1.15),
            jitter: 0.04,
          }),
          pe)
        ) {
          let ge = Math.hypot(pe.x - re.x, pe.y - re.y, pe.z - re.z);
          Z = Math.max(Z, pi(1 - (ge - 5) / 10, 0, 0.8));
        }
        Y = Math.max(Y, 0.6);
      }),
      ln("objective:done", (te) => {
        ze("objective", { delay: 0.35, gain: 1, jitter: 0 });
      }),
      ln("objective:all", () =>
        ze("objective_all", { delay: 2.2, gain: 1, jitter: 0 }),
      ));
    let gigaFireLoop = null, gigaFoleyLoop = null;
    function stopGigaRoar() {
      for (const voice of X.world) {
        if (voice.name !== "giga_roar" || voice.end <= e.currentTime) continue;
        const now = e.currentTime;
        voice.g.gain.cancelScheduledValues(now);
        voice.g.gain.setTargetAtTime(0, now, .025);
        voice.src.stop(now + .09);
        voice.end = now + .09;
      }
    }
    ln("giga:roar", ({ pos }) => ze("giga_roar", { pos, gain: 2.3, ref: 23, jitter: 0 }));
    ln("giga:bite", ({ pos }) => ze("giga_bite_v2", { pos, gain: 1.15, jitter: 0 }));
    ln("giga:death", ({ pos }) => {
      stopGigaRoar();
      ze("giga_death", { pos, gain: 1, jitter: 0 });
    });
    ln("giga:step", ({ pos }) => ze("giga_step", {
      pos, variant: Math.floor(s() * 4), gain: .87, jitter: .04,
    }));
    ln("giga:motion", ({ moving, pos }) => {
      if (moving) {
        gigaFoleyLoop ||= Be("giga_foley", { pos, gain: .24 });
        gigaFoleyLoop.setPos(pos);
        gigaFoleyLoop.setGain(.24);
      } else gigaFoleyLoop?.setGain(0);
    });
    ln("giga:breath", ({ active, pos }) => {
      if (active) {
        if (!gigaFireLoop) {
          ze("giga_ignite", { pos, gain: 1, jitter: 0 });
          gigaFireLoop = Be("giga_fire", { pos, gain: .95, fade: 22, offset: 0 });
        }
        gigaFireLoop.setPos(pos);
      } else {
        gigaFireLoop?.stop(.1);
        gigaFireLoop = null;
      }
    });
    ln("giga:reset", () => {
      stopGigaRoar();
      gigaFireLoop?.stop(.08);
      gigaFoleyLoop?.stop(.08);
      gigaFireLoop = gigaFoleyLoop = null;
      for (const voice of X.world) {
        if (!["giga_death", "giga_bite_v2"].includes(voice.name) || voice.end <= e.currentTime) continue;
        voice.src.stop();
        voice.end = e.currentTime;
      }
    });
    let spinoBeamLoop = null;
    function stopSpinoBeam() {
      spinoBeamLoop?.stop(.08);
      spinoBeamLoop = null;
    }
    const spinoCues = {
      roar: { name: "spino_roar", gain: 3, ref: 28 },
      deathV2: { name: "spino_death_v2", gain: 4, ref: 32 },
      charge: { name: "spino_charge", gain: 3 },
      ignite: { name: "spino_beam_start", gain: 3, ref: 28 },
      tail: { name: "spino_beam_tail", gain: 1.3 },
    };
    ln("arena:music", ({ track, gain }) => arenaMusic?.select(track, gain));
    ln("spino:audio", ({ cue, pos, variant }) => {
      if (cue === "charge") spinoCharging = true;
      else if (cue === "ignite" || cue === "tail" || cue === "stop") spinoCharging = false;
      if (cue === "stop") {
        stopSpinoBeam();
        const now = e.currentTime;
        for (const voice of X.world) {
          if (!voice.name?.startsWith("spino_") || voice.end <= now) continue;
          voice.g.gain.cancelScheduledValues(now);
          voice.g.gain.setTargetAtTime(0, now, .02);
          voice.src.stop(now + .075);
          voice.end = now + .075;
        }
        return;
      }
      if (cue === "beam") {
        spinoBeamLoop ||= Be("spino_beam_loop", { pos, gain: 1.55, ref: 27, fade: 24, offset: 0 });
        spinoBeamLoop.setPos(pos);
        return;
      }
      if (cue === "tail") stopSpinoBeam();
      if (cue === "step") ze("giga_step", { pos, variant: Math.floor(s() * 4), pitch: .82, gain: .92, ref: 11 });
      else if (spinoCues[cue]) {
        const { name, gain, ref } = spinoCues[cue];
        ze(name, { pos, variant, gain, ref, jitter: 0 });
      }
    });
    let Zo = () => {
      let te = e.currentTime;
      te - _e > 6 && ((_e = te), ze("complete", { gain: 1, jitter: 0 }));
    };
    (ln("extraction:reached", Zo),
      ln("thunder", (te) => {
        let he = pi(te.intensity != null ? +te.intensity : 0.6, 0.1, 1);
        ze("thunder", {
          variant: he > 0.6 ? 1 : 0,
          delay: 0.5 + (1 - he) * 2 + s() * 0.6,
          gain: 0.35 + 0.65 * he,
          jitter: 0.1,
        });
      }),
      ln("ui:click", () => ze("ui_click")),
      ln("ui:hover", () => ze("ui_hover")),
      ln("game:state", (te) => {
        let he = ee;
        if (((ee = te.state || ee), ee === "playing" && he !== "paused")) {
          lastPainGrunt = -Infinity;
          ((Y = 0), (Z = 0));
          for (let pe of [...pn.keys()]) pe.alive === !1 && Rs(pe);
        }
        if (ee !== "playing") tripleTSounds?.setSprinting(false);
        if (ee === "title") arenaMusic?.select("ambient");
        else if (ee === "dead" || ee === "complete") arenaMusic?.select(null);
        (ee === "complete" && Zo(),
          ee === "paused" ? (ue = !0) : he === "paused" && (ue = !1));
      }));
    function yr() {
      if ((($ = !0), e.state !== "running" && e.state !== "closed"))
        try {
          let te = e.resume();
          te && te.catch && te.catch(() => {});
        } catch {}
    }
    if (typeof window < "u" && !t) {
      let te = () => {
        if ((yr(), o()))
          for (let he of ["pointerdown", "keydown", "touchend", "mousedown"])
            window.removeEventListener(he, te, !0);
      };
      for (let he of ["pointerdown", "keydown", "touchend", "mousedown"])
        window.addEventListener(he, te, { capture: !0, passive: !0 });
      document.addEventListener("visibilitychange", () => {
        try {
          document.hidden ? e.suspend() : $ && e.resume();
        } catch {}
      });
    }
    function lu(te) {
      te = Math.min(Math.max(+te || 0, 0), 0.25);
      arenaMusic?.mix(!!handlerVoice || spinoCharging);
      const player = i.player;
      const playerActive = ee === "playing" && player?.alive && player.enabled;
      const sprinting = playerActive && player.sprinting && player.speed > 2;
      i.tripleTAudio?.setSprinting(sprinting);
      setPlayerBreath(sprinting ? "player_sprint_breath"
        : playerActive && player.regenerating ? "player_regen_breath" : null);
      let he = i.camera,
        pe = e.listener;
      if (he && he.matrixWorld) {
        let De = he.matrixWorld.elements;
        ((re.x = De[12]),
          (re.y = De[13]),
          (re.z = De[14]),
          Number.isFinite(re.x + re.y + re.z + De[8] + De[4]) &&
            (pe.positionX
              ? ((pe.positionX.value = re.x),
                (pe.positionY.value = re.y),
                (pe.positionZ.value = re.z),
                (pe.forwardX.value = -De[8]),
                (pe.forwardY.value = -De[9]),
                (pe.forwardZ.value = -De[10]),
                (pe.upX.value = De[4]),
                (pe.upY.value = De[5]),
                (pe.upZ.value = De[6]))
              : (pe.setPosition(re.x, re.y, re.z),
                pe.setOrientation(
                  -De[8],
                  -De[9],
                  -De[10],
                  De[4],
                  De[5],
                  De[6],
                ))));
      }
      let ge = i.level && i.level.interiorBoxes;
      if (Array.isArray(ge) && ge.length) {
        let De = 0;
        for (let it = 0; it < ge.length; it++) {
          let gt = ge[it];
          if (
            gt &&
            gt.min &&
            gt.max &&
            re.x > gt.min.x &&
            re.x < gt.max.x &&
            re.y > gt.min.y - 0.5 &&
            re.y < gt.max.y &&
            re.z > gt.min.z &&
            re.z < gt.max.z
          ) {
            De = 1;
            break;
          }
        }
        B = De;
      }
      let ye = (De) => 1 - Math.exp(-te * De);
      if (
        ((P += (B - P) * ye(3)),
        (U.gain.value = 1 - 0.9 * P),
        (T.gain.value = P),
        !o())
      )
        return;
      let Le = e.currentTime;
      le > R + 0.02 && Le - le > 0.1 && fo(0.9);
      let ke = ee === "playing" || ee === "intro";
      ((fe +=
        ((ue ? 0 : ee === "title" ? 0.6 : ee === "dead" ? 0.7 : 1) - fe) *
        ye(1.2)),
        (oe += ((ue ? 0 : 1) - oe) * ye(12)),
        (z.gain.value = oe),
        (Z += ((ee === "dead" ? 0.85 : 0) - Z) * ye(ee === "dead" ? 3 : 0.9)),
        (S.frequency.value = 2e4 * Math.pow(0.03, pi(Z, 0, 1))),
        (w.gain.value = me),
        (nn -= te) <= 0 && ((nn = 3 + s() * 6), (ut = 0.12 + s() * 0.88)),
        (pt += (ut - pt) * ye(0.5)),
        wind.setGain(fe * (0.3 + 0.7 * pt) * (1 - 0.65 * P) * 0.86),
        wind.setPitch(0.9 + 0.25 * pt),
        ue || zo(te),
        (Y = Math.max(0, Y - te * (pn.size ? 0.045 : 0.14))));
      let ct =
        ke || ue ? Math.max(V, Re.autoIntensity ? Math.max(0.15, Y) : 0) : 0;
      L += (ct - L) * ye(2);
      for (let De of We)
        ((De.vC += (De.vT - De.vC) * ye(4)),
          (De.gC += (De.gT * De.vC - De.gC) * ye(De.rate)),
          (De.g.gain.value = De.gC),
          De.src &&
            Math.abs(De.pT - De.pC) > 1e-4 &&
            ((De.pC += (De.pT - De.pC) * ye(8)),
            (De.src.playbackRate.value = De.pC)));
    }
    async function de(te) {
      ((te = te || {}), await x);
      let he = e.sampleRate,
        pe = te.seconds || 10,
        ge = new OfflineAudioContext(2, he * pe, he),
        ye = new Map(),
        Le = {
          on(Tt, Ai) {
            (ye.has(Tt) || ye.set(Tt, []), ye.get(Tt).push(Ai));
          },
          emit(Tt, Ai) {
            for (let sn of ye.get(Tt) || []) sn(Ai);
          },
        },
        ke = new Float32Array(16);
      ((ke[0] = ke[5] = ke[10] = ke[15] = 1), (ke[13] = 1.7));
      let Ue = [
          { type: "ankylosaurus", alive: !0, pos: { x: -8, y: 0, z: -14 } },
        ],
        ct = { min: { x: -99, y: -9, z: -99 }, max: { x: 99, y: 99, z: 99 } },
        De = {
          events: Le,
          params: {},
          camera: { matrixWorld: { elements: ke } },
          enemies: { list: [] },
          level: {
            interiorBoxes: te.interior
              ? [ct]
              : [
                  {
                    min: { x: 500, y: 0, z: 500 },
                    max: { x: 501, y: 1, z: 501 },
                  },
                ],
            objectives: [{ id: "A", pos: { x: 4, y: 0, z: 3 } }],
          },
        },
        it = u_(De, ge, { bufs: r }),
        gt = 0.02,
        Ot = 0,
        xn = (Tt) => {
          let Ai = Tt * gt;
          if (
            (Tt === 0 && Le.emit("game:state", { state: "playing" }),
            Ai < 3 &&
              Tt % 23 === 0 &&
              Le.emit("player:step", { surface: "concrete", sprint: !1 }),
            Tt === 150)
          ) {
            for (let sn of Ue)
              (De.enemies.list.push(sn), Le.emit("enemy:spawn", { enemy: sn }));
            (Le.emit("enemy:alert", { enemy: Ue[0] }), it.setIntensity(1));
          }
          (Ai >= 3 &&
            Ai < 6 &&
            (Tt % 4 === 0 &&
              (Ai < 4.2 || Ai > 4.8) &&
              (Le.emit("weapon:fire", {}),
              Le.emit("impact", {
                point: { x: 4, y: 1, z: -12 },
                surface: Tt % 8 ? "metal" : "concrete",
                from: "player",
              }),
              Le.emit("shell:bounce", {
                pos: { x: 0.6, y: 0, z: 0.2 },
                surface: "concrete",
              })),
            Tt % 17 === 0 &&
              Le.emit("enemy:fire", {
                enemy: Ue[0],
                pos: Ue[0].pos,
                type: "ankylosaurus",
              }),
            Tt % 25 === 0 &&
              Le.emit("enemy:step", { pos: Ue[0].pos, type: "ankylosaurus" })),
            Tt === 300 &&
              Le.emit("explosion", { pos: { x: 3, y: 0, z: -5 }, size: 1.5 }),
            Tt === 350 && Le.emit("player:hit", { amount: 20 }),
            Tt === 360 &&
              ((Ue[0].alive = !1),
              Le.emit("enemy:killed", {
                enemy: Ue[0],
                pos: Ue[0].pos,
                type: "ankylosaurus",
              })),
            Tt === 400 &&
              (Le.emit("objective:done", { id: "A", index: 0, total: 3 }),
              it.setIntensity(0.15)));
        };
      for (let Tt = 1; Tt * gt < pe - 0.01; Tt++)
        ge.suspend(Tt * gt).then(() => {
          (xn(Tt), it.update(gt), Ot++, ge.resume());
        });
      (xn(0), it.update(gt));
      let $t = performance.now(),
        Ht = await ge.startRendering(),
        Je = performance.now() - $t,
        Pt = {
          interior: !!te.interior,
          renderMs: Math.round(Je),
          steps: Ot,
          peak: 0,
          over: 0,
          nan: 0,
          rmsDb: [],
          inst: it.debug(),
        },
        Vt = Ht.getChannelData(0),
        ss = Ht.getChannelData(1),
        Hs = Math.round(he / 2);
      for (let Tt = 0; Tt * Hs < Vt.length; Tt++) {
        let Ai = 0;
        for (let sn = Tt * Hs; sn < (Tt + 1) * Hs && sn < Vt.length; sn++) {
          let os = Vt[sn],
            rs = ss[sn];
          (!(Math.abs(os) < 1e9) || !(Math.abs(rs) < 1e9)) && Pt.nan++;
          let Ni = Math.max(Math.abs(os), Math.abs(rs));
          (Ni > Pt.peak && (Pt.peak = Ni),
            Ni >= 0.999 && Pt.over++,
            (Ai += os * os + rs * rs));
        }
        Pt.rmsDb.push(+(10 * Math.log10(Ai / (2 * Hs) + 1e-12)).toFixed(1));
      }
      return ((Pt.peak = +Pt.peak.toFixed(3)), Pt);
    }
    return (
      Object.assign(Re, {
        ctx: e,
        resume: yr,
        play: ze,
        playHandlerVoice,
        stopHandlerVoice,
        setCharacter,
        loop: Be,
        update: lu,
        ready: x,
        selfTest: de,
        setIntensity(te) {
          V = pi(+te || 0, 0, 1);
        },
        setInterior(te) {
          B = pi(+te || 0, 0, 1);
        },
        setVolume(te) {
          ((me = pi(+te, 0, 1)),
            Number.isFinite(me) || (me = 0.9),
            (w.gain.value = me));
        },
        setPaused(te) {
          ue = !!te;
          arenaMusic?.pause(ue);
          if (!ue) resumeHandlerVoice();
          else if (handlerVoice?.source) {
            handlerVoice.offset += e.currentTime - handlerVoice.started;
            if (handlerVoice.offset >= handlerVoice.buffer.duration) stopHandlerVoice();
            else stopHandlerSource();
          }
        },
        names: Object.keys(Go).filter((te) => !Go[te].ir),
        get intensity() {
          return L;
        },
        get interior() {
          return P;
        },
        debug() {
          let te = 0,
            he = e.currentTime;
          for (let pe in X) for (let ge of X[pe]) ge.end > he && te++;
          return {
            state: e.state,
            sampleRate: e.sampleRate,
            buffers: c,
            queued: d.length,
            genMs: Math.round(l),
            bootMs: Math.round(u),
            voices: te,
            loops: We.size,
            tracked: pn.size,
            music: !!arenaMusic?.playing,
            intensity: +L.toFixed(2),
            interior: +P.toFixed(2),
            gameState: ee,
            reverb: [!!D.buffer, !!C.buffer],
          };
        },
      }),
      Re
    );
  }
  var h_ = {
      KeyW: "forward",
      KeyS: "back",
      KeyA: "left",
      KeyD: "right",
      Space: "jump",
      ShiftLeft: "sprintToggle",
      ShiftRight: "sprintToggle",
      KeyC: "crouch",
      ControlLeft: "crouch",
      ControlRight: "crouch",
      KeyR: "reload",
      KeyE: "interact",
      Digit1: "deploySentry",
      Numpad1: "deploySentry",
      Digit2: "secureTransport",
      Numpad2: "secureTransport",
      KeyF: "melee",
      KeyV: "melee",
      Escape: "pause",
      KeyP: "pause",
      KeyQ: "alt",
      Enter: "fire",
      NumpadEnter: "fire",
      ArrowLeft: "turnL",
      ArrowRight: "turnR",
      ArrowUp: "turnU",
      ArrowDown: "turnD",
      KeyJ: "turnL",
      KeyL: "turnR",
      KeyI: "turnU",
      KeyK: "turnD",
    },
    f_ = 0.0021,
    d_ = 0.0052,
    p_ = 2.1,
    m_ = 3,
    If = 58,
    g_ = { pause: 1 };
  function v_(i) {
    let keyboardSprint = false;
    let e =
        (i.renderer && i.renderer.domElement) ||
        document.getElementById("view"),
      t = document.getElementById("ui"),
      n = new Set(),
      s = new Set(),
      o = {
        key: new Set(),
        mouse: new Set(),
        touch: new Set(),
        pad: new Set(),
      },
      r = !1,
      a = !1,
      l = 0,
      c = 0,
      u = 0,
      h = [],
      f = {
        move: { x: 0, y: 0 },
        look: { dx: 0, dy: 0 },
        fire: !1,
        ads: !1,
        sprint: !1,
        crouch: !1,
        locked: !1,
        touch: !1,
        gamepad: !1,
        sensitivity: 1,
        invertY: !1,
        mode: "lock",
        down(P) {
          return n.has(P) && (r || g_[P] === 1);
        },
        pressed(P) {
          return s.has(P) && (r || g_[P] === 1);
        },
        update: ee,
        endFrame: B,
        requestLock: A,
        exitLock: _,
        setGameplay(P) {
          ((P = !!P),
            P !== r &&
              ((r = P),
              P || v(),
              M && M.root.classList.toggle("on", P && f.touch)));
        },
        setPrompt(P) {
          M && M.btn.interact.classList.toggle("on", !!P);
        },
        onModeChange(P) {
          h.push(P);
        },
        describeMode() {
          return f.mode === "touch"
            ? "Touch controls active"
            : f.mode === "drag"
              ? "Mouse capture unavailable \u2014 move the mouse to look, rest it at a screen edge to keep turning \xB7 click fires \xB7 arrows or IJKL also turn"
              : f.locked
                ? "Mouse captured \u2014 Esc releases it"
                : "Click the view to capture the mouse";
        },
      };
    function p(P) {
      if (f.mode !== P) {
        f.mode = P;
        for (let V of h)
          try {
            V(P);
          } catch (Y) {
            console.error(Y);
          }
      }
    }
    function d(P, V, Y) {
      if (!V) return;
      let L = o[P];
      if (Y) {
        if (L.has(V)) return;
        (L.add(V), n.has(V) || (n.add(V), s.add(V)));
      } else {
        if (!L.delete(V)) return;
        !o.key.has(V) &&
          !o.mouse.has(V) &&
          !o.touch.has(V) &&
          !o.pad.has(V) &&
          n.delete(V);
      }
    }
    function v() {
      keyboardSprint = false;
      for (let P in o) o[P].clear();
      (n.clear(),
        (u = 0),
        (j = !1),
        M && (M.btn.ads.classList.remove("active"), ie(), (q = -1), (D = -1)));
    }
    (addEventListener("keydown", (P) => {
      let V = h_[P.code];
      if (!V) return;
      let Y = P.target;
      (Y &&
        (Y.tagName === "INPUT" ||
          Y.tagName === "SELECT" ||
          Y.tagName === "TEXTAREA")) ||
        (Y &&
          Y.tagName === "BUTTON" &&
          (P.code === "Space" ||
            P.code === "Enter" ||
            P.code === "NumpadEnter")) ||
        (r &&
          (P.code === "Space" ||
            P.code.startsWith("Arrow") ||
            P.code === "ControlLeft") &&
          P.preventDefault(),
        !P.repeat && (V === "sprintToggle"
          ? (r && (keyboardSprint = !keyboardSprint))
          : d("key", V, !0)));
    }),
      addEventListener("keyup", (P) => {
        d("key", h_[P.code], !1);
      }),
      addEventListener("blur", () => {
        v();
      }));
    let g = (P) =>
      P === 0 ? "fire" : P === 2 ? "ads" : P === 1 ? "melee" : null;
    (e.addEventListener("mousedown", (P) => {
      if (!(f.touch && performance.now() - E < 800) && r) {
        if (!f.locked && f.mode === "lock") {
          (A(), P.preventDefault());
          return;
        }
        ((u |= 1 << P.button), d("mouse", g(P.button), !0), P.preventDefault());
      }
    }),
      addEventListener("mouseup", (P) => {
        ((u &= ~(1 << P.button)), d("mouse", g(P.button), !1));
      }),
      addEventListener("contextmenu", (P) => {
        (P.target === e || r) && P.preventDefault();
      }),
      addEventListener("mousemove", (P) => {
        if (
          r &&
          (f.mode === "drag" &&
            ((x = P.clientX / Math.max(1, innerWidth)),
            (y = P.clientY / Math.max(1, innerHeight)),
            (b = !0)),
          f.locked || f.mode === "drag")
        ) {
          let V = P.movementX || 0,
            Y = P.movementY || 0;
          if (Math.abs(V) > 400 || Math.abs(Y) > 400) return;
          ((f.look.dx += V * f_ * f.sensitivity),
            (f.look.dy += Y * f_ * f.sensitivity * (f.invertY ? -1 : 1)));
        }
      }),
      document.addEventListener("pointerlockchange", () => {
        if (((f.locked = document.pointerLockElement === e), f.locked))
          ((a = !0), (l = 0), (c = 0), f.touch || p("lock"));
        else {
          (o.mouse.clear(), n.delete("fire"), n.delete("ads"));
          for (let P of o.key) n.add(P);
          u = 0;
        }
        i.events.emit("input:lock", { locked: f.locked });
      }),
      document.addEventListener("pointerlockerror", () => m()));
    let x = 0.5,
      y = 0.5,
      b = !1;
    document.addEventListener("mouseleave", () => {
      b = !1;
    });
    function m() {
      ((l = 0), !(f.locked || f.touch) && (c++, a || p("drag")));
    }
    function A() {
      if (!(f.touch || f.locked)) {
        if (!e.requestPointerLock) {
          m();
          return;
        }
        try {
          l = performance.now();
          let P = e.requestPointerLock();
          P && P.catch && P.catch(() => m());
        } catch {
          m();
        }
        try {
          e.focus({ preventScroll: !0 });
        } catch {}
      }
    }
    function _() {
      try {
        document.pointerLockElement && document.exitPointerLock();
      } catch {}
    }
    let M = null,
      E = 0,
      w = -1,
      S = 0,
      z = 0,
      H = 0,
      O = 0,
      q = -1,
      U = 0,
      T = 0,
      D = -1,
      C = 0,
      G = 0,
      j = !1;
    function N() {
      let P = document.createElement("div");
      ((P.className = "touch"),
        (P.innerHTML =
          '<div class="t-stick"><i class="t-ring"></i><i class="t-nub"></i></div><button class="t-btn t-fire" data-a="fire" aria-label="Fire"><span>FIRE</span></button><button class="t-btn t-ads" data-a="ads" aria-label="Aim"><span>AIM</span></button><button class="t-btn t-reload" data-a="reload" aria-label="Reload"><span>RLD</span></button><button class="t-btn t-jump" data-a="jump" aria-label="Jump"><span>JUMP</span></button><button class="t-btn t-interact" data-a="interact" aria-label="Interact"><span>USE</span></button><button class="t-btn t-pause" data-a="pause" aria-label="Pause"><span>II</span></button>'),
        t.appendChild(P));
      let V = (L) => P.querySelector(L),
        Y = {
          root: P,
          stick: V(".t-stick"),
          nub: V(".t-nub"),
          btn: {
            fire: V(".t-fire"),
            ads: V(".t-ads"),
            reload: V(".t-reload"),
            jump: V(".t-jump"),
            interact: V(".t-interact"),
            pause: V(".t-pause"),
          },
        };
      for (let L in Y.btn) {
        let Z = Y.btn[L];
        Z.addEventListener(
          "touchstart",
          (oe) => {
            (oe.preventDefault(),
              oe.stopPropagation(),
              (E = performance.now()));
            let fe = oe.changedTouches[0];
            if (L === "ads") {
              ((j = !j), Z.classList.toggle("active", j));
              return;
            }
            (L === "fire" &&
              ((D = fe.identifier), (C = fe.clientX), (G = fe.clientY)),
              Z.classList.add("active"),
              d("touch", L, !0));
          },
          { passive: !1 },
        );
        let J = (oe) => {
          if ((oe.preventDefault(), oe.stopPropagation(), L !== "ads")) {
            if (L === "fire") {
              let fe = !1;
              for (let le of oe.changedTouches)
                le.identifier === D && (fe = !0);
              if (!fe) return;
              D = -1;
            }
            (Z.classList.remove("active"), d("touch", L, !1));
          }
        };
        (Z.addEventListener("touchend", J, { passive: !1 }),
          Z.addEventListener("touchcancel", J, { passive: !1 }),
          Z.addEventListener(
            "touchmove",
            (oe) => {
              if ((oe.preventDefault(), L === "fire"))
                for (let fe of oe.changedTouches)
                  fe.identifier === D &&
                    (Q(fe.clientX - C, fe.clientY - G),
                    (C = fe.clientX),
                    (G = fe.clientY));
            },
            { passive: !1 },
          ),
          Z.addEventListener("contextmenu", (oe) => oe.preventDefault()));
      }
      return Y;
    }
    function Q(P, V) {
      ((f.look.dx += P * d_ * f.sensitivity),
        (f.look.dy += V * d_ * f.sensitivity * (f.invertY ? -1 : 1)));
    }
    function K() {
      f.touch ||
        ((f.touch = !0),
        _(),
        M || (M = N()),
        M.root.classList.toggle("on", r),
        document.documentElement.classList.add("is-touch"),
        p("touch"));
    }
    function ie() {
      ((w = -1), (H = O = 0), M && M.stick.classList.remove("on"));
    }
    (addEventListener(
      "touchstart",
      () => {
        ((E = performance.now()), K());
      },
      { passive: !0, capture: !0 },
    ),
      e.addEventListener(
        "touchstart",
        (P) => {
          if ((P.preventDefault(), !!r))
            for (let V of P.changedTouches)
              V.clientX < innerWidth * 0.45 && w < 0
                ? ((w = V.identifier),
                  (S = V.clientX),
                  (z = V.clientY),
                  (H = O = 0),
                  M &&
                    ((M.stick.style.transform = `translate3d(${S}px,${z}px,0)`),
                    (M.nub.style.transform = "translate3d(0,0,0)"),
                    M.stick.classList.add("on")))
                : q < 0 &&
                  ((q = V.identifier), (U = V.clientX), (T = V.clientY));
        },
        { passive: !1 },
      ),
      e.addEventListener(
        "touchmove",
        (P) => {
          if ((P.preventDefault(), !!r))
            for (let V of P.changedTouches)
              if (V.identifier === w) {
                let Y = V.clientX - S,
                  L = V.clientY - z,
                  Z = Math.hypot(Y, L);
                (Z > If && ((Y *= If / Z), (L *= If / Z)),
                  (H = Y / If),
                  (O = -L / If),
                  M &&
                    (M.nub.style.transform = `translate3d(${Y.toFixed(1)}px,${L.toFixed(1)}px,0)`));
              } else
                V.identifier === q &&
                  (Q(V.clientX - U, V.clientY - T),
                  (U = V.clientX),
                  (T = V.clientY));
        },
        { passive: !1 },
      ));
    let F = (P) => {
      for (let V of P.changedTouches)
        V.identifier === w ? ie() : V.identifier === q && (q = -1);
    };
    (e.addEventListener("touchend", F, { passive: !1 }),
      e.addEventListener("touchcancel", F, { passive: !1 }));
    let X = {
        0: "jump",
        1: "crouch",
        2: "reload",
        3: "interact",
        5: "melee",
        6: "ads",
        7: "fire",
        9: "pause",
        10: "sprint",
        11: "melee",
      },
      ne = typeof navigator < "u" && !!navigator.getGamepads,
      re = 0,
      $ = 0,
      ue = (P) => {
        let V = Math.abs(P);
        return V < 0.16 ? 0 : (Math.sign(P) * (V - 0.16)) / 0.84;
      };
    function me(P) {
      if (((re = $ = 0), !ne)) return;
      let V;
      try {
        V = navigator.getGamepads();
      } catch {
        ne = !1;
        return;
      }
      let Y = null;
      for (let J = 0; V && J < V.length; J++)
        if (V[J] && V[J].connected && V[J].mapping === "standard") {
          Y = V[J];
          break;
        }
      if (!Y) {
        f.gamepad && ((f.gamepad = !1), o.pad.clear());
        return;
      }
      ((f.gamepad = !0), (re = ue(Y.axes[0] || 0)), ($ = -ue(Y.axes[1] || 0)));
      let L = ue(Y.axes[2] || 0),
        Z = ue(Y.axes[3] || 0);
      r &&
        ((f.look.dx += L * Math.abs(L) * m_ * P * f.sensitivity),
        (f.look.dy +=
          Z *
          Math.abs(Z) *
          m_ *
          0.7 *
          P *
          f.sensitivity *
          (f.invertY ? -1 : 1)));
      for (let J in X) {
        let oe = Y.buttons[J];
        d("pad", X[J], !!oe && (oe.pressed || oe.value > 0.4));
      }
    }
    function ee(P) {
      if (
        (me(P),
        l && performance.now() - l > 1200 && !f.locked && m(),
        f.mode === "drag" && r && b && !f.locked)
      ) {
        let Z =
            x < 0.12 ? -(0.12 - x) / 0.12 : x > 0.88 ? (x - 0.88) / 0.12 : 0,
          J = y < 0.1 ? -(0.1 - y) / 0.1 : y > 0.9 ? (y - 0.9) / 0.1 : 0;
        ((f.look.dx += Z * 2.4 * P * f.sensitivity),
          (f.look.dy += J * 1.2 * P * f.sensitivity * (f.invertY ? -1 : 1)));
      }
      let V = 0,
        Y = 0,
        L = !1;
      if (r) {
        ((V = (n.has("right") ? 1 : 0) - (n.has("left") ? 1 : 0)),
          (Y = (n.has("forward") ? 1 : 0) - (n.has("back") ? 1 : 0)),
          (L = keyboardSprint || n.has("sprint")),
          w >= 0 &&
            ((V += H),
            (Y += O),
            Math.hypot(H, O) > 0.93 && O > 0.8 && (L = !0)),
          (V += re),
          (Y += $));
        let Z = Math.hypot(V, Y);
        Z > 1 && ((V /= Z), (Y /= Z));
        let J = (n.has("turnR") ? 1 : 0) - (n.has("turnL") ? 1 : 0),
          oe = (n.has("turnD") ? 1 : 0) - (n.has("turnU") ? 1 : 0);
        (J && (f.look.dx += J * p_ * P),
          oe && (f.look.dy += oe * p_ * 0.6 * P));
      }
      ((f.move.x = V),
        (f.move.y = Y),
        (f.fire = r && n.has("fire")),
        (f.ads = r && (n.has("ads") || j)),
        (f.sprint = r && L),
        (f.crouch = r && n.has("crouch")));
    }
    function B() {
      (s.clear(), (f.look.dx = 0), (f.look.dy = 0));
    }
    return f;
  }
  var Mt = {
      walk: 4.4,
      sprint: 7.7,
      crouch: 1.9,
      ads: 2.4,
      accelGround: 34,
      decelGround: 26,
      accelAir: 9,
      gravity: 21,
      jumpApex: 1,
      coyote: 0.12,
      jumpBuffer: 0.13,
      standHeight: Pi.height,
      crouchHeight: 1.15,
      eyeRate: 11,
      stride: { walk: 1.55, sprint: 2.1, crouch: 1.05 },
      bobY: 0.024,
      bobX: 0.013,
      bobSprint: 1.9,
      bobAds: 0.22,
      rollStrafe: 0.02,
      landDip: 0.36,
      landDipMax: 0.2,
      fovSprint: 6,
      fovAds: 52,
      adsLook: 0.6,
      regenDelay: 4,
      regenRate: 25,
      recoilKeep: 0.35,
      recoilApply: 34,
      recoilRecover: 6.5,
      recoilHold: 0.09,
      shakeDecay: 1.7,
      shakePitch: 0.03,
      shakeYaw: 0.03,
      shakeRoll: 0.045,
      pitchLimit: 1.5,
    },
    rC = Math.sqrt(2 * Mt.gravity * Mt.jumpApex);
  function x_(i) {
    let e = i.camera,
      t = () => (i.render && i.render.post) || n,
      n = {},
      s = Pi.eye,
      o = Mt.standHeight,
      r = 0,
      a = 0,
      l = !0,
      c = 0,
      u = 0,
      h = 0,
      f = 0,
      p = 0,
      d = 0,
      v = 0,
      g = { x: 0, v: 0 },
      x = 0,
      y = 0,
      b = 0,
      m = 0,
      A = 0,
      _ = 0,
      M = 0,
      E = 99,
      w = 0,
      S = 0,
      z = 0,
      H = Pi.fov,
      O = 0,
      q = "concrete",
      U = new W(),
      T = new In(0, 0, 0, "YXZ"),
      D = new W(),
      C = {
        pos: new W(),
        eye: new W(),
        vel: new W(),
        forward: new W(0, 0, -1),
        yaw: 0,
        pitch: 0,
        health: 100,
        maxHealth: 100,
        regenerating: false,
        alive: !0,
        onGround: !0,
        sprinting: !1,
        crouching: !1,
        ads: 0,
        speed: 0,
        enabled: !0,
        invulnerable: !1,
        baseFov: Pi.fov,
        hurtPulse: 0,
        lookScale: 1,
        lastSafe: D,
        tuning: Mt,
        reset(F) {
          let X = F ||
            (i.level && i.level.playerStart) || { pos: new W(), yaw: 0 };
          (C.pos.copy(X.pos),
            (C.yaw = X.yaw || 0),
            (C.pitch = 0),
            C.vel.set(0, 0, 0),
            (C.health = C.maxHealth),
            (C.regenerating = false),
            (C.alive = !0),
            (C.onGround = !0),
            (C.sprinting = !1),
            (C.crouching = !1),
            (C.invulnerable = !1),
            (C.speed = 0),
            (s = Pi.eye),
            (o = Mt.standHeight),
            (r = 0),
            (a = 0),
            (l = !0),
            (c = 0),
            (u = 0),
            (h = 0),
            (f = 0),
            (p = d = 0),
            (v = 0),
            (g.x = g.v = 0),
            (x = y = b = m = 0),
            (A = 0),
            (_ = 0),
            (E = 99),
            (w = 0),
            (S = 0),
            (z = 0),
            (C.hurtPulse = 0),
            D.copy(C.pos));
          let ne = t();
          ((ne.damage = 0), (ne.lowHealth = 0), (ne.ads = 0), K(0));
        },
        damage(F, X) {
          !C.alive ||
            C.invulnerable ||
            !(F > 0) ||
            ((C.health = Math.max(0, C.health - F)),
            (E = 0),
            (C.regenerating = false),
            (w = Math.min(1, w + 0.35 + F / 40)),
            C.addShake(0.22 + F / 70),
            i.events.emit("player:hit", { amount: F, fromPos: X }),
            C.health <= 0 &&
              ((C.alive = !1),
              (z = 0),
              (C.sprinting = !1),
              i.events.emit("player:dead", {})));
        },
        heal(F) {
          C.alive && (C.health = Math.min(C.maxHealth, C.health + F));
        },
        addRecoil(F = 0, X = 0) {
          let ne = Mt.recoilKeep;
          ((C.pitch = Zn(C.pitch + F * ne, -Mt.pitchLimit, Mt.pitchLimit)),
            (C.yaw += X * ne),
            (x += F * (1 - ne)),
            (y += X * (1 - ne)),
            (x = Zn(x, -0.3, 0.3)),
            (y = Zn(y, -0.2, 0.2)),
            (A = Mt.recoilHold));
        },
        addShake(F = 0.3) {
          _ = Math.min(1, _ + F);
        },
        setFov(F) {
          C.baseFov = Zn(+F || Pi.fov, 55, 100);
        },
        update: N,
      };
    i.events.on("explosion", (F) => {
      if (!F || !F.pos) return;
      let X = C.eye.distanceTo(F.pos),
        ne = F.size || 1,
        re = Fo(1 - X / (14 + ne * 10)) * (0.35 + 0.35 * ne);
      re > 0.01 && C.addShake(re);
    });
    function G() {
      let F = i.physics && i.physics.boxes;
      if (!F) return !0;
      let X = Pi.radius * 0.9,
        ne = C.pos.y + Mt.crouchHeight - 0.05,
        re = C.pos.y + Mt.standHeight;
      for (let $ = 0; $ < F.length; $++) {
        let ue = F[$];
        if (
          !ue.bulletOnly &&
          !(
            C.pos.x + X < ue.min.x ||
            C.pos.x - X > ue.max.x ||
            C.pos.z + X < ue.min.z ||
            C.pos.z - X > ue.max.z
          ) &&
          ue.min.y < re &&
          ue.max.y > ne
        )
          return !1;
      }
      return !0;
    }
    function j() {
      let F = C.pos.x,
        X = C.pos.z;
      try {
        if (
          i.ground &&
          i.ground.isPuddle &&
          C.pos.y < 0.05 &&
          i.ground.isPuddle(F, X)
        )
          return "water";
      } catch {}
      if (q && q !== "concrete") return q;
      try {
        return (
          (i.level &&
            i.level.groundSurfaceAt &&
            i.level.groundSurfaceAt(F, X)) ||
          q ||
          "concrete"
        );
      } catch {
        return q || "concrete";
      }
    }
    function N(F) {
      let X = i.input,
        ne = i.weapon || {};
      if (
        (ne.stub || typeof ne.ads != "number"
          ? ((O = kn(O, C.enabled && X.ads ? 1 : 0, 14, F)), (C.ads = O))
          : (C.ads = Fo(ne.ads)),
        !C.alive)
      ) {
        ((z += F), Q(F), K(F), ie(F));
        return;
      }
      let re = C.enabled;
      ((C.lookScale = bi(1, Mt.adsLook, C.ads)),
        re &&
          ((C.yaw -= X.look.dx * C.lookScale),
          (C.pitch = Zn(
            C.pitch - X.look.dy * C.lookScale,
            -Mt.pitchLimit,
            Mt.pitchLimit,
          )),
          (C.yaw > Math.PI * 4 || C.yaw < -Math.PI * 4) &&
            (C.yaw = C.yaw % (Math.PI * 2))),
        re && X.crouch
          ? (C.crouching = !0)
          : C.crouching && G() && (C.crouching = !1),
        (o = C.crouching ? Mt.crouchHeight : Mt.standHeight));
      let ue = re ? X.move.x : 0,
        me = re ? X.move.y : 0,
        ee = ue * ue + me * me > 0.01,
        B =
          re &&
          X.sprint &&
          me > 0.55 &&
          Math.abs(ue) < 0.6 &&
          !C.crouching &&
          C.ads < 0.35 &&
          !X.fire;
      C.sprinting =
        (B && C.onGround && C.speed > Mt.walk * 0.6) ||
        (B && !C.onGround && C.sprinting);
      const sprintSpeed = i.character?.sprintSpeed ?? Mt.sprint;
      let P = Mt.walk;
      (C.crouching ? (P = Mt.crouch) : B && (P = sprintSpeed),
        (P = bi(P, Math.min(P, Mt.ads), C.ads)),
        me < 0 && (P *= bi(1, 0.82, -me)));
      let V = Math.sin(C.yaw),
        Y = Math.cos(C.yaw);
      U.set(ue * Y - me * V, 0, -ue * V - me * Y).multiplyScalar(P);
      let L = C.onGround
          ? ee
            ? Mt.accelGround
            : Mt.decelGround
          : ee
            ? Mt.accelAir
            : 0.6,
        Z = U.x - C.vel.x,
        J = U.z - C.vel.z;
      !C.onGround && !ee && ((Z = -C.vel.x), (J = -C.vel.z));
      let oe = Math.hypot(Z, J),
        fe = L * F;
      (oe <= fe || oe < 1e-6
        ? (C.onGround || ee) && ((C.vel.x = U.x), (C.vel.z = U.z))
        : ((C.vel.x += (Z / oe) * fe), (C.vel.z += (J / oe) * fe)),
        (r = C.onGround ? Mt.coyote : Math.max(0, r - F)),
        (a = re && X.pressed("jump") ? Mt.jumpBuffer : Math.max(0, a - F)),
        a > 0 &&
          r > 0 &&
          (!C.crouching || G()) &&
          ((C.vel.y = rC),
          (a = 0),
          (r = 0),
          (C.onGround = !1),
          (C.crouching = !1),
          (o = Mt.standHeight),
          i.events.emit("player:jump", { pos: C.pos })),
        (C.vel.y -= Mt.gravity * F * 0.5),
        C.vel.y < -40 && (C.vel.y = -40));
      let le = C.vel.y,
        R = i.physics.moveCapsule(C.pos, C.vel, F, Pi.radius, o, l) || {};
      R.onGround || (C.vel.y -= Mt.gravity * F * 0.5);
      let I = i.physics.bounds;
      if (
        (I &&
          ((C.pos.x = Zn(C.pos.x, I.min.x + 0.4, I.max.x - 0.4)),
          (C.pos.z = Zn(C.pos.z, I.min.z + 0.4, I.max.z - 0.4))),
        (C.onGround = !!R.onGround),
        R.surface && (q = R.surface),
        C.onGround)
      ) {
        if (!l && c > 0.12) {
          let ce = Math.max(0, -le, u);
          ((g.v -= Math.min(ce * Mt.landDip, 3.2)),
            ce > 7.5 && C.addShake(Math.min(0.5, (ce - 7.5) * 0.06)),
            i.events.emit("player:land", {
              speed: ce,
              surface: j(),
              pos: C.pos,
            }),
            ce > 13 && C.damage((ce - 13) * 7, null),
            (h = 0.35));
        }
        ((c = 0),
          (u = 0),
          C.pos.x <= oi.quayX - 1.2 && C.pos.y > -0.5 && D.copy(C.pos));
      } else ((c += F), (u = Math.max(u, -C.vel.y)));
      ((l = C.onGround),
        C.pos.y < oi.seaY - 2.2 &&
          (C.pos.copy(D),
          C.vel.set(0, 0, 0),
          (C.onGround = !0),
          (l = !0),
          (_ = 0.6),
          (C.yaw += Math.PI),
          C.damage(12, null),
          i.events.emit("player:rescued", {})),
        (C.speed = Math.hypot(C.vel.x, C.vel.z)));
      let se = C.crouching
        ? Mt.stride.crouch
        : C.sprinting
          ? Mt.stride.sprint
          : Mt.stride.walk;
      if (C.onGround && C.speed > 0.5) {
        let ce = h;
        ((h += (C.speed * F) / se),
          Math.floor(h) > Math.floor(ce) &&
            i.events.emit("player:step", {
              surface: j(),
              sprint: C.sprinting,
              pos: C.pos,
            }));
      } else C.onGround && (h = kn(h, Math.round(h), 8, F));
      let ae = C.onGround
        ? Fo(C.speed / Mt.walk) *
          (C.sprinting ? Mt.bobSprint : 1) *
          bi(1, Mt.bobAds, C.ads) *
          (C.crouching ? 0.7 : 1)
        : 0;
      ((f = kn(f, ae, 9, F)),
        (d = -Math.cos(h * Math.PI * 2) * Mt.bobY * f),
        (p = Math.sin(h * Math.PI) * Mt.bobX * f));
      let k = C.vel.x * Y - C.vel.z * V;
      ((v = kn(v, (-k / sprintSpeed) * Mt.rollStrafe * bi(1, 0.4, C.ads), 8, F)),
        (E += F),
        (C.regenerating = F > 0 && E > Mt.regenDelay && C.health < C.maxHealth),
        C.regenerating && (C.health = Math.min(C.maxHealth, C.health + Mt.regenRate * F)),
        (C.regenerating = C.regenerating && C.health < C.maxHealth),
        K(F),
        ie(F));
    }
    function Q(F) {
      ((C.vel.x = kn(C.vel.x, 0, 5, F)),
        (C.vel.z = kn(C.vel.z, 0, 5, F)),
        (C.vel.y -= Mt.gravity * F));
      try {
        let X = i.physics.moveCapsule(C.pos, C.vel, F, Pi.radius, 0.6, l);
        l = !!(X && X.onGround);
      } catch {}
      (C.pos.y < oi.seaY - 1 && ((C.pos.y = oi.seaY - 1), (C.vel.y = 0)),
        (C.speed = 0),
        (C.sprinting = !1),
        (f = kn(f, 0, 10, F)),
        (p *= 0.9),
        (d *= 0.9));
    }
    function K(F) {
      let X = C.crouching ? Pi.crouchEye : Pi.eye,
        ne = 0,
        re = 0;
      if (C.alive) F > 0 ? (s = kn(s, X, Mt.eyeRate, F)) : (s = X);
      else {
        let Z = sl(0, 0.85, z),
          J = Z * Z;
        ((X = bi(Pi.eye, 0.22, J)),
          (s = kn(s, X, 18, F)),
          (ne = 1.15 * J),
          (re = -0.25 * Z + 0.12 * Math.sin(Z * Math.PI)));
      }
      if (F > 0) {
        let Z = -g.x * 150 - g.v * 17;
        ((g.v += Z * F),
          (g.x += g.v * F),
          (g.x = Zn(g.x, -Mt.landDipMax, 0.05)),
          (A -= F),
          A <= 0 &&
            ((x = kn(x, 0, Mt.recoilRecover, F)),
            (y = kn(y, 0, Mt.recoilRecover, F))),
          (b = kn(b, x, Mt.recoilApply, F)),
          (m = kn(m, y, Mt.recoilApply, F)),
          (_ = Math.max(0, _ - Mt.shakeDecay * F)),
          (M += F));
      }
      let $ = Math.sin(C.yaw),
        ue = Math.cos(C.yaw);
      C.eye.set(C.pos.x + p * ue, C.pos.y + s + d + g.x, C.pos.z - p * $);
      let me = Zn(C.pitch + b, -1.55, 1.55),
        ee = C.yaw + m;
      (T.set(me, ee, 0, "YXZ"), C.forward.set(0, 0, -1).applyEuler(T));
      let B = _ * _,
        P = M,
        V =
          B *
          Mt.shakePitch *
          (Math.sin(P * 43.1) + 0.6 * Math.sin(P * 71.7 + 1.3)),
        Y =
          B *
          Mt.shakeYaw *
          (Math.sin(P * 37.3 + 2.1) + 0.6 * Math.sin(P * 83.9)),
        L =
          B *
          Mt.shakeRoll *
          (Math.sin(P * 29.7 + 0.7) + 0.5 * Math.sin(P * 61.3 + 4));
      if (
        (e.position.copy(C.eye),
        e.rotation.set(
          me + V + re + g.x * 0.12,
          ee + Y,
          v + L + ne + p * 0.35,
          "YXZ",
        ),
        !i.params || !i.params.fov)
      ) {
        let Z = bi(
          C.baseFov + (C.sprinting ? Mt.fovSprint : 0),
          Mt.fovAds,
          C.ads,
        );
        ((H = F > 0 ? kn(H, Z, C.ads > 0.02 && C.ads < 0.98 ? 30 : 7, F) : Z),
          Math.abs(e.fov - H) > 0.01 &&
            ((e.fov = H), e.updateProjectionMatrix()));
      }
    }
    function ie(F) {
      ((w = Math.max(0, w - F * 1.9)), (C.hurtPulse = w));
      let X = C.alive ? sl(0.55, 0.12, C.health / C.maxHealth) : 1;
      S = kn(S, X, 4, F);
      let ne = t();
      ((ne.damage = w), (ne.lowHealth = S), (ne.ads = C.ads));
    }
    return C;
  }
  function zv(i) {
    let e = { shots: 0, hits: 0, kills: 0 };
    return (
      i.events.on("enemy:killed", () => {
        e.kills++;
      }),
      {
        stats: e,
        reset() {
          e.shots = e.hits = e.kills = 0;
        },
        playerShot(
          n,
          s,
          { damage: o = 28, range: r = 300, impulse: a = 1 } = {},
        ) {
          e.shots++;
          let l = i.physics.raycast(n, s, r);
          const arenaHit = i.level?.raycastArena?.(n, s, l ? l.dist : r);
          if (arenaHit) l = arenaHit;
          const c = i.enemies.raycast(n, s, l ? l.dist : r);
          if (c) {
            e.hits++;
            let u = c.part === "weak" ? 2.2 : 1,
              h = c.enemy.damage(o * u, c.point, s, c.part) === !0,
              f = {
                point: c.point,
                normal: c.normal || s.clone().negate(),
                dist: c.dist,
                surface: "enemy",
                enemy: c.enemy,
                part: c.part,
                dir: s,
                from: "player",
                killed: h,
              };
            return (
              i.events.emit("impact", f),
              i.events.emit("player:hitEnemy", {
                enemy: c.enemy,
                part: c.part,
                killed: h,
                weak: c.part === "weak",
              }),
              f
            );
          }
          if (l) {
            let u = {
              point: l.point,
              normal: l.normal,
              dist: l.dist,
              surface: l.surface,
              enemy: null,
              dir: s,
              from: "player",
            };
            return (i.events.emit("impact", u), u);
          }
          return null;
        },
        enemyShot(n, s, { damage: o = 6, range: r = 200, targetPlayer } = {}) {
          const physicsHit = i.physics.raycast(n, s, r);
          const a = i.level?.raycastArena?.(n, s, physicsHit?.dist ?? r) || physicsHit;
          let l = a ? a.dist : r,
            c = targetPlayer || i.player;
          const woodHit = i.woodAnkylos?.raycast(n, s, l);
          if (woodHit) l = woodHit.dist;
          if (c && c.alive) {
            let u = nm.copy(c.pos);
            u.y += 1;
            let h = u.sub(n).dot(s);
            if (h > 0 && h < l) {
              zf.copy(n).addScaledVector(s, h);
              let f = Math.abs(zf.y - (c.pos.y + 0.95));
              if (Math.hypot(zf.x - c.pos.x, zf.z - c.pos.z) < 0.38 && f < 0.95)
                return (c.damage(o, n), !0);
            }
          }
          if (woodHit) {
            woodHit.unit.damage(o);
            i.events.emit("impact", { point: woodHit.point, normal: s.clone().negate(),
              dist: woodHit.dist, surface: "wood", enemy: null, dir: s, from: "enemy" });
            return true;
          }
          return (
            a &&
              i.events.emit("impact", {
                point: a.point,
                normal: a.normal,
                dist: a.dist,
                surface: a.surface,
                enemy: null,
                dir: s,
                from: "enemy",
              }),
            !1
          );
        },
        explode(n, s = 5, o = 80, r = "player") {
          i.woodAnkylos?.blast(n, s, o * .5);
          for (let l of i.enemies.list) {
            if (!l.alive) continue;
            let c = l.pos.distanceTo(n);
            c < s &&
              i.physics.lineOfSight(n, nm.copy(l.pos).setY(l.pos.y + 0.5)) &&
              l.damage(
                o * (1 - c / s),
                l.pos,
                zf.copy(l.pos).sub(n).normalize(),
                "body",
              );
          }
          let a = i.player;
          if (a && a.alive) {
            let l = nm
              .copy(a.pos)
              .setY(a.pos.y + 1)
              .distanceTo(n);
            l < s &&
              i.physics.lineOfSight(n, nm.copy(a.pos).setY(a.pos.y + 1)) &&
              a.damage(o * 0.5 * (1 - l / s), n);
          }
        },
      }
    );
  }
  var nm = new W(),
    zf = new W();