/* EA1 question bank, chapter 0 (English): Engineering first.
 * Translation of assets/bank/ch0.js: same ids. Concept questions only (no calculation). Format: see assets/eval.js. */
(function(){
  function M(s){ return String(s).replace(/\$([^$]+)\$/g, function(_, t){
    t = t.replace(/(δ?[A-Za-z])(?:_([A-Za-z0-9]+))?/g, function(_, a, b){ return '<i>'+a+'</i>'+(b?'<sub>'+b+'</sub>':''); });
    return '<span class="qf">'+t+'</span>'; }); }
  function O(o){ return o.map(function(c){ return { tx:M(c[0]), ok:c[1], x:M(c[2]||'') }; }); }
  function fixe(it){ it.q = M(it.q); it.o = O(it.o); return it; }
  function L(h, s){ return { h:'ch0.html#'+h, s:s }; }
  var CH = 'question, model and validity, regime, abstraction, tool, calculation, check';

  var items = [

  /* ---------- 0.1–0.2 The profession ---------- */
  fixe({ id:'0-01', t:'E', l:[L('c0-sec-ecart','§ 0.2 The gap between courses and practice')],
    q:'According to the course, what does learning engineering mean?',
    o:[['Recognising a problem, finding what is missing, bridging the gap, and checking the result.',1,'This is the sentence the course asks you to remember; it comes back in every chapter.'],
       ['Memorising the largest possible toolbox.',0,'Tempting, because a course often presents itself as a list of tools. The course says precisely the opposite: learning engineering is not memorising a toolbox.'],
       ['Being able to redo every exercise in the syllabus.',0,'Exercises train you, but real problems arrive “without a chapter number”: redoing known exercises is not enough.'],
       ['Choosing once and for all between the roles of inventor, researcher and technician.',0,'These three roles are facets of the same act; depending on the problem, you move from one to another.']] }),
  fixe({ id:'0-02', t:'E', l:[L('c0-sec-metier','§ 0.1 The engineer’s profession')],
    q:'An engineer spends her week measuring, troubleshooting and restarting a production line. Which role of the profession is she mainly playing?',
    o:[['The technician: making real systems work, measuring, repairing, keeping them running.',1,'The course describes three roles: the inventor (a new solution to a need), the researcher (extending what is known, building models), the technician (making the real world work).'],
       ['The inventor.',0,'The inventor answers a need with a new solution (patent, prototype). Restarting an existing system is not inventing.'],
       ['The researcher.',0,'The researcher extends what is known and builds models; here, an existing system is being made to work.'],
       ['None: this work is not engineering.',0,'A common trap: believing that the “real” engineer only designs. Meeting a problem, understanding it and producing something useful is the act common to all three roles.']] }),
  fixe({ id:'0-03', t:'A', l:[L('c0-sec-metier','§ 0.1 The engineer’s profession')],
    q:'A student files a patent and builds a prototype that works. The course says he has played the inventor. According to the course, what remains for the product to exist?',
    o:[['Industrialisation, which is another profession: for the inventor, a patent and a prototype are enough.',1,'The course separates the act of inventing from that of mass production.'],
       ['Nothing: a prototype that works is a product.',0,'Tempting, because “it works”. But going from a prototype to production is a job in its own right.'],
       ['A scientific publication.',0,'That is the output of the researcher’s role, not a condition for a product to exist.'],
       ['A specialised course on the component used.',0,'Unrelated: the course insists instead on independent learning.']] }),
  fixe({ id:'0-04', t:'E', l:[L('c0-sec-ecart','§ 0.2 The gap between courses and practice')],
    q:'A circuit to be repaired contains a component you have never seen. Which response is the most useful?',
    o:[['Proceed step by step: what does it do, what do I already know that applies, what model can I draw from it, what remains to be learnt and where, how do I check that I have understood.',1,'This is the approach of § 0.2: learn a new component (datasheet, book, simulation, measurement, colleague…), then check that you have understood it.'],
       ['“It was not in the syllabus.”',0,'The course quotes this sentence as an example of a useless response: technology changes constantly.'],
       ['Replace it with a known component that looks similar.',0,'Tempting to save time; but without knowing what it does, nothing says the other component is suitable.'],
       ['Wait for a specialised course to cover it.',0,'After graduation, there is no course for every new component.']] }),
  fixe({ id:'0-05', t:'A', l:[L('c0-sec-ecart','§ 0.2 The gap between courses and practice')],
    q:'Why does the course say that real problems arrive “without a chapter number”?',
    o:[['Because nothing indicates which tool applies: you must first recognise the problem, before choosing the method.',1,'In a course, the current chapter suggests the method. In practice, this landmark disappears; the chain of reasoning replaces it.'],
       ['Because real problems are always harder than exercises.',0,'Difficulty is not the point: a simple problem without a label also requires recognising what it is about.'],
       ['Because fundamentals are no longer useful after graduation.',0,'The course says the opposite: the fundamentals form a common language that no engineer can do without.'],
       ['Because real components do not follow the models.',0,'Models remain valid within their range; the subject here is the absence of a label, not the failure of models.']] }),

  /* ---------- 0.3 Why analog ---------- */
  fixe({ id:'0-06', t:'E', l:[L('sec-0-3','§ 0.3 Why analog still matters')],
    q:'Digital technology is everywhere. Why does analog electronics remain essential?',
    o:[['Because the physical world is analog: sensors, microphones, antennas and power supplies produce quantities that vary continuously, processed before any digital calculation.',1,'Without the analog part, the digital part has nothing to process.'],
       ['It no longer is: digital has made it obsolete, it is studied for its history.',0,'A widespread but false idea. The course uses the radio for its functions, not for its history.'],
       ['Because analog circuits are simpler to design than digital circuits.',0,'The course does not say that; it even says that design often resembles an art.'],
       ['Only for audio applications.',0,'Audio is just one example. Every chain that receives or produces a physical signal has an analog part.']] }),
  fixe({ id:'0-07', t:'E', l:[L('sec-0-3','§ 0.3 Why analog still matters')],
    q:'In a radio receiver, between the antenna and the digital converter, which functions do you find?',
    o:[['Amplifying, filtering, oscillating, rectifying, detecting, interfacing: all analog.',1,'The course uses the radio as a map of analog functions: everything before digital processing is analog.'],
       ['None: the antenna is connected directly to the processor.',0,'The antenna signal is too weak and too mixed to be digitised as it is; it must be amplified and filtered first.'],
       ['Only an analog-to-digital converter.',0,'The converter is the boundary, not the whole chain: before it, an amplified and filtered signal is needed.'],
       ['Logic functions: gates, flip-flops, counters.',0,'These are digital functions, which come after conversion.']] }),
  fixe({ id:'0-08', t:'A', l:[L('sec-0-3','§ 0.3 Why analog still matters')],
    q:'The course takes the example of a radio receiver. For what purpose?',
    o:[['For its functions: the radio chain shows, in a single system, the analog functions studied later.',1,'The course says so: “we use it here for its functions, not for its history”.'],
       ['For its history: radio is the origin of electronics.',0,'Tempting, because radio is old; but the course explicitly rules this out.'],
       ['Because the course trains radio technicians.',0,'The radio serves as a map; the course aims at the fundamentals of every analog circuit.'],
       ['Because radio is the only system that still contains analog parts.',0,'Sensors, power supplies, communication channels: analog is everywhere a physical signal goes in or out.']] }),

  /* ---------- 0.4 Analysis and design ---------- */
  fixe({ id:'0-09', t:'E', l:[L('c0-sec-faces','§ 0.4 Analysis and design')],
    q:'What does the analysis of a circuit teach you?',
    o:[['What a known circuit does; it never says which circuit to build.',1,'Analysis starts from a circuit and predicts its behaviour. Choosing a circuit among several valid solutions is design: a judgement under constraints.'],
       ['Which circuit must be built to obtain a desired behaviour.',0,'A common misconception: “analysis says which circuit to build”. That is the definition of design; analysis prepares it without replacing it.'],
       ['Nothing useful: only design matters in practice.',0,'The course says the opposite: judging without models amounts to guessing. That is why analysis comes first.'],
       ['The same thing as design, with other tools.',0,'The two approaches go in opposite directions: from a circuit to its behaviour, from a desired behaviour to a circuit.']] }),
  fixe({ id:'0-10', t:'E', l:[L('c0-sec-faces','§ 0.4 Analysis and design')],
    q:'You are looking for a circuit that lights an LED when the temperature exceeds 40 °C. Three different schematics are suitable. Which face of the profession does choosing between them belong to?',
    o:[['Design: choosing among several valid solutions is a judgement under constraints (cost, size, reliability…).',1,'Analysis will tell what each of the three schematics does; it will not tell which one to build.'],
       ['Analysis: it is enough to calculate the three schematics to know which one to take.',0,'Tempting: calculation seems to decide. But all three work; the choice depends on constraints that calculation alone does not rank.'],
       ['Neither: it is a matter of taste.',0,'The engineer’s judgement rests on constraints and models, not on taste.'],
       ['The researcher’s role.',0,'The researcher extends what is known; here you are choosing among known solutions.']] }),
  fixe({ id:'0-11', t:'A', l:[L('c0-sec-faces','§ 0.4 Analysis and design')],
    q:'Why does this course train analysis before design?',
    o:[['Because judging without models amounts to guessing: design relies on the ability to predict what a circuit will do.',1,'The lectures do analysis; design belongs to the lab sessions and projects.'],
       ['Because design is not an engineering skill.',0,'It fully is; it is even the part of the profession that resembles an art.'],
       ['Because analysis is easier.',0,'The reason is not difficulty, but dependence: design needs analysis.'],
       ['Because design is done only by simulation.',0,'Datasheets, simulation, layout, measurement, trial and error: simulation is only one tool among others.']] }),

  /* ---------- 0.5 The chain of reasoning ---------- */
  fixe({ id:'0-12', t:'E', l:[L('c0-sec-chaine','§ 0.5 The chain of reasoning')],
    q:'Faced with a circuit you have never seen, what does the course ask you to start with?',
    o:[['Deciding what needs to be known, and how accurately: this is the “question” step.',1,'Without the question, you know neither which model to choose nor when to stop calculating.'],
       ['Writing Kirchhoff’s laws straight away and calculating.',0,'This is the most common reflex, and the course rejects it: “do not start by calculating”. Calculation is only the sixth step out of seven.'],
       ['Looking for the course formula that most resembles the circuit.',0,'Real problems arrive without a chapter number; a copied formula does not say whether it applies.'],
       ['Running a full simulation to see what happens.',0,'Simulation is a tool (fifth step). Before that, you need to know which quantity you want.']] }),
  fixe({ id:'0-13', t:'E', l:[L('c0-sec-chaine','§ 0.5 The chain of reasoning')],
    q:'In what order does the course link the seven steps of reasoning?',
    o:[['Question, model and validity, regime, abstraction, tool, calculation, check.',1,'Calculation comes sixth: “only now”.'],
       ['Calculation, check, question, model and validity, regime, abstraction, tool.',0,'This is the order of the “calculate first” reflex, which the course rejects.'],
       ['Question, tool, calculation, model and validity, regime, abstraction, check.',0,'Choosing the tool before the model and the regime means choosing a method without knowing whether it applies.'],
       ['Model and validity, calculation, question, regime, tool, abstraction, check.',0,'Without the question in mind, you do not know which model is accurate enough.']] }),
  fixe({ id:'0-14', t:'E', l:[L('c0-sec-chaine','§ 0.5 The chain of reasoning')],
    q:'In the chain of reasoning, what does the “regime” step ask?',
    o:[['In which regime does the circuit work: DC, small signal, large signal, transient, steady state?',1,'The regime says which behaviour is being studied; it then guides the choice of tool.'],
       ['Which law or method to use: Kirchhoff, phasors, Laplace?',0,'That is the “tool” step, which comes after the regime and the abstraction.'],
       ['Can a block be replaced by a black box?',0,'That is the “abstraction” step (Thévenin, two-port, feedback).'],
       ['Is the result plausible?',0,'That is the last step, the check.']] }),
  fixe({ id:'0-15', t:'A', l:[L('c0-sec-chaine','§ 0.5 The chain of reasoning')],
    q:'In the chain of reasoning, what does the “abstraction” step ask?',
    o:[['Can a block be replaced by a black box: a Thévenin model, a two-port, a feedback loop?',1,'Abstraction simplifies the problem before choosing the calculation tool.'],
       ['Can all the difficult components be neglected?',0,'Abstracting is not neglecting: the black box keeps the useful behaviour of the block.'],
       ['Which representation of the component, and in what range is it valid?',0,'That is the “model and validity” step, the second one.'],
       ['What accuracy is needed?',0,'That belongs to the first step, the question.']] }),
  fixe({ id:'0-16', t:'E', l:[L('c0-sec-chaine','§ 0.5 The chain of reasoning')],
    q:'The calculation is finished, but the result is not plausible (for example a current of 300 A in a small circuit). Where does the chain send you back to?',
    o:[['To the choice of model (step 2): the check may show that an assumption of the model is not satisfied.',1,'The chain is not a straight line: if the result is not plausible, you go back to the model and its range of validity.'],
       ['Nowhere: you keep the result, since the calculation is correct.',0,'A calculation with no algebra mistake can rest on a model used outside its range.'],
       ['To the calculation only: there must be a sign error.',0,'Tempting, and sometimes true; but the course sends you back to the model, because it is often the assumption that is wrong.'],
       ['To the question: the question must be changed.',0,'The question stays the same; it is the chosen representation that must be reviewed.']] }),
  fixe({ id:'0-17', t:'E', l:[L('c0-sec-chaine','§ 0.5 The chain of reasoning')],
    q:'Several models describe the same component. Which one do you choose?',
    o:[['The simplest valid model that gives the required accuracy, then check its assumptions.',1,'A model is not the circuit: it is a representation chosen for a specific purpose.'],
       ['Always the most accurate one, to be safe.',0,'The most accurate costs time and often hides the essentials. Accuracy is chosen according to the question.'],
       ['The one from the current chapter, since that is what is on the syllabus.',0,'The model depends on the question, not on the chapter.'],
       ['There is only one right model per component.',0,'The same circuit can be seen through several models, from the crudest to the finest.']] }),

  /* ---------- 0.6 Why analog trains judgement ---------- */
  fixe({ id:'0-18', t:'A', l:[L('sec-0-6','§ 0.6 A good training ground')],
    q:'Why is analog electronics, according to the course, a good ground for training the engineer’s judgement?',
    o:[['Because the same circuit can be seen through several models: you learn to decide what to calculate, what to neglect, and whether a result makes physical sense.',1,'This habit transfers to every field of engineering.'],
       ['Because analog circuits have only one exact solution.',0,'It is precisely the plurality of models that trains judgement.'],
       ['Because there is more calculation in it than in other fields.',0,'The training is about choosing what to calculate, not about the amount of calculation.'],
       ['Because analog serves only as preparation for digital.',0,'The course presents it as a field in its own right; the training is an extra benefit.']] })
  ];

  EA1.banque(0, {
    titre:'Engineering first',
    idee:'What is an engineer’s profession, and why analog? Engineering is an act: recognise a problem, find what is missing, bridge the gap, check. The physical world is analog, and the radio gives the map of its functions. Analysis says what a circuit does, never which one to build. Course rule: do not start by calculating, but follow the chain '+CH+'.',
    minutes:10, tirage:6, items:items });
})();
