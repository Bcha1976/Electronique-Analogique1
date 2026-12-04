/* EA1 question bank, chapter 1 (English): From electrical quantities to linear models.
 * Translation of assets/bank/ch1.js (the model bank): same ids, same values, same figures. Format: see assets/eval.js.
 * Writing: $R_L$ → R in italics, L as subscript. Choices: [text, 1 if correct, explanation].
 * Course diode data: I_S = 8.7 fA, n = 1, V_T = 25.85 mV. */
(function(){
  var S = EA1.sch;
  function M(s){ return String(s).replace(/\$([^$]+)\$/g, function(_, t){
    t = t.replace(/(δ?[A-Za-z])(?:_([A-Za-z0-9]+))?/g, function(_, a, b){ return '<i>'+a+'</i>'+(b?'<sub>'+b+'</sub>':''); });
    return '<span class="qf">'+t+'</span>'; }); }
  function O(o){ return o.map(function(c){ return { tx:M(c[0]), ok:c[1], x:M(c[2]||'') }; }); }
  function fixe(it){ it.q = M(it.q); it.o = O(it.o); return it; }
  function tpl(it){ var g = it.gen; it.gen = function(R){
      for(var k=0;k<40;k++){ var r = g(R), tx = r.o.map(function(c){ return c[0]; });
        if(tx.every(function(t,i){ return tx.indexOf(t) === i; })) return { q:M(r.q), fig:r.fig||'', o:O(r.o) }; }
      var r2 = g(R); return { q:M(r2.q), fig:r2.fig||'', o:O(r2.o) }; };
    return it; }
  var VT = 0.02585, IS = 8.7e-15;
  function diodeQ(E0, R){ // solves E0 = R i + V_T ln(i/I_S + 1) by Newton's method
    var v = 0.65; for(var k=0;k<60;k++){ var i = IS*(Math.exp(v/VT)-1), fv = R*i + v - E0, d = R*IS*Math.exp(v/VT)/VT + 1; v -= fv/d; }
    return { v:v, i:IS*(Math.exp(v/VT)-1) }; }
  var RS = [470, 680, 1000, 1500, 2200, 3300, 4700, 6800, 10000];
  function L(h, s){ return { h:'ch1.html#'+h, s:s }; }

  var items = [

  /* ---------- 1.1 Quantities ---------- */
  fixe({ id:'1-01', t:'E', l:[L('sec-1-1-1','§ 1.1.1 Voltage')],
    q:'You are asked for “the voltage of point A”. What is missing for the question to make sense?',
    o:[['The second point: a voltage is always a potential difference between two points, $u_AB = V_A − V_B$.',1,'Without a reference point (often ground), “the voltage of a point” is not defined.'],
       ['Nothing: each point of a circuit has its own voltage.',0,'Only the potential of a point can be set, and only relative to a chosen reference.'],
       ['The current flowing through point A.',0,'Current is associated with a branch, not a point, and it does not define a voltage.'],
       ['The power received at point A.',0,'Power concerns a two-terminal component ($p = u i$), not a point.']] }),
  fixe({ id:'1-02', t:'E', c:1, l:[L('sec-1-1-2','§ 1.1.1–1.1.2 Measuring voltage and current')],
    fig:S.mesure(),
    q:'In set-ups (a) and (b), which instrument correctly measures what it is meant to measure?',
    o:[['Both: the voltmeter is in parallel with R in (a), the ammeter is in series with R in (b).',1,'A voltage is measured between two points (in parallel); a current must flow through the instrument (in series).'],
       ['Only (a): an ammeter is always placed in parallel.',0,'In parallel, an ammeter (with almost zero resistance) would short-circuit the component.'],
       ['Only (b): a voltmeter is always placed in series.',0,'In series, the voltmeter (with a very high resistance) would almost cut the circuit current.'],
       ['Neither: the two instruments must be swapped.',0,'That is exactly the mistake both set-ups avoid.']] }),
  tpl({ id:'1-03', t:'E', l:[L('sec-1-1-3','§ 1.1.3 Power')],
    gen:function(R){
      var u = R.pick([-1,1])*R.pick([2,3,5,6,9,12]), i = R.pick([-1,1])*R.pick([0.5,1,2,4,5])*1e-3, p = u*i;
      var a = R.f(Math.abs(p),'W'), q = 'A two-terminal component, in the receiver convention, has $u$ = '+R.f(u,'V')+' and $i$ = '+R.f(i,'A')+'. What does it do?';
      return { q:q, o:[
        [(p>0?'It absorbs ':'It supplies ')+a+'.',1,'$p = u i$ = '+R.f(p,'W')+'. In the receiver convention, $p$ > 0 means the component receives energy, $p$ < 0 that it supplies energy.'],
        [(p>0?'It supplies ':'It absorbs ')+a+'.',0,'The sign is inverted: in the receiver convention, a positive power is received.'],
        ['It absorbs '+R.f(Math.abs(u/i),'Ω')+'.',0,'This is the ratio $u/i$, a resistance, not a power.'],
        ['Nothing: $u$ and $i$ have different signs, so $p$ = 0.',0,'Different signs give a negative product, not zero: the component supplies energy.']] };
    }}),

  /* ---------- 1.2 Relations and laws ---------- */
  fixe({ id:'1-04', t:'E', l:[L('sec-1-2-2','§ 1.2.2 Kirchhoff’s laws')],
    q:'A circuit contains a diode, a non-linear component. Do Kirchhoff’s laws apply to it?',
    o:[['Yes: they depend only on the topology (conservation of charge and energy), not on the nature of the components.',1,'What changes with the diode is the component relation, not the circuit laws.'],
       ['No: they hold only for linear circuits.',0,'Confusion with superposition, Thévenin and Norton, which do require a linear circuit.'],
       ['Only if the diode is off.',0,'The loop law $e = R i + v$ can be written whatever the state of the diode.'],
       ['Only after linearising the diode.',0,'You linearise to be able to solve, not to be allowed to write the laws.']] }),
  fixe({ id:'1-05', t:'A', l:[L('sec-1-2-1','§ 1.2.1 Relations of the passive components')],
    q:'Chapter 1 mentions the capacitor ($i = C$ d$u$/d$t$) and the inductor ($u = L$ d$i$/d$t$) without using them. Why?',
    o:[['Their relation contains a derivative: the behaviour depends on time, the subject of chapter 2. Chapter 1 deals only with constant states.',1,'With a resistor, the relation is algebraic and immediately usable; with $C$ or $L$, a differential equation is needed.'],
       ['Because they do not obey Kirchhoff’s laws.',0,'Kirchhoff applies to any lumped circuit, capacitors and inductors included.'],
       ['Because they are non-linear, like the diode.',0,'An ideal capacitor and an ideal inductor are linear; their difficulty is time, not non-linearity.'],
       ['Because they cannot be measured.',0,'They can be measured very well; that is not the reason.']] }),

  /* ---------- 1.3 Resistive circuit ---------- */
  tpl({ id:'1-06', t:'E', c:1, l:[L('c1-sec-resistif','§ 1.3 A resistive circuit')],
    gen:function(R){
      var e = R.pick([3,5,6,9,10,12,15]), r = R.pick(RS), rl = R.pick(RS), v = e*rl/(r+rl);
      return { fig:S.boucle({e:'e',ev:R.f(e,'V'),R:'R',Rv:R.f(r,'Ω'),L:'R_L',Lv:R.f(rl,'Ω'),v:'v',i:'i'}),
        q:'What is the voltage $v$ across the load?', o:[
        [R.f(v,'V'),1,'Loop law and Ohm’s law: $i = e/(R + R_L)$, then $v = R_L i = e R_L/(R + R_L)$. The problem is algebraic.'],
        [R.f(e,'V'),0,'This forgets the internal resistance $R$, as if the source were ideal.'],
        [R.f(e*r/(r+rl),'V'),0,'This is the voltage drop across $R$, not the voltage of the load.'],
        [R.f(e/(r+rl)*1000,'V'),0,'This is the current $i$ expressed in milliamperes, copied as a voltage.']] };
    }}),

  /* ---------- 1.4 Transcendence ---------- */
  fixe({ id:'1-07', t:'E', c:1, l:[L('c1-sec-transcendance','§ 1.4 Transcendence')],
    fig:S.boucle({load:'D',e:'E_0',ev:'5 V',R:'R',Rv:'1 kΩ',v:'v',i:'i',L:'D'}),
    q:'The diode follows $i = I_S$(e<sup><i>v</i>/(<i>nV</i><sub>T</sub>)</sup> − 1) and the loop imposes $E_0 = R i + v$. Why can $v$ not be written as a simple formula?',
    o:[['A linear relation and an exponential relation must be combined: the equation is transcendental, with no solution in elementary functions.',1,'You can then solve it numerically, read the intersection on a graph, or replace the diode with a simplified model.'],
       ['Because the loop law does not apply to a diode.',0,'The loop $E_0 = R i + v$ is written in the statement and remains true.'],
       ['Because an equation is missing.',0,'There are two equations for two unknowns, $v$ and $i$.'],
       ['Because the characteristic of the diode is unknown.',0,'It is given: it is Shockley’s exponential model.']] }),
  fixe({ id:'1-08', t:'E', l:[L('c1-sec-transcendance','§ 1.4 Transcendence')],
    q:'Faced with the transcendental equation of a diode circuit, what can the engineer do?',
    o:[['Solve it numerically, read the intersection of the two curves on a graph, or replace the diode with a simplified model: all three are valid.',1,'The choice depends on the question asked and the accuracy wanted. The course develops the third route: linear models.'],
       ['Nothing: the circuit has no solution.',0,'The solution exists (the point $Q$); it simply cannot be written in elementary functions.'],
       ['Only simulate the circuit.',0,'Simulation is one route among others; the graph and the simplified models are two more.'],
       ['Replace the diode with a short circuit, always.',0,'That would be a very crude model, valid only if the voltages are large compared with the threshold.']] }),

  /* ---------- 1.5 Linear models, sources, point Q ---------- */
  tpl({ id:'1-09', t:'E', c:1, l:[L('sec-1-5-1','§ 1.5.1 The resistor, and sources')],
    gen:function(R){
      var E = R.pick([5,9,12,15,24]), ri = R.pick([0.5,1,2,5]), I = R.pick([0.5,1,1.5,2]); if(ri*I >= E) ri = 0.5;
      return { fig:S.sourceV({E:'E',Ev:R.f(E,'V'),R:'R_i',Rv:R.f(ri,'Ω'),u:'u',i:'i'}),
        q:'This real source delivers $i$ = '+R.f(I,'A')+'. What voltage $u$ does it present between A and B?', o:[
        [R.f(E-ri*I,'V'),1,'$u = E − R_i i$: the internal resistance represents the limit of the real source.'],
        [R.f(E,'V'),0,'This is the behaviour of an ideal source, which imposes its voltage whatever the current.'],
        [R.f(E+ri*I,'V'),0,'Sign error: when the source delivers current, the drop across $R_i$ is subtracted from $E$.'],
        [R.f(ri*I,'V'),0,'This is the drop across $R_i$, not the voltage available at the terminals.']] };
    }}),
  fixe({ id:'1-10', t:'E', l:[L('sec-1-5-1','§ 1.5.1 The resistor, and sources')],
    q:'What does an ideal current source $I_0$ impose when connected to any load?',
    o:[['Its current $I_0$, whatever the voltage across it, which is set by the load.',1,'Likewise, an ideal voltage source imposes its voltage whatever the current.'],
       ['Its voltage, whatever the current.',0,'That is the definition of an ideal voltage source.'],
       ['A current that decreases when the load increases.',0,'That is the behaviour of a real source (with internal resistance), not an ideal one.'],
       ['A constant power.',0,'The power $u I_0$ depends on the load, which sets $u$.']] }),
  tpl({ id:'1-11', t:'E', c:1, l:[L('c1-sec-Q','§ 1.5.2 The operating point')],
    gen:function(R){
      var E = R.pick([3,5,6,9,12]), r = R.pick(RS);
      return { fig:S.boucle({load:'X',L:'?',e:'E_0',ev:R.f(E,'V'),R:'R',Rv:R.f(r,'Ω'),v:'v',i:'i'}),
        q:'The component “?” is unknown. Where does the load line imposed by $E_0$ and $R$ cross the axes of the ($v$, $i$) plane?', o:[
        ['At $v$ = '+R.f(E,'V')+' (zero current) and at $i$ = '+R.f(E/r,'A')+' (zero voltage); its slope is −1/$R$.',1,'$i = (E_0 − v)/R$ depends only on the source and on $R$. The point $Q$ will be its intersection with the characteristic of the component.'],
        ['It passes through the origin, with slope +1/$R$.',0,'This is the characteristic of a resistor $R$ alone, not the line imposed by the source and its resistance.'],
        ['At $v$ = 0.7 V and at $i$ = '+R.f((E-0.7)/r,'A')+'.',0,'0.7 V is a diode voltage. The load line does not depend on the component, which is unknown here.'],
        ['At $v$ = '+R.f(E,'V')+' and at $i$ = '+R.f(E*r/1e6,'A')+'.',0,'Multiplied by $R$ instead of dividing: $i = E_0/R$ when $v$ = 0.']] };
    }}),
  fixe({ id:'1-12', t:'A', l:[L('c1-sec-Q','§ 1.5.2 The operating point')],
    q:'On the load line $i = (E_0 − v)/R$, why does the current decrease when the voltage $v$ of the component increases?',
    o:[['Because the drop across $R$, equal to $E_0 − v$, decreases: with $E_0$ fixed, the rest of the voltage is taken by the component.',1,'Hence the negative slope −1/$R$.'],
       ['Because the component becomes more resistive.',0,'The load line does not depend on the component; it describes only the source and $R$.'],
       ['Because $E_0$ decreases.',0,'$E_0$ is constant; it is the sharing of this voltage that changes.'],
       ['It increases: the slope is positive.',0,'The slope is −1/$R$, negative.']] }),

  /* ---------- 1.6 Linear tools (reminders) ---------- */
  fixe({ id:'1-13', t:'E', l:[L('c1-sec-superposition','§ 1.6.1 Superposition (reminder)')],
    q:'Reminder. To apply superposition, the other independent sources are turned off. What do a turned-off voltage source and a turned-off current source become?',
    o:[['The voltage source becomes a short circuit; the current source, an open circuit.',1,'A turned-off voltage source imposes $u$ = 0; a turned-off current source imposes $i$ = 0.'],
       ['The voltage source becomes an open circuit; the current source, a short circuit.',0,'It is the opposite: the most common confusion.'],
       ['Both become short circuits.',0,'A short-circuited current source would keep a path for the current; turned off, it imposes none.'],
       ['They are kept, but at half their value.',0,'There is no such rule: a turned-off source is worth zero.']] }),
  tpl({ id:'1-14', t:'A', c:1, l:[L('c1-sec-superposition','§ 1.6.1 Superposition (reminder)')],
    gen:function(R){
      var e = R.pick([5,10,12]), r1 = R.pick([1000,2200,4700]), r2 = R.pick([1000,2200,4700]), I0 = R.pick([1,2,3])*1e-3;
      var a = e*r2/(r1+r2), p = r1*r2/(r1+r2), b = I0*p;
      return { fig:S.superpos({e:'e',ev:R.f(e,'V'),R1:'R_1',R1v:R.f(r1,'Ω'),R2:'R_2',R2v:R.f(r2,'Ω'),I:'I_0',Iv:R.f(I0,'A'),x:'x'}),
        q:'Reminder. By superposition, what is the voltage $x$ across $R_2$?', o:[
        [R.f(a+b,'V'),1,'$e$ alone ($I_0$ open): $e R_2/(R_1 + R_2)$ = '+R.f(a,'V')+'. $I_0$ alone ($e$ short-circuited): $I_0 (R_1 ∥ R_2)$ = '+R.f(b,'V')+'. Add them up.'],
        [R.f(a,'V'),0,'Only the contribution of $e$: that of $I_0$ is missing.'],
        [R.f(b,'V'),0,'Only the contribution of $I_0$: that of $e$ is missing.'],
        [R.f(a+I0*r2,'V'),0,'With $e$ turned off (short circuit), $R_1$ ends up in parallel with $R_2$: $I_0$ sees $R_1 ∥ R_2$, not $R_2$ alone.']] };
    }}),
  tpl({ id:'1-15', t:'A', c:1, l:[L('sec-1-6-2','§ 1.6.2 Thévenin and Norton (reminder)')],
    gen:function(R){
      var In = R.pick([0.5,1,2,3,5])*1e-3, Rn = R.pick([1000,2200,4700,10000]);
      return { fig:S.norton({I:'I_N',Iv:R.f(In,'A'),R:'R_N',Rv:R.f(Rn,'Ω')}),
        q:'Reminder. What is the equivalent Thévenin model, seen from terminals A and B?', o:[
        ['$E_th$ = '+R.f(Rn*In,'V')+' in series with $R_th$ = '+R.f(Rn,'Ω'),1,'$E_th = R_N I_N$ and $R_th = R_N$.'],
        ['$E_th$ = '+R.f(Rn*In,'V')+' in series with zero resistance',0,'The resistance does not disappear: $R_th = R_N$. Without it, you would have an ideal source.'],
        ['$E_th$ = '+R.f(In/Rn,'V')+' in series with $R_th$ = '+R.f(Rn,'Ω'),0,'Division instead of multiplication: $E_th = R_N I_N$.'],
        ['$E_th$ = '+R.f(In*1000,'V')+' in series with $R_th$ = '+R.f(Rn,'Ω'),0,'The value of $I_N$ in milliamperes was copied as a voltage in volts.']] };
    }}),
  fixe({ id:'1-16', t:'E', l:[L('c1-sec-outils','§ 1.6 The linear tools')],
    q:'Among these tools, which one still applies to a circuit containing an exponential diode, without any linearisation?',
    o:[['Kirchhoff’s laws.',1,'Superposition, Thévenin and Norton require a linear circuit; Kirchhoff does not.'],
       ['The superposition theorem.',0,'The response to two sources is not the sum of the responses when a component is non-linear.'],
       ['Thévenin’s theorem.',0,'It assumes a linear network; that is why the diode is linearised first.'],
       ['Norton’s theorem.',0,'Same condition as Thévenin: a linear network.']] }),

  /* ---------- 1.7 Piecewise large signal ---------- */
  tpl({ id:'1-17', t:'E', c:1, l:[L('c1-sec-grand-signal','§ 1.7 The piecewise model')],
    gen:function(R){
      var E = R.pick([2,3,5]), r = R.pick([47,68,100,150]), V0 = R.pick([0.6,0.65,0.7]), rD = R.pick([5,10,12,20]);
      var i = (E-V0)/(r+rD);
      return { fig:S.boucle({load:'D',e:'E_0',ev:R.f(E,'V'),R:'R',Rv:R.f(r,'Ω'),v:'v',i:'i',L:'D'}),
        q:'The diode is represented by the threshold-and-resistance model: $V_0$ = '+R.f(V0,'V')+', $r_D$ = '+R.f(rD,'Ω')+'. Assuming it is conducting, what is $i$?', o:[
        [R.f(i,'A'),1,'$i = (E_0 − V_0)/(R + r_D)$, then $v = V_0 + r_D i$ = '+R.f(V0+rD*i,'V')+' ≥ $V_0$: the “conducting” assumption is confirmed.'],
        [R.f((E-V0)/r,'A'),0,'$r_D$, in series with $R$ in the linear circuit, was forgotten.'],
        [R.f(E/(r+rD),'A'),0,'The threshold $V_0$, which is subtracted from $E_0$, was forgotten.'],
        [R.f(E/r,'A'),0,'This is the current if the diode were a plain wire: no threshold, no resistance.']] };
    }}),
  fixe({ id:'1-18', t:'E', l:[L('c1-sec-grand-signal','§ 1.7 The piecewise model')],
    q:'With the piecewise model, you assume the diode is conducting, solve the linear circuit and find a negative current $i$. What should you do?',
    o:[['Reject the assumption: assume the diode is off ($i$ = 0), solve again, then check that $v$ < $V_0$.',1,'The procedure is always: choose a region, solve, check; otherwise, change region and start again.'],
       ['Keep the result: a negative current means the diode conducts in reverse.',0,'In this model, a conducting diode has $i$ > 0. A negative $i$ contradicts the assumption.'],
       ['Take the absolute value of $i$.',0,'The sign is the information that invalidates the assumption; it cannot be erased.'],
       ['Switch to the small-signal model.',0,'Small signal answers another question; here, the right state of the diode must be found first.']] }),
  fixe({ id:'1-19', t:'E', l:[L('c1-sec-grand-signal','§ 1.7 The piecewise model')],
    q:'You found $i$ = 4.3 mA and $v$ = 0.70 V with the “conducting” model ($V_0$ = 0.65 V). Is the calculation finished?',
    o:[['It remains to check that the solution lies in the assumed region: $i$ > 0 and $v$ ≥ $V_0$. It does: the assumption is confirmed.',1,'Without this check, nothing guarantees that the diode is really conducting.'],
       ['Yes: the calculation is finished.',0,'The step most often forgotten is precisely the check.'],
       ['No: the calculation must be redone with the exponential law to be sure.',0,'Not necessary: the confirmed assumption is enough for the accuracy wanted.'],
       ['No: you must switch to the small-signal model.',0,'Small signal is used for a signal superimposed on a bias; here, the operating point was being sought.']] }),

  /* ---------- 1.8 The need for small signal ---------- */
  fixe({ id:'1-20', t:'E', c:1, l:[L('sec-1-8-1','§ 1.8.1 The LED of an optocoupler')],
    fig:S.boucle({load:'D',e:'e',ev:'',ac:true,R:'R',Rv:'1 kΩ',v:'v',i:'i',L:'LED'}),
    q:'The LED is driven directly by a sinusoid $e$ of amplitude 0.72 V, with no DC source. What does its current look like?',
    o:[['A train of pulses: the LED conducts only at the top of the positive half-cycles; the shape of the signal is lost.',1,'Below about 0.6 V, the current is almost zero; the exponential characteristic distorts the signal.'],
       ['A sinusoid of the same shape, but smaller.',0,'That would be true for a resistor; the LED is non-linear and almost off most of the time.'],
       ['A full-wave rectified sinusoid.',0,'A single LED conducts in one direction only: nothing during the negative half-cycles.'],
       ['A constant direct current.',0,'Without a DC source, the average current comes only from the conduction peaks.']] }),
  fixe({ id:'1-21', t:'E', c:1, l:[L('c1-sec-petit-signal','§ 1.8 The need for small signal')],
    fig:S.boucle({load:'D',es:'e_s',esv:'20 mV',e:'E_0',ev:'5 V',R:'R',Rv:'1 kΩ',v:'v',i:'i',L:'LED'}),
    q:'A DC source $E_0$ = 5 V is added in series with the small signal $e_s$. The current variation now faithfully reproduces $e_s$. Why?',
    o:[['$E_0$ places the LED at a point $Q$ where the characteristic merges with its tangent: for a small signal, the LED behaves like a resistance.',1,'Linearising a component means using its model at the operating point.'],
       ['The bias corrects the non-linearity of the LED.',0,'The LED remains exponential; the bias only places the signal where the curve is almost straight.'],
       ['$E_0$ amplifies the signal before it reaches the LED.',0,'A DC source amplifies nothing; it is the operating point that changes.'],
       ['Above its threshold, an LED is linear for any amplitude.',0,'The characteristic remains exponential; only a small variation around $Q$ is seen as linear.']] }),

  /* ---------- 1.9 Linearisation procedure ---------- */
  tpl({ id:'1-22', t:'E', l:[L('sec-1-9-5','§ 1.9.5 The component seen from the signal')],
    gen:function(R){
      var I = R.pick([0.5,1,2,2.5,4.3,5,10,20])*1e-3, Vq = VT*Math.log(I/IS+1), rd = VT/I;
      return { q:'A diode ($n$ = 1, $V_T$ = 25.85 mV) is biased at $I_Q$ = '+R.f(I,'A')+', $V_Q$ = '+R.f(Vq,'V',3)+'. What resistance does a small signal see?', o:[
        [R.f(rd,'Ω'),1,'The dynamic resistance $r_d = nV_T/I_Q$: the inverse of the slope of the tangent at $Q$.'],
        [R.f(Vq/I,'Ω'),0,'This is the static resistance $V_Q/I_Q$, the slope of the chord from the origin, not that of the tangent.'],
        [R.f(rd*1000,'Ω'),0,'Unit error: millivolts divided by milliamperes give ohms.'],
        [R.f(2*rd,'Ω'),0,'An extra factor of 2: $2nV_T$ is the validity scale of the model, not its resistance.']] };
    }}),
  fixe({ id:'1-23', t:'E', l:[L('sec-1-9-5','§ 1.9.5 The component seen from the signal')],
    q:'The bias current $I_Q$ of a diode is doubled. What happens to its dynamic resistance $r_d$?',
    o:[['It is halved.',1,'$r_d = nV_T/I_Q$: it is not a property of the component, but of the operating point.'],
       ['It doubles.',0,'More current means a steeper curve, hence a lower dynamic resistance.'],
       ['It does not change: it is a characteristic of the diode.',0,'This is the misconception the question targets: $r_d$ depends on $I_Q$.'],
       ['It becomes zero.',0,'It decreases, but remains finite: $nV_T/I_Q$.']] }),
  tpl({ id:'1-24', t:'E', c:1, l:[L('sec-1-9-4','§ 1.9.4 Solving DC and AC by superposition'),L('sec-1-9-5','§ 1.9.5')],
    gen:function(R){
      var E = R.pick([5,9,12]), r = R.pick([1000,2200,4700]), es = R.pick([5,10,20,50])*1e-3;
      var Q = diodeQ(E, r), rd = VT/Q.i, rs = Q.v/Q.i, dv = rd*es/(r+rd);
      return { fig:S.boucle({load:'D',es:'e_s',esv:R.f(es,'V'),e:'E_0',ev:R.f(E,'V'),R:'R',Rv:R.f(r,'Ω'),v:'v',i:'i',L:'D'}),
        q:'The signal $e_s$ has an amplitude of '+R.f(es,'V')+'. The diode ($n$ = 1, $V_T$ = 25.85 mV) is biased at $I_Q$ = '+R.f(Q.i,'A')+', $V_Q$ = '+R.f(Q.v,'V')+'. What is the amplitude of the variation $δv$ of its voltage?', o:[
        [R.f(dv,'V'),1,'AC problem: with $E_0$ turned off, the diode becomes $r_d = V_T/I_Q$ = '+R.f(rd,'Ω')+'. Divider: $δv = r_d e_s/(R + r_d)$.'],
        [R.f(es,'V'),0,'Not all of the signal falls across the diode: $R$, much larger than $r_d$, takes almost all of it.'],
        [R.f(rs*es/(r+rs),'V'),0,'The static resistance $V_Q/I_Q$ = '+R.f(rs,'Ω')+' was used instead of the dynamic resistance.'],
        ['0 V: the DC source prevents the signal from passing.',0,'A DC source is a short circuit for variations; the signal passes.']] };
    }}),
  fixe({ id:'1-25', t:'E', c:1, l:[L('sec-1-9-4','§ 1.9.4 Solving DC and AC by superposition')],
    fig:S.boucle({load:'D',es:'e_s',esv:'',e:'E_0',ev:'',R:'R',Rv:'',v:'v',i:'i',L:'D'}),
    q:'The diode is linearised at $Q$: a source $V_0$ in series with $r_d$. In the AC problem ($E_0$ turned off), what does it become?',
    o:[['Only the dynamic resistance $r_d$: the source $V_0$, being constant, disappears.',1,'In the DC problem, the diode is the full tangent ($V_0$ in series with $r_d$) and gives $Q$ back; in the AC problem, only $r_d$ remains.'],
       ['$V_0$ in series with $r_d$.',0,'This is its model for the DC problem; a constant has no variation.'],
       ['An open circuit, since $E_0$ is turned off.',0,'Turning $E_0$ off in the calculation does not turn the diode off: it stays at point $Q$, and the signal sees its slope.'],
       ['The static resistance $V_Q/I_Q$.',0,'The signal sees the slope of the curve at $Q$, not the chord.']] }),
  fixe({ id:'1-26', t:'A', l:[L('sec-1-9-4','§ 1.9.4 Solving DC and AC by superposition')],
    q:'After linearisation, the DC problem (signal turned off) is solved with the diode replaced by $V_0$ in series with $r_d$. What do you learn?',
    o:[['You find point $Q$ again: this calculation serves as a check, because $V_0$ and $r_d$ were built from $Q$.',1,'All the new information is in the AC problem.'],
       ['You obtain the response to the signal.',0,'The response to the signal comes from the AC problem, where only $r_d$ remains.'],
       ['You find a new, more accurate operating point.',0,'The tangent passes through $Q$: it gives back exactly $Q$, nothing more.'],
       ['Nothing: this calculation is impossible.',0,'It is a simple linear circuit: $E_0 = R I_Q + V_0 + r_d I_Q$.']] }),
  fixe({ id:'1-27', t:'E', l:[L('sec-1-9-5','§ 1.9.5 The range of validity')],
    q:'Is the small-signal model of a diode valid for any amplitude?',
    o:[['No: only if the variation $δv$ of the diode voltage stays small compared with 2$nV_T$, i.e. a few tens of millivolts.',1,'What matters is the variation across the diode, not that of the source.'],
       ['Yes: once linearised, the diode remains linear.',0,'Linearisation is only a local approximation; far from $Q$, the tangent departs from the curve.'],
       ['Yes, as long as the diode remains conducting.',0,'Conducting is not enough: a large variation leaves the neighbourhood where the tangent is faithful.'],
       ['Only if the signal is sinusoidal.',0,'The shape of the signal does not matter; only its amplitude around $Q$ does.']] }),
  tpl({ id:'1-28', t:'A', l:[L('sec-1-9-3','§ 1.9.3 The equation of the linear model')],
    gen:function(R){
      var I = R.pick([0.5,1,2,4.3,5,10])*1e-3, Vq = VT*Math.log(I/IS+1), V0 = Vq - VT;
      return { q:'A diode ($n$ = 1, $V_T$ = 25.85 mV) is biased at $I_Q$ = '+R.f(I,'A')+', $V_Q$ = '+R.f(Vq,'V')+'. Where does the tangent at $Q$ cross the voltage axis?', o:[
        ['At $V_0$ = '+R.f(V0,'V'),1,'$V_0 = V_Q − r_d I_Q = V_Q − nV_T$. It is not a physical threshold: it changes with $Q$.'],
        ['At $V_Q$ = '+R.f(Vq,'V'),0,'The tangent passes through $Q$, but it crosses the voltage axis lower, at $V_Q − nV_T$.'],
        ['At 0.7 V, the threshold of the diode',0,'0.7 V is a catalogue value; the intersection of the tangent is calculated and depends on $Q$.'],
        ['At '+R.f(Vq-2*VT,'V'),0,'An extra factor of 2: $r_d I_Q = nV_T$, not 2$nV_T$.']] };
    }}),
  fixe({ id:'1-29', t:'A', l:[L('sec-1-9-3','§ 1.9.3 The equation of the linear model')],
    q:'The tangent at $Q$ crosses the voltage axis at $V_0 = V_Q − r_d I_Q$. Is this $V_0$ a physical threshold of the diode?',
    o:[['No: it is a geometric constant of the tangent, which changes with the chosen point $Q$.',1,'For the course diode: 0.670 V at 4.30 mA, 0.632 V at 1 mA.'],
       ['Yes: it is the voltage from which the diode conducts.',0,'The exponential diode already conducts, weakly, below it; $V_0$ depends on $Q$.'],
       ['Yes, and it is always 0.7 V.',0,'The calculation gives different values depending on $I_Q$.'],
       ['It is the reverse breakdown voltage.',0,'Breakdown concerns the diode in reverse, unrelated to the tangent at $Q$.']] }),

  /* ---------- 1.10 Two-port ---------- */
  fixe({ id:'1-30', t:'E', c:1, l:[L('c1-sec-quadripole','§ 1.10 The two-port network')],
    fig:S.quad(),
    q:'A circuit is described as a two-port network by four quantities $u_1$, $i_1$, $u_2$, $i_2$. What does this abstraction bring?',
    o:[['It lets you reason about the block through two relations between these quantities, without opening the black box.',1,'It is the same approach as replacing a diode with $r_d$ without worrying about its physics; it will be used for the transistor and amplifiers.'],
       ['It forces you to know every internal component.',0,'That is exactly what it avoids.'],
       ['It applies only to non-linear circuits.',0,'In the linear case, the two relations are linear: that is the case used in the course.'],
       ['It gives four independent quantities, with no relation between them.',0,'The two-port is defined precisely by two relations linking these four quantities.']] })
  ];

  EA1.banque(1, {
    titre:'From electrical quantities to linear models',
    idee:'Kirchhoff’s laws solve any resistive circuit. Yet a diode makes the equation transcendental: it is not Kirchhoff that fails, it is the component that is not linear. Hence linearisation: piecewise in large signal, by the tangent at point Q in small signal, where the diode becomes a simple resistance <span class="qf"><i>r</i><sub>d</sub></span>. The two-port network ends the chapter: a black box that is no longer opened.',
    minutes:25, tirage:10, items:items });
})();
