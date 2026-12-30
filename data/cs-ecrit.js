register("cs-ecrit",[
 {
  "id": "Q001",
  "cat": "Suites & limites",
  "prompt": "La suite uₙ = 1 − 1/3 − 1/9 − … − 1/3ⁿ admet pour limite :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 1/2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La somme des termes soustraits est une somme géométrique : ∑ₖ₌₁ⁿ(1/3ᵏ) → (1/3)/(1−1/3)=1/2. Donc uₙ → 1−1/2=1/2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Somme géométrique et limite</div>\n",
  "choices": [
   "1/4",
   "+∞",
   "1/2",
   "1/3"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q002",
  "cat": "Suites & limites",
  "prompt": "Toute suite réelle convergente est nécessairement :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> bornée</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Toute suite convergente est bornée. Elle n’est pas forcément croissante ou décroissante.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Propriété fondamentale des suites convergentes</div>\n",
  "choices": [
   "non bornée",
   "croissante",
   "décroissante",
   "bornée"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q003",
  "cat": "Suites & limites",
  "prompt": "limₓ→+∞ x ln(1+1/x) vaut :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">En posant t=1/x, t→0⁺ et ln(1+t)~t. Donc x ln(1+1/x) ~ x·(1/x)=1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Limite usuelle du logarithme</div>\n",
  "choices": [
   "e",
   "+∞",
   "1",
   "−e"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q004",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = 1/(n²+1)+1/(n²+2)+…+1/(n²+n). Quelle est sa limite ?",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Il y a n termes, chacun est inférieur à 1/n². Donc 0≤uₙ≤n/n²=1/n, qui tend vers 0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Encadrement de suites</div>\n",
  "choices": [
   "1",
   "1/2",
   "+∞",
   "0"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q005",
  "cat": "Suites & limites",
  "prompt": "La suite uₙ = (2ⁿ+3ⁿ)/(3ⁿ) admet pour limite :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">uₙ=(2/3)ⁿ+1. Comme |2/3|&lt;1, (2/3)ⁿ→0. Donc uₙ→1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dominance exponentielle</div>\n",
  "choices": [
   "1",
   "0",
   "2",
   "+∞"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q006",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = n/(n+1). Sa limite est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">uₙ = 1 − 1/(n+1), donc la limite est 1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Limite d’une suite rationnelle</div>\n",
  "choices": [
   "+∞",
   "0",
   "1",
   "−1"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q007",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = (3n²−n+1)/(n²+5). Sa limite est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 3</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">On divise par n² : uₙ=(3−1/n+1/n²)/(1+5/n²)→3.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Termes dominants</div>\n",
  "choices": [
   "1",
   "+∞",
   "0",
   "3"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q008",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = (−1)ⁿ/n. La suite :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> converge vers 0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">On a |uₙ|=1/n→0, donc uₙ→0 malgré l’alternance du signe.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Suite alternée tendant vers 0</div>\n",
  "choices": [
   "converge vers 0",
   "diverge vers −∞",
   "n’a aucune valeur d’adhérence",
   "diverge vers +∞"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q009",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = √(n²+n) − n. Sa limite est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 1/2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">On rationalise : √(n²+n)−n = n/ (√(n²+n)+n) = 1/(√(1+1/n)+1) → 1/2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Rationalisation</div>\n",
  "choices": [
   "+∞",
   "0",
   "1",
   "1/2"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q010",
  "cat": "Suites & limites",
  "prompt": "Si u₀=1 et uₙ₊₁ = √(uₙ+2), et si uₙ converge vers ℓ≥0, alors ℓ vaut :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">À la limite : ℓ=√(ℓ+2), donc ℓ²=ℓ+2, soit (ℓ−2)(ℓ+1)=0. Comme ℓ≥0, ℓ=2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Limite d’une suite récurrente</div>\n",
  "choices": [
   "2",
   "4",
   "1",
   "√3"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q011",
  "cat": "Suites & limites",
  "prompt": "La série géométrique ∑ₙ₌₀^∞ (1/2)ⁿ vaut :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Pour |q|&lt;1, ∑ₙ₌₀^∞ qⁿ = 1/(1−q). Ici q=1/2, donc la somme vaut 2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Série géométrique</div>\n",
  "choices": [
   "1/2",
   "+∞",
   "2",
   "1"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q012",
  "cat": "Suites & limites",
  "prompt": "La série harmonique ∑ₙ₌₁^∞ 1/n :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> diverge</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La série harmonique diverge, même si son terme général 1/n tend vers 0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Série harmonique</div>\n",
  "choices": [
   "converge vers 2",
   "diverge",
   "converge vers 0",
   "converge vers 1"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q013",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = (1+1/n)ⁿ. Sa limite est :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> e</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">C’est une limite classique : (1+1/n)ⁿ → e.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Définition classique de e</div>\n",
  "choices": [
   "+∞",
   "0",
   "e",
   "1"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q014",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = n(√(n+1)−√n). Sa limite est :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> +∞</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">√(n+1)−√n = 1/(√(n+1)+√n). Donc uₙ≈n/(2√n)=√n/2→+∞.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Rationalisation et ordre de grandeur</div>\n",
  "choices": [
   "1/2",
   "+∞",
   "1",
   "0"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q015",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = (ln n)/n. Sa limite est :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le logarithme croît beaucoup plus lentement que n. Donc (ln n)/n → 0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Croissances comparées</div>\n",
  "choices": [
   "e",
   "1",
   "+∞",
   "0"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q016",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = n!/nⁿ. Quelle affirmation est vraie ?",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> uₙ→0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Pour n≥1, n!/nⁿ = (1/n)·(2/n)·…·(n/n) ≤ 1/n, car les autres facteurs sont ≤ 1. Donc 0 ≤ uₙ ≤ 1/n et la limite est 0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Factorielle et comparaison</div>\n",
  "choices": [
   "uₙ→0",
   "uₙ est constante",
   "uₙ→1",
   "uₙ→+∞"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q017",
  "cat": "Suites & limites",
  "prompt": "La suite uₙ = sin(n)/n :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> converge vers 0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Comme −1≤sin(n)≤1, on a −1/n≤sin(n)/n≤1/n. Par encadrement, la limite est 0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Théorème des gendarmes</div>\n",
  "choices": [
   "converge vers 1",
   "diverge vers +∞",
   "converge vers 0",
   "n’a pas de limite"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q018",
  "cat": "Suites & limites",
  "prompt": "limₙ→∞ (n²+3n)/(2n²−1) vaut :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 1/2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">On garde les termes dominants : n²/(2n²)=1/2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Termes dominants</div>\n",
  "choices": [
   "1/2",
   "2",
   "1",
   "0"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q019",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = (−2)ⁿ. Cette suite :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> n’a pas de limite finie</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Les valeurs changent de signe et leur module tend vers +∞. Il n’y a pas de limite finie.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Divergence d’une suite géométrique</div>\n",
  "choices": [
   "converge vers +∞",
   "n’a pas de limite finie",
   "converge vers −∞",
   "converge vers 0"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q020",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = ∑ₖ₌₁ⁿ 1/(k(k+1)). Sa limite est :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">On utilise 1/(k(k+1)) = 1/k − 1/(k+1). La somme télescopique vaut 1−1/(n+1), donc tend vers 1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Somme télescopique</div>\n",
  "choices": [
   "1",
   "+∞",
   "1/2",
   "0"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q021",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = (n+1)² − n². Quelle est sa nature ?",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> uₙ=2n+1 et diverge vers +∞</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">(n+1)²−n² = n²+2n+1−n²=2n+1, donc uₙ→+∞.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Développement algébrique</div>\n",
  "choices": [
   "uₙ est constante",
   "uₙ=2n+1 et diverge vers +∞",
   "uₙ est géométrique de raison 2",
   "uₙ converge vers 0"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q022",
  "cat": "Suites & limites",
  "prompt": "Si |q|<1, alors la suite qⁿ :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> tend vers 0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Pour tout réel q tel que |q|&lt;1, qⁿ→0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Suite géométrique</div>\n",
  "choices": [
   "tend vers q",
   "tend vers 0",
   "diverge toujours",
   "tend vers 1"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q023",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = ⌊√n⌋/√n. Cette suite :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> converge vers 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">On a √n−1 &lt; ⌊√n⌋ ≤ √n, donc 1−1/√n &lt; uₙ ≤ 1. Par encadrement, uₙ→1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Partie entière et encadrement</div>\n",
  "choices": [
   "converge vers 2",
   "diverge",
   "converge vers 0",
   "converge vers 1"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q024",
  "cat": "Suites & limites",
  "prompt": "limₙ→∞ (1+2/n)ⁿ vaut :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> e²</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La limite classique donne (1+a/n)ⁿ→eᵃ. Ici a=2, donc e².</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Limite exponentielle classique</div>\n",
  "choices": [
   "+∞",
   "e",
   "2e",
   "e²"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q025",
  "cat": "Suites & limites",
  "prompt": "Soit uₙ = n²/2ⁿ. Sa limite est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une exponentielle de base &gt;1 domine toute puissance de n. Donc n²/2ⁿ→0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Croissances comparées</div>\n",
  "choices": [
   "2",
   "0",
   "1",
   "+∞"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q026",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "Le domaine de définition réel de f(x)=ln(x−2) est :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> ]2,+∞[</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Il faut x−2&gt;0, donc x&gt;2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Domaine du logarithme</div>\n",
  "choices": [
   "]2,+∞[",
   "[2,+∞[",
   "ℝ",
   "]−∞,2["
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q027",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "L’équation ln(x²−1)−ln(x−1)=ln(3) admet pour solution réelle :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> x=2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le domaine impose x&gt;1. ln((x²−1)/(x−1))=ln(x+1)=ln(3), donc x+1=3, d’où x=2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Logarithmes et domaine</div>\n",
  "choices": [
   "x=2",
   "x=5",
   "x=4",
   "x=3"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q028",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "limₓ→0 (eˣ−1)/x vaut :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">C’est la limite fondamentale liée à la dérivée de eˣ en 0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Limite usuelle de l’exponentielle</div>\n",
  "choices": [
   "e",
   "1",
   "+∞",
   "0"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q029",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "limₓ→0 ln(1+x)/x vaut :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">ln(1+x)~x lorsque x→0, donc le quotient tend vers 1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Limite usuelle du logarithme</div>\n",
  "choices": [
   "+∞",
   "−1",
   "1",
   "0"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q030",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La fonction exp : ℝ→]0,+∞[ est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> croissante et bijective</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">L’exponentielle est continue, strictement croissante, et réalise une bijection de ℝ vers ]0,+∞[.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Propriétés de exp</div>\n",
  "choices": [
   "périodique",
   "décroissante",
   "croissante et bijective",
   "non continue"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q031",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La fonction ln : ]0,+∞[→ℝ est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> la fonction réciproque de l’exponentielle</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">ln est la fonction réciproque de l’exponentielle.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Logarithme et exponentielle</div>\n",
  "choices": [
   "la fonction réciproque de l’exponentielle",
   "toujours négative",
   "définie sur tout ℝ",
   "périodique"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q032",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La solution de eˣ=5 est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> x=ln 5</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">On applique le logarithme : x=ln(5).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation exponentielle</div>\n",
  "choices": [
   "x=5",
   "x=1/5",
   "x=e⁵",
   "x=ln 5"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q033",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La solution de ln(x)=−2 est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> x=e⁻²</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">ln(x)=−2 équivaut à x=e⁻².</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation logarithmique</div>\n",
  "choices": [
   "x=−2",
   "x=e⁻²",
   "x=e²",
   "x=0"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q034",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "Si f est dérivable en a, alors f est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> continue en a</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La dérivabilité implique la continuité. La réciproque est fausse en général.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dérivabilité et continuité</div>\n",
  "choices": [
   "toujours bijective",
   "toujours périodique",
   "continue en a",
   "toujours constante"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q035",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La fonction f(x)=|x| est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> continue mais non dérivable en 0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">|x| est continue en 0, mais les pentes à gauche et à droite sont −1 et 1, donc elle n’est pas dérivable en 0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Continuité et dérivabilité</div>\n",
  "choices": [
   "définie seulement pour x≥0",
   "dérivable en 0 de dérivée 1",
   "non continue en 0",
   "continue mais non dérivable en 0"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q036",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "Une fonction périodique non constante peut-elle admettre une limite finie en +∞ ?",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> Non</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Si une fonction périodique admettait une limite finie en +∞, la périodicité forcerait ses valeurs répétées à être constantes. Une périodique non constante n’a donc pas de limite finie en +∞.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Fonctions périodiques</div>\n",
  "choices": [
   "Oui seulement si elle est linéaire",
   "Oui seulement si elle est dérivable",
   "Non",
   "Oui, toujours"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q037",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La fonction f(x)=1/x est continue sur :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> ℝ\\{0}</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">1/x n’est pas définie en 0, mais elle est continue sur ]−∞,0[ et ]0,+∞[.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Continuité d’une fonction rationnelle</div>\n",
  "choices": [
   "[0,+∞[",
   "ℝ\\{0}",
   "ℝ",
   "{0}"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q038",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La fonction f(x)=√(x−1) est définie sur :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> [1,+∞[</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Il faut x−1≥0, donc x≥1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Domaine d’une racine carrée</div>\n",
  "choices": [
   "]1,+∞[",
   "]−∞,1]",
   "ℝ",
   "[1,+∞["
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q039",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La composée ln(eˣ) vaut :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> x</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Pour tout réel x, ln(eˣ)=x.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Fonctions réciproques</div>\n",
  "choices": [
   "ln x",
   "eˣ",
   "1",
   "x"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q040",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La composée e^{ln x} vaut, pour x>0 :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> x</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Pour x&gt;0, exp(ln x)=x.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Fonctions réciproques</div>\n",
  "choices": [
   "ln x",
   "eˣ",
   "1",
   "x"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q041",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La fonction f(x)=x³ est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> strictement croissante sur ℝ</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">x³ est strictement croissante sur ℝ, car x&lt;y implique x³&lt;y³.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Monotonie</div>\n",
  "choices": [
   "strictement décroissante sur ℝ",
   "strictement croissante sur ℝ",
   "non continue en 0",
   "périodique"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q042",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "Soit f(x)=x/(√(1+x)), x>−1. Pour inverser f, une méthode correcte commence par :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> poser y=x/√(1+x)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Pour trouver une fonction réciproque, on pose y=f(x), puis on résout l’équation en x.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Fonction réciproque</div>\n",
  "choices": [
   "poser y=x/√(1+x)",
   "prendre directement ln(x)",
   "remplacer x par 1/x sans condition",
   "supposer x=0"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q043",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La fonction f(x)=ln(x)/(x+1) est définie pour :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> x&gt;0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le logarithme impose x&gt;0. Dans ce domaine, x+1≠0 automatiquement.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Domaine avec logarithme</div>\n",
  "choices": [
   "x≠−1",
   "x>0",
   "tout réel x",
   "x≥0"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q044",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "Pour x>0, ln(xy)=ln x + ln y est vrai si :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> y&gt;0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La formule est valable pour x&gt;0 et y&gt;0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Propriétés du logarithme</div>\n",
  "choices": [
   "y=0",
   "y>0",
   "y est quelconque",
   "y<0"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q045",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "Pour tout réel x, e^{x+y}= :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> eˣeʸ</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La propriété fondamentale est e^{x+y}=eˣeʸ.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Propriétés de l’exponentielle</div>\n",
  "choices": [
   "eˣ+eʸ",
   "x eʸ",
   "eˣeʸ",
   "e^{xy}"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q046",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La fonction f(x)=x² est injective sur :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> [0,+∞[</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Sur [0,+∞[, x² est strictement croissante donc injective. Sur ℝ, f(−1)=f(1), donc elle n’est pas injective.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Injectivité</div>\n",
  "choices": [
   "[0,+∞[",
   "ℝ",
   "aucun intervalle",
   "]−∞,+∞[ seulement"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q047",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "Une fonction f:E→F est surjective si :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> ∀y∈F, ∃x∈E tel que f(x)=y</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La surjectivité signifie que tout élément de l’ensemble d’arrivée possède au moins un antécédent.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Surjectivité</div>\n",
  "choices": [
   "∀y∈F, ∃x∈E tel que f(x)=y",
   "f est toujours croissante",
   "f(x)=f(y) implique x=y uniquement",
   "∀x∈E, f(x)=x"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q048",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "Une fonction f:E→F est injective si :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> f(x)=f(y) implique x=y</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">L’injectivité signifie que deux éléments différents ne peuvent pas avoir la même image.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Injectivité</div>\n",
  "choices": [
   "f est périodique",
   "f est définie sur ℝ seulement",
   "f(x)=f(y) implique x=y",
   "∀y∈F, ∃x∈E, f(x)=y"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q049",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "La fonction f(x)=eˣ+e⁻ˣ admet comme minimum sur ℝ :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Par AM-GM ou dérivée, eˣ+e⁻ˣ ≥ 2, avec égalité pour x=0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Exponentielle et minimum</div>\n",
  "choices": [
   "1",
   "0",
   "e",
   "2"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q050",
  "cat": "Fonctions, exp/log & continuité",
  "prompt": "L’équation eˣ+e⁻ˣ=3 admet :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> deux solutions</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">En posant t=eˣ&gt;0, on obtient t+1/t=3, soit t²−3t+1=0, qui a deux racines positives. Donc deux solutions réelles.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation exponentielle</div>\n",
  "choices": [
   "une infinité de solutions",
   "une seule solution",
   "aucune solution",
   "deux solutions"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q051",
  "cat": "Dérivation & intégration",
  "prompt": "La dérivée de f(x)=xˣ pour x>0 est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> xˣ(1+ln x)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">On écrit xˣ=e^{x ln x}. La dérivée est xˣ(ln x+1).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dérivation logarithmique</div>\n",
  "choices": [
   "xˣ(1+ln x)",
   "xˣ ln x",
   "x^{x−1}",
   "xˣ(1−ln x)"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q052",
  "cat": "Dérivation & intégration",
  "prompt": "Pour f(x)=x³−3x²+2, l’équation de la tangente au point d’abscisse 2 est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> y=−2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">f(2)=8−12+2=−2 et f'(x)=3x²−6x, donc f'(2)=0. La tangente est horizontale : y=−2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Tangente à une courbe</div>\n",
  "choices": [
   "y=−2",
   "y=3x−8",
   "y=4",
   "y=−6x+10"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q053",
  "cat": "Dérivation & intégration",
  "prompt": "∫₀^{π/2} sin²(x) dx vaut :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> π/4</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">On utilise sin²x=(1−cos2x)/2. L’intégrale vaut [x/2−sin2x/4]₀^{π/2}=π/4.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Intégrale trigonométrique</div>\n",
  "choices": [
   "0",
   "π/4",
   "1",
   "π/2"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q054",
  "cat": "Dérivation & intégration",
  "prompt": "La dérivée de arctan(x) est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 1/(1+x²)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Formule usuelle : (arctan x)'=1/(1+x²).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Fonction réciproque trigonométrique</div>\n",
  "choices": [
   "1/√(1−x²)",
   "1/(1+x²)",
   "−1/√(1−x²)",
   "1/x"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q055",
  "cat": "Dérivation & intégration",
  "prompt": "La dérivée de ln(1+x²) est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 2x/(1+x²)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Par composition : (ln u)'=u'/u avec u=1+x², donc 2x/(1+x²).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dérivation composée</div>\n",
  "choices": [
   "ln(2x)",
   "2/(1+x²)",
   "2x/(1+x²)",
   "1/(1+x²)"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q056",
  "cat": "Dérivation & intégration",
  "prompt": "∫₀¹ 2x dx vaut :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une primitive de 2x est x². Donc ∫₀¹2x dx=1²−0²=1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Primitive simple</div>\n",
  "choices": [
   "2",
   "1/2",
   "1",
   "0"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q057",
  "cat": "Dérivation & intégration",
  "prompt": "∫₀¹ eˣ dx vaut :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> e−1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une primitive de eˣ est eˣ. Donc ∫₀¹eˣ dx=e−1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Intégrale de l’exponentielle</div>\n",
  "choices": [
   "0",
   "e−1",
   "1/e",
   "e"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q058",
  "cat": "Dérivation & intégration",
  "prompt": "∫₁ᵉ 1/x dx vaut :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une primitive de 1/x sur ]0,+∞[ est ln x. Donc ln(e)−ln(1)=1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Intégrale logarithmique</div>\n",
  "choices": [
   "e",
   "ln 2",
   "1",
   "0"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q059",
  "cat": "Dérivation & intégration",
  "prompt": "La dérivée de f(x)=√x pour x>0 est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 1/(2√x)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">√x=x^{1/2}, donc f'(x)=1/2·x^{-1/2}=1/(2√x).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dérivée d’une puissance</div>\n",
  "choices": [
   "2√x",
   "1/(2√x)",
   "1/x",
   "√x/2"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q060",
  "cat": "Dérivation & intégration",
  "prompt": "La dérivée de f(x)=sin x·eˣ est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> eˣ(sin x+cos x)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Produit : (sin x)'eˣ+sin x(eˣ)' = eˣcos x+eˣsin x.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dérivée d’un produit</div>\n",
  "choices": [
   "eˣcos x",
   "sin x+eˣ",
   "eˣ(sin x−cos x)",
   "eˣ(sin x+cos x)"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q061",
  "cat": "Dérivation & intégration",
  "prompt": "La dérivée de f(x)=ln(cos x) sur un intervalle où cos x>0 est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> −tan x</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">(ln(cos x))'=−sin x/cos x=−tan x.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dérivation composée</div>\n",
  "choices": [
   "tan x",
   "cos x",
   "−sin x",
   "−tan x"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q062",
  "cat": "Dérivation & intégration",
  "prompt": "Une primitive de cos(3x) est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> (1/3)sin(3x)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La dérivée de (1/3)sin(3x) est cos(3x).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Primitive par changement de variable mental</div>\n",
  "choices": [
   "−3sin(3x)",
   "cos(x³)",
   "3sin(3x)",
   "(1/3)sin(3x)"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q063",
  "cat": "Dérivation & intégration",
  "prompt": "∫₀^{π/2} cos x dx vaut :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une primitive de cos x est sin x. Donc sin(π/2)−sin(0)=1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Intégrale trigonométrique</div>\n",
  "choices": [
   "1",
   "π/2",
   "0",
   "2"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q064",
  "cat": "Dérivation & intégration",
  "prompt": "∫₀¹ x e^{x²} dx vaut :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> (e−1)/2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Poser u=x², du=2x dx. L’intégrale vaut 1/2∫₀¹eᵘdu=(e−1)/2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Changement de variable</div>\n",
  "choices": [
   "e/2",
   "(e−1)/2",
   "e−1",
   "1"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q065",
  "cat": "Dérivation & intégration",
  "prompt": "La dérivée de f(x)=1/(x²+1) est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> −2x/(x²+1)²</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">f=(x²+1)^{-1}; donc f'=−1·(x²+1)^{-2}·2x.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dérivation composée</div>\n",
  "choices": [
   "−2x/(x²+1)²",
   "−1/(x²+1)",
   "1/(2x)",
   "2x/(x²+1)²"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q066",
  "cat": "Dérivation & intégration",
  "prompt": "∫₀¹ ln(1+x) dx vaut :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 2ln2−1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une primitive est (1+x)ln(1+x)−(1+x). Entre 0 et 1 : (2ln2−2)−(−1)=2ln2−1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Intégration par parties / primitive</div>\n",
  "choices": [
   "ln2",
   "1",
   "ln2−1",
   "2ln2−1"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q067",
  "cat": "Dérivation & intégration",
  "prompt": "La dérivée de f(x)=arcsin(x) sur ]−1,1[ est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 1/√(1−x²)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Formule usuelle : (arcsin x)'=1/√(1−x²).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Fonction trigonométrique réciproque</div>\n",
  "choices": [
   "−1/√(1−x²)",
   "1/√(1−x²)",
   "√(1−x²)",
   "1/(1+x²)"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q068",
  "cat": "Dérivation & intégration",
  "prompt": "∫₀^{π/2} sin x cos x dx vaut :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 1/2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Poser u=sin x, du=cos x dx. On obtient ∫₀¹ u du=1/2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Changement de variable trigonométrique</div>\n",
  "choices": [
   "π/4",
   "1",
   "1/2",
   "0"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q069",
  "cat": "Dérivation & intégration",
  "prompt": "Si f'(x)>0 sur un intervalle, alors f est :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> croissante</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une dérivée strictement positive sur un intervalle implique que la fonction est strictement croissante.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Signe de la dérivée</div>\n",
  "choices": [
   "croissante",
   "constante",
   "décroissante",
   "périodique"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q070",
  "cat": "Dérivation & intégration",
  "prompt": "La dérivée seconde de f(x)=x⁴ est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 12x²</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">f'(x)=4x³, puis f''(x)=12x².</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dérivée seconde</div>\n",
  "choices": [
   "4x³",
   "12x²",
   "x²",
   "24x"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q071",
  "cat": "Dérivation & intégration",
  "prompt": "∫₀¹ 1/(1+x²) dx vaut :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> π/4</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une primitive est arctan x. Donc arctan(1)−arctan(0)=π/4.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Primitive de 1/(1+x²)</div>\n",
  "choices": [
   "1",
   "π/2",
   "π/4",
   "0"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q072",
  "cat": "Dérivation & intégration",
  "prompt": "La dérivée de f(x)=e^{2x+1} est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 2e^{2x+1}</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Par composition : (e^{u})'=u'e^{u}, avec u=2x+1, u'=2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dérivée d’une exponentielle composée</div>\n",
  "choices": [
   "2e^{2x+1}",
   "e²",
   "(2x+1)e^{2x+1}",
   "e^{2x+1}"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q073",
  "cat": "Dérivation & intégration",
  "prompt": "∫₀¹ x² dx vaut :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 1/3</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une primitive de x² est x³/3. Entre 0 et 1, cela donne 1/3.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Primitive d’une puissance</div>\n",
  "choices": [
   "2/3",
   "1",
   "1/2",
   "1/3"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q074",
  "cat": "Dérivation & intégration",
  "prompt": "L’aire sous la courbe y=x entre 0 et 2 vaut :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">L’aire vaut ∫₀² x dx = [x²/2]₀² = 2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Aire sous une courbe</div>\n",
  "choices": [
   "4",
   "3",
   "2",
   "1"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q075",
  "cat": "Dérivation & intégration",
  "prompt": "La dérivée de f(x)=tan x est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 1/cos²x</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Formule usuelle : (tan x)'=1+tan²x=1/cos²x.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dérivée trigonométrique</div>\n",
  "choices": [
   "cos²x",
   "−1/sin²x",
   "1/cos²x",
   "sin²x"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q076",
  "cat": "Dérivation & intégration",
  "prompt": "Une primitive de 1/(2x+1) sur un intervalle où 2x+1>0 est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> (1/2)ln(2x+1)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La dérivée de (1/2)ln(2x+1) est (1/2)·2/(2x+1)=1/(2x+1).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Primitive logarithmique</div>\n",
  "choices": [
   "1/(2x+1)²",
   "(1/2)ln(2x+1)",
   "ln(2x+1)",
   "2ln(2x+1)"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q077",
  "cat": "Dérivation & intégration",
  "prompt": "Si f(x)=x²eˣ, alors f'(x)= :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> eˣ(x²+2x)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Produit : (x²)'eˣ+x²(eˣ)'=2xeˣ+x²eˣ=eˣ(x²+2x).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dérivée d’un produit</div>\n",
  "choices": [
   "x²eˣ",
   "eˣ(x²−2x)",
   "eˣ(x²+2x)",
   "2xeˣ"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q078",
  "cat": "Dérivation & intégration",
  "prompt": "∫₀^π sin x dx vaut :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une primitive de sin x est −cos x. Donc −cosπ−(−cos0)=1+1=2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Intégrale trigonométrique</div>\n",
  "choices": [
   "1",
   "π",
   "0",
   "2"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q079",
  "cat": "Dérivation & intégration",
  "prompt": "La limite limₓ→0 (tan x − x)/x³ vaut :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 1/3</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Développement usuel : tan x = x + x³/3 + o(x³). Donc le quotient tend vers 1/3.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Développement limité simple</div>\n",
  "choices": [
   "1/3",
   "0",
   "+∞",
   "1"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q080",
  "cat": "Dérivation & intégration",
  "prompt": "Si f est continue sur [a,b], alors ∫ₐᵇ f(x)dx représente notamment :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> une aire algébrique sous la courbe</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">L’intégrale d’une fonction continue représente l’aire algébrique entre la courbe et l’axe des abscisses.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Interprétation de l’intégrale</div>\n",
  "choices": [
   "toujours une probabilité",
   "toujours une dérivée",
   "toujours une longueur",
   "une aire algébrique sous la courbe"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q081",
  "cat": "Équations différentielles",
  "prompt": "La solution générale de y'=2y est :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> y=Ce^{2x}</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">L’équation y'=ay a pour solutions y=Ce^{ax}. Ici a=2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> EDO linéaire d’ordre 1</div>\n",
  "choices": [
   "y=x²+C",
   "y=2Cx",
   "y=C e^{-2x}",
   "y=Ce^{2x}"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q082",
  "cat": "Équations différentielles",
  "prompt": "La solution de y'+y=0 est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> y=Ce^{-x}</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">y'=-y donne y=Ce^{-x}.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> EDO homogène d’ordre 1</div>\n",
  "choices": [
   "y=C+x",
   "y=Ceˣ",
   "y=Cx",
   "y=Ce^{-x}"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q083",
  "cat": "Équations différentielles",
  "prompt": "Une solution particulière de y''+y=sin x est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> −(x/2)cos x</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Comme sin x est solution de l’homogène, on cherche une solution résonante. y_p=−(x/2)cos x donne y_p''+y_p=sin x.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation différentielle avec résonance</div>\n",
  "choices": [
   "(x/2)sin x",
   "eˣ",
   "−(x/2)cos x",
   "cos x"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q084",
  "cat": "Équations différentielles",
  "prompt": "L’équation caractéristique de y''−3y'+2y=0 est :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> r²−3r+2=0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Pour une EDO linéaire à coefficients constants, on remplace y par e^{rx}. On obtient r²−3r+2=0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation caractéristique</div>\n",
  "choices": [
   "r²−3r+2=0",
   "2r²−3=0",
   "r²+3r+2=0",
   "r−3=0"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q085",
  "cat": "Équations différentielles",
  "prompt": "La solution générale de y''−3y'+2y=0 est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> aeˣ+be^{2x}</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">L’équation caractéristique r²−3r+2=(r−1)(r−2), donc y=aeˣ+be^{2x}.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> EDO ordre 2 homogène</div>\n",
  "choices": [
   "a cos x+b sin x",
   "ae^{-x}+be^{-2x}",
   "aeˣ+be^{2x}",
   "a+bx"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q086",
  "cat": "Équations différentielles",
  "prompt": "La solution générale de y''+y=0 est :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> a cos x+b sin x</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">L’équation caractéristique r²+1=0 donne r=±i, donc y=a cos x+b sin x.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Oscillateur harmonique</div>\n",
  "choices": [
   "ae^{x}+b",
   "a cos x+b sin x",
   "aeˣ+be^{-x}",
   "a+bx"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q087",
  "cat": "Équations différentielles",
  "prompt": "La solution de y'=3 avec y(0)=2 est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> y=3x+2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">On intègre y'=3 : y=3x+C. La condition y(0)=2 donne C=2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Condition initiale</div>\n",
  "choices": [
   "y=3eˣ",
   "y=3x+2",
   "y=2e^{3x}",
   "y=2x+3"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q088",
  "cat": "Équations différentielles",
  "prompt": "Pour y' + 2y = 0, le facteur exponentiel des solutions est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> e^{-2x}</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">y'=-2y, donc y=Ce^{-2x}.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> EDO linéaire simple</div>\n",
  "choices": [
   "e^{-2x}",
   "e^{2x}",
   "x²",
   "e^{x/2}"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q089",
  "cat": "Équations différentielles",
  "prompt": "Une solution particulière de y'−y=eˣ est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> xeˣ</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Si y=xeˣ, alors y'=eˣ+xeˣ, donc y'−y=eˣ.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Méthode par essai</div>\n",
  "choices": [
   "x",
   "xeˣ",
   "1",
   "e^{-x}"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q090",
  "cat": "Équations différentielles",
  "prompt": "La solution de y''=0 est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> y=ax+b</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">En intégrant deux fois : y'=a puis y=ax+b.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Intégration d’une EDO</div>\n",
  "choices": [
   "y=a/x",
   "y=a cos x+b sin x",
   "y=ax+b",
   "y=aeˣ"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q091",
  "cat": "Nombres complexes",
  "prompt": "Calculez (1+i)¹⁰, où i²=−1.",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 32i</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">1+i=√2 e^{iπ/4}. Donc (1+i)¹⁰=(√2)¹⁰e^{i10π/4}=32e^{i5π/2}=32i.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Puissance d’un complexe</div>\n",
  "choices": [
   "16i",
   "16(−1−i)",
   "32(1−i)",
   "32i"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q092",
  "cat": "Nombres complexes",
  "prompt": "La forme algébrique de (2+2i)² est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 8i</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">(2+2i)²=4+8i+4i²=8i.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Calcul algébrique</div>\n",
  "choices": [
   "−8",
   "8",
   "4+4i",
   "8i"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q093",
  "cat": "Nombres complexes",
  "prompt": "Le module de z=3−4i est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 5</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">|z|=√(3²+(−4)²)=√25=5.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Module d’un complexe</div>\n",
  "choices": [
   "5",
   "1",
   "25",
   "7"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q094",
  "cat": "Nombres complexes",
  "prompt": "Le conjugué de z=2−5i est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 2+5i</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le conjugué de a+bi est a−bi. Donc le conjugué de 2−5i est 2+5i.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Conjugué</div>\n",
  "choices": [
   "−2−5i",
   "2+5i",
   "5−2i",
   "−2+5i"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q095",
  "cat": "Nombres complexes",
  "prompt": "Si |z|=1 et |z'|=2, alors on a toujours :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 1≤|z−z'|≤3</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Par inégalité triangulaire : ||z'|−|z||≤|z−z'|≤|z|+|z'|, donc 1≤|z−z'|≤3.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Inégalité triangulaire</div>\n",
  "choices": [
   "|z−z'|=1",
   "|z−z'|<−1",
   "2≤|z−z'|≤√5",
   "1≤|z−z'|≤3"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q096",
  "cat": "Nombres complexes",
  "prompt": "Les solutions complexes de z²+1=0 sont :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> i et −i</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">z²=−1, donc z=i ou z=−i.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation complexe simple</div>\n",
  "choices": [
   "2i et −2i",
   "−1 et 1",
   "0 et 1",
   "i et −i"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q097",
  "cat": "Nombres complexes",
  "prompt": "Le nombre i²+i³+i⁴ vaut :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> −i</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">i²=−1, i³=−i, i⁴=1. La somme vaut −i.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Puissances de i</div>\n",
  "choices": [
   "0",
   "i",
   "−i",
   "1+i"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q098",
  "cat": "Nombres complexes",
  "prompt": "L’argument principal de 1+i est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> π/4</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le point (1,1) est sur la bissectrice du premier quadrant, donc son argument est π/4.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Argument</div>\n",
  "choices": [
   "0",
   "π/2",
   "π/4",
   "π"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q099",
  "cat": "Nombres complexes",
  "prompt": "La forme exponentielle de −1 est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> e^{iπ}</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">−1 a pour module 1 et pour argument π, donc −1=e^{iπ}.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Forme exponentielle</div>\n",
  "choices": [
   "2e^{iπ}",
   "e^{iπ}",
   "e^{iπ/2}",
   "e^{i0}"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q100",
  "cat": "Nombres complexes",
  "prompt": "Le lieu des points M(z) tels que |z−2|=3 est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> un cercle de centre 2 et de rayon 3</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">|z−a|=R décrit le cercle de centre d’affixe a et de rayon R.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Lieu géométrique</div>\n",
  "choices": [
   "un cercle de centre 2 et de rayon 3",
   "une droite",
   "l’ensemble vide",
   "un point"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q101",
  "cat": "Nombres complexes",
  "prompt": "Le lieu des points M(z) tels que |z−1|=|z+1| est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> l’axe imaginaire</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Les points équidistants de 1 et −1 sont sur la médiatrice du segment [−1,1], donc l’axe imaginaire.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Médiatrice dans le plan complexe</div>\n",
  "choices": [
   "l’ensemble vide",
   "le cercle unité",
   "l’axe imaginaire",
   "l’axe réel"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q102",
  "cat": "Nombres complexes",
  "prompt": "Si z=2e^{iπ/3}, alors z³ vaut :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> −8</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">z³=2³e^{iπ}=8(−1)=−8.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Forme exponentielle</div>\n",
  "choices": [
   "−8i",
   "−8",
   "8",
   "8i"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q103",
  "cat": "Nombres complexes",
  "prompt": "Les racines carrées de 4 sont :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 2 et −2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">z²=4 admet les solutions z=2 et z=−2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Racines carrées réelles dans ℂ</div>\n",
  "choices": [
   "2 seulement",
   "−2 seulement",
   "2 et −2",
   "2i et −2i"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q104",
  "cat": "Nombres complexes",
  "prompt": "Le produit (1+i)(1−i) vaut :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">(1+i)(1−i)=1−i²=2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Produit par le conjugué</div>\n",
  "choices": [
   "2",
   "1",
   "2i",
   "0"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q105",
  "cat": "Nombres complexes",
  "prompt": "La partie réelle de (3+2i)(1−i) est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 5</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">(3+2i)(1−i)=3−3i+2i−2i²=5−i. La partie réelle est 5.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Multiplication complexe</div>\n",
  "choices": [
   "5",
   "3",
   "1",
   "−5"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q106",
  "cat": "Nombres complexes",
  "prompt": "Si z est réel, alors sa partie imaginaire est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Un réel s’écrit z=a+0i. Sa partie imaginaire est donc 0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Partie réelle et imaginaire</div>\n",
  "choices": [
   "i",
   "−z",
   "0",
   "z"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q107",
  "cat": "Nombres complexes",
  "prompt": "Les racines 3-ièmes de l’unité sont :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 1, e^{2iπ/3}, e^{4iπ/3}</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Les racines n-ièmes de l’unité sont e^{2ikπ/n}. Pour n=3 : k=0,1,2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Racines de l’unité</div>\n",
  "choices": [
   "1, e^{2iπ/3}, e^{4iπ/3}",
   "1 uniquement",
   "0,1,2",
   "−1,1,i"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q108",
  "cat": "Nombres complexes",
  "prompt": "La somme des racines 4-ièmes de l’unité vaut :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Les racines sont 1,i,−1,−i. Leur somme vaut 0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Racines de l’unité</div>\n",
  "choices": [
   "0",
   "i",
   "4",
   "1"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q109",
  "cat": "Nombres complexes",
  "prompt": "Si z=cos θ+i sin θ, alors |z| vaut :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">|z|=√(cos²θ+sin²θ)=1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Formule trigonométrique</div>\n",
  "choices": [
   "θ",
   "1",
   "2",
   "0"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q110",
  "cat": "Nombres complexes",
  "prompt": "La division 1/i vaut :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> −i</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">1/i = i/i² = i/(−1)=−i, ou bien multiplier par −i.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Division complexe</div>\n",
  "choices": [
   "1",
   "i",
   "−1",
   "−i"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q111",
  "cat": "Nombres complexes",
  "prompt": "Si z=a+bi, alors z·conj(z) vaut :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> a²+b²</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">z·conj(z)=(a+bi)(a−bi)=a²+b²=|z|².</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Module et conjugué</div>\n",
  "choices": [
   "a²+b²",
   "a²−b²",
   "a+b",
   "2abi"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q112",
  "cat": "Nombres complexes",
  "prompt": "L’équation z²−2z+2=0 a pour solutions :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 1±i</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le discriminant vaut Δ=4−8=−4, donc z=(2±2i)/2=1±i.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation du second degré complexe</div>\n",
  "choices": [
   "±i",
   "−1±i",
   "2±i",
   "1±i"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q113",
  "cat": "Nombres complexes",
  "prompt": "Le point d’affixe z=−2+3i se trouve dans le :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> deuxième quadrant</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La partie réelle est négative et la partie imaginaire positive : deuxième quadrant.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Plan complexe</div>\n",
  "choices": [
   "quatrième quadrant",
   "deuxième quadrant",
   "premier quadrant",
   "troisième quadrant"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q114",
  "cat": "Nombres complexes",
  "prompt": "La transformation z↦z+3−i est :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> une translation</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Ajouter un complexe fixe correspond à une translation de vecteur d’affixe 3−i.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Transformation complexe</div>\n",
  "choices": [
   "une conjugaison",
   "une translation",
   "une homothétie de rapport 0",
   "une rotation"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q115",
  "cat": "Nombres complexes",
  "prompt": "La transformation z↦iz correspond géométriquement à :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> une rotation d’angle π/2 autour de 0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Multiplier par i revient à tourner de π/2 autour de l’origine.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Rotation complexe</div>\n",
  "choices": [
   "une symétrie par rapport à l’axe réel",
   "une homothétie de rapport 2",
   "une translation",
   "une rotation d’angle π/2 autour de 0"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q116",
  "cat": "Trigonométrie",
  "prompt": "La période de g(x)=cos(x/2)+sin(x/3) est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 12π</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">cos(x/2) a pour période 4π et sin(x/3) a pour période 6π. Une période commune minimale est ppcm(4π,6π)=12π.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Période de fonctions trigonométriques</div>\n",
  "choices": [
   "12π",
   "6π",
   "3π",
   "2π"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q117",
  "cat": "Trigonométrie",
  "prompt": "sin²x+cos²x vaut :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Identité fondamentale : sin²x+cos²x=1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Identité trigonométrique</div>\n",
  "choices": [
   "1",
   "sin(2x)",
   "2",
   "0"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q118",
  "cat": "Trigonométrie",
  "prompt": "cos(2x) vaut :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> cos²x−sin²x</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une formule de duplication est cos(2x)=cos²x−sin²x.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Formule de duplication</div>\n",
  "choices": [
   "2sinx cosx",
   "cosx+sinx",
   "cos²x−sin²x",
   "sin²x−cos²x"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q119",
  "cat": "Trigonométrie",
  "prompt": "sin(2x) vaut :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 2sinx cosx</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Formule de duplication : sin(2x)=2sinx cosx.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Formule de duplication</div>\n",
  "choices": [
   "2sinx cosx",
   "2cos²x",
   "sin²x",
   "cos²x−sin²x"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q120",
  "cat": "Trigonométrie",
  "prompt": "Les solutions de sin x=0 sur [0,2π] sont :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 0, π et 2π</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">sin x=0 pour x=kπ. Sur [0,2π], cela donne 0,π,2π.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation trigonométrique</div>\n",
  "choices": [
   "π/2 seulement",
   "0, π et 2π",
   "0 et π seulement",
   "π/2 et 3π/2"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q121",
  "cat": "Trigonométrie",
  "prompt": "Les solutions de cos x=0 sur [0,2π] sont :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> π/2 et 3π/2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">cos x=0 pour x=π/2+kπ. Sur [0,2π], on obtient π/2 et 3π/2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation trigonométrique</div>\n",
  "choices": [
   "2π seulement",
   "π seulement",
   "0 et π",
   "π/2 et 3π/2"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q122",
  "cat": "Trigonométrie",
  "prompt": "tan(a+b) vaut, lorsque les expressions sont définies :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> (tan a+tan b)/(1−tan a tan b)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Formule d’addition : tan(a+b)= (tan a+tan b)/(1−tan a tan b).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Formule d’addition</div>\n",
  "choices": [
   "tan a tan b",
   "(tan a−tan b)/(1+tan a tan b)",
   "(tan a+tan b)/(1−tan a tan b)",
   "tan a+tan b"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q123",
  "cat": "Trigonométrie",
  "prompt": "arctan(1) vaut :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> π/4</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">tan(π/4)=1, donc arctan(1)=π/4.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Arctangente</div>\n",
  "choices": [
   "π/3",
   "π/4",
   "π/2",
   "π/6"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q124",
  "cat": "Trigonométrie",
  "prompt": "cos(π/3) vaut :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 1/2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Valeur remarquable : cos(π/3)=1/2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Valeur remarquable</div>\n",
  "choices": [
   "0",
   "√2/2",
   "1/2",
   "1"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q125",
  "cat": "Trigonométrie",
  "prompt": "sin(π/6) vaut :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 1/2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Valeur remarquable : sin(π/6)=1/2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Valeur remarquable</div>\n",
  "choices": [
   "1",
   "√3/2",
   "0",
   "1/2"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q126",
  "cat": "Trigonométrie",
  "prompt": "sin(x)+sin(y) vaut :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 2sin((x+y)/2)cos((x−y)/2)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Formule de factorisation : sin x + sin y = 2sin((x+y)/2)cos((x−y)/2).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Factorisation trigonométrique</div>\n",
  "choices": [
   "sin(xy)",
   "cos(x−y)",
   "2sin((x+y)/2)cos((x−y)/2)",
   "2cos((x+y)/2)cos((x−y)/2)"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q127",
  "cat": "Trigonométrie",
  "prompt": "cos(x)+cos(y) vaut :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 2cos((x+y)/2)cos((x−y)/2)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Formule de factorisation : cos x + cos y = 2cos((x+y)/2)cos((x−y)/2).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Factorisation trigonométrique</div>\n",
  "choices": [
   "2cos((x+y)/2)cos((x−y)/2)",
   "cos(x+y)",
   "sin(x−y)",
   "2sin((x+y)/2)sin((x−y)/2)"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q128",
  "cat": "Trigonométrie",
  "prompt": "L’équation sin(2x)+sin(4x)=0 sur [0,2π[ admet combien de solutions distinctes ?",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 8</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">sin(2x)+sin(4x)=2sin(3x)cos(x). Dans [0,2π[, sin(3x)=0 donne 6 solutions et cos(x)=0 donne 2 solutions supplémentaires. Total : 8.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation trigonométrique</div>\n",
  "choices": [
   "2",
   "6",
   "4",
   "8"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q129",
  "cat": "Trigonométrie",
  "prompt": "Si tan x=1 et x∈]−π/2,π/2[, alors x vaut :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> π/4</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Dans l’intervalle principal, tan(π/4)=1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Tangente</div>\n",
  "choices": [
   "−π/4",
   "π/4",
   "π/2",
   "π"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q130",
  "cat": "Trigonométrie",
  "prompt": "La période de tan x est :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> π</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La fonction tangente est π-périodique.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Période de tan</div>\n",
  "choices": [
   "4π",
   "2π",
   "π/2",
   "π"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q131",
  "cat": "Probabilités & dénombrement",
  "prompt": "On lance 3 dés équilibrés. Quelle est la probabilité que la somme soit égale à 10 ?",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 1/8</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Il y a 6³=216 issues équiprobables. Le nombre de triplets (a,b,c) entre 1 et 6 avec a+b+c=10 est 27. Donc la probabilité vaut 27/216=1/8.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dénombrement avec dés</div>\n",
  "choices": [
   "1/8",
   "29/216",
   "25/216",
   "1/12"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q132",
  "cat": "Probabilités & dénombrement",
  "prompt": "Deux tireurs F et E tirent indépendamment. P(F touche)=4/5 et P(E touche)=3/4. La probabilité que la cible soit atteinte est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 19/20</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La cible n’est pas atteinte seulement si les deux ratent : (1/5)(1/4)=1/20. Donc P(atteinte)=1−1/20=19/20.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Probabilité complémentaire</div>\n",
  "choices": [
   "19/20",
   "1/4",
   "1/20",
   "1/5"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q133",
  "cat": "Probabilités & dénombrement",
  "prompt": "On tire 3 boules sans remise dans une urne contenant 4 blanches et 3 noires. Probabilité d’obtenir blanche, blanche, noire dans cet ordre :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 6/35</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Sans remise et dans l’ordre demandé : P=4/7×3/6×3/5=36/210=6/35.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Tirage sans remise</div>\n",
  "choices": [
   "4/35",
   "3/7",
   "6/35",
   "12/35"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q134",
  "cat": "Probabilités & dénombrement",
  "prompt": "Un mot de passe est formé de 2 lettres puis 3 chiffres. Combien y a-t-il de possibilités si les lettres et chiffres peuvent se répéter ?",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 26²·10³</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Il y a 26 choix pour chaque lettre et 10 choix pour chaque chiffre : 26²·10³.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Principe multiplicatif</div>\n",
  "choices": [
   "26³·10²",
   "26·10",
   "2²·3³",
   "26²·10³"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q135",
  "cat": "Probabilités & dénombrement",
  "prompt": "Combien de façons de choisir une équipe de 3 élèves parmi 20 ?",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> C(20,3)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une équipe est un choix sans ordre : il y a C(20,3)=20!/(3!17!).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Combinaisons</div>\n",
  "choices": [
   "20!/17!",
   "20³",
   "C(20,3)",
   "3!"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q136",
  "cat": "Probabilités & dénombrement",
  "prompt": "Combien d’octets se terminent par 100 ?",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 2⁵</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Les trois derniers bits sont fixés : 100. Les cinq premiers sont libres, donc 2⁵ possibilités.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Dénombrement binaire</div>\n",
  "choices": [
   "C(8,3)",
   "2³",
   "5!",
   "2⁵"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q137",
  "cat": "Probabilités & dénombrement",
  "prompt": "On lance une pièce équilibrée 4 fois. Probabilité d’obtenir exactement 2 faces :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 3/8</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Il y a C(4,2)=6 suites avec exactement 2 faces sur 2⁴=16 issues. Donc 6/16=3/8.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Loi binomiale</div>\n",
  "choices": [
   "1/4",
   "3/8",
   "1/2",
   "1/16"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q138",
  "cat": "Probabilités & dénombrement",
  "prompt": "Dans un groupe, 30% sont fumeurs. Parmi les fumeurs, 20% ont un problème pulmonaire. P(fumeur et problème pulmonaire) vaut :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 0,06</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">P(F∩L)=P(F)P(L|F)=0,30×0,20=0,06.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Probabilité conditionnelle</div>\n",
  "choices": [
   "0,50",
   "0,30",
   "0,20",
   "0,06"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q139",
  "cat": "Probabilités & dénombrement",
  "prompt": "Si A et B sont indépendants, alors P(A∩B)= :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> P(A)P(B)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Par définition de l’indépendance : P(A∩B)=P(A)P(B).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Indépendance</div>\n",
  "choices": [
   "P(A)+P(B)",
   "P(A)/P(B)",
   "P(A)P(B)",
   "1"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q140",
  "cat": "Probabilités & dénombrement",
  "prompt": "Si P(A)=0,4, alors P(Aᶜ)= :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 0,6</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">P(Aᶜ)=1−P(A)=0,6.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Événement contraire</div>\n",
  "choices": [
   "0,4",
   "1,4",
   "0,6",
   "0"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q141",
  "cat": "Probabilités & dénombrement",
  "prompt": "On lance deux dés équilibrés. Probabilité que la somme soit 7 :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 1/6</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Les couples favorables sont (1,6),(2,5),(3,4),(4,3),(5,2),(6,1), soit 6 sur 36. Donc 1/6.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Probabilités sur deux dés</div>\n",
  "choices": [
   "7/36",
   "1/12",
   "1/9",
   "1/6"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q142",
  "cat": "Probabilités & dénombrement",
  "prompt": "Trois fourmis sont sur les sommets d’un triangle. Chacune choisit au hasard une des deux arêtes partant de son sommet. Probabilité qu’aucune collision ne se produise :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 1/4</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Il y a 2³=8 choix. Aucune collision seulement si elles tournent toutes dans le même sens : 2 cas. Donc 2/8=1/4.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Raisonnement probabiliste</div>\n",
  "choices": [
   "1/4",
   "2/3",
   "1/8",
   "1/3"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q143",
  "cat": "Probabilités & dénombrement",
  "prompt": "On tire une carte d’un jeu de 52 cartes. Probabilité d’obtenir un as :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 1/13</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Il y a 4 as sur 52 cartes, donc 4/52=1/13.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Probabilité classique</div>\n",
  "choices": [
   "1/13",
   "1/4",
   "1/52",
   "4/13"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q144",
  "cat": "Probabilités & dénombrement",
  "prompt": "Combien de permutations de 5 objets distincts existe-t-il ?",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 120</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le nombre de permutations de 5 objets distincts est 5!=120.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Permutations</div>\n",
  "choices": [
   "25",
   "120",
   "10",
   "5"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q145",
  "cat": "Probabilités & dénombrement",
  "prompt": "Combien d’arrangements ordonnés de 2 personnes parmi 10 existe-t-il ?",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 90</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">A²₁₀=10×9=90.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Arrangements</div>\n",
  "choices": [
   "20",
   "100",
   "45",
   "90"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q146",
  "cat": "Probabilités & dénombrement",
  "prompt": "On choisit 2 boules simultanément parmi 5. Le nombre de choix possibles est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 10</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Choix sans ordre : C(5,2)=10.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Combinaisons</div>\n",
  "choices": [
   "10",
   "20",
   "5",
   "25"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q147",
  "cat": "Probabilités & dénombrement",
  "prompt": "Une variable aléatoire X prend les valeurs 0,1,2 avec probabilités 0,25 ; 0,5 ; 0,25. Son espérance vaut :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">E(X)=0×0,25+1×0,5+2×0,25=1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Espérance</div>\n",
  "choices": [
   "0",
   "1",
   "1,5",
   "2"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q148",
  "cat": "Probabilités & dénombrement",
  "prompt": "Dans un tirage avec remise, les tirages successifs sont généralement :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> indépendants</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Avec remise, l’état de l’urne est le même après chaque tirage, donc les tirages sont indépendants.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Tirage avec remise</div>\n",
  "choices": [
   "dépendants",
   "indépendants",
   "sans ordre",
   "impossibles"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q149",
  "cat": "Probabilités & dénombrement",
  "prompt": "Dans un tirage sans remise, les tirages successifs sont généralement :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> dépendants</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Sans remise, la composition change après un tirage. Les événements deviennent dépendants.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Tirage sans remise</div>\n",
  "choices": [
   "toujours équiprobables sans condition",
   "impossibles",
   "dépendants",
   "indépendants"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q150",
  "cat": "Probabilités & dénombrement",
  "prompt": "Si une action a 4 possibilités et une autre 7 possibilités, le nombre total de combinaisons successives est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 28</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Principe multiplicatif : 4×7=28.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Principe multiplicatif</div>\n",
  "choices": [
   "47",
   "11",
   "28",
   "3"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q151",
  "cat": "Probabilités & dénombrement",
  "prompt": "On lance un dé équilibré. La probabilité d’obtenir un nombre pair est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 1/2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Les nombres pairs sont 2,4,6 : 3 issues sur 6, donc 1/2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Probabilité classique</div>\n",
  "choices": [
   "1/6",
   "1/3",
   "2/3",
   "1/2"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q152",
  "cat": "Probabilités & dénombrement",
  "prompt": "On lance deux dés. Probabilité que les deux résultats soient égaux :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 1/6</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Les doubles sont (1,1),...,(6,6), soit 6 sur 36. Donc 1/6.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équiprobabilité</div>\n",
  "choices": [
   "1/36",
   "1/2",
   "1/12",
   "1/6"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q153",
  "cat": "Probabilités & dénombrement",
  "prompt": "Dans une urne avec 3 rouges et 2 vertes, on tire une boule au hasard. Probabilité de tirer rouge :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 3/5</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Il y a 3 rouges sur 5 boules au total. Probabilité =3/5.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Probabilité classique</div>\n",
  "choices": [
   "3/5",
   "2/5",
   "1/2",
   "3/2"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q154",
  "cat": "Probabilités & dénombrement",
  "prompt": "Si P(A|B)=P(A), cela suggère que :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> A et B sont indépendants</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Si connaître B ne change pas la probabilité de A, cela correspond à l’indépendance.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Probabilité conditionnelle</div>\n",
  "choices": [
   "B est impossible",
   "A et B sont indépendants",
   "A est impossible",
   "A et B sont incompatibles"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q155",
  "cat": "Probabilités & dénombrement",
  "prompt": "Combien de nombres à 3 chiffres peut-on former avec les chiffres 1,2,3 sans répétition ?",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 6</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Il y a 3 choix pour le premier chiffre, 2 pour le deuxième, 1 pour le troisième : 3×2×1=6.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Permutations simples</div>\n",
  "choices": [
   "9",
   "6",
   "27",
   "3"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q156",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "La négation de « ∀x∈ℝ, f(x)>0 » est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> ∃x∈ℝ, f(x)≤0</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La négation d’un « pour tout » est un « il existe », et la négation de &gt;0 est ≤0.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Logique et quantificateurs</div>\n",
  "choices": [
   "∀x∈ℝ, f(x)<0",
   "∀x∈ℝ, f(x)≤0",
   "∃x∈ℝ, f(x)>0",
   "∃x∈ℝ, f(x)≤0"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q157",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "La contraposée de P⇒Q est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> non Q⇒non P</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La contraposée de P⇒Q est ¬Q⇒¬P.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Logique propositionnelle</div>\n",
  "choices": [
   "P et Q",
   "non Q⇒non P",
   "non P⇒non Q",
   "Q⇒P"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q158",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "La proposition P⇒Q est fausse exactement lorsque :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> P vraie et Q fausse</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une implication est fausse seulement dans le cas où l’hypothèse est vraie et la conclusion fausse.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Table de vérité</div>\n",
  "choices": [
   "P vraie et Q vraie",
   "P fausse et Q vraie",
   "P vraie et Q fausse",
   "P fausse et Q fausse"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q159",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Si p est premier et ne divise pas a, alors le petit théorème de Fermat affirme :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> a^{p−1}≡1 mod p</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Si p est premier et p ne divise pas a, alors a^{p−1}≡1 modulo p.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Petit théorème de Fermat</div>\n",
  "choices": [
   "p² divise a",
   "aᵖ≡0 mod p",
   "a+p≡1 mod p",
   "a^{p−1}≡1 mod p"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q160",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Le reste de 2025 modulo 4 est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">2025=4×506+1, donc le reste est 1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Congruences</div>\n",
  "choices": [
   "3",
   "0",
   "2",
   "1"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q161",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Combien de nombres premiers strictement inférieurs à 30 sont congrus à 3 modulo 4 ?",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 5</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Les premiers &lt;30 sont 2,3,5,7,11,13,17,19,23,29. Ceux ≡3 mod 4 : 3,7,11,19,23. Il y en a 5.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Nombres premiers et congruences</div>\n",
  "choices": [
   "7",
   "5",
   "9",
   "3"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q162",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Le polynôme P(x)=x³−6x²+11x−6 possède combien de racines réelles distinctes ?",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 3</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">P(x)=(x−1)(x−2)(x−3), donc il a trois racines réelles distinctes.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Factorisation polynomiale</div>\n",
  "choices": [
   "3",
   "1",
   "2",
   "0"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q163",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Si P(λ)=0, alors pour un polynôme P, on peut affirmer que :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> P est divisible par X−λ</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Théorème de factorisation : λ est racine de P si et seulement si X−λ divise P.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Racine d’un polynôme</div>\n",
  "choices": [
   "λ n’est pas une racine",
   "P est constant",
   "P est divisible par X−λ",
   "P est nul partout"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q164",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Le coefficient dominant de 3x⁴−2x+1 est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 3</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le terme de plus haut degré est 3x⁴. Le coefficient dominant est 3.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Polynômes</div>\n",
  "choices": [
   "1",
   "3",
   "−2",
   "4"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q165",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "La somme des racines du polynôme ax²+bx+c, a≠0, vaut :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> −b/a</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Relation coefficients-racines : si les racines sont r₁,r₂, alors r₁+r₂=−b/a.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Relations coefficients-racines</div>\n",
  "choices": [
   "−b/a",
   "b/a",
   "c/a",
   "−c/a"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q166",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Le produit des racines de ax²+bx+c, a≠0, vaut :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> c/a</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Pour un trinôme du second degré, r₁r₂=c/a.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Relations coefficients-racines</div>\n",
  "choices": [
   "c/a",
   "−c/a",
   "b/a",
   "−b/a"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q167",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "La matrice identité d’ordre 2 est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> [[1,0],[0,1]]</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">L’identité laisse les vecteurs inchangés et possède des 1 sur la diagonale et des 0 ailleurs.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Matrice identité</div>\n",
  "choices": [
   "[[0,0],[0,0]]",
   "[[0,1],[1,0]]",
   "[[1,0],[0,1]]",
   "[[1,1],[1,1]]"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q168",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Si A²=I, alors A⁴ vaut :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> I</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">A⁴=(A²)²=I²=I.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Puissances de matrices</div>\n",
  "choices": [
   "A",
   "I",
   "0",
   "2I"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q169",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Le nombre 2ⁿ est pair pour :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> tout n≥1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Pour n≥1, 2ⁿ=2·2^{n−1}, donc divisible par 2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Divisibilité</div>\n",
  "choices": [
   "tout n≥1",
   "n=0 seulement",
   "n impair seulement",
   "aucun n"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q170",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Le nombre n(n+1) est toujours :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> pair</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Parmi deux entiers consécutifs, l’un est pair, donc leur produit est pair.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Parité</div>\n",
  "choices": [
   "impair",
   "pair",
   "négatif",
   "premier"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q171",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "La somme 1+2+…+n vaut :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> n(n+1)/2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Formule classique : ∑ₖ₌₁ⁿ k=n(n+1)/2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Somme arithmétique</div>\n",
  "choices": [
   "2n+1",
   "n!",
   "n(n+1)/2",
   "n²"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q172",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "La somme 1³+2³+…+n³ vaut :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> n²(n+1)²/4</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Identité classique : ∑ₖ₌₁ⁿ k³ = [n(n+1)/2]² = n²(n+1)²/4.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Somme de cubes</div>\n",
  "choices": [
   "3n²",
   "n²(n+1)²/4",
   "n³",
   "n(n+1)/2"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q173",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Si a divise b et b divise c, alors :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> a divise c</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La divisibilité est transitive : si b=ak et c=bm, alors c=a(km).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Divisibilité</div>\n",
  "choices": [
   "a=b=c",
   "a divise c",
   "a ne divise jamais c",
   "c divise a"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q174",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Un entier p>1 est premier si :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> il admet exactement deux diviseurs positifs : 1 et p</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Définition : p est premier s’il a exactement deux diviseurs positifs, 1 et lui-même.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Nombre premier</div>\n",
  "choices": [
   "il est pair",
   "il est divisible par 3",
   "il est un carré parfait",
   "il admet exactement deux diviseurs positifs : 1 et p"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q175",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Le PGCD de 18 et 24 est :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 6</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le plus grand diviseur commun de 18 et 24 est 6.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> PGCD</div>\n",
  "choices": [
   "3",
   "12",
   "6",
   "2"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q176",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Le PPCM de 6 et 8 est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 24</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">6=2·3 et 8=2³. Le PPCM est 2³·3=24.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> PPCM</div>\n",
  "choices": [
   "12",
   "14",
   "24",
   "48"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q177",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "La solution de x²−4x+3=0 est :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> x=1 ou x=3</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">x²−4x+3=(x−1)(x−3), donc x=1 ou x=3.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation du second degré</div>\n",
  "choices": [
   "aucune solution",
   "x=2 seulement",
   "x=−1 ou x=−3",
   "x=1 ou x=3"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q178",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Le discriminant de ax²+bx+c est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> b²−4ac</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le discriminant usuel d’un trinôme du second degré est Δ=b²−4ac.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Discriminant</div>\n",
  "choices": [
   "4ac−b²",
   "b−4ac",
   "a²−4bc",
   "b²−4ac"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q179",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "Si Δ<0 pour un trinôme réel ax²+bx+c avec a≠0, alors il a :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> aucune racine réelle</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Un discriminant négatif signifie aucune racine réelle, mais deux racines complexes conjuguées.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Second degré</div>\n",
  "choices": [
   "aucune racine réelle",
   "une racine réelle double",
   "une infinité de racines réelles",
   "deux racines réelles"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q180",
  "cat": "Algèbre, arithmétique & logique",
  "prompt": "L’équation x⁴−4x²+3=0 possède combien de solutions réelles ?",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 4</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Poser y=x². y²−4y+3=0 donc y=1 ou y=3. Ainsi x=±1, ±√3 : 4 solutions.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Changement de variable algébrique</div>\n",
  "choices": [
   "4",
   "2",
   "1",
   "3"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q181",
  "cat": "Géométrie",
  "prompt": "Dans un triangle rectangle, le théorème de Pythagore affirme :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> hypoténuse² = somme des carrés des deux autres côtés</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Dans un triangle rectangle, le carré de l’hypoténuse est la somme des carrés des deux côtés de l’angle droit.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Pythagore</div>\n",
  "choices": [
   "hypoténuse² = somme des carrés des deux autres côtés",
   "un côté vaut toujours 1",
   "aire = périmètre",
   "tous les angles valent 60°"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q182",
  "cat": "Géométrie",
  "prompt": "L’aire d’un triangle de base b et de hauteur h est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> bh/2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Aire = base × hauteur / 2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Aire du triangle</div>\n",
  "choices": [
   "2bh",
   "bh/2",
   "bh",
   "b+h"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q183",
  "cat": "Géométrie",
  "prompt": "L’équation du cercle de centre O(a,b) et de rayon R est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> (x−a)²+(y−b)²=R²</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Un point (x,y) est à distance R de (a,b) si (x−a)²+(y−b)²=R².</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation d’un cercle</div>\n",
  "choices": [
   "ax+by=0",
   "x+y=R",
   "(x+a)²−(y+b)²=R",
   "(x−a)²+(y−b)²=R²"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q184",
  "cat": "Géométrie",
  "prompt": "La distance entre A(0,0) et B(3,4) est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> 5</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Distance = √(3²+4²)=5.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Distance dans le plan</div>\n",
  "choices": [
   "5",
   "7",
   "1",
   "25"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q185",
  "cat": "Géométrie",
  "prompt": "La pente de la droite passant par (0,1) et (2,5) est :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 2</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Pente = (5−1)/(2−0)=4/2=2.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Équation de droite</div>\n",
  "choices": [
   "5",
   "4",
   "2",
   "1"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q186",
  "cat": "Géométrie",
  "prompt": "Deux droites de pentes m₁ et m₂ sont perpendiculaires si :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> m₁m₂=−1</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Pour deux droites non verticales, la perpendicularité équivaut à m₁m₂=−1.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Pentes et perpendicularité</div>\n",
  "choices": [
   "m₁m₂=−1",
   "m₁+m₂=0 toujours",
   "m₁=m₂",
   "m₁m₂=1"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q187",
  "cat": "Géométrie",
  "prompt": "Le volume du tétraèdre de sommets O(0,0,0), A(1,0,0), B(0,1,0), C(0,0,1) est :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> 1/6</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le volume vaut |det(e₁,e₂,e₃)|/6 = 1/6.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Volume d’un tétraèdre</div>\n",
  "choices": [
   "1/2",
   "1/6",
   "1/3",
   "1/4"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q188",
  "cat": "Géométrie",
  "prompt": "Le centre du segment reliant A(−1,2) et B(3,4) est :",
  "exams": [
   "cb3"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> (1,3)</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Milieu = ((−1+3)/2,(2+4)/2)=(1,3).</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Milieu d’un segment</div>\n",
  "choices": [
   "(−2,−2)",
   "(2,6)",
   "(1,3)",
   "(4,2)"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q189",
  "cat": "Géométrie",
  "prompt": "Si deux triangles sont semblables avec rapport 3, alors le rapport de leurs aires est :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> 9</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Les aires sont multipliées par le carré du rapport de similitude : 3²=9.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Similitude et aire</div>\n",
  "choices": [
   "3",
   "1/3",
   "6",
   "9"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q190",
  "cat": "Géométrie",
  "prompt": "Dans un cercle, un angle inscrit interceptant un diamètre mesure :",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 90°</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Un angle inscrit qui intercepte un diamètre est droit.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Angle inscrit</div>\n",
  "choices": [
   "30°",
   "45°",
   "90°",
   "180°"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q191",
  "cat": "Culture scientifique générale",
  "prompt": "Quel composant stocke généralement les données de manière durable dans un ordinateur ?",
  "exams": [
   "cb5"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> SSD ou disque dur</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La RAM est volatile. Le SSD ou le disque dur conserve les données même après extinction.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Stockage informatique</div>\n",
  "choices": [
   "SSD ou disque dur",
   "Processeur",
   "RAM",
   "Écran"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q192",
  "cat": "Culture scientifique générale",
  "prompt": "Un octet correspond à :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> 8 bits</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Un octet contient 8 bits.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Unités numériques</div>\n",
  "choices": [
   "4 bits",
   "1 bit",
   "8 bits",
   "16 bits"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q193",
  "cat": "Culture scientifique générale",
  "prompt": "Le rôle principal du processeur est de :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> exécuter des instructions</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le processeur exécute les instructions des programmes.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Architecture informatique de base</div>\n",
  "choices": [
   "afficher les couleurs uniquement",
   "exécuter des instructions",
   "remplacer la batterie",
   "stocker définitivement les fichiers"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q194",
  "cat": "Culture scientifique générale",
  "prompt": "L’unité SI de l’énergie est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> joule</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Le joule est l’unité d’énergie. Le watt est une puissance.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Unités SI</div>\n",
  "choices": [
   "watt",
   "hertz",
   "joule",
   "volt"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q195",
  "cat": "Culture scientifique générale",
  "prompt": "L’unité SI de la fréquence est :",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>C.</strong> hertz</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">La fréquence se mesure en hertz (Hz), c’est-à-dire en cycles par seconde.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Unités SI</div>\n",
  "choices": [
   "joule",
   "newton",
   "hertz",
   "pascal"
  ],
  "correct": [
   2
  ]
 },
 {
  "id": "Q196",
  "cat": "Culture scientifique générale",
  "prompt": "Dans une démarche scientifique, une hypothèse est :",
  "exams": [
   "cb4"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>A.</strong> une proposition à tester</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une hypothèse est une proposition que l’on cherche à tester par raisonnement, observation ou expérience.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Méthode scientifique</div>\n",
  "choices": [
   "une proposition à tester",
   "un résultat déjà prouvé",
   "une conclusion définitive",
   "une donnée impossible à vérifier"
  ],
  "correct": [
   0
  ]
 },
 {
  "id": "Q197",
  "cat": "Culture scientifique générale",
  "prompt": "Un algorithme est principalement :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> une suite d’instructions pour résoudre un problème</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Un algorithme décrit des étapes précises permettant de résoudre un problème.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Culture algorithmique</div>\n",
  "choices": [
   "une unité de mémoire",
   "une suite d’instructions pour résoudre un problème",
   "un écran d’ordinateur",
   "une batterie"
  ],
  "correct": [
   1
  ]
 },
 {
  "id": "Q198",
  "cat": "Culture scientifique générale",
  "prompt": "Quelle affirmation est correcte ?",
  "exams": [
   "cb1"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> Une donnée devient information lorsqu’elle est interprétée dans un contexte</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Une donnée brute prend du sens lorsqu’elle est organisée ou interprétée dans un contexte : elle devient alors une information.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Donnée et information</div>\n",
  "choices": [
   "Un algorithme est une image",
   "Une donnée est toujours un programme",
   "Une information est toujours fausse",
   "Une donnée devient information lorsqu’elle est interprétée dans un contexte"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q199",
  "cat": "Culture scientifique générale",
  "prompt": "Une bonne pratique de cybersécurité est :",
  "exams": [
   "cb2"
  ],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>D.</strong> activer l’authentification à deux facteurs</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">L’authentification à deux facteurs ajoute une protection même si un mot de passe est compromis.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Cybersécurité de base</div>\n",
  "choices": [
   "ignorer les mises à jour",
   "utiliser le même mot de passe partout",
   "partager ses codes par message",
   "activer l’authentification à deux facteurs"
  ],
  "correct": [
   3
  ]
 },
 {
  "id": "Q200",
  "cat": "Culture scientifique générale",
  "prompt": "Un graphique permet surtout de :",
  "exams": [],
  "answerHtml": "\n<div class=\"block\"><div class=\"label\">Bonne réponse</div><div class=\"text\"><strong>B.</strong> visualiser des tendances ou comparaisons</div></div>\n<div class=\"block\"><div class=\"label\">Correction</div><div class=\"text\">Un graphique aide à visualiser des tendances, mais il doit être interprété avec rigueur.</div></div>\n<div class=\"tip\"><strong>Notion testée :</strong> Lecture de données</div>\n",
  "choices": [
   "prouver automatiquement une formule",
   "visualiser des tendances ou comparaisons",
   "cacher des données",
   "remplacer tout raisonnement"
  ],
  "correct": [
   1
  ]
 }
]);
