/* EA1 question bank, chapter 2 (English): Time-domain analysis.
 * Translation of assets/bank/ch2.js: same ids, same values, same figures. Format: see assets/eval.js.
 * Chapter taught as an overview: recognise the right tool, understand the RC; no heavy calculation. */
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
  function L(h, s){ return { h:'ch2.html#'+h, s:s }; }
  var RR = [1000, 2200, 4700, 10000, 22000, 47000], CC = [10e-9, 22e-9, 47e-9, 100e-9, 220e-9, 470e-9, 1e-6];
  // unitless number: 3 significant figures, decimal point, comma between thousands
  function nb(x){ var v = +(+x).toPrecision(3), a = Math.abs(v), e = Math.floor(a), d = String(+(a-e).toFixed(6)).slice(2);
    var s = String(e).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d.slice(0, Math.max(0, 3 - String(e).replace(/^0$/,'').length)) : '');
    return (v < 0 ? '−' : '') + s.replace(/\.$/, ''); }

  var items = [

  /* ---------- 2.1 Signals ---------- */
  fixe({ id:'2-01', t:'A', l:[L('c2-sec-signaux','§ 2.1 Signals that vary in time')],
    q:'Can a symmetrical square wave, of frequency $f$ and amplitude $U$, be written as a sum of sinusoids? If so, which ones?',
    o:[['Yes: sinusoids of frequencies $f$, 3$f$, 5$f$… (odd harmonics), with amplitudes 4$U$/π, 4$U$/(3π), 4$U$/(5π)…',1,'This is Fourier’s idea: the same signal can be viewed in time or as a set of frequencies. The more harmonics are added, the closer you get to steep edges.'],
       ['No: a square wave has nothing sinusoidal about it, it contains no sinusoid.',0,'Tempting, because the shape looks like no sinusoid. Yet the sum of a few odd harmonics already reproduces the square wave well.'],
       ['Yes, but only one: the sinusoid of frequency $f$ and amplitude $U$.',0,'A single sinusoid has no steep edges; it is the high-order harmonics that build them.'],
       ['Yes: all frequencies $f$, 2$f$, 3$f$, 4$f$…, with the same amplitude.',0,'A symmetrical square wave contains only odd harmonics, and their amplitude decreases as 1/$n$.']] }),

  /* ---------- 2.2–2.3 The RC, the equation, τ ---------- */
  fixe({ id:'2-02', t:'E', c:1, l:[L('c2-sec-methodes12','§ 2.3 Methods 1 and 2')],
    fig:S.rc({e:'u_e',ev:'0 → U',Rv:'',Cv:''}),
    q:'The capacitor is discharged. At $t$ = 0, $u_e$ jumps suddenly from 0 to $U$. What is $u_C$ just after the edge?',
    o:[['0: the voltage of a capacitor cannot jump; it starts from its previous value and then moves towards $U$.',1,'$i = C$ d$u_C$/d$t$: a jump in $u_C$ would require an infinite current. This is the “memory” of the capacitor: at each edge, it starts again from the value it had reached.'],
       ['$U$: the capacitor follows the source immediately.',0,'That is the behaviour of a resistor, which has no memory. The capacitor integrates the current.'],
       ['$U$/2: the voltage is shared between $R$ and $C$.',0,'A fixed sharing exists only for two resistors. Just after the edge, $R$ receives the whole voltage $U$.'],
       ['0.63 $U$.',0,'0.63 $U$ is reached after one time constant τ, not just after the edge.']] }),
  tpl({ id:'2-03', t:'E', c:1, l:[L('c2-sec-methodes12','§ 2.3 Method 2: the differential equation')],
    gen:function(R){
      var r = R.pick(RR), c = R.pick(CC), tau = r*c;
      return { fig:S.rc({e:'u_e',ev:'0 → U',Rv:R.f(r,'Ω'),Cv:R.f(c,'F')}),
        q:'At $t$ = 0, $u_e$ goes from 0 to $U$; the capacitor is discharged. After how long does $u_C$ reach 63 % of $U$?', o:[
        [R.f(tau,'s'),1,'The solution is $u_C = U$(1 − e<sup>−<i>t</i>/τ</sup>) with τ = $RC$; at $t$ = τ, 1 − e<sup>−1</sup> ≈ 0.63.'],
        [R.f(5*tau,'s'),0,'5τ is the time after which the charge is practically complete (99.3 %), not the 63 % instant.'],
        [R.f(tau*Math.LN2,'s'),0,'$RC$ ln 2 is the instant when $u_C$ reaches half of $U$, not 63 %.'],
        [R.f(2*Math.PI*tau,'s'),0,'2π$RC$ = 1/$f_c$: this is the period at the cut-off frequency, not the time constant.']] };
    }}),
  tpl({ id:'2-04', t:'A', c:1, l:[L('c2-sec-methodes12','§ 2.3 Method 2: the differential equation')],
    gen:function(R){
      var r = R.pick(RR), c = R.pick(CC), tau = r*c, k = R.pick([0.5,2,3]), U = R.pick([5,10,12]), t = k*tau;
      return { fig:S.rc({e:'u_e',ev:'0 → '+R.f(U,'V'),Rv:R.f(r,'Ω'),Cv:R.f(c,'F')}),
        q:'At $t$ = 0, $u_e$ goes from 0 to '+R.f(U,'V')+'; the capacitor is discharged. What is $u_C$ at $t$ = '+R.f(t,'s')+'?', o:[
        [R.f(U*(1-Math.exp(-k)),'V'),1,'τ = $RC$ = '+R.f(tau,'s')+', so $t$/τ = '+String(k)+' and $u_C = U$(1 − e<sup>−<i>t</i>/τ</sup>).'],
        [R.f(U*Math.exp(-k),'V'),0,'This is the shape of the discharge, $U$e<sup>−<i>t</i>/τ</sup>. Here the capacitor charges towards $U$.'],
        [R.f(U*(1-Math.exp(-1/k)),'V'),0,'The ratio is inverted: the exponent is −$t$/τ, not −τ/$t$.'],
        [R.f(U*Math.min(k,1),'V'),0,'The charge is not linear: the tangent at the origin reaches $U$ in τ, but the curve slows down and reaches $U$ only asymptotically.']] };
    }}),
  tpl({ id:'2-05', t:'E', c:1, l:[L('c2-sec-methodes12','§ 2.3 The square wave'),L('c2-sec-question','§ 2.2 The RC and the square wave')],
    gen:function(R){
      var r = R.pick(RR), c = R.pick(CC), tau = r*c, m = R.pick([20,40,0.2,0.1]), T = m*tau, lent = m > 1;
      var A = 'A square wave with rounded edges: in each half-period, $u_C$ has time to reach ±$U$.',
          B = 'A small, almost triangular signal around 0, with an amplitude much smaller than $U$.';
      return { fig:S.rc({e:'u_e',ev:'±U',Rv:R.f(r,'Ω'),Cv:R.f(c,'F')}),
        q:'$u_e$ is a symmetrical square wave ±$U$ of period $T$ = '+R.f(T,'s')+'. In steady state, what does $u_C$ look like?', o:[
        [lent?A:B,1,lent?'τ = $RC$ = '+R.f(tau,'s')+' and $T$/2 = '+String(m/2)+' τ ≫ 5τ: at each edge, the capacitor starts again from ±$U$ and has time to reach the new value.'
                       :'τ = $RC$ = '+R.f(tau,'s')+' and $T$ = '+String(m)+' τ: the half-period is much shorter than τ, so the capacitor only has time to follow a small piece of exponential, almost a straight line.'],
        [lent?B:A,0,lent?'That would be the case for $T$ ≪ τ. Here the period is long compared with τ.':'That would be the case for $T$ ≫ τ. Here the half-period is too short for $u_C$ to reach ±$U$.'],
        ['Exactly the same square wave as $u_e$, with no rounding at all.',0,'That would forget the memory of the capacitor: its voltage cannot jump at the edges.'],
        ['A sinusoid of frequency 1/$T$ and amplitude $U$.',0,'The circuit is linear, but it does not keep only the fundamental, and without loss: the response is still made of pieces of exponential.']] };
    }}),

  /* ---------- 2.4 Euler ---------- */
  fixe({ id:'2-06', t:'E', l:[L('c2-sec-euler','§ 2.4 Method 3: numerical calculation')],
    q:'Euler’s method replaces d$u_C$/d$t$ with ($u_C$($t$ + Δ$t$) − $u_C$($t$))/Δ$t$ and advances step by step. What does it give?',
    o:[['An approximation, point by point, which is better the smaller the step Δ$t$; a small step costs computation.',1,'This is, in minimal form, the machinery of simulators: it applies to almost any circuit, but gives neither a general law nor an analytical form.'],
       ['The exact solution, whatever the step.',0,'A common misconception: “Euler is exact”. Replacing a derivative with a finite difference introduces an error, visible with a large step.'],
       ['Better accuracy with a large step, because there are fewer steps at which to go wrong.',0,'It is the opposite: a large step follows the curvature of the solution poorly.'],
       ['A literal formula for $u_C$($t$), like the differential equation.',0,'Numerical calculation gives only values, not an expression in terms of $R$ and $C$.']] }),
  tpl({ id:'2-07', t:'E', c:1, l:[L('c2-sec-euler','§ 2.4 Method 3: numerical calculation')],
    gen:function(R){
      var U = R.pick([5,10,12]), u0 = U*R.pick([0.25,0.5,0.75]), h = R.pick([0.5,0.1]), hs = h===0.5?'τ/2':'τ/10';
      return { fig:S.rc({e:'u_e',ev:R.f(U,'V'),Rv:'',Cv:''}),
        q:'$u_e$ is '+R.f(U,'V')+'. At time $t$, $u_C$ = '+R.f(u0,'V')+'. With Euler’s method, $u_C$($t$ + Δ$t$) ≃ $u_C$($t$) + Δ$t$ ($u_e$ − $u_C$($t$))/($RC$), and a step Δ$t$ = '+hs+', what is $u_C$ one step later?', o:[
        [R.f(u0+h*(U-u0),'V'),1,'Δ$t$/($RC$) = '+String(h)+': '+R.f(u0,'V')+' + '+String(h)+' × ('+R.f(U,'V')+' − '+R.f(u0,'V')+').'],
        [R.f(U-(U-u0)*Math.exp(-h),'V'),0,'This is the exact solution of the equation, not the Euler step. The difference between the two is precisely the error of the method.'],
        [R.f(u0+h*U,'V'),0,'$u_C$($t$) was not subtracted: the charging current is proportional to $u_e$ − $u_C$, not to $u_e$.'],
        [R.f(u0+(U-u0)/h,'V'),0,'The ratio is inverted: you multiply by Δ$t$/τ, not by τ/Δ$t$. The result even exceeds $u_e$, which is impossible.']] };
    }}),
  fixe({ id:'2-08', t:'A', l:[L('c2-sec-euler','§ 2.4 Method 3: numerical calculation')],
    q:'RC driven by a step $U$, step size Δ$t$ = τ/2. Euler gives 0.50 $U$, 0.75 $U$, 0.875 $U$; the exact solution is 0.39 $U$, 0.63 $U$, 0.78 $U$ at the same instants. What do you conclude?',
    o:[['The step is too large: with Δ$t$ = τ/10, the difference becomes almost invisible, at the cost of five times more computation.',1,'The trade-off between accuracy and computational cost is at the heart of the numerical method.'],
       ['The exact solution is wrong, since numerical calculation is more modern.',0,'The exact solution is the reference; Euler approximates it.'],
       ['A larger step should be taken to reach the final value faster.',0,'A larger step increases the error; it can even make the calculation unstable.'],
       ['Euler does not apply to the RC.',0,'It does apply; the course shows it precisely on the RC, to see the tool “bare”.']] }),

  /* ---------- 2.5 Fourier, phasors, Bode ---------- */
  fixe({ id:'2-09', t:'A', l:[L('c2-sec-phaseurs','§ 2.5 Method 4: phasors and impedances')],
    q:'The impedance of a capacitor is $Z_C$ = 1/(j$Cω$). How does it behave at DC and at very high frequency?',
    o:[['At DC, like an open circuit ($|Z_C|$ → ∞); at very high frequency, like a short circuit ($|Z_C|$ → 0).',1,'The magnitude 1/($Cω$) decreases as the frequency increases. For the inductor, $Z_L$ = j$Lω$, it is the opposite.'],
       ['At DC, like a short circuit; at high frequency, like an open circuit.',0,'This is the behaviour of the inductor ($Z_L$ = j$Lω$), confused with that of the capacitor.'],
       ['Like a fixed resistance, whatever the frequency.',0,'This is precisely what distinguishes $C$ and $L$ from $R$: their impedance depends on ω.'],
       ['Like an open circuit in both cases.',0,'True at DC only: at high frequency, the capacitor lets the signal through.']] }),
  tpl({ id:'2-10', t:'E', c:1, l:[L('c2-sec-phaseurs','§ 2.5 Transfer function and Bode plot')],
    gen:function(R){
      var r = R.pick(RR), c = R.pick(CC), fc = 1/(2*Math.PI*r*c);
      return { fig:S.rc({ac:true,e:'u_e',ev:'',Rv:R.f(r,'Ω'),Cv:R.f(c,'F')}),
        q:'Output across $C$, $H$(j$ω$) = 1/(1 + j$ωRC$). What is the cut-off frequency $f_c$ of this filter?', o:[
        [R.f(fc,'Hz'),1,'$f_c$ = 1/(2π$RC$). Below it, the RC passes the signal; above it, the RC attenuates.'],
        [R.f(1/(r*c),'Hz'),0,'1/($RC$) is the cut-off angular frequency $ω_c$ in rad/s, not the frequency in hertz: the division by 2π is missing.'],
        [R.f(2*Math.PI/(r*c),'Hz'),0,'Multiplied by 2π instead of dividing: $ω$ = 2π$f$, so $f$ = $ω$/(2π).'],
        [R.f(fc*1000,'Hz'),0,'Power-of-ten error in the product $RC$: watch the prefixes (k, n, µ).']] };
    }}),
  tpl({ id:'2-11', t:'A', c:1, l:[L('c2-sec-phaseurs','§ 2.5 Transfer function and Bode plot')],
    gen:function(R){
      var r = R.pick(RR), c = R.pick(CC), fc = 1/(2*Math.PI*r*c), m = R.pick([0.5,2,3,5]), U = R.pick([1,2,5,10]), f = m*fc;
      return { fig:S.rc({ac:true,e:'u_e',ev:'',Rv:R.f(r,'Ω'),Cv:R.f(c,'F')}),
        q:'$u_e$ is a sinusoid of amplitude '+R.f(U,'V')+' and frequency '+R.f(f,'Hz')+'. What is the amplitude of $u_C$ in steady state?', o:[
        [R.f(U/Math.sqrt(1+m*m),'V'),1,'$f_c$ = 1/(2π$RC$) = '+R.f(fc,'Hz')+', so $f$/$f_c$ = '+String(m)+' and $|H|$ = 1/√(1 + ($f$/$f_c$)²).'],
        [R.f(U/m,'V'),0,'This is the −20 dB per decade asymptote, valid only well above $f_c$; near $f_c$, it is clearly wrong.'],
        [R.f(U/(1+m),'V'),0,'The magnitudes were added: $|1 + jx|$ = √(1 + $x$²), not 1 + $x$.'],
        [R.f(U,'V'),0,'The capacitor is not transparent: at this frequency, its impedance is comparable to $R$ and the divider attenuates.']] };
    }}),
  fixe({ id:'2-12', t:'E', l:[L('c2-sec-phaseurs','§ 2.5 Bode plot')],
    q:'On the Bode plot of the RC (output across $C$), what do you read at the cut-off frequency $f_c$ = 1/(2π$RC$), and beyond it?',
    o:[['At $f_c$, the gain is −3 dB and the phase −45°; beyond it, the gain falls by 20 dB per decade.',1,'−3 dB corresponds to $|H|$ = 1/√2 ≈ 0.707. The RC is a low-pass filter.'],
       ['At $f_c$, the gain is −6 dB and the phase −90°.',0,'−6 dB would be $|H|$ = 1/2, and −90° is the limiting phase, reached only far above $f_c$.'],
       ['At $f_c$, the gain drops to zero: the signal is cut off.',0,'“Cut-off” does not mean removal: the signal is attenuated by only 3 dB, then more and more.'],
       ['Beyond $f_c$, the gain rises by 20 dB per decade.',0,'The capacitor short-circuits the output as the frequency increases: the gain falls.']] }),
  fixe({ id:'2-13', t:'E', l:[L('c2-sec-phaseurs','§ 2.5 Method 4: Fourier and phasors')],
    q:'You want to predict the output of a diode rectifier driven by a 10 V square wave. Can you decompose the square wave into sinusoids, compute the response to each with phasors, then add them up?',
    o:[['No: adding the responses assumes a linear circuit (superposition). The diode, in large signal, is not linear.',1,'Fourier describes any periodic signal, but the phasor method analyses only linear circuits.'],
       ['Yes: Fourier applies to all circuits, since it applies to all signals.',0,'A common misconception. Decomposing the signal is always possible; adding the responses is possible only if the circuit is linear.'],
       ['Yes, provided enough harmonics are taken.',0,'The number of harmonics changes nothing: it is superposition that is not allowed.'],
       ['Yes, if the diode is replaced by its static resistance.',0,'The diode conducts or blocks depending on the sign: a single resistance does not describe it for a 10 V signal.']] }),

  /* ---------- 2.6 Representation, regime, Laplace ---------- */
  fixe({ id:'2-14', t:'E', l:[L('c2-sec-laplace','§ 2.6 Time, frequency, transient, steady state')],
    q:'Does “frequency-domain analysis” mean “steady state”?',
    o:[['No: time / frequency is the choice of representation; transient / steady state is a phase in the life of the circuit. These are two separate questions.',1,'The course map crosses the two: a steady state can be written in time, and a transient can be handled in frequency (Laplace).'],
       ['Yes: in frequency, only the steady state is described.',0,'That is true of phasors only; the Laplace transform handles the transient in a frequency representation.'],
       ['Yes, and time-domain analysis means transient.',0,'A common confusion: $u$($t$) = $U_m$ cos($ωt$ + $φ$) is a time description of a steady state.'],
       ['No: frequency-domain analysis describes only the transient.',0,'Phasors, a frequency tool, describe precisely only the steady state.']] }),
  fixe({ id:'2-15', t:'E', l:[L('c2-sec-laplace','§ 2.6 The Laplace transform')],
    q:'What is the Laplace transform used for in this course?',
    o:[['To handle transient and steady state in a single algebra, for a linear circuit; with $s$ = j$ω$, you get back the phasors.',1,'The impedances become $Z_C$ = 1/($sC$), $Z_L$ = $sL$: the same generalised Ohm’s law as phasors, with j$ω$ replaced by $s$.'],
       ['Only for the transient: the steady state belongs to phasors.',0,'A common misconception: “Laplace is only for transients”. The Laplace response also contains the steady-state term.'],
       ['To analyse non-linear circuits, such as the relaxation oscillator.',0,'Laplace assumes a linear, time-invariant circuit; it does not apply as such to thresholds.'],
       ['To replace measurement: it gives the real behaviour, all effects included.',0,'That is what measurement gives. Laplace gives the behaviour of the linear model.']] }),
  fixe({ id:'2-16', t:'A', c:1, l:[L('c2-sec-laplace','§ 2.6 Poles and response')],
    fig:S.rc({e:'u_e',ev:'0 → U',Rv:'10 kΩ',Cv:'100 nF'}),
    q:'Response of this RC (τ = 1 ms) to a step $U$. In Laplace, it has two poles. Which one produces the transient, and where is it?',
    o:[['The pole of the circuit, $s$ = −1/τ = −1000 s<sup>−1</sup>: it gives the exponential e<sup>−<i>t</i>/τ</sup>, which dies out.',1,'The pole $s$ = 0 belongs to the source (the step) and gives the constant that remains: the steady state. The further left a pole is, the faster its exponential dies out.'],
       ['The pole $s$ = 0 of the source.',0,'A pole at 0 gives a constant: this is the steady state, not the transient.'],
       ['A pole of the circuit at $s$ = +1000 s<sup>−1</sup>.',0,'Sign error: a pole on the right would give an exponential that diverges. The RC is stable.'],
       ['A pole of the circuit at $s$ = −159 s<sup>−1</sup>.',0,'159 = 1/(2π τ) in hertz: this is $f_c$, confused with the position of the pole, which is −1/τ in s<sup>−1</sup>.']] }),
  fixe({ id:'2-17', t:'A', l:[L('c2-sec-retroaction','§ 2.9 Stability and poles'),L('c2-sec-laplace','§ 2.6')],
    q:'A feedback system has a pole at $s$ = +200 s<sup>−1</sup>. What does its response to a small disturbance do?',
    o:[['It grows as e<sup>200<i>t</i></sup>: the system is unstable, and the growth stops only at saturation.',1,'A pole on the left gives an exponential that dies out; a pole on the right, an exponential that diverges. You read stability without solving any equation.'],
       ['It dies out very quickly, in 1/200 s.',0,'That would be the case for a pole at −200 s<sup>−1</sup>; here the sign is positive.'],
       ['It oscillates at 200 Hz with a constant amplitude.',0,'A sustained oscillation corresponds to poles on the imaginary axis, not to a positive real pole.'],
       ['Nothing special: only the absolute value of the pole matters.',0,'It is the sign of the real part that decides stability.']] }),

  /* ---------- 2.7 Overview ---------- */
  fixe({ id:'2-18', t:'E', l:[L('c2-sec-panorama','§ 2.7 Which method to choose?')],
    q:'Between measurement, the differential equation, numerical calculation and Fourier-phasors, which method should be chosen?',
    o:[['The one that suits the need: you weigh accuracy, cost, available time and what you want to know.',1,'Each method has what it gives, what it requires and its limit. As long as the circuit remains linear, you stay within systematic analysis.'],
       ['Always the most accurate one.',0,'The most accurate is not always available or useful: an estimate is often enough.'],
       ['Always numerical calculation, since it works almost everywhere.',0,'It gives neither a general law nor an analytical form: you cannot see the influence of $R$ and $C$.'],
       ['Always the differential equation, because it is exact.',0,'It quickly becomes difficult as soon as the sources and the network get more complicated.']] }),
  fixe({ id:'2-19', t:'A', l:[L('c2-sec-methodes12','§ 2.3 Method 1: measure'),L('c2-sec-panorama','§ 2.7')],
    q:'Why can the engineer not rely on oscilloscope measurement alone?',
    o:[['A measurement answers for one circuit, one frequency and one set of values; it does not provide the law, and it assumes the circuit already exists.',1,'Hence the need to also know how to write the equation (method 2).'],
       ['Because measurement is always wrong.',0,'On the contrary, it gives the real behaviour, all effects included; its limit lies elsewhere.'],
       ['Because an oscilloscope cannot see square waves.',0,'It sees them very well, with their rise times.'],
       ['Because measurement applies only to non-linear circuits.',0,'It applies to any circuit that exists on the bench.']] }),

  /* ---------- 2.8 Relaxation oscillator ---------- */
  fixe({ id:'2-20', t:'E', c:1, l:[L('c2-sec-oscillateur','§ 2.8 The relaxation oscillator')],
    fig:S.relax({}),
    q:'Why can this oscillator not be described by a single differential equation valid at every instant, like the RC?',
    o:[['Because the rule changes at each threshold: the circuit must be followed state by state (output at +$V_sat$, then at −$V_sat$), by incremental inspection.',1,'As soon as linear parts (the RC) are mixed with thresholds (two states), the analysis is no longer systematic.'],
       ['Because the capacitor no longer obeys $i = C$ d$u$/d$t$.',0,'It still obeys it; what changes at each switching is the voltage towards which it charges.'],
       ['Because the operational amplifier is unknown.',0,'Its behaviour seen from outside is enough: a two-state comparator.'],
       ['It can: it is the RC equation with $u_e = u_s$.',0,'$u_s$ is not a given source: it switches depending on $u_C$. The equation is valid only piecewise.']] }),
  fixe({ id:'2-21', t:'E', c:1, l:[L('c2-sec-oscillateur','§ 2.8 The operational amplifier as a black box')],
    fig:S.relax({}),
    q:'The op-amp has a gain $A$ ≈ 10<sup>5</sup> and saturates at ±$V_sat$. In this oscillator, can you write $u_+$ ≃ $u_−$?',
    o:[['No: the positive feedback through $R_1$, $R_2$ wins; the op-amp works as a comparator, its output is at +$V_sat$ or at −$V_sat$.',1,'$u_+$ ≃ $u_−$ is not a rule of the op-amp; it is a consequence of dominant negative feedback, without saturation. It is the circuit that sets the operating mode.'],
       ['Yes: it is always true for an op-amp.',0,'A common misconception. Without dominant negative feedback, nothing brings the difference back towards zero.'],
       ['Yes, because $R$ and $C$ form a negative feedback.',0,'It exists, but it is slow: at the threshold, the instantaneous positive feedback wins.'],
       ['No, because the input currents of the op-amp are not zero.',0,'In the course model, they are zero; the reason is the comparator mode.']] }),
  tpl({ id:'2-22', t:'A', c:1, l:[L('c2-sec-oscillateur','§ 2.8 The relaxation oscillator')],
    gen:function(R){
      var pr = R.pick([[10e3,22e3],[10e3,47e3],[22e3,10e3],[47e3,10e3],[10e3,20e3],[20e3,10e3]]), r1 = pr[0], r2 = pr[1], Vs = R.pick([10,12,13.5]), k = r1/(r1+r2);
      return { fig:S.relax({R1v:R.f(r1,'Ω'),R2v:R.f(r2,'Ω')}),
        q:'The output saturates at ±'+R.f(Vs,'V')+'. Between which thresholds does the voltage $u_C$ oscillate?', o:[
        ['±'+R.f(k*Vs,'V'),1,'$u_+ = k u_s$ with $k = R_1$/($R_1 + R_2$) = '+String(+k.toFixed(3))+': the thresholds are ±$kV_sat$, and the capacitor oscillates between them.'],
        ['±'+R.f(Vs*r2/(r1+r2),'V'),0,'Divider inverted: $u_+$ is taken across $R_1$, so $k = R_1$/($R_1 + R_2$).'],
        ['±'+R.f(Vs,'V'),0,'The capacitor charges towards ±$V_sat$, but never gets there: the output switches as soon as $u_C$ reaches ±$kV_sat$.'],
        ['±'+R.f(Vs*r1/r2,'V'),0,'A voltage divider gives $R_1$/($R_1 + R_2$), not the ratio $R_1$/$R_2$.']] };
    }}),
  tpl({ id:'2-23', t:'E', c:1, l:[L('c2-sec-oscillateur','§ 2.8 The period')],
    gen:function(R){
      var pr = R.pick([[10e3,10e3],[10e3,20e3],[20e3,10e3],[22e3,22e3],[47e3,47e3]]), r1 = pr[0], r2 = pr[1], r = R.pick([10e3,22e3,47e3]), c = R.pick([10e-9,22e-9,47e-9,100e-9]);
      var k = r1/(r1+r2), tau = r*c, l = Math.log((1+k)/(1-k));
      return { fig:S.relax({Rv:R.f(r,'Ω'),Cv:R.f(c,'F'),R1v:R.f(r1,'Ω'),R2v:R.f(r2,'Ω')}),
        q:'What is the period $T$ of the square wave $u_s$? (One half-cycle: $u_C$ goes from −$kV_sat$ to +$kV_sat$ while charging towards +$V_sat$.)', o:[
        [R.f(2*tau*l,'s'),1,'$k$ = '+String(+k.toFixed(3))+'; $T$ = 2$RC$ ln((1 + $k$)/(1 − $k$)), two identical half-cycles.'],
        [R.f(tau*l,'s'),0,'This is only one half-cycle: the period includes the charge and the discharge.'],
        [R.f(2*tau,'s'),0,'The logarithm was forgotten: the duration depends on the thresholds, hence on $k$.'],
        [R.f(2*tau*Math.log(1/(1-k)),'s'),0,'The capacitor does not start from 0 at each half-cycle, but from −$kV_sat$: its memory matters.']] };
    }}),

  /* ---------- 2.9 Feedback ---------- */
  fixe({ id:'2-24', t:'E', c:1, l:[L('c2-sec-retroaction','§ 2.9 Abstracting through feedback')],
    fig:S.retro({}),
    q:'With negative feedback, $H_f$ = $A$/(1 + $Ak$). If $|Ak|$ ≫ 1, $H_f$ ≃ 1/$k$. Why is this result valuable?',
    o:[['The behaviour is set by the feedback network $k$ (resistors), not by $A$, whose value varies from one unit to another.',1,'It is also an abstraction: to write $H_f$, you do not need to know what is inside block $A$.'],
       ['It shows that the gain $A$ of the amplifier is useless.',0,'Without a large $A$, the condition $|Ak|$ ≫ 1 fails and $H_f$ ≠ 1/$k$.'],
       ['It gives a gain larger than $A$.',0,'$H_f$ ≃ 1/$k$ is much smaller than $A$: gain is traded for accuracy.'],
       ['It is valid only at DC.',0,'With Laplace, $A$($s$) and $k$($s$) may depend on frequency; the condition $|Ak|$ ≫ 1 is read frequency by frequency.']] }),
  tpl({ id:'2-25', t:'E', c:1, l:[L('c2-sec-retroaction','§ 2.9 Abstracting through feedback')],
    gen:function(R){
      var A = R.pick([1e5,2e5,5e5]), k = R.pick([0.01,0.02,0.05,0.1]);
      return { fig:S.retro({}),
        q:'Negative feedback: $A$ = '+nb(A)+', $k$ = '+String(k)+'. To better than 1 %, what is the closed-loop gain $u_s$/$u_e$?', o:[
        [nb(1/k),1,'$Ak$ = '+nb(A*k)+' ≫ 1, so $H_f$ = $A$/(1 + $Ak$) ≃ 1/$k$.'],
        [nb(A),0,'This is the open-loop gain: the loop divides it by 1 + $Ak$.'],
        [nb(A*k),0,'This is the loop gain $Ak$, used to judge accuracy, not the gain of the closed-loop system.'],
        [nb(k),0,'The closed-loop gain is the inverse of $k$, not $k$ itself.']] };
    }}),
  tpl({ id:'2-26', t:'A', c:1, l:[L('c2-sec-retroaction','§ 2.9 Laplace makes feedback workable')],
    gen:function(R){
      var A = R.pick([20,50,100]), k = R.pick([0.1,0.2]);
      return { fig:S.retro({}),
        q:'Negative feedback with an amplifier of modest gain: $A$ = '+A+', $k$ = '+String(k)+'. What is the closed-loop gain?', o:[
        [nb(A/(1+A*k)),1,'$H_f$ = $A$/(1 + $Ak$) with $Ak$ = '+String(A*k)+'.'],
        [nb(1/k),0,'1/$k$ assumes $|Ak|$ ≫ 1; here $Ak$ = '+String(A*k)+', so the approximation is not valid.'],
        [nb(A/(1-A*k)),0,'Sign error: $A$/(1 − $Ak$) is the formula for positive feedback.'],
        [nb(A),0,'This is the gain without the loop.']] };
    }}),
  fixe({ id:'2-27', t:'A', c:1, l:[L('c2-sec-retroaction','§ 2.9 Laplace makes feedback workable')],
    fig:S.retro({A:'A(s)'}),
    q:'A single-pole amplifier, $A$($s$) = $A_0$/(1 + $s$/$ω_p$), is placed in negative feedback with fraction $k$. What happens to the gain and the bandwidth?',
    o:[['The gain is divided by 1 + $A_0k$, and the pole is pushed from −$ω_p$ to −$ω_p$(1 + $A_0k$): the bandwidth is multiplied by the same factor.',1,'Gain is traded for bandwidth, and this is read directly from the position of the pole.'],
       ['Gain and bandwidth are both multiplied by 1 + $A_0k$.',0,'The closed-loop gain cannot exceed $A_0$: negative feedback reduces it.'],
       ['The gain falls, the bandwidth does not change.',0,'The pole moves: $H_f$($s$) has its pole at −$ω_p$(1 + $A_0k$).'],
       ['Nothing changes: feedback does not modify the poles.',0,'The poles of $H_f$ are the roots of 1 + $Ak$ = 0: the loop moves them.']] }),
  fixe({ id:'2-28', t:'A', c:1, l:[L('c2-sec-retroaction','§ 2.9 Positive feedback')],
    fig:S.retro({signe:'+'}),
    q:'With positive feedback, $H_f$ = $A$/(1 − $Ak$). With $A$($s$) = $A_0$/(1 + $s$/$ω_p$) and $A_0k$ > 1, what happens?',
    o:[['The pole moves to the right, to $s$ = $ω_p$($A_0k$ − 1): the slightest variation grows exponentially, up to saturation.',1,'This is the runaway that precedes the switching of the relaxation oscillator; at saturation, the linear framework of Laplace also stops.'],
       ['The gain becomes very accurate, equal to 1/$k$.',0,'That accuracy belongs to negative feedback.'],
       ['The system settles faster.',0,'Positive feedback reinforces variations: it creates thresholds and switching.'],
       ['The output oscillates indefinitely as a pure sinusoid.',0,'A positive real pole gives a divergence, not a sustained sinusoid.']] }),

  /* ---------- 2.11 Roadmap ---------- */
  fixe({ id:'2-29', t:'E', l:[L('c2-sec-feuille','§ 2.11 Roadmap')],
    q:'Faced with a circuit whose signals vary in time, what is the first question to ask?',
    o:[['Am I in the systematic case? Linear circuit: four methods to choose from. Thresholds or non-linearities: state-by-state inspection.',1,'The question is not “which equation?”. A complex real system is often understood through abstraction (feedback, two-ports, functional blocks).'],
       ['Which differential equation should I write?',0,'That starts with calculating: for the relaxation oscillator, no single equation exists.'],
       ['What numerical step size should I use?',0,'Numerical calculation is one method among others; you first need to know which case you are in.'],
       ['What is the cut-off frequency?',0,'It makes sense only for a linear circuit in sinusoidal steady state: that is already a choice of method.']] })
  ];

  EA1.banque(2, {
    titre:'Time-domain analysis',
    idee:'An overview chapter. The RC driven by a square wave serves as a case study for four methods: measure, write the differential equation (τ = <span class="qf"><i>RC</i></span>), advance step by step (Euler), move to frequency (Fourier, phasors, Bode). Laplace extends them: transient and steady state in a single algebra, poles and stability. When thresholds appear (the relaxation oscillator), the circuit is followed state by state. Feedback is an abstraction: with negative feedback, the gain is about <span class="qf">1/<i>k</i></span>.',
    minutes:15, tirage:8, items:items });
})();
