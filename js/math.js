/* Loads MathJax, but only on pages whose text contains TeX.
   Inline maths: $...$ or \(...\).  Displayed: $$...$$, \[...\], or an
   environment such as \begin{align}.  Write \$ for a literal dollar sign. */

window.MathJax = {
  tex: {
    inlineMath: [["$", "$"], ["\\(", "\\)"]],
    processEscapes: true,
    tags: "ams",
    macros: {
      // Add your own macros here; they work on every page.
      CC: "\\mathbb{C}",
      RR: "\\mathbb{R}",
      QQ: "\\mathbb{Q}",
      ZZ: "\\mathbb{Z}",
      GL: "\\operatorname{GL}",
      Gr: "\\operatorname{Gr}",
      End: "\\operatorname{End}",
      Hom: "\\operatorname{Hom}",
      Sn: "\\mathfrak{S}_n"
    }
  },
  chtml: { displayOverflow: "linebreak" }
};

if (/\$|\\\(|\\\[|\\begin\{/.test(document.querySelector("main").textContent)) {
  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/mathjax@4.1.3/tex-chtml.js";
  script.async = true;
  document.head.append(script);
}
