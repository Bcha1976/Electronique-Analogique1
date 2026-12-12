/* EA1 question bank, chapter 4 (English): The bipolar transistor.
 * Translation of assets/bank/ch4.js: same ids, same values, same figures. Format: see assets/eval.js.
 * Course example: V_CC = 12 V, R_1 = 47 kΩ, R_2 = 10 kΩ, R_C = 2.2 kΩ, R_E = 1 kΩ, β = 100, V_A = 100 V
 * → I_C = 1.29 mA, V_CE = 7.9 V, g_m = 49.8 mS, r_π = 2.0 kΩ, r_o ≈ 78 kΩ. V_T = 25.85 mV. */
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
  function L(h, s){ return { h:'ch4.html#'+h, s:s }; }
  function nb(x){ var v = +(+x).toPrecision(3), a = Math.abs(v), e = Math.floor(a), d = String(+(a-e).toFixed(6)).slice(2);
    var s = String(e).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d.slice(0, Math.max(0, 3 - String(e).replace(/^0$/,'').length)) : '');
    return (v < 0 ? '−' : '') + s.replace(/\.$/, ''); }
  var VT = 0.02585;

  var items = [

  /* ---------- 4.1 Overview ---------- */
  fixe({ id:'4-01', t:'E', l:[L('sec-4-1-1','§ 4.1.1 Two functions, one common idea')],
    q:'An audio amplifier receives 1 mW from a player and delivers 1 W to the loudspeaker. Where does the output power come from?',
    o:[['From the power supply: the transistor uses the small signal to modulate the power that the supply provides to it, through its bias circuit.',1,'The transistor copies the shape of the weak signal; it does not make power and does not convert the power of the input.'],
       ['From the transistor, which creates power.',0,'A common misconception: nothing creates power. The power balance closes through the supply.'],
       ['From the input, which the transistor transforms like a transformer.',0,'A transformer delivers at the secondary what it takes at the primary; the transistor takes almost nothing at its input.'],
       ['From the loudspeaker, which sends energy back.',0,'The loudspeaker receives the power; it does not supply it.']] }),
  fixe({ id:'4-02', t:'A', l:[L('sec-4-1-2','§ 4.1.2 Two families: bipolar and field effect')],
    q:'Why was the MOS transistor a revolution for digital electronics, while the bipolar transistor remains widely used for amplification?',
    o:[['The MOS is controlled by an electric field that draws practically no current, ideal for switching; the bipolar draws a base current, but a small input voltage controls a large current.',1,'The property of the MOS is inherent to the device. For the bipolar, an input that “swallows” current is a drawback in TTL logic and an asset at radio frequency.'],
       ['The MOS amplifies more than the bipolar.',0,'That is not the reason given: what matters in digital is control without current.'],
       ['The bipolar cannot switch.',0,'It switches very well (cut-off, saturation); its control simply draws a current.'],
       ['The MOS has only two terminals.',0,'It has three (gate, drain, source), like every transistor.']] }),
  fixe({ id:'4-03', t:'A', l:[L('sec-4-1-3','§ 4.1.3 The generic transistor')],
    q:'What mental model does the course propose for all transistors?',
    o:[['A resistance between two terminals, controlled by a signal applied to the third: very high at cut-off, low when conducting, varying with the signal when amplifying.',1,'Cut-off and conduction are used for switching; amplification uses an average value set by the bias.'],
       ['A transformer whose ratio is set by the base.',0,'The transistor does not transfer power from the input to the output.'],
       ['Two back-to-back diodes, with no other property.',0,'Two separate diodes produce no transistor effect: the control of one current by the other junction is missing.'],
       ['A voltage source controlled by the output current.',0,'It is the input that controls the output, not the other way round.']] }),

  /* ---------- 4.2 Characteristics ---------- */
  tpl({ id:'4-04', t:'E', l:[L('sec-4-2-1','§ 4.2.1 Identifying the terminals, and relations')],
    gen:function(R){
      var b = R.pick([50,100,150,200,300]), IB = R.pick([10,20,25,40])*1e-6, IE = (b+1)*IB, a = b/(b+1);
      return { q:'An npn in the active region has $β$ = '+b+' and a base current $I_B$ = '+R.f(IB,'A')+'. What are $I_E$ and $α = I_C/I_E$?', o:[
        ['$I_E$ = '+R.f(IE,'A')+'; $α$ = '+nb(a),1,'$I_C = βI_B$, $I_E = (β + 1)I_B$ and $α = β/(β + 1)$: almost all the emitter current reaches the collector.'],
        ['$I_E$ = '+R.f(b*IB,'A')+'; $α$ = '+nb(a),0,'That is $I_C$: the emitter also receives the base current, $I_E = I_C + I_B$.'],
        ['$I_E$ = '+R.f(IE,'A')+'; $α$ = '+nb(1/a),0,'Ratio inverted: $α$ = $I_C/I_E$ is slightly less than 1.'],
        ['$I_E$ = '+R.f(IE,'A')+'; $α$ = '+nb(1/b),0,'1/$β$ is the ratio $I_B/I_C$, not $α$.']] };
    }}),
  fixe({ id:'4-05', t:'E', l:[L('sec-4-2-1','§ 4.2.1 Beware: β is not a constant')],
    q:'A transistor datasheet gives $β$ “from 100 to 300”. How should this be taken into account in a circuit?',
    o:[['Design the circuit to work whatever $β$: it varies with current, temperature, and from one device to another (a factor of 2 or 3 is nothing unusual).',1,'That is what bias circuits are about: setting $I_C$ and $V_CE$ without depending on $β$.'],
       ['Take $β$ = 200, the average value, and compute with it.',0,'A common misconception: “$β$ is a constant”. A circuit designed for one value of $β$ may be saturated with another device.'],
       ['Measure the $β$ of each transistor and adjust the resistors.',0,'Impossible in production, and $β$ still changes with temperature.'],
       ['Ignore $β$: it never comes into play.',0,'It comes into the base current, and into $I_C$ if the circuit is poorly biased.']] }),
  fixe({ id:'4-06', t:'A', l:[L('sec-4-2-3','§ 4.2.3 The four-quadrant graph')],
    q:'The four-quadrant graph of an npn in common emitter gathers three characteristics. Which ones?',
    o:[['The input $v_BE$($i_B$), an exponential; the transfer $i_C = βi_B$, a straight line through the origin; the output $i_C$($v_CE$), a family of curves, one per value of $i_B$.',1,'We follow a signal from $v_BE$ to $i_B$, then to $i_C$, then, with the load line, to $v_CE$. The fourth quadrant is little used.'],
       ['Three straight lines: the transistor is linear in every quadrant.',0,'The input characteristic is that of a diode, exponential.'],
       ['Three exponentials.',0,'The transfer $i_C = βi_B$ is a straight line, and the output a family of almost flat plateaus.'],
       ['A single curve $i_C$($v_CE$), valid for every $i_B$.',0,'The output depends on $i_B$: it is a family of curves.']] }),
  fixe({ id:'4-07', t:'E', l:[L('sec-4-2-4','§ 4.2.4 How the characteristics are understood')],
    q:'Why are the output characteristics $i_C$($v_CE$) of an npn in the active region almost flat?',
    o:[['Because the base-collector junction is reverse-biased: like the reverse current of a diode, its current hardly depends on the voltage, but its level is controlled by $v_BE$.',1,'The bipolar is an input diode that controls an output current source. The knee near $v_CE$ ≈ 0 marks the end of the reverse bias.'],
       ['Because the collector resistor limits the current.',0,'The output characteristics are those of the transistor alone, without $R_C$; the resistor gives the load line.'],
       ['Because the transistor is saturated.',0,'In saturation we are, on the contrary, in the knee, near $v_CE$ ≈ 0.2 V.'],
       ['Because $β$ decreases when $v_CE$ increases.',0,'The current even increases slightly with $v_CE$: that is the Early effect.']] }),
  tpl({ id:'4-08', t:'E', l:[L('c4-sec-early','§ 4.2.5 The Early effect')],
    gen:function(R){
      var VA = R.pick([50,100,150,200]), IC = R.pick([0.5,1,2,5])*1e-3, b = 100;
      return { q:'An npn ($β$ = 100, Early voltage $V_A$ = '+R.f(VA,'V')+') is biased at $I_C$ = '+R.f(IC,'A')+'. What is its output resistance $r_o$?', o:[
        [R.f(VA/IC,'Ω'),1,'$r_o = V_A/I_C$: the slightly tilted output characteristics meet at $v_CE$ = −$V_A$. Large but finite, it limits the quality of a current source and the gain of a stage.'],
        [R.f(b*VT/IC,'Ω'),0,'That is $r_π = β/g_m$, the input resistance seen from the base, not the output resistance.'],
        [R.f(VT/IC,'Ω'),0,'That is $1/g_m$ (≈ $r_e$), linked to $V_T$, not to the Early effect.'],
        [R.f(VA*IC,'Ω'),0,'The product $V_A I_C$ is a power, not a resistance: $r_o = V_A/I_C$.']] };
    }}),

  /* ---------- 4.3–4.4 Generic circuit, switching ---------- */
  tpl({ id:'4-09', t:'E', c:1, l:[L('c4-sec-generique','§ 4.3 The generic circuit'),L('c4-sec-commutation','§ 4.4 The states of the transistor')],
    gen:function(R){
      var VCC = R.pick([10,12]), rc = R.pick([1000,1250,2200]), rb = R.pick([47000,50000,100000]), b = R.pick([100,150]), VBB = R.pick([1,1.5,2,3,4,5]);
      var IB = (VBB-0.7)/rb, IC = b*IB, VCE = VCC-rc*IC, sat = VCE < 0.2, ICs = (VCC-0.2)/rc;
      function st(ic,vce,s){ return '$I_C$ = '+R.f(ic,'A')+', $V_CE$ = '+R.f(vce,'V')+': '+s; }
      var good = sat ? st(ICs,0.2,'saturated') : st(IC,VCE,'active region');
      var o2 = sat ? [st(IC,VCE,'active region'),0,'That is the “active” assumption kept without checking: $V_CE$ < $V_CE,sat$ shows that the circuit cannot supply $βI_B$.']
                   : [st(ICs,0.2,'saturated'),0,'The transistor is saturated only if $βI_B$ exceeds what the circuit can supply, ($V_CC$ − 0.2 V)/$R_C$; that is not the case here.'];
      var IC3 = b*VBB/rb, VCE3 = VCC-rc*IC3;
      return { fig:S.generique({VBBv:R.f(VBB,'V'),RBv:R.f(rb,'Ω'),RCv:R.f(rc,'Ω'),VCCv:R.f(VCC,'V'),vce:1}),
        q:'npn with $β$ = '+b+', $V_BE$ ≈ 0.7 V when conducting, $V_CE,sat$ ≈ 0.2 V. What are $I_C$ and $V_CE$, and in which state is the transistor?', o:[
        [good,1,'Assume the active region: $I_B$ = ($V_BB$ − 0.7)/$R_B$ = '+R.f(IB,'A')+', $βI_B$ = '+R.f(IC,'A')+', $V_CE$ = $V_CC − R_C βI_B$ = '+R.f(VCE,'V')+(sat?' < 0.2 V: assumption rejected, the transistor is saturated and $I_C$ = ($V_CC$ − 0.2)/$R_C$.':' > 0.2 V: assumption confirmed.')],
        o2,
        [VCE3 > 0.2 ? st(IC3,VCE3,'active region') : st(ICs,0.2,'saturated')+' (with $I_B$ = $V_BB/R_B$)',0,'$V_BE$ was forgotten: the base-emitter junction takes about 0.7 V of $V_BB$.'],
        [st(IB,VCC-rc*IB,'active region'),0,'$I_B$ was taken for $I_C$: the gain $β$ is missing.']] };
    }}),
  fixe({ id:'4-10', t:'A', c:1, l:[L('sec-4-3-0-4','§ 4.3 The transfer curve')],
    fig:S.generique({VBBv:'',RBv:'50 kΩ',RCv:'1.25 kΩ',VCCv:'10 V'}),
    q:'$β$ = 100. We plot $V_CE$ against $V_BB$: two plateaus and a steep region between them. What is the slope of the active region?',
    o:[['About −2.5, that is −$βR_C/R_B$: $R_B$ converts the change in $V_BB$ into base current, $β$ multiplies it, $R_C$ converts it back into voltage.',1,'On the plateaus, the transistor switches (logic inverter); on the slope, it amplifies (inverting amplifier). It all depends on the bias.'],
       ['About −230, that is −$g_m R_C$.',0,'That would be the slope if $v_BE$ were imposed directly; here $R_B$ “dilutes” the control.'],
       ['−100, that is −$β$.',0,'$β$ is a current gain; the voltage gain also depends on $R_C$ and $R_B$.'],
       ['About −0.025, that is −$R_C/R_B$.',0,'$β$ is missing, and it multiplies the change in base current.']] }),
  tpl({ id:'4-11', t:'E', c:1, l:[L('c4-sec-commutation','§ 4.4 Switching: overdrive')],
    gen:function(R){
      var rl = R.pick([100,200,400]), bm = R.pick([50,80,100]), ks = 2, ICs = (12-0.2)/rl, IB = ks*ICs/bm;
      return { fig:S.generique({VBBv:'5 V',RBv:'?',RCv:R.f(rl,'Ω'),VCCv:'12 V'}),
        q:'The transistor drives a load $R_C$ = '+R.f(rl,'Ω')+' from 12 V, controlled by a 5 V logic output. Datasheet: $β_min$ = '+bm+'. With an overdrive factor $k_s$ = 2, what resistor $R_B$ is needed?', o:[
        [R.f((5-0.7)/IB,'Ω'),1,'$I_C,sat$ = (12 − 0.2)/$R_C$ = '+R.f(ICs,'A')+'; $I_B$ = $k_s I_C,sat/β_min$ = '+R.f(IB,'A')+'; $R_B$ = (5 − 0.7)/$I_B$. We take the standard value just below.'],
        [R.f((5-0.7)/(IB/2),'Ω'),0,'Without overdrive: saturation is no longer guaranteed for the transistor with the lowest $β$.'],
        [R.f(5/IB,'Ω'),0,'The 0.7 V of the base-emitter junction was forgotten.'],
        [R.f((5-0.7)/ICs,'Ω'),0,'The collector current was used, as if the base had to supply it: $β$ divides the control current.']] };
    }}),
  fixe({ id:'4-12', t:'E', l:[L('c4-sec-commutation','§ 4.4 Switching'),L('c4-sec-generique','§ 4.3')],
    q:'What is the difference between making a transistor switch and making it amplify?',
    o:[['To switch, only the two ends of the load line are used (cut-off, saturation); to amplify, $Q$ is placed in the active region, with a margin on both sides.',1,'The same circuit is a switch or an amplifier depending on where it is biased.'],
       ['Two different transistors are needed: one can switch, the other amplify.',0,'It is the same device; only the bias changes.'],
       ['To amplify, it is saturated; to switch, it is left in the active region.',0,'It is the other way round: a saturated transistor no longer amplifies.'],
       ['None: in both cases, $Q$ is in the middle of the load line.',0,'In the middle, the transistor neither blocks nor conducts fully: it does not switch.']] }),
  tpl({ id:'4-13', t:'A', c:1, l:[L('c4-sec-commutation','§ 4.4 The operating limits')],
    gen:function(R){
      var V = R.pick([12,15,24,30]), rc = R.pick([100,220,470]);
      return { fig:S.generique({VBBv:'',RBv:'',RCv:R.f(rc,'Ω'),VCCv:R.f(V,'V')}),
        q:'The operating point can lie anywhere on the load line. Where is the power dissipated in the transistor, $P ≈ V_CE I_C$, at its maximum, and how much is it?', o:[
        ['At $V_CE = V_CC$/2: '+R.f(V*V/(4*rc),'W'),1,'$P = v_CE$($V_CC − v_CE$)/$R_C$ is maximum in the middle: $P_max = V_CC²$/(4$R_C$). The whole line travelled must stay inside the safe operating area.'],
        ['At saturation, where the current is maximum: '+R.f(V*V/rc,'W'),0,'The current is maximum, but $V_CE$ ≈ 0.2 V: dissipation is low there. $V_CC²/R_C$ is the power the supply would deliver into $R_C$ alone.'],
        ['At cut-off, where the voltage is maximum: '+R.f(V*V/rc,'W'),0,'At cut-off, the transistor does not conduct: $P$ ≈ 0.'],
        ['At $V_CE = V_CC$/2: '+R.f(V*V/(2*rc),'W'),0,'Factor 2: in the middle, $V_CE = V_CC$/2 and $I_C = V_CC$/(2$R_C$), hence $V_CC²$/(4$R_C$).']] };
    }}),

  /* ---------- 4.5 Small signal ---------- */
  tpl({ id:'4-14', t:'E', l:[L('sec-4-5-3','§ 4.5.3 Extracting the parameters'),L('sec-4-5-4','§ 4.5.4 The hybrid-π model')],
    gen:function(R){
      var IC = R.pick([0.5,1,1.29,2,4.8])*1e-3, b = R.pick([100,150,200]), gm = IC/VT;
      function pr(g,r){ return '$g_m$ = '+R.f(g,'S')+'; $r_π$ = '+R.f(r,'Ω'); }
      return { fig:S.pi({}),
        q:'An npn ($β$ = '+b+', $V_T$ = 25.85 mV) is biased at $I_C$ = '+R.f(IC,'A')+'. What are the parameters $g_m$ and $r_π$ of its hybrid-π model?', o:[
        [pr(gm,b/gm),1,'$g_m = I_C/V_T$ (a transconductance) and $r_π = β/g_m = βV_T/I_C$. The model depends only on $I_C$, $β$ and $V_A$.'],
        [pr(gm,1/gm),0,'1/$g_m$ ≈ $r_e$ is the resistance seen from the emitter; seen from the base, it is multiplied by $β$.'],
        [pr(IC/0.7,b*0.7/IC),0,'$V_BE$ ≈ 0.7 V was taken instead of $V_T$: the slope of the exponential depends on the thermal voltage.'],
        [pr(gm,0.7*b/IC),0,'$r_π$ was computed as $V_BE/I_B$: that is the static resistance, not the slope at $Q$.']] };
    }}),
  fixe({ id:'4-15', t:'E', l:[L('sec-4-5-1','§ 4.5.1 Why biasing is necessary'),L('sec-4-5-3','§ 4.5.3')],
    q:'Why must the signal voltage $v_be$ across the base-emitter junction stay of the order of a few millivolts?',
    o:[['Because the characteristic is exponential: the second harmonic is about <span class="qf"><i>v̂</i><sub>be</sub></span>/(4$V_T$), that is 1 % for 1 mV and 5 % for 5 mV.',1,'This is the voltage across the junction, not that of the source: a large $R_B$ allows a source of several hundred millivolts.'],
       ['So as not to destroy the transistor.',0,'A few tens of millivolts destroy nothing; they distort the signal.'],
       ['Because the source cannot supply more.',0,'The limit comes from the transistor, not from the source.'],
       ['So as not to exceed the 0.7 V of the bias.',0,'The limit is much smaller than 0.7 V: it compares with $V_T$ ≈ 26 mV.']] }),
  fixe({ id:'4-16', t:'A', l:[L('c4-sec-algorithme','§ 4.5.6 The extraction algorithm')],
    q:'The product $g_m r_o$ equals $V_A/V_T$ (≈ 3,900 for $V_A$ = 100 V). What does it represent?',
    o:[['The maximum voltage gain a single transistor can give, whatever the circuit; it does not depend on the bias current.',1,'$g_m$ grows as $I_C$, $r_o$ falls as 1/$I_C$: the product stays constant.'],
       ['The current gain $β$.',0,'$β = g_m r_π$, with the input resistance, not the output resistance.'],
       ['A gain that increases with $I_C$.',0,'The two dependences on $I_C$ cancel exactly.'],
       ['The output resistance of the transistor.',0,'That is $r_o$ alone; the product $g_m r_o$ is dimensionless.']] }),

  /* ---------- 4.6 Biasing ---------- */
  fixe({ id:'4-17', t:'E', l:[L('c4-sec-classes','§ 4.6.1 Amplifier classes')],
    q:'Class A, AB, B, C: how do these classes differ?',
    o:[['By the position of $Q$: in the middle of the active region (A, conduction over 360°), just above cut-off (AB, between 180° and 360°), at cut-off (B, 180°), below cut-off (C, less than 180°).',1,'Linearity is traded for efficiency. Outside class A, the signal is no longer small: the small-signal model no longer applies.'],
       ['By the value of $β$ of the transistor.',0,'The class depends on the chosen operating point, not on the device.'],
       ['By the number of transistors: one in A, two in B, three in C.',0,'The push-pull combines two transistors in class B, but the class is defined by the position of $Q$.'],
       ['By the frequency of the amplified signal.',0,'Class C is often used at radio frequency, but it is defined by the conduction angle.']] }),
  tpl({ id:'4-18', t:'E', c:1, l:[L('sec-4-6-3','§ 4.6.3 Fixed bias')],
    gen:function(R){
      var rb = R.pick([470e3,560e3,680e3]), rc = 2200, V = 12, IB = (V-0.7)/rb;
      function pr(a,b){ return '$β$ = 50: '+R.f(a,'A')+'; $β$ = 150: '+R.f(b,'A'); }
      return { fig:S.polar({type:'fixe',VCCv:'12 V',R1v:R.f(rb,'Ω'),RCv:'2.2 kΩ',vce:1}),
        q:'Two transistors of the same part number are fitted in turn, one with $β$ = 50, the other with $β$ = 150. What is $I_C$ in each case?', o:[
        [pr(50*IB,150*IB),1,'$I_B$ = ($V_CC$ − 0.7)/$R_B$ = '+R.f(IB,'A')+' does not depend on $β$, so $I_C = βI_B$ varies exactly as $β$. Good for switching, this bias does not suit amplification.'],
        [pr(100*IB,100*IB),0,'Misconception: “$β$ does not matter”. Here $I_C$ is directly proportional to $β$.'],
        [pr(50*V/rb,150*V/rb),0,'$V_BE$ ≈ 0.7 V was forgotten in the input loop.'],
        [pr((V-0.7)/rc,(V-0.7)/rc),0,'$R_C$ does not set the current in the active region: the base controls, and $R_C$ only sets $V_CE$.']] };
    }}),
  fixe({ id:'4-19', t:'E', c:1, l:[L('sec-4-6-3','§ 4.6.3 Fixed bias'),L('sec-4-6-7','§ 4.6.7 Comparison')],
    fig:S.polar({type:'fixe',VCCv:'12 V',R1v:'240 kΩ',RCv:'2.2 kΩ',vce:1}),
    q:'With $β$ = 50, this circuit gives $I_C$ = 2.4 mA and $V_CE$ = 6.8 V; with $β$ = 100, $V_CE$ = 1.6 V; with $β$ = 150, the transistor saturates. Is it suitable for amplification?',
    o:[['No: its sensitivity to $β$ is 1 ($I_C$ varies as $β$). Changing the transistor sweeps the whole active region.',1,'Misconception: “fixed bias is enough to amplify”. It suits switching, where we only want cut-off or saturation.'],
       ['Yes: with $β$ = 50, the point is in the middle of the load line.',0,'With another device, it no longer is: we do not choose the $β$ of the transistor fitted.'],
       ['Yes, provided $R_C$ is bypassed.',0,'Bypassing $R_C$ makes no sense for the bias, and does not reduce the dependence on $β$.'],
       ['No, because $R_B$ is too small.',0,'A larger $R_B$ reduces $I_C$, but its dependence on $β$ remains total.']] }),
  tpl({ id:'4-20', t:'E', c:1, l:[L('c4-sec-pont','§ 4.6.5 The voltage divider with <i>R</i><sub>E</sub>')],
    gen:function(R){
      var r1 = R.pick([33e3,39e3,47e3]), r2 = R.pick([4.7e3,6.8e3,10e3]), re = R.pick([1000,1200,1500]), rc = R.pick([1500,2200]), V = 12;
      var VB = V*r2/(r1+r2), IE = (VB-0.7)/re, VCE = V-IE*(rc+re), VB2 = V*r1/(r1+r2);
      function pr(i,v){ return '$I_C$ ≈ '+R.f(i,'A')+'; $V_CE$ ≈ '+R.f(v,'V'); }
      return { fig:S.polar({type:'pont',VCCv:'12 V',R1v:R.f(r1,'Ω'),R2v:R.f(r2,'Ω'),RCv:R.f(rc,'Ω'),REv:R.f(re,'Ω'),vce:1}),
        q:'$β$ = 100, and $βR_E$ ≥ 10 $R_2$: the divider sets the base voltage. With the approximate method, what are $I_C$ and $V_CE$?', o:[
        [pr(IE,VCE),1,'$V_B$ ≃ $V_CC R_2$/($R_1 + R_2$) = '+R.f(VB,'V')+', $V_E = V_B$ − 0.7 V, $I_C ≃ I_E = V_E/R_E$, then $V_CE = V_CC − I_C$($R_C + R_E$). $β$ does not appear.'],
        [pr(VB/re,V-VB/re*(rc+re)),0,'The 0.7 V of the base-emitter junction was forgotten: the emitter is 0.7 V below the base.'],
        [pr(IE,V-IE*rc),0,'$V_CE$ forgets the drop across $R_E$: the current flows through $R_C$, the transistor and $R_E$.'],
        [pr((VB2-0.7)/re,V-(VB2-0.7)/re*(rc+re)),0,'Divider inverted: the base is across $R_2$, so $V_B = V_CC R_2$/($R_1 + R_2$).']] };
    }}),
  fixe({ id:'4-21', t:'E', c:1, l:[L('c4-sec-re','§ 4.6.4 The emitter resistor and negative feedback'),L('c4-sec-pont','§ 4.6.5')],
    fig:S.polar({type:'pont',VCCv:'12 V',R1v:'47 kΩ',R2v:'10 kΩ',RCv:'2.2 kΩ',REv:'1 kΩ'}),
    q:'Why is the current $I_C$ of this circuit almost insensitive to $β$ (10 % on $β$ gives only about 1 % on $I_C$)?',
    o:[['Seen from the base, $R_E$ appears multiplied by ($β$ + 1), large compared with $R_1 ∥ R_2$; and $R_E$ provides negative feedback: if $I_C$ rises, $V_E$ rises, $V_BE$ falls and opposes the rise.',1,'The resistance driving the base (the divider) must be reduced and ($β$ + 1)$R_E$ increased: that is what this circuit does.'],
       ['Because $R_C$ limits the current.',0,'$R_C$ sets $V_CE$, not $I_C$, as long as the transistor is active.'],
       ['Because the voltage divider sets $I_C$ directly.',0,'The divider sets a base voltage; it is $R_E$ that converts $V_E$ into a current.'],
       ['Because $R_E$ increases the gain of the transistor.',0,'Negative feedback reduces the signal gain if $R_E$ is not bypassed.']] }),
  tpl({ id:'4-22', t:'A', c:1, l:[L('sec-4-6-7','§ 4.6.7 Thermal drift')],
    gen:function(R){
      var re = R.pick([470,680,1000]), dT = R.pick([25,40,50]), dI = 2e-3*dT/re;
      return { fig:S.polar({type:'pont',VCCv:'12 V',R1v:'',R2v:'',RCv:'',REv:R.f(re,'Ω')}),
        q:'$V_BE$ falls by about 2 mV per degree. The transistor warms up by '+dT+' °C; the base voltage is set by the divider. By how much does $I_C$ increase?', o:[
        [R.f(dI,'A'),1,'Δ$V_BE$ = −2 mV × '+dT+' = '+R.f(-2e-3*dT,'V')+'; with $R_E$, Δ$I_E$ ≈ −Δ$V_BE/R_E$. Without $R_E$, the same drift would multiply the current: that is the thermal runaway $R_E$ prevents.'],
        [R.f(2e-3/re,'A'),0,'That is the change for a single degree.'],
        [R.f(100*dI,'A'),0,'It was multiplied by $β$: the change in $V_BE$ acts on the voltage across $R_E$, hence directly on $I_E$.'],
        ['0 A: the divider sets the base, nothing changes.',0,'The divider sets $V_B$, but $V_E = V_B − V_BE$ rises when $V_BE$ falls.']] };
    }}),

  /* ---------- 4.7 Current source, mirror ---------- */
  tpl({ id:'4-23', t:'E', c:1, l:[L('c4-sec-zener','§ 4.7 A current source with a Zener diode')],
    gen:function(R){
      var VZ = R.pick([3.3,4.7,5.1,6.2]), re = R.pick([470,680,910,1000]), rl = R.pick([470,1000]), V = 15, I = (VZ-0.7)/re;
      return { fig:S.polar({type:'zener',VCCv:'15 V',R1v:'2 kΩ',Zv:R.f(VZ,'V'),RCv:R.f(rl,'Ω'),REv:R.f(re,'Ω')}),
        q:'$V_Z$ = '+R.f(VZ,'V')+', $V_BE$ ≈ 0.7 V. What current flows through the load $R_L$, as long as the transistor stays in the active region?', o:[
        [R.f(I,'A'),1,'The emitter follows the base to within $V_BE$: $V_E = V_Z$ − 0.7 V, and $I ≈ (V_Z − V_BE)/R_E$. It depends neither on $R_L$, nor on $V_CC$, nor on $β$: it is a current source.'],
        [R.f(VZ/re,'A'),0,'$V_BE$ was forgotten: the emitter is 0.7 V below the base.'],
        [R.f((V-VZ)/2000,'A'),0,'That is the current of the Zener branch ($R_Z$), which does not flow through the load.'],
        [R.f(V/(rl+re),'A'),0,'That would be true if the transistor were a wire; it imposes its current whatever $R_L$.']] };
    }}),
  fixe({ id:'4-24', t:'A', c:1, l:[L('sec-4-7-1','§ 4.7.1 The principle')],
    fig:S.polar({type:'zener',VCCv:'15 V',R1v:'2 kΩ',Zv:'5.1 V',RCv:'',REv:'910 Ω'}),
    q:'With these values, the source gives $I_C$ ≈ 4.8 mA ($V_E$ = 4.4 V). Up to what value of $R_L$ does it work ($V_CE,sat$ ≈ 0.2 V)?',
    o:[['About 2.2 kΩ: ($V_CC − V_E − V_CE,sat$)/$I_C$. Beyond that, the transistor saturates and the current is no longer imposed.',1,'A real current source has an output voltage range; the transistor must stay in the active region.'],
       ['About 3.1 kΩ, that is $V_CC/I_C$.',0,'The load does not have the whole voltage $V_CC$: $V_E$ and the minimum voltage of the transistor must be subtracted.'],
       ['No limit: the current does not depend on the load.',0,'Only as long as the transistor is active; too large a load saturates it.'],
       ['910 Ω, the value of $R_E$.',0,'$R_E$ sets the current, not the maximum load.']] }),
  fixe({ id:'4-25', t:'E', c:1, l:[L('sec-4-7-4','§ 4.7.4 The current mirror')],
    fig:S.miroir({Rv:'10 kΩ'}),
    q:'$V_CC$ = 12 V, $R$ = 10 kΩ, two identical transistors with large $β$. What current $I_o$ does the mirror supply to the load?',
    o:[['About 1.13 mA: $Q_1$, connected as a diode, sets $I_ref$ = ($V_CC − V_BE$)/$R$; $Q_2$, which has the same $V_BE$, copies this current.',1,'Two neighbouring, identical transistors share $V_BE$, hence the same collector current. Widely used in integrated circuits.'],
       ['1.2 mA, that is $V_CC/R$.',0,'The voltage $V_BE$ of the diode-connected $Q_1$ was forgotten.'],
       ['113 mA, that is $β I_ref$.',0,'$Q_2$ does not multiply $I_ref$ by $β$: its base is driven by a voltage, like that of $Q_1$.'],
       ['11.3 µA, that is $I_ref/β$.',0,'That is the order of magnitude of the base current, not of the collector current of $Q_2$.']] }),

  /* ---------- 4.8 Cascode ---------- */
  fixe({ id:'4-26', t:'A', l:[L('c4-sec-cascode','§ 4.8 The cascode')],
    q:'For a current source ($r_o$ = 20 kΩ, $β$ = 100), a second transistor whose base is held fixed is stacked on the transistor (cascode). What is gained, and what is paid?',
    o:[['An output resistance of about ($β$ + 1)$r_o$ ≈ 2 MΩ, reached with about one volt across the first transistor; the price is about 1 V of output swing.',1,'The second transistor fixes $v_CE$ of the first: its Early effect disappears. Swing is traded for output resistance.'],
       ['A current gain of $β²$, at no cost.',0,'The cascode is not about current gain; and it costs voltage.'],
       ['An infinite output resistance.',0,'It is capped at ($β$ + 1)$r_o$: the change in $v_BE$ is limited by the base current.'],
       ['An output resistance divided by $β$.',0,'It is the opposite: it is multiplied.']] }),

  /* ---------- Points to watch ---------- */
  fixe({ id:'4-27', t:'A', l:[L('c4-sec-generique','§ 4.3 The active-region discipline')],
    q:'In the MOSFET literature, an amplifier follows a “saturation discipline”. Does “saturation” mean the same thing there as for a bipolar transistor?',
    o:[['No: for the MOSFET, “saturation” is the region where the current is flat, the equivalent of the active region of the bipolar. For the bipolar, saturated means a closed switch.',1,'Same word, two different regions: always check which device the text is about.'],
       ['Yes: in both cases, the transistor is a closed switch.',0,'A common misconception. A “saturated” MOSFET amplifies; a saturated bipolar no longer amplifies.'],
       ['Yes: in both cases, the transistor is cut off.',0,'Cut-off is a third state, distinct from both.'],
       ['The word does not exist for the MOSFET.',0,'It does, and that is precisely what creates the confusion.']] }),
  fixe({ id:'4-28', t:'E', l:[L('c4-sec-commutation','§ 4.4 Amplifying: a point Q in the active region'),L('c4-sec-classes','§ 4.6.1')],
    q:'Does placing $Q$ in the middle of the DC load line always give equal margins towards cut-off and towards saturation?',
    o:[['No: only when the signal travels along the same line as the bias (generic circuit). With a capacitor-coupled load or a bypassed $R_E$, the signal follows another line.',1,'The choice of $Q$ then depends on the AC load line, studied in chapter 5.'],
       ['Yes, whatever the circuit.',0,'A common misconception: “the middle of the DC load line always equalises the margins”.'],
       ['Yes, if $β$ is large.',0,'$β$ changes nothing here: what matters is the resistance seen by the signal.'],
       ['No, $Q$ must always be placed near saturation.',0,'Near one edge, the signal is clipped on that side.']] }),
  fixe({ id:'4-29', t:'A', c:1, l:[L('c4-sec-commutation','§ 4.4 Reading an operating point to troubleshoot')],
    fig:S.polar({type:'pont',VCCv:'12 V',R1v:'',R2v:'',RCv:'',REv:'',vce:1}),
    q:'On a faulty amplifier, we measure $V_BE$ ≈ 0.7 V and $V_CE$ ≈ 0.2 V. What is the diagnosis?',
    o:[['The transistor is saturated: the base is overdriven or $R_C$ is too large (or $β$ is higher than expected).',1,'Plausible active: $V_BE$ ≈ 0.6–0.7 V and $V_CE$ between 0.2 V and $V_CC$. Cut off: $V_BE$ < 0.5 V and $V_CE$ ≈ $V_CC$. $V_CE$ ≈ 0: suspect a short circuit.'],
       ['The transistor is cut off.',0,'At cut-off, $V_CE$ would be close to $V_CC$ and $V_BE$ well below 0.5 V.'],
       ['The transistor is in the active region; all is well.',0,'0.2 V is the saturation voltage: there is no margin left for the signal.'],
       ['The base-emitter junction is open.',0,'It conducts normally: $V_BE$ ≈ 0.7 V.']] })
  ];

  EA1.banque(4, {
    titre:'The bipolar transistor',
    idee:'A transistor is a controlled resistance: a weak control modulates the power of the supply; it neither creates nor transforms power. The bipolar is an input diode that controls an output current source; <span class="qf"><i>β</i></span> is not a constant. Two load lines place the point <span class="qf"><i>Q</i></span>: at the ends, we switch; in the active region, we amplify, and the hybrid-π model (<span class="qf"><i>g</i><sub>m</sub> = <i>I</i><sub>C</sub>/<i>V</i><sub>T</sub></span>) applies. The bias must make <span class="qf"><i>Q</i></span> independent of <span class="qf"><i>β</i></span>: voltage divider and <span class="qf"><i>R</i><sub>E</sub></span>. The Zener source, the mirror and the cascode extend the idea.',
    minutes:25, tirage:10, items:items });
})();
