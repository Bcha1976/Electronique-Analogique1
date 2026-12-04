/* EA1 question bank, chapter 5 (English): The three basic amplifier configurations.
 * Translation of assets/bank/ch5.js: same ids, same values, same figures. Format: see assets/eval.js.
 * Course example: V_CC = 12 V, R_1 = 47 kΩ, R_2 = 10 kΩ (R_B = 8.25 kΩ), R_C = 2.2 kΩ, R_E = 1 kΩ, β = 100, V_A = 100 V,
 * R_s = R_L = 1 kΩ → I_C = 1.29 mA, g_m = 49.8 mS, r_π = 2.0 kΩ, r_e ≈ 20 Ω.
 * Bypassed CE: A_v0 = −106, R_in = 1.6 kΩ, R_out = 2.14 kΩ, A_vL = −33.9, v_o/v_s = −21. CC: R_out ≈ 28 Ω. CB: R_in ≈ 20 Ω, v_o/v_s = 0.65. */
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
  function L(h, s){ return { h:'ch5.html#'+h, s:s }; }
  function nb(x){ var v = +(+x).toPrecision(3), a = Math.abs(v), e = Math.floor(a), d = String(+(a-e).toFixed(6)).slice(2);
    var s = String(e).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d.slice(0, Math.max(0, 3 - String(e).replace(/^0$/,'').length)) : '');
    return (v < 0 ? '−' : '') + s.replace(/\.$/, ''); }
  function par(a, b){ return a*b/(a+b); }
  var VT = 0.02585, VB = '<span class="qf"><i>v̂</i><sub>be</sub></span>';

  var items = [

  /* ---------- 5.1 Three ways of connecting a transistor ---------- */
  fixe({ id:'5-01', t:'E', l:[L('sec-5-1-1','§ 5.1.1 What each one amplifies')],
    q:'Of the three configurations (common emitter, common collector, common base), which one amplifies both voltage and current?',
    o:[['The common emitter: the voltage (inverted) and the current ($i_C = β i_B$), hence the power.',1,'A small change in $v_BE$ makes $i_C$ change strongly, and $i_C$ flows through $R_C$; the output current is $β$ times the input current. Since both are amplified, their product is amplified most.'],
       ['The common collector, since the emitter follows the base.',0,'Following the base means precisely a voltage gain close to 1: it amplifies only the current.'],
       ['The common base, whose voltage gain is as large as that of the common emitter.',0,'The voltage gain is indeed large, but the output current (collector) is about equal to the input current (emitter): $A_i$ ≈ 1.'],
       ['All three equally: only the sign of the gain changes.',0,'The three configurations differ in what they amplify: power, current only, or voltage only.']] }),
  fixe({ id:'5-02', t:'A', c:1, l:[L('c5-sec-trois','§ 5.1 Three ways of connecting a transistor')],
    fig:S.etageEC({type:'CC'}),
    q:'In this circuit, the signal enters at the base and leaves at the emitter; the collector is tied directly to $V_CC$. Why is it called “common collector”?',
    o:[['Because $V_CC$ is constant: for the variations, the collector is at ground, the terminal shared by the input port and the output port.',1,'“Common” is read on the AC circuit: a DC voltage source becomes a short circuit to ground there.'],
       ['Because the collector receives the input signal.',0,'The signal enters at the base; the collector carries no variation.'],
       ['Because the collector is connected to ground in DC.',0,'In DC it is at $V_CC$, not at ground: it is for the variations that it is at ground.'],
       ['Because it shares its collector with another transistor.',0,'The word names the terminal common to the input and the output of a single transistor, not a two-transistor circuit.']] }),

  /* ---------- 5.2 Coupling and bypassing ---------- */
  fixe({ id:'5-03', t:'E', c:1, l:[L('sec-5-2-2','§ 5.2.2 The capacitor trick')],
    fig:S.etageEC({bypass:true}),
    q:'In this common-emitter stage, what are the coupling capacitors $C_1$ and $C_2$ for?',
    o:[['To block DC and pass the signal: the source and the load do not change the bias set by the divider, and the signal still gets through.',1,'Without $C_1$, the source resistance would appear in parallel with $R_2$ and move $Q$; without $C_2$, $R_L$ would be in parallel with the transistor in DC.'],
       ['To filter noise from the power supply.',0,'That is the role of supply decoupling capacitors, not of capacitors placed in series in the signal path.'],
       ['To store energy and increase the gain.',0,'In the passband, a coupling capacitor behaves like a wire: it does not change the gain.'],
       ['To set the operating point $Q$.',0,'That is the role of the divider $R_1$, $R_2$ and of $R_E$; the capacitors precisely prevent the rest of the circuit from moving it.']] }),
  fixe({ id:'5-04', t:'E', l:[L('sec-5-2-5','§ 5.2.5 For DC, for AC'),L('c5-sec-methode','§ 5.3 The common method')],
    q:'To study a stage by superposition, we draw two circuits. What do the capacitors (assumed ideal) and the source $V_CC$ become in each?',
    o:[['DC circuit: capacitors open, $V_CC$ kept. AC circuit (passband): capacitors shorted, $V_CC$ replaced by ground.',1,'A capacitor does not pass DC; in the passband its impedance is negligible. A constant source does not vary: it becomes a ground for the signal.'],
       ['Capacitors shorted in both circuits.',0,'In DC the impedance of a capacitor is infinite: it is an open circuit, otherwise it would block nothing.'],
       ['$V_CC$ is kept in the AC circuit, since it powers the transistor.',0,'It powers the bias, already handled in the DC circuit. For the variations, a constant voltage is equivalent to a short to ground.'],
       ['DC circuit: capacitors shorted; AC circuit: capacitors open.',0,'It is the other way round: open in DC, shorted at the signal frequencies.']] }),
  tpl({ id:'5-05', t:'E', c:1, l:[L('c5-sec-dimC','§ 5.2.6 Sizing a capacitor')],
    gen:function(R){
      var Rs = R.pick([600,1000,2200]), Rin = R.pick([1600,2200,4700,10000]), C = R.pick([1,4.7,10,22])*1e-6;
      var f = 1/(2*Math.PI*(Rs+Rin)*C);
      return { fig:S.etageEC({bypass:true, Rsv:R.f(Rs,'Ω')}),
        q:'The input coupling capacitor $C_1$ = '+R.f(C,'F')+' connects a source of resistance $R_s$ = '+R.f(Rs,'Ω')+' to a stage of input resistance $R_in$ = '+R.f(Rin,'Ω')+'. What low cut-off frequency $f_L$ does it impose?', o:[
        [R.f(f,'Hz'),1,'$C_1$ forms a high-pass filter with the resistance it sees, $R_s$ and $R_in$ in series: $f_L$ = 1/(2π($R_s + R_in$)$C_1$).'],
        [R.f(1/(2*Math.PI*Rin*C),'Hz'),0,'$R_s$ was forgotten: the current through $C_1$ also flows through the source, so the two resistances are in series.'],
        [R.f(1/((Rs+Rin)*C),'Hz'),0,'The factor 2π was forgotten: 1/($RC$) is an angular frequency, in rad/s, not a frequency.'],
        [R.f(1/(2*Math.PI*par(Rs,Rin)*C),'Hz'),0,'$R_s$ and $R_in$ are not in parallel: seen from $C_1$, they are in series in the same loop.']] };
    }}),
  fixe({ id:'5-06', t:'A', c:1, l:[L('c5-sec-dimC','§ 5.2.6 Sizing a capacitor')],
    fig:S.etageEC({bypass:true, Rsv:'1 kΩ', REv:'1 kΩ'}),
    q:'In the example stage ($R_s$ = 1 kΩ, $R_B$ = 8.25 kΩ, $R_E$ = 1 kΩ, $r_e$ ≈ 20 Ω, $β$ = 100), $C_1$ = 10 µF is enough for $f_L$ ≈ 6 Hz, but $C_E$ ≈ 100 µF is needed for $f_L$ ≈ 57 Hz. Why is the bypass capacitor so large?',
    o:[['It sees the resistance present at the emitter, $R_E$ ∥ [$r_e$ + ($R_s$ ∥ $R_B$)/($β$ + 1)] ≈ 28 Ω, almost a hundred times smaller than the 2.6 kΩ seen by $C_1$.',1,'Seen from the emitter, the source resistance is divided by $β$ + 1: what remains is a resistance of the order of $r_e$. For the same cut-off, $C$ must grow as 1/$R$.'],
       ['Because it sees $R_E$ = 1 kΩ, smaller than $R_s + R_in$.',0,'With 1 kΩ, 100 µF would give 1.6 Hz: the resistance actually seen is much smaller, because the transistor is in parallel with $R_E$.'],
       ['Because the DC bias current flows through it.',0,'In DC a capacitor is open: no direct current flows through it. Its size comes from the resistance it sees.'],
       ['Because an electrolytic capacitor must be oversized on account of its polarity.',0,'The polarity sets the connection direction (+ terminal on the more positive side), not the value of the capacitance.']] }),

  /* ---------- 5.3 and 5.4 Two-port method, common emitter ---------- */
  fixe({ id:'5-07', t:'E', c:1, l:[L('sec-5-3-3','§ 5.3.3 Extracting the three quantities of the two-port'),L('sec-5-4-2','§ 5.4.2 The two-port: expressions')],
    fig:S.etage({Rsv:'1 kΩ', Rinv:'1.6 kΩ', Routv:'2.14 kΩ', RLv:'1 kΩ'}),
    q:'A common-emitter stage is described by its two-port: $A_v0$ = −106, $R_in$ = 1.6 kΩ, $R_out$ = 2.14 kΩ. It is driven by a source of resistance $R_s$ = 1 kΩ and loaded by $R_L$ = 1 kΩ. What is the overall gain $v_o/v_s$?',
    o:[['≈ −21',1,'Two dividers surround the stage: $R_in$/($R_s + R_in$) ≈ 0.62 at the input, $R_L$/($R_out + R_L$) ≈ 0.32 at the output, hence −106 × 0.62 × 0.32 ≈ −21. The unloaded gain is never the gain you get.'],
       ['−106',0,'That is the unloaded gain, between $v_in$ and $v_o$ with no load: it ignores the source and the load.'],
       ['≈ −34',0,'That is the loaded gain $v_o/v_in$: the input divider is missing, and it lets only 62 % of $v_s$ through.'],
       ['≈ −66',0,'The input divider is counted, but not the output one: with $R_L$ = 1 kΩ, smaller than $R_out$, it is far from negligible.']] }),
  tpl({ id:'5-08', t:'E', c:1, l:[L('sec-5-3-3','§ 5.3.3 Extracting the three quantities of the two-port')],
    gen:function(R){
      var Rs = R.pick([50,600,1000,2200]), Rin = R.pick([1000,2000,5000,10000]), Rout = R.pick([1000,2200,4700]), RL = R.pick([1000,4700,10000]), A = R.pick([-50,-100,-150,-200]);
      var ki = Rin/(Rs+Rin), ko = RL/(Rout+RL);
      return { fig:S.etage({Rsv:R.f(Rs,'Ω'), Rinv:R.f(Rin,'Ω'), Routv:R.f(Rout,'Ω'), RLv:R.f(RL,'Ω')}),
        q:'A stage is described by $A_v0$ = '+nb(A)+', $R_in$ = '+R.f(Rin,'Ω')+', $R_out$ = '+R.f(Rout,'Ω')+'. Driven by a source of resistance $R_s$ = '+R.f(Rs,'Ω')+', it is loaded by $R_L$ = '+R.f(RL,'Ω')+'. What is the overall gain $v_o/v_s$?', o:[
        [nb(ki*A*ko),1,'$v_o/v_s$ = $R_in$/($R_s + R_in$) × $A_v0$ × $R_L$/($R_out + R_L$) = '+nb(ki)+' × ('+nb(A)+') × '+nb(ko)+'. One divider at the input, one at the output.'],
        [nb(A),0,'That is the unloaded gain: it takes account of neither the source nor the load.'],
        [nb(A*ko),0,'The input divider is missing: only a fraction $R_in$/($R_s + R_in$) of $v_s$ reaches the input of the stage.'],
        [nb(ki*A),0,'The output divider is missing: the source $A_v0 v_in$ drives $R_L$ through $R_out$.']] };
    }}),
  tpl({ id:'5-09', t:'E', c:1, l:[L('sec-5-4-2','§ 5.4.2 The two-port: expressions')],
    gen:function(R){
      var IC = R.pick([0.5,1,1.29,2])*1e-3, RC = R.pick([2200,3300,4700]), RE = R.pick([470,1000]), RL = R.pick([1000,4700,10000]), gm = IC/VT;
      return { fig:S.etageEC({bypass:true, RCv:R.f(RC,'Ω'), REv:R.f(RE,'Ω'), RLv:R.f(RL,'Ω')}),
        q:'A common-emitter stage, with $R_E$ = '+R.f(RE,'Ω')+' bypassed by $C_E$, is biased at $I_C$ = '+R.f(IC,'A')+' with $R_C$ = '+R.f(RC,'Ω')+'; it will drive a load $R_L$ = '+R.f(RL,'Ω')+' ($V_T$ = 25.85 mV, $r_o$ neglected). What is its unloaded gain $A_v0$?', o:[
        [nb(-gm*RC),1,'$A_v0$ = −$g_m R_C$, with $g_m = I_C/V_T$ = '+R.f(gm,'S')+'. “Unloaded”: without the load, which only enters through the output divider.'],
        [nb(gm*RC),0,'The sign is lost: when $i_C$ rises, the drop across $R_C$ rises and $v_C$ falls. The common emitter inverts.'],
        [nb(-RC/RE),0,'−$R_C/R_E$ is the gain when $R_E$ is not bypassed. Here $C_E$ puts the emitter at ground for the signal.'],
        [nb(-gm*par(RC,RL)),0,'That is the loaded gain, with $R_C$ ∥ $R_L$. The unloaded gain is computed without $R_L$.']] };
    }}),
  tpl({ id:'5-10', t:'A', c:1, l:[L('sec-5-4-2','§ 5.4.2 The two-port: expressions')],
    gen:function(R){
      var p = R.pick([[47000,10000],[33000,8200],[68000,15000],[100000,22000]]), b = R.pick([100,150,200]), IC = R.pick([1,1.29,2])*1e-3, RE = R.pick([470,1000]);
      var RB = par(p[0],p[1]), rp = b*VT/IC;
      return { fig:S.etageEC({bypass:true, R1v:R.f(p[0],'Ω'), R2v:R.f(p[1],'Ω'), REv:R.f(RE,'Ω')}),
        q:'Common-emitter stage with $R_E$ = '+R.f(RE,'Ω')+' bypassed: divider $R_1$ = '+R.f(p[0],'Ω')+', $R_2$ = '+R.f(p[1],'Ω')+', transistor with $β$ = '+b+' biased at $I_C$ = '+R.f(IC,'A')+' ($V_T$ = 25.85 mV). What is its input resistance $R_in$?', o:[
        [R.f(par(RB,rp),'Ω'),1,'The signal sees the divider, $R_B$ = $R_1$ ∥ $R_2$ = '+R.f(RB,'Ω')+', in parallel with the base, which presents $r_π$ = $βV_T/I_C$ = '+R.f(rp,'Ω')+' since the emitter is at ground for the signal.'],
        [R.f(rp,'Ω'),0,'The bias divider was forgotten: in AC, $R_1$ and $R_2$ both go to ground and are in parallel with the input.'],
        [R.f(RB,'Ω'),0,'The transistor was forgotten: the base draws a current $v_be/r_π$, in parallel with the divider.'],
        [R.f(par(RB,rp+(b+1)*RE),'Ω'),0,'That would be true without $C_E$: bypassed, $R_E$ is a short for the signal and is not reflected to the base multiplied by $β$ + 1.']] };
    }}),
  fixe({ id:'5-11', t:'E', c:1, l:[L('c5-sec-RE','§ 5.4.3 When <i>R</i><sub>E</sub> is not bypassed')],
    fig:S.etageEC({R1v:'47 kΩ', R2v:'10 kΩ', RCv:'2.2 kΩ', REv:'1 kΩ'}),
    q:'We remove the capacitor $C_E$ from the example stage ($R_C$ = 2.2 kΩ, $R_E$ = 1 kΩ, $r_e$ ≈ 20 Ω, $r_π$ ≈ 2.0 kΩ, $R_B$ = 8.25 kΩ, $β$ = 100). With $C_E$, we had $A_v0$ ≈ −106 and $R_in$ ≈ 1.6 kΩ. What do they become?',
    o:[['$A_v0$ ≈ −$R_C$/($r_e + R_E$) ≈ −2.1 and $R_in$ = $R_B$ ∥ [$r_π$ + ($β$ + 1)$R_E$] ≈ 7.6 kΩ: much less gain, but a gain set by two resistors, independent of $β$ and $I_C$.',1,'An unbypassed $R_E$ brings negative feedback: gain is traded for stability, linearity and a larger input resistance.'],
       ['Nothing changes: $R_E$ is only there for the bias.',0,'Without $C_E$, the signal current flows through $R_E$: it appears in the AC circuit.'],
       ['$A_v0$ increases, because the signal current flows through one more resistor.',0,'The signal voltage across $R_E$ opposes $v_be$: this is negative feedback, which reduces the gain.'],
       ['The operating point $Q$ moves and the transistor cuts off.',0,'In DC, $C_E$ was already an open circuit: removing it changes nothing in the bias.']] }),

  /* ---------- 5.5 Signal swing ---------- */
  fixe({ id:'5-12', t:'E', c:1, l:[L('sec-5-5-1','§ 5.5.1 The instantaneous operating point')],
    fig:S.etageEC({bypass:true, VCCv:'12 V', RCv:'2.2 kΩ', REv:'1 kΩ', RLv:'1 kΩ'}),
    q:'Common-emitter stage: $V_CC$ = 12 V, $R_C$ = 2.2 kΩ, $R_E$ = 1 kΩ bypassed by $C_E$, load $R_L$ = 1 kΩ coupled through $C_2$. The quiescent point is $Q$ = (7.87 V; 1.29 mA). Along which line does the instantaneous operating point ($v_CE$, $i_C$) move when the signal is applied?',
    o:[['Along the AC load line: it passes through $Q$ with a slope −1/($R_C$ ∥ $R_L$) = −1/(687.5 Ω).',1,'For the signal, $C_E$ shorts $R_E$ and $C_2$ puts $R_L$ in parallel with $R_C$: $v_ce$ = −$i_c$($R_C$ ∥ $R_L$). This line is steeper than the DC load line and crosses the $v_CE$ axis near 8.75 V.'],
       ['Along the DC load line, of slope −1/($R_C + R_E$).',0,'That is the bias line, which sets $Q$. The signal does not see $R_E$, which is bypassed, and does see $R_L$.'],
       ['Along a line through $Q$ with slope −1/$R_C$.',0,'$R_L$ was forgotten: coupled through $C_2$, it is in parallel with $R_C$ for the signal.'],
       ['Along a line of slope −1/($R_C$ ∥ $R_L$) starting from the point ($V_CC$; 0).',0,'With no signal, the operating point is $Q$: the AC load line passes through $Q$, not through $V_CC$.']] }),
  tpl({ id:'5-13', t:'E', c:1, l:[L('sec-5-5-2','§ 5.5.2 The two limits: cut-off and saturation')],
    gen:function(R){
      var IC = R.pick([1,1.29,2,2.5,3])*1e-3, RL = R.pick([1000,2200,4700]), RC = 2200, RE = 1000;
      var VCE = 12 - IC*(RC+RE), Rac = par(RC,RL), A = IC*Rac, B = VCE - 0.2, ok = Math.min(A,B);
      function a(x){ return '± '+R.f(x,'V'); }
      var pool = [[Math.max(A,B),'That is the larger of the two margins: on the other side, the half-cycle would be clipped well before.'],
        [Math.min(IC*RC,B),'The cut-off margin was computed with $R_C$ alone ('+R.f(IC*RC,'V')+'): for the signal, $R_L$ is in parallel with $R_C$.'],
        [Math.min(IC*(RC+RE),B),'The DC load line was used, with $R_C + R_E$: the signal does not see $R_E$, which is bypassed, and does see $R_L$.'],
        [Math.min(A,VCE),'$V_CE,sat$ was forgotten: the transistor saturates before $v_CE$ reaches zero.'],
        [(A+B)/2,'The total range between cut-off and saturation was split in two; but the signal is centred on $Q$, which is not in the middle of that range.'],
        [5.9,'Half the supply is reachable only if $Q$ is placed for it; the margins are measured from $Q$, along the AC load line.']];
      var seen = [a(ok)], tr = [];
      pool.forEach(function(p){ var s = a(p[0]); if(tr.length < 3 && seen.indexOf(s) < 0){ seen.push(s); tr.push([s,0,p[1]]); } });
      return { fig:S.etageEC({bypass:true, VCCv:'12 V', RCv:'2.2 kΩ', REv:'1 kΩ', RLv:R.f(RL,'Ω')}),
        q:'Common-emitter stage: $V_CC$ = 12 V, $R_C$ = 2.2 kΩ, $R_E$ = 1 kΩ bypassed, $R_L$ = '+R.f(RL,'Ω')+' coupled through $C_2$. The quiescent point is $I_CQ$ = '+R.f(IC,'A')+', $V_CEQ$ = '+R.f(VCE,'V')+'; $V_CE,sat$ ≈ 0.2 V. What is the largest symmetrical output amplitude without clipping?',
        o:[[a(ok),1,'Two margins on the AC load line ($R_ac$ = $R_C$ ∥ $R_L$ = '+R.f(Rac,'Ω')+'): towards cut-off, $I_CQ R_ac$ = '+R.f(A,'V')+'; towards saturation, $V_CEQ − V_CE,sat$ = '+R.f(B,'V')+'. The symmetrical output is limited by the smaller one.']].concat(tr) };
    }}),
  fixe({ id:'5-14', t:'E', l:[L('sec-5-5-3','§ 5.5.3 Distortion arrives before clipping')],
    q:'In the example stage, the loaded gain is $v_o/v_be$ = −33.9 and the margin towards cut-off is 0.884 V at the output. Can this margin really be reached with a clean sine wave?',
    o:[['No: it would take '+VB+' ≈ 0.884/33.9 ≈ 26 mV, that is $V_T$. The second harmonic, ≈ '+VB+'/(4$V_T$), then reaches 25 %: distortion limits well before clipping.',1,'Reaching cut-off means swinging $i_C$ by its whole value $I_CQ$; with $i_c$ ≈ $g_m v_be$ = $I_CQ v_be/V_T$, it takes '+VB+' ≈ $V_T$, whatever $Q$. The linear model assumes '+VB+' ≪ $V_T$.'],
       ['Yes: as long as the point stays on the AC load line, between cut-off and saturation, the output is a faithful sine wave.',0,'The AC load line gives the clipping limits, not the linearity. The exponential law distorts the signal well before.'],
       ['Yes, provided $Q$ is placed in the middle of the DC load line.',0,'Moving $Q$ changes the margins, not the nonlinearity: it always takes '+VB+' ≈ $V_T$ to reach cut-off.'],
       ['No, because $β$ falls at high currents.',0,'The effect exists, but here the limit is the exponential law of $i_C$ versus $v_BE$, already nonlinear for a few millivolts.']] }),
  fixe({ id:'5-15', t:'A', c:1, l:[L('sec-5-5-4','§ 5.5.4 Where to place <i>Q</i>?')],
    fig:S.etageEC({bypass:true, VCCv:'12 V', RCv:'2.2 kΩ', REv:'1 kΩ', RLv:'1 kΩ'}),
    q:'Same stage ($V_CC$ = 12 V, $R_C$ = 2.2 kΩ, $R_E$ = 1 kΩ bypassed, $R_L$ = 1 kΩ, $V_CE,sat$ ≈ 0.2 V). A student places $Q$ in the middle of the DC load line, $M$ = (6 V; 1.875 mA), to get “the maximum swing”. Is the student right?',
    o:[['No: the signal travels along the AC load line ($R_ac$ = 687.5 Ω). At $M$, the margins are 1.875 mA × 687.5 Ω ≈ 1.29 V towards cut-off and 5.8 V towards saturation: the symmetrical output is limited to ±1.29 V.',1,'The margins are equal on the AC load line only at $Q$* ≈ (2.29 V; 3.04 mA), for ±2.09 V. The middle of the DC load line works only if $R_ac = R_C + R_E$.'],
       ['Yes: in the middle of the DC load line, the margins are equal, about ±5.8 V.',0,'That would be true if the signal followed the DC load line. With $R_E$ bypassed and $R_L$ coupled, it follows a steeper line.'],
       ['Yes: the output can then swing ±6 V, half the supply.',0,'Even on the DC load line, $V_CE,sat$ would have to be subtracted; and the signal does not follow that line.'],
       ['No: on the contrary, $I_CQ$ should be reduced to move away from saturation.',0,'It is the cut-off margin, $I_CQ R_ac$, that is the smaller one: $I_CQ$ should be increased, not reduced.']] }),
  tpl({ id:'5-16', t:'A', c:1, l:[L('sec-5-5-4','§ 5.5.4 Where to place <i>Q</i>?')],
    gen:function(R){
      var VCC = R.pick([12,15]), RC = R.pick([2200,3300]), RE = R.pick([470,1000]), RL = R.pick([1000,2200,4700]), Rac = par(RC,RL);
      var I = (VCC-0.2)/(Rac+RC+RE);
      return { fig:S.etageEC({bypass:true, VCCv:VCC+' V', RCv:R.f(RC,'Ω'), REv:R.f(RE,'Ω'), RLv:R.f(RL,'Ω')}),
        q:'Common-emitter stage: $V_CC$ = '+VCC+' V, $R_C$ = '+R.f(RC,'Ω')+', $R_E$ = '+R.f(RE,'Ω')+' bypassed, $R_L$ = '+R.f(RL,'Ω')+' coupled through $C_2$, $V_CE,sat$ ≈ 0.2 V. What quiescent current $I_CQ$ gives the largest symmetrical output (equal margins towards cut-off and towards saturation)?', o:[
        [R.f(I,'A'),1,'Two conditions: $Q$ on the DC load line, $V_CEQ = V_CC − I_CQ$($R_C + R_E$), and equal margins on the AC load line, $I_CQ R_ac = V_CEQ − V_CE,sat$, with $R_ac$ = $R_C$ ∥ $R_L$ = '+R.f(Rac,'Ω')+'. Hence $I_CQ$ = ($V_CC − V_CE,sat$)/($R_ac + R_C + R_E$), for ± '+R.f(I*Rac,'V')+'.'],
        [R.f(VCC/(2*(RC+RE)),'A'),0,'That is the middle of the DC load line; it works only if the signal follows that line ($R_ac = R_C + R_E$).'],
        [R.f((VCC-0.2)/(2*RC+RE),'A'),0,'$R_L$ was forgotten in the AC load line: for the signal, $R_L$ is in parallel with $R_C$.'],
        [R.f((VCC-0.2)/(2*Rac),'A'),0,'$Q$ was centred on an AC load line assumed to start from $V_CC$; but $Q$ must also stay on the DC load line, which contains $R_C + R_E$.']] };
    }}),

  /* ---------- 5.6 Common collector ---------- */
  fixe({ id:'5-17', t:'E', l:[L('c5-sec-cc','§ 5.6 Common collector (emitter follower)')],
    q:'The common collector has an unloaded voltage gain of about 0.98. What is the use of a stage that does not amplify the voltage?',
    o:[['To match resistances: high input resistance, very low output resistance (a few tens of ohms). It amplifies the current (≈ $β$ + 1), hence the power, and can drive a low load without loss.',1,'Placed between a high-resistance source and a low load, it avoids the voltage divider that would crush the signal: it is a buffer.'],
       ['None in amplification: it only serves the bias.',0,'A voltage gain close to 1 does not prevent a high current gain, hence a power gain.'],
       ['To invert the signal without amplifying it.',0,'The emitter follows the base: the output is in phase with the input.'],
       ['To attenuate the signal deliberately by 2 %.',0,'The 2 % lost is a side effect; the point is resistance matching.']] }),
  tpl({ id:'5-18', t:'E', c:1, l:[L('sec-5-6-2','§ 5.6.2 The two-port: expressions')],
    gen:function(R){
      var p = R.pick([[47000,10000],[33000,22000],[100000,47000]]), b = R.pick([100,150,200]), RE = R.pick([1000,2200]), RL = R.pick([100,470,1000]);
      var RB = par(p[0],p[1]), Re = par(RE,RL);
      return { fig:S.etageEC({type:'CC', R1v:R.f(p[0],'Ω'), R2v:R.f(p[1],'Ω'), REv:R.f(RE,'Ω'), RLv:R.f(RL,'Ω')}),
        q:'Common collector: divider $R_1$ = '+R.f(p[0],'Ω')+', $R_2$ = '+R.f(p[1],'Ω')+', $R_E$ = '+R.f(RE,'Ω')+', load $R_L$ = '+R.f(RL,'Ω')+' coupled through $C_2$, $β$ = '+b+'. Neglecting $r_e$ against $R_E$ ∥ $R_L$, what is the input resistance $R_in$?', o:[
        [R.f(par(RB,(b+1)*Re),'Ω'),1,'Seen from the base, the emitter resistance is multiplied by $β$ + 1; for the signal, the emitter sees $R_E$ ∥ $R_L$ = '+R.f(Re,'Ω')+'. The divider, $R_B$ = '+R.f(RB,'Ω')+', is in parallel. $R_in$ therefore depends on the load.'],
        [R.f(par(RB,(b+1)*RE),'Ω'),0,'$R_L$ was forgotten: coupled through $C_2$, it is in parallel with $R_E$ for the signal.'],
        [R.f((b+1)*Re,'Ω'),0,'The divider was forgotten: in AC, $R_1$ and $R_2$ are in parallel with the input.'],
        [R.f(par(RB,Re),'Ω'),0,'The factor $β$ + 1 was forgotten: the base current is $β$ + 1 times smaller than the emitter current.']] };
    }}),
  fixe({ id:'5-19', t:'A', c:1, l:[L('sec-5-6-2','§ 5.6.2 The two-port: expressions')],
    fig:S.etageEC({type:'CC', Rsv:'1 kΩ', REv:'1 kΩ'}),
    q:'Common collector of the example: $R_s$ = 1 kΩ, $R_B$ = 8.25 kΩ, $R_E$ = 1 kΩ, $β$ = 100, $r_e$ ≈ 20 Ω. What is its output resistance $R_out$?',
    o:[['≈ 28 Ω',1,'Seen from the emitter: $R_E$ ∥ [$r_e$ + ($R_s$ ∥ $R_B$)/($β$ + 1)] = 1 kΩ ∥ (20 Ω + 892 Ω/101) ≈ 1 kΩ ∥ 28.8 Ω ≈ 28 Ω. The source resistance, seen through the base, is divided by $β$ + 1.'],
       ['1 kΩ',0,'That is $R_E$ alone: the transistor, in parallel, presents a much smaller resistance.'],
       ['≈ 9 Ω',0,'$r_e$ was forgotten: the base-emitter junction adds its own resistance in series.'],
       ['≈ 892 Ω',0,'$R_s$ ∥ $R_B$ was taken without dividing it by $β$ + 1: from the emitter, the resistances on the base side look $β$ + 1 times smaller.']] }),
  fixe({ id:'5-20', t:'A', l:[L('sec-5-6-2','§ 5.6.2 The two-port: expressions'),L('c5-sec-methode','§ 5.3 The common method')],
    q:'For the common collector, $R_in$ depends on $R_L$ and $R_out$ depends on $R_s$. What does this mean for the use of its two-port ($A_v0$, $R_in$, $R_out$)?',
    o:[['The stage is not unilateral: its three numbers hold only for the source and load they were computed with. In a cascade, $R_in$ is computed with the next stage as load, and $R_out$ with the previous stage as source.',1,'For the common emitter, the input does not “see” the output and the three numbers suffice. For the follower, the load is reflected to the input through the transistor.'],
       ['None: $R_in$ and $R_out$ are properties of the stage alone.',0,'That is true of a unilateral stage such as the common emitter, not of the follower.'],
       ['The two-port is unusable: the complete circuit must always be recomputed, transistor by transistor.',0,'The two-port remains useful; $R_in$ and $R_out$ just have to be computed under the real conditions.'],
       ['A coupling capacitor must be added to isolate the input from the output.',0,'A capacitor blocks DC, not the interaction of the signal between output and input through the transistor.']] }),

  /* ---------- 5.7 Common base ---------- */
  fixe({ id:'5-21', t:'E', c:1, l:[L('sec-5-7-2','§ 5.7.2 The two-port: expressions')],
    fig:S.etageBC({Rsv:'1 kΩ', REv:'1 kΩ', RCv:'2.2 kΩ', RLv:'1 kΩ'}),
    q:'Same transistor, same bias, same source ($R_s$ = 1 kΩ) and same load ($R_L$ = 1 kΩ): the common emitter gives $v_o/v_s$ ≈ −21, the common base above only ≈ +0.65, although its unloaded gain is +106. Why?',
    o:[['Its input resistance, $R_E$ ∥ $r_e$ ≈ 20 Ω, is very low: the input divider, 20/(1,000 + 20), lets only 2 % of the signal through.',1,'The common base does not suit a high-resistance source. Its place is with low-resistance sources and at high frequency.'],
       ['Because the common base does not amplify voltage.',0,'Its unloaded gain is as large as that of the common emitter, and positive: it is the input that loses the signal.'],
       ['Because its output resistance is much larger than that of the common emitter.',0,'Both have $R_out$ ≈ $R_C$: the output divider is the same.'],
       ['Because the signal is inverted twice.',0,'The common base does not invert; and the sign does not explain a magnitude 30 times smaller.']] }),
  tpl({ id:'5-22', t:'A', c:1, l:[L('sec-5-7-2','§ 5.7.2 The two-port: expressions')],
    gen:function(R){
      var IC = R.pick([0.5,1,2,5])*1e-3, RE = R.pick([1000,2200,4700]), b = R.pick([100,150,200]), re = VT/IC;
      return { fig:S.etageBC({REv:R.f(RE,'Ω')}),
        q:'Common-base stage: transistor with $β$ = '+b+' biased at $I_C$ = '+R.f(IC,'A')+', emitter resistor $R_E$ = '+R.f(RE,'Ω')+' ($V_T$ = 25.85 mV, $α$ ≈ 1). What is its input resistance $R_in$?', o:[
        [R.f(par(RE,re),'Ω'),1,'The signal enters at the emitter, which presents $r_e$ = $V_T/I_E$ ≈ 1/$g_m$ = '+R.f(re,'Ω')+', in parallel with $R_E$: $R_in$ ≈ $r_e$, very low.'],
        [R.f(b*re,'Ω'),0,'That is $r_π$, the resistance seen from the base; seen from the emitter, it is divided by $β$ + 1.'],
        [R.f(RE,'Ω'),0,'The transistor was forgotten: the emitter absorbs the signal current through $r_e$, in parallel with $R_E$.'],
        [R.f(RE+re,'Ω'),0,'$R_E$ and $r_e$ are not in series: for the signal, both go from the emitter to ground.']] };
    }}),
  fixe({ id:'5-23', t:'A', l:[L('c5-sec-cb','§ 5.7 Common base')],
    q:'In common base, the output current (collector) is $α$ ≈ 0.99 times the input current (emitter). Does this stage amplify power?',
    o:[['Yes: the current gain is close to 1, but the voltage gain is large (+106 unloaded in the example); the power gain, the product of the two, is therefore large.',1,'The common base amplifies voltage only; the product voltage × current remains well above 1.'],
       ['No: a current gain below 1 rules out any power gain.',0,'It is enough for the voltage gain to compensate: power is the product of the two.'],
       ['Yes, because $α$ is greater than 1.',0,'$α = β$/($β$ + 1) is always slightly less than 1.'],
       ['No: the common base is only a buffer, like the follower.',0,'The buffer is the common collector ($A_v$ ≈ 1); the common base amplifies voltage.']] }),
  fixe({ id:'5-24', t:'A', l:[L('sec-5-7-2','§ 5.7.2 The two-port: expressions'),L('c5-sec-synthese','§ 5.8 Summary table')],
    q:'An antenna of internal resistance 50 Ω drives a high-frequency preamplifier. Which input configuration suits it best?',
    o:[['The common base: its low input resistance, of the order of $r_e$, can be matched to the 50 Ω by the choice of $R_E$, and it has no Miller effect on $C_μ$.',1,'That is the place of the common base: low-resistance sources and high frequencies.'],
       ['The common collector, for its high input resistance.',0,'A high input resistance brings nothing with a 50 Ω source, and the follower gives no voltage gain.'],
       ['The common emitter, since it has the largest gain.',0,'Its gain multiplies $C_μ$ through the Miller effect: its bandwidth is the narrowest of the three.'],
       ['Any of them: with a 50 Ω source, the input resistance does not matter.',0,'It always matters; here it is above all the frequency behaviour that separates the configurations.']] }),

  /* ---------- 5.9 Cascade ---------- */
  fixe({ id:'5-25', t:'E', l:[L('c5-sec-cascade','§ 5.9 Several cascaded stages')],
    q:'The common-emitter stage of the example ($A_v0$ = −106, $R_in$ = 1.6 kΩ, $R_out$ = 2.14 kΩ, source $R_s$ = 1 kΩ) must drive a 100 Ω load. On its own, it gives $v_o/v_s$ ≈ −2.9. What should be done?',
    o:[['Insert a common collector: its input resistance (≈ 4.7 kΩ with the 100 Ω load) barely loads the common emitter, and its low output resistance drives the 100 Ω. The overall gain rises to ≈ −37.',1,'0.618 × (−73) × 0.82 ≈ −37: each stage does what it does best, the common emitter the gain, the follower the matching.'],
       ['Increase $R_C$ to increase $A_v0$.',0,'$R_out$ ≈ $R_C$ increases too: the output divider gets worse and the overall gain hardly improves.'],
       ['Remove $C_2$ to connect the load directly to the collector.',0,'The 100 Ω would then also be in parallel in DC: the point $Q$ would move, and the output divider would stay the same for the signal.'],
       ['Insert a common base.',0,'Its input resistance of a few tens of ohms would load the common emitter, and its output resistance, ≈ $R_C$, remains large compared with 100 Ω.']] }),
  tpl({ id:'5-26', t:'E', c:1, l:[L('c5-sec-cascade','§ 5.9 Several cascaded stages')],
    gen:function(R){
      var Rs = R.pick([600,1000]), A1 = R.pick([-50,-100,-150]), Ri1 = R.pick([1600,2200,4700]), Ro1 = R.pick([2200,4700]),
          A2 = R.pick([0.97,0.98,0.99]), RL = R.pick([100,470,1000]), Ri2 = R.pick({100:[4700,10000],470:[10000,22000],1000:[22000,47000]}[RL]),
          Ro2 = R.pick(Ro1 === 2200 ? [30,40] : [50,60]);
      var k1 = Ri1/(Rs+Ri1), k2 = Ri2/(Ro1+Ri2), k3 = RL/(Ro2+RL);
      return { fig:S.cascade({Rsv:R.f(Rs,'Ω'), RLv:R.f(RL,'Ω'),
          p1:['A_v01 = '+nb(A1),'R_in1 = '+R.f(Ri1,'Ω'),'R_out1 = '+R.f(Ro1,'Ω')], p2:['A_v02 = '+nb(A2),'R_in2 = '+R.f(Ri2,'Ω'),'R_out2 = '+R.f(Ro2,'Ω')]}),
        q:'Two cascaded stages: a common emitter ($A_v01$ = '+nb(A1)+', $R_in1$ = '+R.f(Ri1,'Ω')+', $R_out1$ = '+R.f(Ro1,'Ω')+') followed by a common collector ($A_v02$ = '+nb(A2)+', $R_in2$ = '+R.f(Ri2,'Ω')+' computed with its load, $R_out2$ = '+R.f(Ro2,'Ω')+'). Source $R_s$ = '+R.f(Rs,'Ω')+', load $R_L$ = '+R.f(RL,'Ω')+'. What is the overall gain $v_o/v_s$?', o:[
        [nb(k1*A1*k2*A2*k3),1,'Three dividers and two unloaded gains: $R_in1$/($R_s + R_in1$) × $A_v01$ × $R_in2$/($R_out1 + R_in2$) × $A_v02$ × $R_L$/($R_out2 + R_L$) = '+nb(k1)+' × ('+nb(A1)+') × '+nb(k2)+' × '+nb(A2)+' × '+nb(k3)+'.'],
        [nb(A1*A2),0,'That is the product of the unloaded gains: the source, the load and the effect of each stage on the previous one were ignored.'],
        [nb(k1*A1*A2*k3),0,'The divider between the stages was forgotten: the output of the first ($R_out1$) drives the input of the second ($R_in2$).'],
        [nb(A1*k2*A2),0,'Only the divider between the stages is counted: those of the source and of the load are missing.']] };
    }}),

  /* ---------- 5.10 High frequencies ---------- */
  tpl({ id:'5-27', t:'E', c:1, l:[L('sec-5-10-1','§ 5.10.1 The Giacoletto model')],
    gen:function(R){
      var Cp = R.pick([10,15,20,25])*1e-12, Cm = R.pick([1,2,3])*1e-12, A = R.pick([10,34,50,100]);
      return { fig:S.pi({cap:true}),
        q:'In a common-emitter stage, the gain between base and collector is $A_v$ = −'+A+'. The transistor presents $C_π$ = '+R.f(Cp,'F')+' and $C_μ$ = '+R.f(Cm,'F')+'. What input capacitance $C_in$ does the source see?', o:[
        [R.f(Cp+Cm*(1+A),'F'),1,'$C_μ$ connects the base to the collector, where the voltage is $A_v$ times that of the base: it carries (1 + |$A_v$|) $v_be$ and looks multiplied by 1 + |$A_v$| (Miller effect). It adds to $C_π$.'],
        [R.f(Cp+Cm,'F'),0,'The Miller effect was forgotten: the voltage across $C_μ$ is not $v_be$, but (1 + |$A_v$|) $v_be$.'],
        [R.f(Cp*(1+A),'F'),0,'It is $C_μ$, between base and collector, that is multiplied; $C_π$ is between base and emitter, at ground.'],
        [R.f(Cm*(1+A),'F'),0,'$C_π$ was forgotten, although it is also connected across the input.']] };
    }}),
  fixe({ id:'5-28', t:'A', l:[L('sec-5-10-2','§ 5.10.2 A numerical example')],
    q:'The example transistor has a transition frequency $f_T$ = 300 MHz, but the common-emitter stage (loaded gain 33.9, $C_π$ ≈ 24 pF, $C_μ$ = 2 pF, $R_s$ ∥ $R_in$ ≈ 618 Ω) cuts off near $f_H$ ≈ 2.7 MHz. Where does this factor of 100 come from?',
    o:[['From the Miller effect: $C_μ$ referred to the input becomes 2 pF × (1 + 33.9) ≈ 70 pF; with $C_π$, the source sees ≈ 94 pF through 618 Ω, hence $f_H$ ≈ 1/(2π × 618 Ω × 94 pF) ≈ 2.7 MHz.',1,'$f_T$ is a property of the transistor alone; $f_H$ depends on the circuit. The common collector and the common base, with no Miller effect on $C_μ$, are much faster.'],
       ['From the coupling and bypass capacitors.',0,'They set the low cut-off $f_L$; at high frequencies they are short circuits.'],
       ['From $C_π$ alone, the larger of the two capacitances.',0,'With 24 pF and 618 Ω, the cut-off would be near 10 MHz: it is $C_μ$, multiplied by the gain, that dominates.'],
       ['From $f_T$ divided by the gain: 300 MHz/33.9.',0,'That calculation gives 8.9 MHz, not 2.7 MHz: the cut-off comes from the input circuit, where $C_μ$ multiplied by the gain charges through the source resistance.']] }),
  fixe({ id:'5-29', t:'A', l:[L('sec-5-10-2','§ 5.10.2 A numerical example'),L('c5-sec-routcb','§ 5.7.3 The output resistance ≃ (<i>β</i> + 1) <i>r</i><sub>o</sub>')],
    q:'Why does the cascode (a common emitter topped by a common base) reach much higher frequencies than a common emitter alone?',
    o:[['The lower transistor has as its load the emitter of the common base, of the order of $r_e$: its gain falls to about −1 and $C_μ$ is multiplied only by 2. The voltage gain is provided by the common base, which has no Miller effect.',1,'The same common-base stage also brings an output resistance ≈ ($β$ + 1)$r_o$: two advantages for one added transistor.'],
       ['Because two stacked transistors halve the capacitances.',0,'The capacitances are not put in series; it is the gain of the lower transistor, hence the Miller effect, that is reduced.'],
       ['Because its overall gain is close to 1.',0,'The overall gain remains that of a common emitter; only the gain of the lower transistor is reduced.'],
       ['Because the common base has a high input resistance.',0,'It is the opposite: its input resistance, ≈ $r_e$, is very low, and that is precisely what reduces the gain of the lower transistor.']] })
  ];

  EA1.banque(5, {
    titre:'The three basic amplifier configurations',
    idee:'Three terminals, two ports: one terminal is common, hence three configurations. The common emitter amplifies power, the common collector current, the common base voltage. A single method: superposition, AC circuit, two-port. A stage becomes three numbers, <span class="qf"><i>A</i><sub>v0</sub></span>, <span class="qf"><i>R</i><sub>in</sub></span> and <span class="qf"><i>R</i><sub>out</sub></span>, and the unloaded gain is never the gain you get.',
    minutes:25, tirage:10, items:items });
})();
