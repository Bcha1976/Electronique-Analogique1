/* EA1 question bank, chapter 3 (English): The diode.
 * Translation of assets/bank/ch3.js: same ids, same values, same figures. Format: see assets/eval.js.
 * Course diode: I_S = 8.7 fA, n = 1, V_T = 25.85 mV. Case-study LED: V_Q = 1.9 V at 10 mA, nV_T = 50 mV. */
(function(){
  var S = EA1.sch;
  function M(s){ return String(s).replace(/\$([^$]+)\$/g, function(_, t){
    t = t.replace(/(δ?[A-Za-zα-ωΑ-Ω])(?:_([A-Za-z0-9α-ω]+(?:,[A-Za-z0-9]+)?))?/g, function(_, a, b){ return '<i>'+a+'</i>'+(b?'<sub>'+b+'</sub>':''); });
    return '<span class="qf">'+t+'</span>'; }); }
  function O(o){ return o.map(function(c){ return { tx:M(c[0]), ok:c[1], x:M(c[2]||'') }; }); }
  function fixe(it){ it.q = M(it.q); it.o = O(it.o); return it; }
  function tpl(it){ var g = it.gen; it.gen = function(R){
      for(var k=0;k<40;k++){ var r = g(R), tx = r.o.map(function(c){ return c[0]; });
        if(tx.every(function(t,i){ return tx.indexOf(t) === i; })) return { q:M(r.q), fig:r.fig||'', o:O(r.o) }; }
      var r2 = g(R); return { q:M(r2.q), fig:r2.fig||'', o:O(r2.o) }; };
    return it; }
  function L(h, s){ return { h:'ch3.html#'+h, s:s }; }
  var VT = 0.02585, IS = 8.7e-15;
  function nb(x){ var v = +(+x).toPrecision(3), a = Math.abs(v), e = Math.floor(a), d = String(+(a-e).toFixed(6)).slice(2);
    var s = String(e).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d.slice(0, Math.max(0, 3 - String(e).replace(/^0$/,'').length)) : '');
    return (v < 0 ? '−' : '') + s.replace(/\.$/, ''); }

  var items = [

  /* ---------- 3.1–3.2 Overview, exponential model ---------- */
  fixe({ id:'3-01', t:'A', l:[L('c3-sec-panorama','§ 3.1 An overview of diodes')],
    q:'You need a stable reference voltage of a few volts, taken from a higher supply. Which diode do you choose, and how do you use it?',
    o:[['A Zener diode, used in reverse: in breakdown, its voltage stays close to $V_Z$ whatever the current, within its limits.',1,'This is the “voltage reference” use in the overview; the Zener regulator is its application.'],
       ['A Schottky diode in forward bias, for its low voltage drop.',0,'Its threshold (0.2 to 0.4 V) is used for fast rectification; it is not a reference of several volts.'],
       ['An LED in forward bias: its voltage of about 2 V is a reference.',0,'Tempting, because its forward voltage is larger; but it varies with current and temperature, and its purpose is to emit light.'],
       ['A varicap.',0,'Its property is a capacitance that depends on the reverse voltage: it is used to tune an oscillator or a filter.']] }),
  tpl({ id:'3-02', t:'E', l:[L('c3-sec-exponentiel','§ 3.2 The exponential model')],
    gen:function(R){
      var I1 = R.pick([0.1,1,10])*1e-3, d = R.pick([1,2,-1]), V1 = VT*Math.log(I1/IS+1), I2 = I1*Math.pow(10,d);
      return { q:'A diode ($n$ = 1, $V_T$ = 25.85 mV) conducts '+R.f(I1,'A')+' at '+R.f(V1,'V')+'. What voltage is needed for it to conduct '+R.f(I2,'A')+'?', o:[
        [R.f(V1+d*VT*Math.LN10,'V'),1,'Well above $nV_T$, each decade of current requires $nV_T$ ln 10 ≈ 60 mV more: '+(d>0?'+':'−')+' '+Math.abs(d)+' × 59.5 mV.'],
        [R.f(V1,'V'),0,'Misconception: “the diode is at 0.7 V, whatever the current”. The voltage changes little, but it does change.'],
        [R.f(V1+d*VT,'V'),0,'The factor ln 10 is missing: one decade of current corresponds to $nV_T$ ln 10, not to $nV_T$.'],
        [R.f(V1*Math.pow(10,d),'V'),0,'As for a resistor, the voltage was multiplied by the ratio of the currents. The diode is exponential: the voltage follows the logarithm of the current.']] };
    }}),
  fixe({ id:'3-03', t:'E', l:[L('c3-sec-exponentiel','§ 3.2 The exponential model')],
    q:'The same diode is at 0.54 V at 10 µA and around 0.8 V at 100 mA. What should you think of the “0.7 V threshold”?',
    o:[['It is a modelling convenience: on a linear scale, the current becomes visible around 0.7 V for currents of the order of a milliampere. The exponential relation contains no threshold.',1,'The “0.7 V” is an average value, useful when the operating point is not yet known.'],
       ['It is a physical constant of the silicon junction.',0,'A common misconception: “0.7 V is a constant of nature”. The voltage depends on the current, by about 60 mV per decade.'],
       ['The diode is faulty, since it conducts below 0.7 V.',0,'It already conducts, weakly, below that: this is the normal behaviour of the exponential law.'],
       ['The threshold is 0.54 V; the 0.7 V of textbooks is a mistake.',0,'There is no “true” threshold: each value corresponds to a different current.']] }),

  /* ---------- 3.3 Large-signal models ---------- */
  fixe({ id:'3-04', t:'E', l:[L('c3-sec-grand-signal','§ 3.3 The large-signal models')],
    q:'You only want to understand the principle of a rectifier driven by a voltage of 300 V peak. Which diode model do you choose?',
    o:[['The ideal diode: the voltages are large compared with 0.7 V, and you are looking for the principle.',1,'Course rule: the simplest valid model that answers the question. The threshold would change the result by 0.2 %.'],
       ['The exponential model, because it is the most accurate.',0,'The most accurate is not the most useful: it makes the equation transcendental and adds nothing here.'],
       ['The small-signal model.',0,'It assumes a small signal around a bias point; 300 V peak is anything but small.'],
       ['The threshold-and-resistance model, always.',0,'It is used when the current is significant and more accuracy is wanted, not to understand a principle.']] }),
  tpl({ id:'3-05', t:'E', c:1, l:[L('c3-sec-grand-signal','§ 3.3 Assume, calculate, check')],
    gen:function(R){
      var E = R.pick([-5,-2,0.3,2,5,12]), r = R.pick([470,1000,2200]), V0 = 0.7, on = E > V0;
      var oo = [[R.f(E/r,'A'),0,'This is the ideal diode (no threshold): $V_0$ was forgotten.'],
                [R.f((E+V0)/r,'A'),0,'Sign error: the conducting diode “costs” $V_0$, which is subtracted from $E_0$.']];
      if(on) oo.unshift([R.f((E-V0)/r,'A'),1,'Assume the diode is conducting: $i = (E_0 − V_0)/R$ > 0. The assumption is confirmed.'],['0 A: the diode is off.',0,'Assumed off, the diode would have $v = E_0$ > $V_0$: the “off” assumption is contradicted.']);
      else oo.unshift(['0 A: the diode is off.',1,'Assumed conducting, it would give $i = (E_0 − V_0)/R$ < 0: assumption rejected. Off, $v = E_0$ < $V_0$: assumption confirmed.'],[R.f((E-V0)/r,'A'),0,'This is the result of the “conducting” assumption, kept without checking: a negative current in a conducting diode contradicts the assumption.']);
      return { fig:S.boucle({load:'D',e:'E_0',ev:R.f(E,'V'),R:'R',Rv:R.f(r,'Ω'),v:'v',i:'i',L:'D'}),
        q:'The diode follows the threshold model, $V_0$ = 0.7 V. What is the current $i$?', o:oo };
    }}),

  /* ---------- 3.4 Small signal ---------- */
  tpl({ id:'3-06', t:'E', l:[L('c3-sec-petit-signal','§ 3.4 The small-signal model'),L('c3-sec-cas1','§ 3.6 The biased LED')],
    gen:function(R){
      var I = R.pick([2,5,10,20])*1e-3, nVT = 0.05, VQ = 1.9 + nVT*Math.log(I/0.01);
      return { q:'An LED is biased at $I_Q$ = '+R.f(I,'A')+', $V_Q$ = '+R.f(VQ,'V')+'. Its characteristic has $nV_T$ = 50 mV. What resistance does a superimposed small signal see?', o:[
        [R.f(nVT/I,'Ω'),1,'$r_d = nV_T/I_Q$: the inverse of the slope of the characteristic at $Q$. It depends on the bias point.'],
        [R.f(VQ/I,'Ω'),0,'This is the static resistance $V_Q/I_Q$: the slope of the chord from the origin, not that of the tangent.'],
        [R.f(VT/I,'Ω'),0,'$V_T$ alone was used, as if $n$ = 1: for this LED, the statement gives $nV_T$ = 50 mV.'],
        [R.f(1000*nVT/I,'Ω'),0,'Unit error: millivolts divided by milliamperes give ohms.']] };
    }}),

  /* ---------- 3.5.1–3.5.2 Rectification, peak detection ---------- */
  fixe({ id:'3-07', t:'E', c:1, l:[L('c3-sec-redressement','§ 3.5.1 Half-wave rectification')],
    fig:S.demi({ev:'10 V',Lv:'1 kΩ'}),
    q:'$v_e$ = 10 sin $ωt$ (V). The diode follows the threshold model, $V_0$ = 0.7 V. What is the peak of $v_s$, and what does $v_s$ do during the negative half-cycle?',
    o:[['9.3 V; during the negative half-cycle, the diode is off and $v_s$ = 0.',1,'$v_s = v_e − V_0$ when $v_e$ > $V_0$, 0 otherwise. The diode must then withstand $V_m$ = 10 V in reverse.'],
       ['10 V; $v_s$ = 0 during the negative half-cycle.',0,'This is the ideal diode: the conducting diode “costs” $V_0$.'],
       ['8.6 V; $v_s$ = 0 during the negative half-cycle.',0,'Two thresholds lost: this is the Graetz bridge, where two diodes are in series in the path.'],
       ['9.3 V; during the negative half-cycle, $v_s$ = −10 V.',0,'The off diode lets no current through: nothing is dropped across $R$.']] }),
  fixe({ id:'3-08', t:'E', c:1, l:[L('c3-sec-crete','§ 3.5.2 Peak detection')],
    fig:S.demi({C:1,ev:'',Cv:'',Lv:''}),
    q:'$C$ is added in parallel with $R$ to hold the peak of $v_e$. How do you choose the time constant $RC$ relative to the period $T$?',
    o:[['$RC$ ≫ $T$ for a small ripple; but if it is too large, $v_s$ no longer follows a varying envelope (amplitude-modulation detection).',1,'Too small, $C$ discharges between two peaks; too large, the output is too slow. It is a trade-off that depends on what you want to keep.'],
       ['As large as possible, without limit.',0,'True for a constant peak, but the output no longer follows a signal whose amplitude changes.'],
       ['$RC$ ≪ $T$, so that $C$ reacts quickly.',0,'With $RC$ ≪ $T$, $C$ discharges almost completely: you are back to simple rectification.'],
       ['$RC$ = $T$ exactly.',0,'No equality is required; the ripple would still be very large.']] }),
  tpl({ id:'3-09', t:'E', c:1, l:[L('c3-sec-crete','§ 3.5.2 Peak detection')],
    gen:function(R){
      var Vm = R.pick([10,12,15]), f = 50, T = 1/f, r = R.pick([1000,2200,4700]), C = R.pick([220e-6,470e-6,1000e-6]), V0 = 0.7, dV = (Vm-V0)*T/(r*C);
      return { fig:S.demi({C:1,ev:R.f(Vm,'V'),Cv:R.f(C,'F'),Lv:R.f(r,'Ω')}),
        q:'$v_e$ is a sinusoid of '+R.f(Vm,'V')+' peak at 50 Hz; $V_0$ = 0.7 V. What is the peak-to-peak ripple Δ$V$ of $v_s$?', o:[
        [R.f(dV,'V'),1,'Δ$V$ ≃ ($V_m − V_0$) $T$/($RC$), with $T$ = 20 ms and $RC$ = '+R.f(r*C,'s')+': $C$ discharges almost linearly into $R$ during one period.'],
        [R.f(dV/2,'V'),0,'This is the amplitude of the ripple (half the peak-to-peak value). Always state which one you give.'],
        [R.f((Vm-V0)*r*C/T,'V'),0,'Ratio inverted: the larger $RC$ is compared with $T$, the smaller the ripple.'],
        [R.f(Vm*T/(r*C),'V'),0,'The threshold was forgotten: $C$ charges to $V_m − V_0$, not to $V_m$.']] };
    }}),
  fixe({ id:'3-10', t:'A', c:1, l:[L('c3-sec-crete','§ 3.5.2 Peak detection')],
    fig:S.demi({C:1,ev:'10 V',Cv:'',Lv:''}),
    q:'Peak detector, $v_e$ = 10 sin $ωt$ (V), $V_0$ = 0.7 V, $RC$ ≫ $T$. What peak reverse voltage must the diode withstand?',
    o:[['About 19.3 V: on the negative half-cycle, it sees the capacitor voltage (≈ 9.3 V) plus the negative peak (10 V).',1,'Almost twice the case without a capacitor: this must be taken into account when choosing the diode.'],
       ['10 V, as without a capacitor.',0,'Without $C$, the cathode is at 0 during the negative half-cycle. With $C$, it stays at $V_m − V_0$.'],
       ['9.3 V, the capacitor voltage.',0,'The negative peak of $v_e$ on the anode must be added.'],
       ['0 V: an off diode sees no voltage.',0,'Off means without current, not without voltage; it is precisely in reverse that it must withstand the voltage.']] }),

  /* ---------- 3.5.3–3.5.4 Doubler, clamper ---------- */
  tpl({ id:'3-11', t:'E', c:1, l:[L('c3-sec-doubleur','§ 3.5.3 Voltage doubler')],
    gen:function(R){
      var Vm = R.pick([3,5,6,10,12]), V0 = R.pick([0.6,0.7]);
      return { fig:S.doubleur({ev:R.f(Vm,'V')}),
        q:'$v_e$ is a sinusoid of '+R.f(Vm,'V')+' peak; each diode has a threshold $V_0$ = '+R.f(V0,'V')+'. Towards what DC voltage does $v_s$ converge?', o:[
        [R.f(2*(Vm-V0),'V'),1,'The clamper ($C_1$, $D_1$) makes the intermediate node swing between −$V_0$ and 2$V_m − V_0$; the peak detector ($D_2$, $C_2$) keeps its peak minus one threshold: 2($V_m − V_0$).'],
        [R.f(2*Vm,'V'),0,'Ideal diodes: yet each diode costs one threshold.'],
        [R.f(Vm-V0,'V'),0,'This is a simple peak detector; the first stage adds the voltage of $C_1$.'],
        [R.f(2*Vm-V0,'V'),0,'This is the peak of the intermediate node; diode $D_2$ still costs one threshold.']] };
    }}),
  tpl({ id:'3-12', t:'E', c:1, l:[L('c3-sec-clamper','§ 3.5.4 The clamper (DC restorer)')],
    gen:function(R){
      var Vm = R.pick([2,3,5,8,10]), V0 = R.pick([0.6,0.7]);
      function iv(a,b){ return 'from '+R.f(a,'V')+' to '+R.f(b,'V'); }
      return { fig:S.clamper({ev:R.f(Vm,'V')}),
        q:'$v_e$ is a sinusoid of '+R.f(Vm,'V')+' peak; $V_0$ = '+R.f(V0,'V')+'. In steady state, between which values does $v_s$ vary?', o:[
        [iv(-V0,2*Vm-V0),1,'$C$ charges to $V_m − V_0$ on the first negative half-cycle and stays charged: $v_s = v_e + V_m − V_0$. The lower peak is clamped at −$V_0$; the waveform is preserved.'],
        [iv(-Vm,Vm),0,'This forgets the charge of the capacitor: it adds a DC level to the signal.'],
        [iv(0,2*Vm),0,'This is the result with an ideal diode; the conducting diode sets the bottom at −$V_0$, not at 0.'],
        [iv(V0,2*Vm+V0),0,'Sign error: the diode conducts when $v_s$ goes down to −$V_0$ (anode grounded).']] };
    }}),

  /* ---------- 3.5.5 Freewheeling ---------- */
  fixe({ id:'3-13', t:'E', c:1, l:[L('c3-sec-roue-libre','§ 3.5.5 Freewheeling diode')],
    fig:S.rouelibre({Ev:'12 V',rv:'10 Ω',Lv:'10 mH'}),
    q:'The coil of a relay ($L$, $r_L$) is driven by switch $K$. Without diode $D$, what would happen when $K$ opens?',
    o:[['The current would be cut in a very short time: $v_L = L$ d$i$/d$t$ would become huge (hundreds of volts), hence an arc or a breakdown.',1,'The diode, off in normal operation, gives the coil current a path when the switch opens: the voltage stays limited to about −$V_0$.'],
       ['Nothing: the current would vanish instantly, without consequence.',0,'An inductor does not tolerate having its current interrupted; it is d$i$/d$t$ that sets its voltage.'],
       ['The coil voltage would stay equal to $E$.',0,'Once $K$ is open, the source no longer imposes anything on the coil; only $L$ d$i$/d$t$ counts.'],
       ['The coil would discharge slowly into the source.',0,'The circuit is opened by $K$: without a diode, there is no path for this discharge.']] }),
  fixe({ id:'3-14', t:'A', c:1, l:[L('c3-sec-roue-libre','§ 3.5.5 Freewheeling diode')],
    fig:S.rouelibre({Ev:'12 V',rv:'10 Ω',Lv:'10 mH'}),
    q:'$E$ = 12 V, $r_L$ = 10 Ω, $L$ = 10 mH, $V_0$ = 0.7 V. After $K$ opens, how does the coil current evolve?',
    o:[['It starts from $I_0$ = $E/r_L$ = 1.2 A and decreases with the time constant τ = $L/r_L$ = 1 ms, reaching zero at about 2.9 ms.',1,'In the coil-diode loop, $v_L$ = −$V_0$ − $r_L i$: the current decreases towards −$V_0/r_L$ and stops at zero, because the diode turns off.'],
       ['It vanishes instantly when the switch opens.',0,'The current of an inductor cannot jump: that is the whole point of the diode.'],
       ['It decreases with τ = $r_L/L$ = 1000 s.',0,'Ratio inverted: the time constant of an $L$, $r$ circuit is $L/r$.'],
       ['It decreases with τ = $L r_L$ = 0.1 s.',0,'The product $L r$ does not have the dimension of a time; it is $L/r$.']] }),

  /* ---------- 3.5.6 Clippers ---------- */
  tpl({ id:'3-15', t:'E', c:1, l:[L('c3-sec-ecreteurs','§ 3.5.6 Clippers')],
    gen:function(R){
      var Vm = R.pick([5,8,10]), Vp = R.pick([1,2,3,4]), V0 = 0.7; if(Vp+V0 >= Vm) Vp = 1;
      return { fig:S.ecreteur({ev:R.f(Vm,'V'),Rv:'1 kΩ',Vpv:R.f(Vp,'V')}),
        q:'$v_e$ is a sinusoid of '+R.f(Vm,'V')+' peak; $V_p$ = '+R.f(Vp,'V')+', $V_0$ = 0.7 V; output unloaded. At what level is the top of $v_s$ clipped?', o:[
        [R.f(Vp+V0,'V'),1,'The diode conducts as soon as $v_e$ exceeds $V_p + V_0$ and then holds $v_s$ at that level; the excess is dropped across $R$.'],
        [R.f(Vp,'V'),0,'The threshold of the diode in series with $V_p$ was forgotten.'],
        [R.f(Vp-V0,'V'),0,'Sign error: the diode is in series with $V_p$, their voltages add up.'],
        [R.f(V0,'V'),0,'The source $V_p$, which shifts the clipping level, was forgotten.']] };
    }}),
  fixe({ id:'3-16', t:'A', c:1, l:[L('c3-sec-ecreteurs','§ 3.5.6 Clippers')],
    fig:S.ecreteur({ev:'',Rv:'1 kΩ',Vpv:'2 V'}),
    q:'Unloaded shunt clipper, $V_p$ = 2 V, $V_0$ = 0.7 V. At an instant when $v_e$ = 1.5 V, what is $v_s$?',
    o:[['1.5 V: the diode is off ($v_e − V_p$ < $V_0$), no current flows through $R$, and the output copies the input.',1,'A clipper is read instant by instant: it has no memory, the output depends only on the instantaneous value of $v_e$.'],
       ['2.7 V, the clipping level.',0,'This level is imposed only when the diode conducts, that is for $v_e$ > 2.7 V.'],
       ['0 V: the off diode cuts the signal.',0,'The diode is in parallel: when off, it plays no part, and the output follows the input.'],
       ['0.8 V, i.e. $v_e − V_0$.',0,'The diode is not in series with the output; that is the case of the rectifier, not of the shunt clipper.']] }),

  /* ---------- 3.5.7 Zener ---------- */
  fixe({ id:'3-17', t:'E', c:1, l:[L('c3-sec-zener','§ 3.5.7 Zener diode regulator')],
    fig:S.zener({Ev:'',Rv:'',Zv:'',Lv:''}),
    q:'The diode is in breakdown and $V_L$ ≃ $V_Z$. The input voltage $E$ increases a little. What happens?',
    o:[['The current in $R_S$, ($E − V_Z$)/$R_S$, increases; the load still takes $V_Z/R_L$, and the diode absorbs the surplus: $V_L$ does not move.',1,'$R_S$ takes the voltage difference, the diode the surplus current. The diode acts as the buffer, as long as $I_Z$ stays within its range.'],
       ['$V_L$ increases in proportion to $E$, as in a divider.',0,'That is the behaviour when the diode is off; in breakdown, it holds $V_L$ ≃ $V_Z$.'],
       ['The load current increases.',0,'The load still sees $V_Z$: its current $V_Z/R_L$ does not change.'],
       ['The diode current decreases.',0,'It is the opposite: the extra current of $R_S$ flows into the diode.']] }),
  tpl({ id:'3-18', t:'E', c:1, l:[L('c3-sec-zener','§ 3.5.7 The state of the diode')],
    gen:function(R){
      var E = R.pick([8,9,12,15,18]), rs = R.pick([100,220,470]), rl = R.pick([220,470,1000,2200]), VZ = R.pick([5.1,6.2]), V = E*rl/(rs+rl), on = V >= VZ;
      return { fig:S.zener({Ev:R.f(E,'V'),Rv:R.f(rs,'Ω'),Zv:R.f(VZ,'V'),Lv:R.f(rl,'Ω')}),
        q:'Ideal Zener diode with voltage $V_Z$ = '+R.f(VZ,'V')+'. What is the voltage $V_L$ across $R_L$?', o:[
        [R.f(on?VZ:V,'V'),1,'Without the diode, the output would be $E R_L$/($R_S + R_L$) = '+R.f(V,'V')+(on?' ≥ $V_Z$: the diode is in breakdown and holds $V_L$ = $V_Z$.':' < $V_Z$: the diode stays off, and $V_L$ is simply this divider.')],
        [R.f(on?V:VZ,'V'),0,on?'This is the voltage without the diode: it exceeds $V_Z$, so the diode goes into breakdown and limits it.':'A Zener regulates only if the voltage reaches $V_Z$: regulation was assumed without checking it.'],
        [R.f(E,'V'),0,'The current of $R_L$ flows through $R_S$: part of $E$ is dropped across $R_S$.'],
        [R.f(E-VZ,'V'),0,'This is the voltage across $R_S$ when the diode regulates, not that of the load.']] };
    }}),
  tpl({ id:'3-19', t:'A', c:1, l:[L('c3-sec-zener','§ 3.5.7 The two design constraints')],
    gen:function(R){
      for(var k=0;k<60;k++){
        var VZ = R.pick([5.1,6.2,9.1,10,12]), Emin = VZ + R.pick([4,5,6,8]), Emax = Emin + R.pick([2,3,5]), P = R.pick([0.5,1,1.3]), ILm = R.pick([10,20,30])*1e-3, IZm = 2e-3, IZM = P/VZ;
        var a = (Emax-VZ)/IZM, b = (Emin-VZ)/(ILm+IZm); if(a < 0.9*b) break; }
      function iv(x,y){ return R.f(x,'Ω')+' ≤ $R_S$ ≤ '+R.f(y,'Ω'); }
      return { fig:S.zener({Ev:'',Rv:'?',Zv:R.f(VZ,'V'),Lv:''}),
        q:'$E$ varies from '+R.f(Emin,'V')+' to '+R.f(Emax,'V')+'; $V_Z$ = '+R.f(VZ,'V')+', $P_ZM$ = '+R.f(P,'W')+', $I_Z,min$ = 2 mA; the load draws from 0 to '+R.f(ILm,'A')+'. In what range should $R_S$ be chosen?', o:[
        [iv(a,b),1,'Minimum current (low input, maximum load): $R_S$ ≤ ($E_min − V_Z$)/($I_L,max + I_Z,min$). Maximum power (high input, load disconnected): $R_S$ ≥ ($E_max − V_Z$)/$I_ZM$, with $I_ZM = P_ZM/V_Z$ = '+R.f(IZM,'A')+'.'],
        [iv(a,(Emin-VZ)/ILm),0,'$I_Z,min$ was forgotten: below this current, the diode is no longer in the knee and stops regulating.'],
        [iv((Emin-VZ)/IZM,(Emax-VZ)/(ILm+IZm)),0,'The worst cases are swapped: the diode current is lowest when the input is minimum, its power highest when the input is maximum.'],
        [iv(Emax/IZM,Emin/(ILm+IZm)),0,'$R_S$ does not receive $E$ but $E − V_Z$: the diode keeps $V_Z$ across it.']] };
    }}),

  /* ---------- 3.6 Case study: the LED ---------- */
  tpl({ id:'3-20', t:'E', c:1, l:[L('c3-sec-cas1','§ 3.6 An LED that transmits music')],
    gen:function(R){
      var IQ = R.pick([5,10,20])*1e-3, nVT = 0.05, E0 = 5, VQ = 1.9 + nVT*Math.log(IQ/0.01), r = (E0-VQ)/IQ, rd = nVT/IQ, es = R.pick([20,50,100])*1e-3;
      return { fig:S.boucle({load:'D',es:'e_s',esv:R.f(es,'V'),e:'E_0',ev:'5 V',R:'R',Rv:R.f(r,'Ω'),v:'v',i:'i',L:'LED'}),
        q:'The LED ($nV_T$ = 50 mV) is biased at $I_Q$ = '+R.f(IQ,'A')+', $V_Q$ = '+R.f(VQ,'V')+'. The signal $e_s$ has an amplitude of '+R.f(es,'V')+'. What is the amplitude $δi$ of the current variation?', o:[
        [R.f(es/(r+rd),'A'),1,'AC problem: with $E_0$ turned off, the LED becomes $r_d = nV_T/I_Q$ = '+R.f(rd,'Ω')+'; $δi = e_s$/($R + r_d$). $δi$ ≪ $I_Q$: the small signal is justified.'],
        [R.f(es/rd,'A'),0,'$R$, in series with the LED in the AC problem, was forgotten.'],
        [R.f(es/(r+VQ/IQ),'A'),0,'The static resistance $V_Q/I_Q$ = '+R.f(VQ/IQ,'Ω')+' was used instead of the dynamic resistance.'],
        [R.f((E0-VQ)/r,'A'),0,'This is the bias current $I_Q$, solution of the DC problem, not the variation due to the signal.']] };
    }}),
  fixe({ id:'3-21', t:'A', l:[L('c3-sec-couplage','§ 3.6.3 Challenge: isolating the input from the bias')],
    q:'The audio source has its own ground and its own DC level. How do you apply its signal to the biased LED without disturbing the bias?',
    o:[['Through a coupling capacitor: it blocks DC and passes the signal above $f_c$ = 1/(2π$R_eq C$). A transformer would also do the job, with galvanic isolation, over a limited frequency band.',1,'For each solution, the question is: what does it block, what does it pass, and at which frequencies?'],
       ['By connecting the source directly to the LED: the bias corrects the non-linearity.',0,'The bias does not “correct” anything: it places the signal where the LED behaves like a resistance. And the DC level of the source would shift it.'],
       ['Through a coupling resistor, which blocks DC.',0,'A resistor passes DC just as it passes AC.'],
       ['Through a diode in series, which passes only the signal.',0,'A diode rectifies: it would distort the signal instead of isolating it.']] }),

  /* ---------- 3.7 Graetz, precision, synchronous detection ---------- */
  fixe({ id:'3-22', t:'E', c:1, l:[L('c3-sec-graetz','§ 3.7.1 The Graetz bridge')],
    fig:S.graetz({ev:'10 V',Lv:''}),
    q:'$v_e$ = 10 sin $ωt$ (V), $V_0$ = 0.7 V per diode. During the positive half-cycle, which diodes conduct, and what is the peak of $v_s$?',
    o:[['$D_1$ and $D_4$; peak of 8.6 V.',1,'The current always flows through the load in the same direction, with two diodes in series in the path: $v_s = |v_e| − 2V_0$. On the negative half-cycle, $D_2$ and $D_3$ conduct.'],
       ['$D_1$ and $D_4$; peak of 9.3 V.',0,'Only one threshold counted: there are two diodes in series in the current path.'],
       ['$D_1$ and $D_2$; peak of 8.6 V.',0,'$D_1$ and $D_2$ have their cathodes on the same node: they do not form a path from the source to the load and back.'],
       ['All four diodes; peak of 10 V.',0,'If all four conducted, the source would be short-circuited. Two diodes conduct on each half-cycle.']] }),
  fixe({ id:'3-23', t:'E', c:1, l:[L('sec-3-7-2','§ 3.7.2 A question'),L('c3-sec-precision','§ 3.7.3')],
    fig:S.graetz({ev:'100 mV',Lv:''}),
    q:'A sensor delivers 100 mV peak. You want its rectified value $|v|$. What does this bridge of silicon diodes give, and what must be done?',
    o:[['Nothing comes out ($|v|$ < 2$V_0$ at all times); the effective threshold must be made very small, by placing the diode in the loop of an operational amplifier.',1,'This is the precision rectifier: the threshold is divided by the gain of the amplifier.'],
       ['A rectified signal of 100 mV peak.',0,'This is the ideal diode; with two 0.7 V thresholds in series, the bridge never conducts.'],
       ['Nothing comes out, but Schottky diodes solve the problem.',0,'A common misconception: two thresholds of 0.3 V still make 0.6 V, far more than 100 mV.'],
       ['A rectified signal of 100 mV − 1.4 V = −1.3 V.',0,'A negative output makes no sense: the diodes are off, and the output stays at zero.']] }),
  fixe({ id:'3-24', t:'E', c:1, l:[L('c3-sec-precision','§ 3.7.3 The precision rectifier')],
    fig:S.precision({ev:'',Lv:''}),
    q:'The op-amp has an open-loop gain $A$ = 10<sup>5</sup> and saturates at ±10 V; the diode has $V_0$ = 0.7 V. From what voltage $v_e$ does the diode conduct?',
    o:[['About 7 µV, i.e. $V_0/A$: the threshold is divided by the gain.',1,'With the loop closed through the diode, $v_s = v_e − (v_s + V_0)/A$ ≃ $v_e$; the diode conducts as soon as $A v_e$ reaches $V_0$.'],
       ['0.7 V, the threshold of the diode.',0,'That is the case without an amplifier. Here, the op-amp supplies the diode with the voltage it needs.'],
       ['1.4 V, like a Graetz bridge.',0,'There is only one diode, and its threshold is divided by the gain.'],
       ['100 µV, i.e. $V_sat/A$.',0,'This is the input difference that is enough to saturate the output, not the conduction threshold of the diode.']] }),
  fixe({ id:'3-25', t:'A', c:1, l:[L('c3-sec-precision','§ 3.7.3 The precision rectifier')],
    fig:S.precision({ev:'',Lv:''}),
    q:'In this precision rectifier, what happens when $v_e$ < 0?',
    o:[['The diode is off, $v_s$ = 0; the loop is open and the op-amp works as a comparator: its output heads towards −$V_sat$.',1,'Only for $v_e$ > 0, with the loop closed through the diode, does $u_+$ ≃ $u_−$ become true.'],
       ['$v_s$ = $v_e$, because $u_+$ = $u_−$ always holds.',0,'$u_+$ ≃ $u_−$ is not a rule: without feedback (diode off), the op-amp compares.'],
       ['$v_s$ = −$V_sat$.',0,'It is the op-amp output that saturates; the off diode isolates it from the load.'],
       ['The diode conducts in reverse.',0,'The op-amp output is negative: the diode is reverse-biased and off.']] }),
  fixe({ id:'3-26', t:'A', l:[L('c3-sec-synchrone','§ 3.7.4 Synchronous detection')],
    q:'A signal of a few microvolts at the known frequency $f_0$ is buried in noise ten times larger. Why does synchronous detection (multiplication by a reference at $f_0$, then an $RC$ low-pass filter) recover it?',
    o:[['The signal in phase with the reference becomes a DC component; the noise, uncorrelated with the reference, has a zero average. The filter keeps only a narrow band, Δ$f$ ≈ 1/(4$RC$).',1,'The non-linearity is bypassed by measuring an average rather than an instantaneous value.'],
       ['The precision rectifier is enough: it rectifies the signal without a threshold.',0,'It also rectifies the noise, which masks everything at this level.'],
       ['The multiplication amplifies the signal, but not the noise.',0,'It acts on both; it is the averaging that separates the correlated signal from the uncorrelated noise.'],
       ['The low-pass filter removes the noise, whatever the reference.',0,'Without multiplication by the reference, the signal at $f_0$ would be filtered out too.']] }),
  fixe({ id:'3-27', t:'A', l:[L('c3-sec-synchrone','§ 3.7.4 Synchronous detection')],
    q:'Synchronous detection with a square-wave reference: useful signal of amplitude $A$ = 10 µV, output filter $RC$ = 0.1 s. What are the DC output and the retained noise bandwidth?',
    o:[['≈ 6.4 µV (2$A$/π); Δ$f$ ≈ 2.5 Hz (1/(4$RC$)).',1,'Noise several kilohertz wide is reduced to a 2.5 Hz band.'],
       ['10 µV; Δ$f$ ≈ 2.5 Hz.',0,'The product with a square-wave reference gives the average value of a rectified sinusoid: 2$A$/π, not $A$.'],
       ['≈ 6.4 µV; Δ$f$ ≈ 1.6 Hz (1/(2π$RC$)).',0,'1/(2π$RC$) is the cut-off frequency; the equivalent noise bandwidth is 1/(4$RC$).'],
       ['0: the average of a sinusoid is zero.',0,'That is true of the noise and of the signal alone; after multiplication by a synchronous reference, the signal has a non-zero average.']] }),
  tpl({ id:'3-28', t:'A', l:[L('c3-sec-bruit','§ 3.7.5 Offset and common-mode rejection')],
    gen:function(R){
      var Vcm = R.pick([0.5,1,2.5,5]), dB = R.pick([60,80,100]), cm = Math.pow(10,dB/20);
      return { q:'A strain-gauge bridge delivers a small differential signal on a common mode $V_cm$ = '+R.f(Vcm,'V')+'. The amplifier has a CMRR of '+dB+' dB. What input-referred error does the common mode produce?', o:[
        [R.f(Vcm/cm,'V'),1,'Error = $V_cm$/CMRR, with CMRR = 10<sup>'+dB+'/20</sup> = '+nb(cm)+'. At these signal levels, the CMRR decides what can be measured.'],
        [R.f(Vcm/dB,'V'),0,'The number of decibels was used as a divisor: convert first, 10<sup>dB/20</sup>.'],
        [R.f(Vcm/Math.pow(10,dB/10),'V'),0,'For a voltage ratio, decibels are 20 log, not 10 log.'],
        ['0 V: a differential amplifier ignores the common mode.',0,'Ideally yes; in reality, it lets through a fraction 1/CMRR of it.']] };
    }}),
  fixe({ id:'3-29', t:'A', l:[L('c3-sec-bruit','§ 3.7.5 Offset and common-mode rejection')],
    q:'An op-amp has an offset voltage of 1 mV. Why is this acceptable for rectifying 100 mV, but not for a 10 µV signal?',
    o:[['The offset adds to the signal and becomes, after rectification, a DC error that cannot be told apart from the result: 1 % of 100 mV, but a hundred times 10 µV.',1,'Choosing an op-amp is no longer just about gain and bandwidth: offset and CMRR decide what can be measured.'],
       ['The offset is filtered out by the rectifier.',0,'On the contrary, it is a DC error that nothing distinguishes from the result.'],
       ['The offset matters only for large signals.',0,'It is the opposite: its relative weight grows as the signal decreases.'],
       ['A 1 mV offset does not exist on a real op-amp.',0,'It is a common order of magnitude for a general-purpose op-amp.']] })
  ];

  EA1.banque(3, {
    titre:'The diode',
    idee:'The diode follows an exponential law, a steep one (about 60 mV per decade of current): the “0.7 V threshold” is a convenience, not a constant. You choose the simplest model that answers the question (ideal, with threshold, with threshold and resistance, small signal), then you assume a state, calculate, and check. Seven applications follow, from the rectifier to the Zener regulator. The bias places the signal where the diode behaves like <span class="qf"><i>r</i><sub>d</sub></span>. Below the threshold, the diode goes into the loop of an op-amp; buried in noise, you move on to synchronous detection.',
    minutes:25, tirage:10, items:items });
})();
