/* Pestaña "Parciales": qué toman, simulacros y práctica por tipo de ejercicio.
   Usa los helpers de index.html: r, $, tex, store, show, cur, renderModule. */

/* ---------- tipos de ejercicio: qué piden y receta ---------- */
const PT={
dom:{p:1,u:"u1",t:"Dominio y topología",f:"13 de 14",rec:r`<ol><li>Escribí todas las condiciones (raíz \(\ge0\), denominador \(\ne0\), logaritmo \(>0\)) y dibujá la intersección.</li><li>Marcá qué bordes entran (línea llena) y cuáles no (punteada).</li><li>Abierto: ¿algún punto del borde pertenece? Cerrado: ¿falta algún punto del borde? Conexo: ¿se puede unir todo sin salir?</li><li>Conjunto de nivel: resolvé \(f=k\) y <b>quedate sólo con lo que cae en el dominio</b>.</li></ol>`},
ext:{p:1,u:"u5",t:"Extremos",f:"14 de 14",rec:r`<ol><li>\(\nabla f=(0,0)\) y resolvé el sistema <b>por casos</b>, sin dividir por algo que puede ser 0.</li><li>Descartá los puntos que no están en el dominio.</li><li>\(H=f_{xx}f_{yy}-f_{xy}^2\) en cada punto: \(H>0\) extremo (signo de \(f_{xx}\)), \(H<0\) silla.</li><li>Contestá con punto, tipo y valor de \(f\).</li></ol>`},
imp:{p:1,u:"u4",t:"Función implícita y derivada direccional",f:"11 de 14",rec:r`<ol><li>Verificá las tres hipótesis: \(F(A)=0\), \(F\in C^1\) y la derivada respecto de la variable a despejar \(\ne0\).</li><li>Derivadas: \(-\frac{F_{\text{la otra}}}{F_{\text{la despejada}}}\).</li><li>Como la función es \(C^1\), es diferenciable y vale \(f'(A,\breve v)=\nabla f(A)\cdot\breve v\).</li><li>Máxima: versor de \(\nabla f\), valor \(\|\nabla f\|\). Mínima: el opuesto. Nula: los dos versores perpendiculares.</li></ol>`},
cad:{p:1,u:"u4",t:"Regla de la cadena con Taylor o aproximación lineal",f:"13 de 14",rec:r`<ol><li>Calculá a qué punto manda la función de adentro.</li><li>Del polinomio o la aproximación lineal leé el valor y el gradiente <b>en ese punto</b> (derivando el polinomio y evaluando).</li><li>Multiplicá: \(\nabla h=\nabla f\cdot D\varphi\).</li><li>Armá lo que piden: plano tangente, valor aproximado o versores.</li></ol>`},
cur:{p:1,u:"u3",t:"Curvas y superficies: tangentes y normales",f:"13 de 14",rec:r`<ol><li>Superficie paramétrica: hallá primero los parámetros del punto; normal \(\Sigma_u\times\Sigma_v\).</li><li>Superficie implícita: normal \(\nabla F\).</li><li>Curva intersección: tangente \(\nabla F\times\nabla G\), o parametrizá y derivá.</li><li>Traducí la condición: recta paralela a plano \(\Rightarrow\) tangente \(\cdot\) normal \(=0\); recta ortogonal a superficie \(\Rightarrow\) dirección paralela a la normal.</li></ol>`},
dif:{p:1,u:"u3",t:"Continuidad y diferenciabilidad por definición",f:"4 de 14",rec:r`<ol><li>Continuidad: acotá \(|f|\) por algo que tienda a 0, o mostrá dos caminos distintos.</li><li>Parciales en el punto: <b>siempre por definición</b>.</li><li>Si falta una parcial o no es continua, no es diferenciable y terminaste.</li><li>Si existen las parciales, planteá el límite de la definición.</li></ol>`},
flu:{p:2,u:"u10",t:"Flujo (directo o con Gauss)",f:"12 de 13",rec:r`<ol><li>¿Superficie cerrada, o el campo tiene funciones desconocidas? Pensá en Gauss.</li><li>Si es abierta y usás Gauss, cerrala con tapas y restá su flujo.</li><li>Si vas directo: parametrizá, calculá la normal y fijate que apunte hacia donde piden.</li><li>Escribí las hipótesis y la orientación. Es parte del ejercicio.</li></ol>`},
cir:{p:2,u:"u10",t:"Circulación (potencial, Green o Stokes)",f:"13 de 13",rec:r`<ol><li>¿Es de gradientes? Entonces \(\varphi(B)-\varphi(A)\).</li><li>Plana: Green. Si la curva es abierta, cerrala con un segmento y restalo.</li><li>En el espacio y cerrada: Stokes, con la superficie más simple que tenga ese borde.</li><li>Si el dominio tiene un agujero, aplicá Green en la región entre las dos curvas.</li></ol>`},
edo:{p:2,u:"u6",t:"Ecuaciones diferenciales",f:"12 de 13",rec:r`<ol><li>Ortogonales: eliminá la constante, cambiá \(y'\) por \(-\frac1{y'}\) y resolvé.</li><li>Líneas de campo de \((P,Q)\): \(y'=\frac QP\).</li><li>«Hallar \(g\) tal que…»: Green o Gauss te dejan una ecuación lineal en \(g\).</li><li>Usá la condición inicial al final y verificá.</li></ol>`},
vol:{p:2,u:"u8",t:"Integrales triples: volumen y masa",f:"9 de 13",rec:r`<ol><li>Igualá las superficies: eso te da la proyección.</li><li>Elegí coordenadas según lo que aparece: \(x^2+y^2\) cilíndricas, \(x^2+y^2+z^2\) esféricas.</li><li>Límites de adentro hacia afuera y <b>no te olvides del jacobiano</b>.</li><li>Masa: metés la densidad en el integrando. «Proporcional a» trae una constante \(k\).</li></ol>`},
are:{p:2,u:"u9",t:"Área de superficie y longitud de curva",f:"5 de 13",rec:r`<ol><li>Parametrizá.</li><li>Curva: \(\int\|g'\|\,dt\). Superficie: \(\iint\|\Sigma_u\times\Sigma_v\|\,du\,dv\).</li><li>Trozo de plano: es el área de la proyección por un factor constante.</li></ol>`}
};

/* ---------- ejercicios: id, tipo, origen, simulacro (o ""), enunciado, resolución, resultado ---------- */
const PE=[
/* Primer parcial, simulacro 1 */
["1a1","dom","Primer parcial 9/5/2026, tema 1","1A",
r`Sea \(f(x,y)=\ln(x^2+y)\,\sqrt{4-x^2-y^2}\).<br>a) Hallá y graficá el dominio. Decidí si es abierto, cerrado y conexo.<br>b) Describí el conjunto de nivel 0.`,
r`<p><b>a)</b> Hace falta \(x^2+y>0\) y \(4-x^2-y^2\ge0\):
\[D=\{y>-x^2,\ x^2+y^2\le4\}\]
Es la parte del disco de radio 2 que queda por encima de la parábola \(y=-x^2\).</p>
<ul><li>No es abierto: \((0,2)\in D\) y es frontera.</li><li>No es cerrado: \((0,0)\) es frontera y no está en \(D\).</li><li>Es conexo: es una sola pieza.</li></ul>
<p><b>b)</b> El producto da 0 si \(\ln(x^2+y)=0\) o si la raíz es 0, siempre dentro de \(D\):</p>
<ul><li>\(y=1-x^2\) con \(x^2+y^2\le4\): el arco de parábola dentro del disco, \(x^2\le\frac{1+\sqrt{13}}2\).</li><li>\(x^2+y^2=4\) con \(y>-x^2\): el arco de circunferencia con \(y>\frac{1-\sqrt{17}}2\).</li></ul>`,
r`\(D=\{y>-x^2,\ x^2+y^2\le4\}\), ni abierto ni cerrado, conexo. Nivel 0: un arco de parábola y un arco de circunferencia.`],
["1a2","ext","Primer parcial 9/5/2026, tema 1","1A",
r`Sea \(f(x,y)=a\,x^2y-2xy+b\,y^3\).<br>a) Hallá \(a\) y \(b\) para que \((1,1)\) sea punto crítico.<br>b) Con esos valores, hallá y clasificá todos los puntos críticos.`,
r`<p><b>a)</b> \(f_x=2axy-2y\) y \(f_y=ax^2-2x+3by^2\). En \((1,1)\): \(2a-2=0\) y \(a-2+3b=0\), así que \(a=1\), \(b=\frac13\).</p>
<p><b>b)</b> \(f_x=2y(x-1)=0\), entonces \(y=0\) o \(x=1\).</p>
<ul><li>\(y=0\): \(x^2-2x=0\), dan \((0,0)\) y \((2,0)\).</li><li>\(x=1\): \(y^2=1\), dan \((1,1)\) y \((1,-1)\).</li></ul>
<p>\(f_{xx}=2y,\ f_{yy}=2y,\ f_{xy}=2x-2\), o sea \(H=4y^2-(2x-2)^2\).</p>
<div class="tw"><table><tr><th>Punto</th><th>\(H\)</th><th>\(f_{xx}\)</th><th>Tipo</th></tr><tr><td>\((1,1)\)</td><td>4</td><td>2</td><td>mínimo local, \(f=-\frac23\)</td></tr><tr><td>\((1,-1)\)</td><td>4</td><td>−2</td><td>máximo local, \(f=\frac23\)</td></tr><tr><td>\((0,0)\) y \((2,0)\)</td><td>−4</td><td></td><td>puntos silla</td></tr></table></div>`,
r`\(a=1,\ b=\frac13\). Mínimo local en \((1,1)\), máximo local en \((1,-1)\), sillas en \((0,0)\) y \((2,0)\).`],
["1a3","imp","Primer parcial 9/5/2026, tema 1","1A",
r`Mostrá que \(\ln(x+y^2-z^2)-xyz=1\) define \(x=g(y,z)\) de clase \(C^1\) cerca de \((x,y,z)=(1,-1,1)\). Hallá el versor de máxima derivada direccional de \(g\) en \((-1,1)\) y el valor de esa derivada.`,
r`<p>\(F=\ln(x+y^2-z^2)-xyz-1\). Hipótesis: \(F(1,-1,1)=\ln1+1-1=0\); \(F\in C^1\) cerca del punto porque el argumento del logaritmo vale \(1>0\); y
\[F_x=\frac1{x+y^2-z^2}-yz=1+1=2\ne0.\]
\[F_y=\frac{2y}{x+y^2-z^2}-xz=-2-1=-3,\qquad F_z=\frac{-2z}{x+y^2-z^2}-xy=-2+1=-1\]
\[\nabla g(-1,1)=\left(-\frac{F_y}{F_x},-\frac{F_z}{F_x}\right)=\left(\tfrac32,\tfrac12\right)\]</p><p>\(g\) es \(C^1\), por lo tanto diferenciable, y la derivada direccional máxima se da en la dirección del gradiente y vale su norma.</p>`,
r`Versor \(\frac{(3,1)}{\sqrt{10}}\), derivada máxima \(\frac{\sqrt{10}}2\).`],
["1a4","cad","Primer parcial 9/5/2026, tema 1","1A",
r`\(f\in C^1\) tiene en \((3,-1)\) la aproximación lineal \(L(u,v)=1+2u-v\). Sea \(h(x,y,z)=f(x+y-z,\ xyz)\). Hallá el plano tangente a la superficie \(h(x,y,z)=8\) en \((1,1,-1)\).`,
r`<p>La función de adentro manda \((1,1,-1)\) a \((3,-1)\). Ahí \(f(3,-1)=L(3,-1)=1+6+1=8\) (el punto está en la superficie) y \(\nabla f(3,-1)=(2,-1)\).</p>
<p>\[\nabla h=f_u\,(1,1,-1)+f_v\,(yz,xz,xy)=2(1,1,-1)-(-1,-1,1)=(3,3,-3)\]
\(\nabla h\ne0\) es normal a la superficie de nivel: \(3(x-1)+3(y-1)-3(z+1)=0\).</p>`,
r`\(x+y-z=3\)`],
["1a5","cur","Primer parcial 9/5/2026, tema 1","1A",
r`Hallá la recta normal a la superficie \(\Sigma(r,s)=(r^2+s^2,\ r+s,\ r-s^2)\) en el punto \((1,1,-1)\).`,
r`<p><b>Parámetros:</b> \(r+s=1\) y \(r^2+s^2=1\) dan \((0,1)\) o \((1,0)\). La tercera, \(r-s^2=-1\), elige \((r,s)=(0,1)\).</p>
<p>\(\Sigma_r=(2r,1,1)=(0,1,1)\) y \(\Sigma_s=(2s,1,-2s)=(2,1,-2)\).
\[\Sigma_r\times\Sigma_s=(-3,\,2,\,-2)\ne0\]</p>`,
r`\(X=(1,1,-1)+t\,(-3,2,-2)\)`],
/* Primer parcial, simulacro 2 */
["1b1","dom","Recuperatorio 14/7/2026","1B",
r`Sea \(f(x,y)=\sqrt{\ln(2x-y+4)}\).<br>a) Hallá el dominio natural.<br>b) Hallá el interior y la frontera de \(T=\{(x,y)\in D:\ f(x,y)^2<\ln5\}\).`,
r`<p><b>a)</b> \(\ln(2x-y+4)\ge0\) equivale a \(2x-y+4\ge1\), que ya garantiza que el logaritmo existe. \(D=\{y\le2x+3\}\).</p>
<p><b>b)</b> \(f^2=\ln(2x-y+4)<\ln5\) agrega \(2x-y+4<5\), es decir \(y>2x-1\). Entonces \(T=\{2x-1\lt y\le2x+3\}\): una franja que incluye sólo la recta de arriba.</p>`,
r`\(D=\{y\le2x+3\}\). Interior de \(T\): \(2x-1\lt y<2x+3\). Frontera: las rectas \(y=2x-1\) e \(y=2x+3\).`],
["1b2","ext","Recuperatorio 14/7/2026","1B",
r`Hallá y clasificá los puntos críticos de \(f(x,y)=x^3-3x+xy^2\) en \(D=\{|x|<2,\ y<1\}\).`,
r`<p>\(f_x=3x^2-3+y^2=0\), \(f_y=2xy=0\).</p><ul><li>\(y=0\): \(x=\pm1\).</li><li>\(x=0\): \(y=\pm\sqrt3\). Pero \((0,\sqrt3)\notin D\) porque \(\sqrt3>1\): se descarta.</li></ul>
<p>\(H=6x\cdot2x-(2y)^2=12x^2-4y^2\).</p>
<ul><li>\((1,0)\): \(H=12>0\), \(f_{xx}=6>0\): mínimo local, \(f=-2\).</li><li>\((-1,0)\): \(H=12>0\), \(f_{xx}=-6<0\): máximo local, \(f=2\).</li><li>\((0,-\sqrt3)\): \(H=-12<0\): silla.</li></ul>`,
r`Mínimo local en \((1,0)\), máximo local en \((-1,0)\), silla en \((0,-\sqrt3)\).`],
["1b3","imp","Recuperatorio 14/7/2026","1B",
r`La ecuación \(x+e^{xy-1}+z^2=3\) define \(x=f(y,z)\) cerca de \((1,1,1)\). Hallá los versores \(\breve v\) para los que la derivada direccional de \(h(y,z)=y^2+yz+f(y,z)\) en \((1,1)\) es nula.`,
r`<p>\(F=x+e^{xy-1}+z^2-3\) es \(C^1\), \(F(1,1,1)=1+1+1-3=0\) y \(F_x=1+y\,e^{xy-1}=2\ne0\). Vale el teorema.</p>
<p>\(F_y=x\,e^{xy-1}=1\), \(F_z=2z=2\). Entonces \(f_y=-\frac12\) y \(f_z=-1\).</p>
<p>\(h_y=2y+z+f_y=3-\frac12=\frac52\) y \(h_z=y+f_z=1-1=0\). Como \(h\) es diferenciable, \(\nabla h\cdot\breve v=\frac52v_1=0\) obliga a \(v_1=0\).</p>`,
r`\(\breve v=(0,1)\) y \(\breve v=(0,-1)\)`],
["1b4","cad","Recuperatorio 14/7/2026","1B",
r`\(g\in C^3\) tiene en \((0,1)\) el polinomio de Taylor de orden 2 \(p(u,v)=2-u+v+uv-v^2\). Sea \(h=g\circ\varphi\) con \(\varphi(x,y)=(e^{x-y}-1,\ x+y+1)\). Hallá el plano tangente al gráfico de \(h\) en \((0,0,h(0,0))\).`,
r`<p>\(\varphi(0,0)=(0,1)\), justo el centro del polinomio. Ahí \(g\) y \(p\) tienen el mismo valor y las mismas derivadas de primer orden:</p>
<ul><li>\(g(0,1)=p(0,1)=2+1-1=2\)</li><li>\(p_u=-1+v\), que en \((0,1)\) da \(0\)</li><li>\(p_v=1+u-2v\), que en \((0,1)\) da \(-1\)</li></ul>
<p>\[\nabla h(0,0)=(0,\,-1)\begin{pmatrix}1&-1\\1&1\end{pmatrix}=(-1,-1)\]</p>`,
r`\(z=2-x-y\), o sea \(x+y+z=2\)`],
["1b5","cur","Recuperatorio 14/7/2026","1B",
r`Sea \(C\) la curva intersección de \(x^2+y^2+z=1\) con \(x+y=1\). Hallá los puntos de \(C\) donde la recta tangente es paralela al plano \(x-z=0\).`,
r`<p>Parametrizo con \(x=t\): \(y=1-t\) y \(z=1-t^2-(1-t)^2=2t-2t^2\).
\[g(t)=(t,\,1-t,\,2t-2t^2),\qquad g'(t)=(1,\,-1,\,2-4t)\]
La recta es paralela al plano si \(g'(t)\) es perpendicular a la normal \((1,0,-1)\): \(1-(2-4t)=0\), así que \(t=\frac14\).</p>`,
r`\(P=\left(\frac14,\frac34,\frac38\right)\)`],
/* Primer parcial, simulacro 3 */
["1c1","dif","Recuperatorio 16/12/2025","1C",
r`Sea \(f(x,y)=\dfrac{y\,(y+2x)}{\sqrt{x^2+y^2}}\) si \((x,y)\ne(0,0)\) y \(f(0,0)=0\).<br>a) Estudiá la continuidad en el origen.<br>b) ¿Existen las derivadas parciales en el origen? ¿Es diferenciable ahí?`,
r`<p><b>a)</b> Con \(|x|,|y|\le\sqrt{x^2+y^2}\):
\[|f(x,y)|\le\frac{|y|\,(|y|+2|x|)}{\sqrt{x^2+y^2}}\le3\sqrt{x^2+y^2}\to0=f(0,0)\]
Es continua.</p>
<p><b>b)</b> Por definición: \(f_x(0,0)=\lim_{h\to0}\frac{f(h,0)-0}h=0\). En cambio
\[\frac{f(0,h)-0}h=\frac{h^2}{|h|\,h}=\frac{|h|}{h}\]
da \(1\) por derecha y \(-1\) por izquierda: \(f_y(0,0)\) no existe. Una función diferenciable tiene todas las parciales, así que \(f\) no es diferenciable en el origen.</p>`,
r`Continua; \(f_x(0,0)=0\), \(f_y(0,0)\) no existe; no es diferenciable.`],
["1c2","ext","Recuperatorio 16/12/2025","1C",
r`Sea \(f(x,y)=\alpha e^{\alpha x}-xy+\beta\operatorname{sen}y-x+y+y^2\). Hallá \(\alpha\) y \(\beta\) para que \(f\) tenga un extremo local en \((0,0)\). ¿De qué tipo es?`,
r`<p>\(f_x=\alpha^2e^{\alpha x}-y-1\) y \(f_y=-x+\beta\cos y+1+2y\). En el origen: \(\alpha^2=1\) y \(\beta=-1\). Hay dos candidatos: \(\alpha=\pm1\).</p>
<p>\(f_{xx}=\alpha^3\), \(f_{xy}=-1\), \(f_{yy}=-\beta\operatorname{sen}0+2=2\), entonces \(H=2\alpha^3-1\).</p>
<ul><li>\(\alpha=1\): \(H=1>0\) y \(f_{xx}=1>0\): mínimo local.</li><li>\(\alpha=-1\): \(H=-3<0\): silla, no sirve.</li></ul>`,
r`\(\alpha=1,\ \beta=-1\): mínimo local con \(f(0,0)=1\).`],
["1c3","imp","Recuperatorio 16/12/2025","1C",
r`\(x^2y-yz^2+2z^3+x+y=-2\) define \(x=g(y,z)\) cerca de \((1,-1,-1)\). Hallá el valor mínimo de la derivada direccional de \(g\) en \((-1,-1)\) y el versor donde se alcanza.`,
r`<p>\(F=x^2y-yz^2+2z^3+x+y+2\) es un polinomio (\(C^1\)). \(F(1,-1,-1)=-1+1-2+1-1+2=0\) y \(F_x=2xy+1=-1\ne0\).</p>
<p>\(F_y=x^2-z^2+1=1\) y \(F_z=-2yz+6z^2=-2+6=4\). Entonces \(\nabla g(-1,-1)=\left(-\frac1{-1},-\frac4{-1}\right)=(1,4)\).</p>
<p>\(g\) es diferenciable: el mínimo es \(-\|\nabla g\|\) y se da en la dirección opuesta al gradiente.</p>`,
r`Mínimo \(-\sqrt{17}\), en \(\breve v=-\frac{(1,4)}{\sqrt{17}}\)`],
["1c4","cad","Recuperatorio 16/12/2025","1C",
r`Sea \(h(x,y)=f(x+y,\ x-y,\ xy)\) con \(f(u,v,w)\) de clase \(C^2\). El polinomio de Taylor de orden 2 de \(h\) en \((1,0)\) es \(p(x,y)=9-3x+2y-xy-x^2+\frac12y^2\), y \(f_w(1,1,0)=2\). Hallá \(\nabla f(1,1,0)\) y el plano tangente en ese punto a la superficie de nivel de \(f\) que pasa por él.`,
r`<p>\(\nabla h(1,0)=\nabla p(1,0)\): \(p_x=-3-y-2x=-5\) y \(p_y=2-x+y=1\).</p>
<p>Por la regla de la cadena en \((1,0)\), que va a \((1,1,0)\):
\[h_x=f_u+f_v+y\,f_w=f_u+f_v=-5,\qquad h_y=f_u-f_v+x\,f_w=f_u-f_v+2=1\]
Sumando y restando: \(f_u=-3\), \(f_v=-2\).</p><p>Plano: \(-3(u-1)-2(v-1)+2w=0\).</p>`,
r`\(\nabla f(1,1,0)=(-3,-2,2)\); plano \(3u+2v-2w=5\)`],
["1c5","cur","Recuperatorio 16/12/2025","1C",
r`Hallá los puntos donde la recta \(X=(-1,-2,1)+\lambda(-2,-1,1)\) corta <b>ortogonalmente</b> a la superficie \(x^2+y-z=0\).`,
r`<p><b>Intersección:</b> \((-1-2\lambda)^2+(-2-\lambda)-(1+\lambda)=4\lambda^2+2\lambda-2=0\), con \(\lambda=-1\) o \(\lambda=\frac12\).</p>
<p><b>Ortogonalidad:</b> la dirección \((-2,-1,1)\) tiene que ser paralela a la normal \(\nabla F=(2x,1,-1)\). Eso pide \(2x=2\), o sea \(x=1\).</p>
<ul><li>\(\lambda=-1\): \((1,-1,0)\), con normal \((2,1,-1)\). Cumple.</li><li>\(\lambda=\frac12\): \(\left(-2,-\frac52,\frac32\right)\), con normal \((-4,1,-1)\). No cumple.</li></ul>`,
r`Sólo \((1,-1,0)\)`],
/* Primer parcial, extra */
["1x1","dif","Recuperatorio 7/7/2026","",
r`Sea \(f(x,y)=\dfrac{2xy}{x^2+y^4}\) si \((x,y)\ne(0,0)\) y \(f(0,0)=0\). ¿Es continua en el origen? Calculá \(f_x(0,0)\).`,
r`<p>Por \(y=0\) el límite es 0. Por \(y=x\): \(\frac{2x^2}{x^2+x^4}=\frac2{1+x^2}\to2\). Dos caminos, dos valores: el límite no existe.</p><p>\(f_x(0,0)=\lim_{h\to0}\frac{f(h,0)-0}{h}=0\). La parcial existe aunque la función no sea continua.</p>`,
r`No es continua; \(f_x(0,0)=0\).`],
["1x2","imp","Recuperatorio 7/7/2026","",
r`a) Mostrá que \(z-u^2+v^2+\ln(v+z)=0\) define \(z=f(u,v)\) de clase \(C^1\) cerca de \((1,0,z_0)\) y hallá \(z_0\).<br>b) Sea \(h=f\circ\varphi\) con \(\varphi(x,y)=(xy^2,\ y-x^2)\). Hallá los versores con derivada direccional nula de \(h\) en \((1,1)\).`,
r`<p><b>a)</b> En \((1,0)\): \(z-1+\ln z=0\). El lado izquierdo es creciente en \(z\), así que la única solución es \(z_0=1\). \(F\in C^1\) cerca del punto y \(F_z=1+\frac1{v+z}=2\ne0\).</p>
<p>\(F_u=-2u=-2\), \(F_v=2v+\frac1{v+z}=1\). Entonces \(\nabla f(1,0)=\left(1,-\frac12\right)\).</p>
<p><b>b)</b> \(\varphi(1,1)=(1,0)\).
\[h_x=f_u\,y^2+f_v\,(-2x)=1+1=2,\qquad h_y=f_u\,2xy+f_v=2-\tfrac12=\tfrac32\]
Los versores perpendiculares a \(\left(2,\frac32\right)\parallel(4,3)\) son \(\pm\frac{(3,-4)}5\).</p>`,
r`\(z_0=1\); versores \(\left(\frac35,-\frac45\right)\) y \(\left(-\frac35,\frac45\right)\)`],
/* Segundo parcial, simulacro 1: el segundo parcial real más reciente */
["2d1","vol","Segundo parcial 6/12/2025, tema 1","2D",
r`Calculá la masa del cuerpo \(x^2+y^2\le z^2\le8-x^2-y^2\), \(y\ge0\), \(z\ge0\), si la densidad es proporcional a la distancia al plano \(xy\).`,
r`<p>\(\delta=k\,z\) (con \(z\ge0\)). El piso es el cono \(z=r\) y el techo la esfera \(z=\sqrt{8-r^2}\). Se cortan en \(r^2=8-r^2\), o sea \(r=2\). Como \(y\ge0\), \(0\le\theta\le\pi\).
\[M=\int_0^\pi\!\int_0^2\!\int_r^{\sqrt{8-r^2}}kz\;r\,dz\,dr\,d\theta=\frac{k\pi}2\int_0^2(8-2r^2)\,r\,dr=\frac{k\pi}2\,(16-8)\]</p>`,
r`\(4\pi k\)`],
["2d2","cir","Segundo parcial 6/12/2025, tema 1","2D",
r`Sea \(C\) la curva \(x^2+8y^2+z=8\), \(x^2-z=0\), con \(x\ge0\), \(y\ge0\). Calculá la circulación de \(f(x,y,z)=(y-2e^{2x-z},\ x,\ e^{2x-z}+z)\) a lo largo de \(C\). Indicá la orientación elegida.`,
r`<p>\(f\) es \(C^1\) en \(\mathbb R^3\) y tiene potencial: \(\varphi=xy-e^{2x-z}+\frac{z^2}2\) (derivá y comprobá las tres componentes). Sólo hacen falta los extremos.</p>
<p>Reemplazando \(z=x^2\): \(2x^2+8y^2=8\), o sea \(\frac{x^2}4+y^2=1\) en el primer cuadrante. Extremos: \((2,0,4)\) y \((0,1,0)\).
\[\varphi(0,1,0)-\varphi(2,0,4)=-1-(-1+8)=-8\]</p>`,
r`\(-8\) desde \((2,0,4)\) hasta \((0,1,0)\); \(8\) en sentido contrario.`],
["2d3","cir","Segundo parcial 6/12/2025, tema 1","2D",
r`Calculá la circulación de \(f(x,y)=(x^2-y^2,\ xy+e^{\cos y})\) a lo largo de \(x^2+4x+y^2=0\), \(y\ge0\), recorrida de \((-4,0)\) a \((0,0)\).`,
r`<p>Es la semicircunferencia superior de \((x+2)^2+y^2=4\). \(e^{\cos y}\) no se puede integrar a mano: cierro con el segmento de \((0,0)\) a \((-4,0)\) y uso Green. \(Q_x-P_y=y+2y=3y\).</p>
<p>El recorrido cerrado es <b>horario</b>:
\[-\iint_D3y\,dA=-3\int_0^\pi\!\int_0^2r\operatorname{sen}\theta\;r\,dr\,d\theta=-3\cdot\frac83\cdot2=-16\]
Segmento (\(y=0\), \(dy=0\)): \(\int_0^{-4}x^2\,dx=-\frac{64}3\).
\[\int_C f\cdot ds=-16+\frac{64}3\]</p>`,
r`\(\dfrac{16}3\)`],
["2d4","flu","Segundo parcial 6/12/2025, tema 1","2D",
r`Sea \(\Sigma\) la superficie \(x^2+y^2+z=4\), \(z\ge0\), \(0\le y\le x\), orientada con la primera componente de la normal no negativa. Calculá el flujo de \(f(x,y,z)=(x,\ y,\ 2z)\) a través de \(\Sigma\).`,
r`<p>Gráfico \(z=4-x^2-y^2\): \(N=(2x,2y,1)\). Como \(x\ge0\) en \(\Sigma\), es la orientación pedida.
\[f\cdot N=2x^2+2y^2+2(4-x^2-y^2)=8\]
La proyección es el sector \(0\le r\le2\), \(0\le\theta\le\frac\pi4\), de área \(\frac12\cdot4\cdot\frac\pi4=\frac\pi2\). El flujo es \(8\cdot\frac\pi2\).</p>`,
r`\(4\pi\)`],
["2d5","edo","Segundo parcial 6/12/2025, tema 1","2D",
r`Hallá \(\varphi\in C^1(\mathbb R)\) para que \(f(x,y,z)=(z+\varphi(x)+x,\ y\,\varphi(x),\ 2z)\) cumpla a la vez: a) su flujo a través de la frontera de cualquier cubo es nulo; b) \(f(0,0,0)=(2,0,0)\).`,
r`<p>Por Gauss, el flujo por la frontera de <b>cualquier</b> cubo es 0 si y sólo si \(\operatorname{div}f=0\) en todo punto (la divergencia es continua).
\[\operatorname{div}f=\varphi'+1+\varphi+2=0\;\Rightarrow\;\varphi'+\varphi=-3\]
Lineal de primer orden: \(\varphi=-3+Ce^{-x}\). De b), \(\varphi(0)=2\), así que \(C=5\).</p>`,
r`\(\varphi(x)=5e^{-x}-3\)`],
/* Segundo parcial, simulacro 2 */
["2e1","flu","Integrador 8/7/2025, tema 1","2E",
r`Calculá el flujo de \(f(x,y,z)=(yz,\ y^2+x,\ e^xy)\) a través de la frontera del cuerpo \(1\le x^2+y^2\le4\), \(y\ge0\), \(0\le z\le5-x^2-y^2\). Indicá la orientación elegida.`,
r`<p>Superficie cerrada y campo \(C^1\): Gauss, con normal exterior. \(\operatorname{div}f=2y\).
\[\int_0^\pi\!\int_1^2\!\int_0^{5-r^2}2r\operatorname{sen}\theta\;r\,dz\,dr\,d\theta=2\cdot2\int_1^2(5r^2-r^4)\,dr=4\left(\frac{35}3-\frac{31}5\right)\]</p>`,
r`\(\dfrac{328}{15}\) con normal exterior.`],
["2e2","are","Integrador 8/7/2025, tema 1","2E",
r`Calculá el área de la porción de superficie \(x^2+y^2=1\), \(0\le z\le x\), \(y\ge0\).`,
r`<p>\(\Sigma(\theta,z)=(\cos\theta,\operatorname{sen}\theta,z)\), con \(\|\Sigma_\theta\times\Sigma_z\|=1\). Para que exista \(z\) hace falta \(x\ge0\), y con \(y\ge0\) queda \(0\le\theta\le\frac\pi2\).
\[\int_0^{\pi/2}\!\int_0^{\cos\theta}dz\,d\theta=\int_0^{\pi/2}\cos\theta\,d\theta\]</p>`,
r`\(1\)`],
["2e3","cir","Integrador 8/7/2025, tema 1","2E",
r`Calculá la circulación de \(f(x,y)=(ye^{xy}-xy+e^x,\ xe^{xy}+x^2)\) a lo largo de \(x^2-4x+y^2=0\), \(y\ge0\), recorrida de \((0,0)\) a \((4,0)\).`,
r`<p>Las derivadas cruzadas de \(e^{xy}\) se cancelan: \(Q_x-P_y=2x-(-x)=3x\). Cierro con el segmento de \((4,0)\) a \((0,0)\); el recorrido queda <b>horario</b>.</p>
<p>\(D\) es el semidisco de centro \((2,0)\) y radio 2: área \(2\pi\) y, por simetría, \(\bar x=2\). Entonces \(\iint_D3x\,dA=3\cdot2\cdot2\pi=12\pi\).</p>
<p>Segmento (\(y=0\)): \(\int_4^0e^x\,dx=1-e^4\).
\[\int_\Gamma f\cdot ds=-12\pi-(1-e^4)\]</p>`,
r`\(e^4-1-12\pi\)`],
["2e4","cir","Integrador 8/7/2025, tema 1","2E",
r`Calculá la circulación de \(f(x,y,z)=(\varphi(x),\ x+z,\ e^{z^2})\), con \(\varphi\in C^1(\mathbb R)\), a lo largo del borde del triángulo de vértices \((2,0,2)\), \((0,2,0)\), \((-2,0,2)\). Indicá el sentido de recorrido.`,
r`<p>Stokes sobre el triángulo, que está en el plano \(y+z=2\).
\[\operatorname{rot}f=(0-1,\ 0-0,\ 1-0)=(-1,0,1)\]
Con \(N=(0,1,1)\): \(\operatorname{rot}f\cdot N=1\). La proyección sobre \(xy\) es el triángulo \((2,0)\), \((0,2)\), \((-2,0)\), de área 4.</p>
<p>Sentido coherente: \((2,0,2)\to(0,2,0)\to(-2,0,2)\to(2,0,2)\), antihorario visto desde arriba.</p>`,
r`\(4\) con ese sentido; \(-4\) con el contrario.`],
["2e5","edo","Integrador 8/7/2025, tema 1","2E",
r`Sea \(g(x,y)=\mu(x)\,(xe^x,\ e^{2x+y})\) con \(\mu\in C^1(\mathbb R)\).<br>a) Hallá \(\mu\) para que \(g\) sea campo de gradientes y \(g(0,0)=(0,2)\).<br>b) Hallá todas las funciones potenciales de \(g\).`,
r`<p><b>a)</b> \(\mathbb R^2\) es simplemente conexo, así que alcanza con \(Q_x=P_y\):
\[(\mu'+2\mu)\,e^{2x+y}=0\;\Rightarrow\;\mu=Ce^{-2x}\]
\(g(0,0)=(0,\mu(0))=(0,2)\) da \(C=2\).</p>
<p><b>b)</b> \(g=(2xe^{-x},\ 2e^y)\). Integro cada componente (la primera por partes): \(\int2xe^{-x}dx=-2(x+1)e^{-x}\).</p>`,
r`a) \(\mu(x)=2e^{-2x}\). b) \(-2(x+1)e^{-x}+2e^y+K\), con \(K\in\mathbb R\)`],
/* Segundo parcial, simulacro 3 */
["2f1","vol","Integrador 10/12/2024, tema 1","2F",
r`Calculá \(\iiint_H xz\,dx\,dy\,dz\) con \(H=\{x^2+y^2+4z^2\le8,\ y\ge0,\ z\ge1\}\).`,
r`<p>\(H\) es simétrico respecto del plano \(x=0\) (si está \((x,y,z)\), está \((-x,y,z)\)) y \(xz\) es impar en \(x\): la integral da 0.</p>
<p>Haciendo la cuenta en cilíndricas, con \(1\le z\le\sqrt2\), \(0\le r\le\sqrt{8-4z^2}\) y \(0\le\theta\le\pi\), aparece el factor \(\int_0^\pi\cos\theta\,d\theta=0\).</p>`,
r`\(0\)`],
["2f2","cir","Integrador 10/12/2024, tema 1","2F",
r`Calculá la circulación de \(f(x,y,z)=(2xy^3z^2-y,\ 3x^2y^2z^2+\varphi(y),\ 2x^2y^3z)\), con \(\varphi\in C^1(\mathbb R)\), por el borde de la superficie \(x+y+z=2\), \(x,y,z\ge0\). Indicá el sentido de recorrido.`,
r`<p>Casi todo el campo es el gradiente de \(x^2y^3z^2\), que no aporta al rotor; \(\varphi(y)\) tampoco. Queda \((-y,0,0)\):
\[\operatorname{rot}f=(0,0,1)\]
Stokes con \(N=(1,1,1)\): \(\operatorname{rot}f\cdot N=1\), y la proyección es el triángulo \(x+y\le2\), \(x,y\ge0\), de área 2. Sentido: \((2,0,0)\to(0,2,0)\to(0,0,2)\).</p>`,
r`\(2\) con ese sentido; \(-2\) con el contrario.`],
["2f3","are","Integrador 10/12/2024, tema 1","2F",
r`Calculá la longitud del arco de \(X=(\cos\pi t,\ \operatorname{sen}\pi t,\ t)\) contenido en \(x^2+y^2+2z^2\le3\).`,
r`<p>En la curva \(x^2+y^2=1\): \(1+2t^2\le3\), o sea \(-1\le t\le1\). \(X'=(-\pi\operatorname{sen}\pi t,\ \pi\cos\pi t,\ 1)\) y \(\|X'\|=\sqrt{\pi^2+1}\), constante.</p>`,
r`\(2\sqrt{\pi^2+1}\)`],
["2f4","cir","Integrador 10/12/2024, tema 1","2F",
r`Calculá la circulación de \(f(x,y)=(y^2+h(y),\ x\,h'(y)+\cos y)\), con \(h\in C^2(\mathbb R)\), por el borde de \(D=\{x^2\le y\le2-x^2\}\) recorrido en sentido <b>horario</b>.`,
r`<p>\(Q_x-P_y=h'(y)-2y-h'(y)=-2y\). Las parábolas se cortan en \(x=\pm1\).
\[\iint_D-2y\,dA=-\int_{-1}^1\big[(2-x^2)^2-x^4\big]dx=-\int_{-1}^1(4-4x^2)\,dx=-\frac{16}3\]
Green da el sentido antihorario; en el horario cambia el signo.</p>`,
r`\(\dfrac{16}3\)`],
["2f5","edo","Integrador 10/12/2024, tema 1","2F",
r`Sea \(\Gamma\) la porción de la línea de campo de \(g(x,y)=(9y,-x)\) que pasa por \((0,1)\) y está en el semiplano \(x-3y\le0\). Calculá la circulación de \(f(x,y)=(x+xy^2,\ 2+x^2y)\) a lo largo de \(\Gamma\). Indicá el sentido.`,
r`<p><b>Línea de campo:</b> \(y'=\frac{-x}{9y}\), o sea \(9y\,dy=-x\,dx\), que da \(x^2+9y^2=K\). Por \((0,1)\): \(x^2+9y^2=9\).</p>
<p><b>Extremos:</b> con \(x=3y\), \(18y^2=9\): \(\pm\left(\frac3{\sqrt2},\frac1{\sqrt2}\right)\).</p>
<p><b>Circulación:</b> \(f=\nabla\varphi\) con \(\varphi=\frac{x^2}2+\frac{x^2y^2}2+2y\). En \((0,1)\) el campo \(g\) vale \((9,0)\): recorro hacia la derecha, de \(\left(-\frac3{\sqrt2},-\frac1{\sqrt2}\right)\) a \(\left(\frac3{\sqrt2},\frac1{\sqrt2}\right)\). Los términos pares se cancelan y queda \(2\cdot\frac2{\sqrt2}\).</p>`,
r`\(2\sqrt2\) en el sentido de \(g\); \(-2\sqrt2\) en el contrario.`],
/* Segundo parcial, simulacro 4 */
["2a1","cir","Integradora 3/7/2018, tema 1","2A",
r`Sea \(f(x,y,z)=(yz,\ xz,\ \varphi(y,z))\in C^1(\mathbb R^3)\). Calculá la circulación de \(f\) por el borde de la superficie \(y=4\), \(x+z\le2\), \(x\ge0\), \(z\ge0\). Indicá la orientación elegida.`,
r`<p>Hay una función desconocida \(\varphi\): conviene Stokes.
\[\operatorname{rot}f=(\varphi_y-x,\ y-0,\ z-z)=(\varphi_y-x,\ y,\ 0)\]
Tomo la normal \(n=(0,1,0)\): \(\operatorname{rot}f\cdot n=y=4\), y \(\varphi\) desaparece.
\[\oint_{\partial S}f\cdot ds=\iint_S4\,dS=4\cdot\text{área del triángulo}=4\cdot2=8\]
Con esa normal el borde se recorre \((0,4,0)\to(0,4,2)\to(2,4,0)\to(0,4,0)\) (regla de la mano derecha).</p>`,
r`\(8\) con ese sentido; \(-8\) con el contrario.`],
["2a2","flu","Integradora 3/7/2018, tema 1","2A",
r`Calculá el flujo de \(f(x,y,z)=(xz,\ yz,\ z^2)\) a través de la porción de \(y^2+z^2=9\) con \(x+y\le3\) en el primer octante. Indicá la orientación elegida.`,
r`<p>\(\Sigma(\theta,x)=(x,\,3\cos\theta,\,3\operatorname{sen}\theta)\), con \(0\le\theta\le\frac\pi2\) y \(0\le x\le3-3\cos\theta\).</p>
<p>Normal que se aleja del eje \(x\): \(n=\frac{(0,y,z)}3\), y \(dS=3\,d\theta\,dx\).
\[f\cdot n=\frac{y^2z+z^3}3=\frac{z(y^2+z^2)}3=3z=9\operatorname{sen}\theta\]
\[\int_0^{\pi/2}\!\!\int_0^{3-3\cos\theta}9\operatorname{sen}\theta\cdot3\,dx\,d\theta=81\int_0^{\pi/2}\operatorname{sen}\theta\,(1-\cos\theta)\,d\theta=81\cdot\tfrac12\]</p>`,
r`\(\frac{81}2\) con la normal hacia afuera del cilindro.`],
["2a3","vol","Integradora 24/7/2018, tema 1","2A",
r`Calculá el volumen del cuerpo \(2y\le z\le4+2y-x^2-y^2\).`,
r`<p>Proyección: \(2y\le4+2y-x^2-y^2\) equivale a \(x^2+y^2\le4\). La altura es techo menos piso, \(4-x^2-y^2\) (el \(2y\) se cancela).
\[V=\int_0^{2\pi}\!\!\int_0^2(4-r^2)\,r\,dr\,d\theta=2\pi\,(8-4)=8\pi\]</p>`,
r`\(8\pi\)`],
["2a4","edo","Integradora 3/7/2018, tema 1","2A",
r`Sea \(f(x,y)=(2y\,g(x),\ x\,g(x))\in C^1(\mathbb R^2)\). Hallá una \(g\) con \(g(1)=3\) tal que la circulación de \(f\) por el borde de \(D=\{x^2+2x+y^2\le4\}\) sea 0.`,
r`<p>Por Green (el campo es \(C^1\) y el borde es una circunferencia), la circulación es
\[\iint_D(Q_x-P_y)\,dA=\iint_D\big(g+x\,g'-2g\big)\,dA=\iint_D(x\,g'-g)\,dA\]
Alcanza con que \(x\,g'-g=0\). Es separable: \(\frac{g'}g=\frac1x\), así que \(g=Cx\). Con \(g(1)=3\), \(C=3\).</p>`,
r`\(g(x)=3x\)`],
["2a5","edo","Integradora 3/7/2018, tema 1","2A",
r`Dada la familia \(x^2+C\,y=0\), hallá la curva de la familia ortogonal que pasa por \((2,2)\).`,
r`<p>Derivo: \(2x+C\,y'=0\). Elimino la constante con \(C=-\frac{x^2}y\): \(y'=\frac{2y}x\).</p>
<p>Ortogonales: \(y'=-\frac x{2y}\), o sea \(2y\,dy=-x\,dx\). Integro: \(y^2+\frac{x^2}2=K\). En \((2,2)\): \(K=4+2=6\).</p>`,
r`\(x^2+2y^2=12\) (una elipse)`],
/* Segundo parcial, simulacro 5 */
["2b1","cir","Integradora 24/7/2018, tema 1","2B",
r`\(f=(P,Q)\in C^1(\mathbb R^2-\{(0,0)\})\) tiene matriz jacobiana \(\begin{pmatrix}P_x&2+\phi\\4+\phi&Q_y\end{pmatrix}\), con \(\phi=\phi(x,y)\). Su circulación por \(x^2+y^2=1\) en sentido positivo es 3. Hallá la circulación por el borde del rectángulo \([-2,2]\times[-3,3]\), también en sentido positivo.`,
r`<p>\(f\) no está definido en el origen: Green <b>no</b> se puede aplicar en todo el rectángulo. Lo aplico en la región \(R\) entre el rectángulo y la circunferencia, donde \(f\) es \(C^1\).</p>
<p>\(Q_x-P_y=(4+\phi)-(2+\phi)=2\).
\[\oint_{\text{rect}}f\cdot ds-\oint_{\text{circ}}f\cdot ds=\iint_R2\,dA=2\,(24-\pi)\]</p>`,
r`\(3+2(24-\pi)=51-2\pi\)`],
["2b2","vol","Integradora 31/7/2018, tema 1","2B",
r`Calculá la masa del cuerpo \(z\ge\sqrt{x^2+y^2}\), \(y\ge|x|\), \(z\le4\), si la densidad es \(\delta=k\,z\).`,
r`<p>Cilíndricas: \(y\ge|x|\) es \(\frac\pi4\le\theta\le\frac{3\pi}4\), y \(0\le r\le z\le4\).
\[M=\int_{\pi/4}^{3\pi/4}\!\int_0^4\!\int_0^zkz\;r\,dr\,dz\,d\theta=k\cdot\frac\pi2\int_0^4\frac{z^3}2\,dz=k\cdot\frac\pi2\cdot32\]</p>`,
r`\(16\pi k\)`],
["2b3","flu","Integradora 31/7/2018, tema 1","2B",
r`Sea \(f(x,y,z)=(g(y),\ g(x),\ 4z)\in C^1\). Calculá el flujo de \(f\) a través de la porción de \(x^2+y^2+z^2=5\) con \(z\ge1\). Indicá la orientación elegida.`,
r`<p>\(g\) es desconocida, pero \(\operatorname{div}f=4\): conviene Gauss. La superficie es abierta, así que la cierro con la tapa \(z=1\), \(x^2+y^2\le4\).</p>
<p><b>Volumen:</b> cortando a altura \(z\) quedan discos de área \(\pi(5-z^2)\):
\[V=\int_1^{\sqrt5}\pi(5-z^2)\,dz=\pi\,\frac{10\sqrt5-14}3\]
<b>Tapa</b> con normal exterior \((0,0,-1)\): \(f\cdot n=-4z=-4\), flujo \(-4\cdot4\pi=-16\pi\).
\[\iint_Sf\cdot n\,dS=4V-(-16\pi)=\pi\,\frac{40\sqrt5-56}3+16\pi\]</p>`,
r`\(\dfrac{(40\sqrt5-8)\,\pi}3\) con la normal hacia afuera de la esfera.`],
["2b4","edo","Adaptado de la integradora 31/7/2018, tema 1","2B",
r`Sea \(f(x,y)=(x,\,2y)\).<br>a) Hallá la línea de campo que pasa por \((1,2)\).<br>b) Calculá la circulación de \(f\) sobre esa línea desde \((1,2)\) hasta \((2,8)\).`,
r`<p><b>a)</b> \(y'=\frac QP=\frac{2y}x\): \(\ln|y|=2\ln|x|+c\), o sea \(y=Cx^2\). Con \((1,2)\): \(y=2x^2\) (la rama \(x>0\), que se recorre alejándose del origen).</p>
<p><b>b)</b> \(f=\nabla\varphi\) con \(\varphi=\frac{x^2}2+y^2\). Entonces
\[\varphi(2,8)-\varphi(1,2)=66-\tfrac92\]</p>`,
r`a) \(y=2x^2\), \(x>0\). b) \(\frac{123}2\)`],
["2b5","are","Integradora 24/7/2018, tema 1","2B",
r`Calculá la longitud de la curva \(x^2+2y^2=8\), \(z=y+2\), con \(x\ge0\).`,
r`<p>\(\frac{x^2}8+\frac{y^2}4=1\): \(g(t)=(2\sqrt2\cos t,\ 2\operatorname{sen}t,\ 2\operatorname{sen}t+2)\) con \(-\frac\pi2\le t\le\frac\pi2\).
\[\|g'\|^2=8\operatorname{sen}^2t+4\cos^2t+4\cos^2t=8\]
\[L=\int_{-\pi/2}^{\pi/2}2\sqrt2\,dt\]</p>`,
r`\(2\sqrt2\,\pi\)`],
/* Segundo parcial, simulacro 6 */
["2c1","cir","Integradora 15/8/2023, tema 1","2C",
r`Sea \(f(x,y)=\big(x-y\,h(3xy),\ x^2-x\,h(3xy)+y\big)\) con \(h\in C^1(\mathbb R)\). Calculá la circulación de \(f\) sobre el arco de \(4y^2+8y+x^2=0\) con \(x\ge0\), desde \((0,0)\) hasta \((0,-2)\).`,
r`<p>\(P_y=-h-3xy\,h'\) y \(Q_x=2x-h-3xy\,h'\), así que \(Q_x-P_y=2x\): \(h\) se cancela y conviene Green. La curva es \(\frac{x^2}4+(y+1)^2=1\), y la cierro con el segmento \(x=0\) desde \((0,-2)\) hasta \((0,0)\).</p>
<p>Ese recorrido cerrado es <b>horario</b>, entonces vale menos la integral doble. Con \(s=y+1\):
\[\iint_D2x\,dA=\int_{-1}^1\int_0^{2\sqrt{1-s^2}}2x\,dx\,ds=\int_{-1}^14(1-s^2)\,ds=\frac{16}3\]
Segmento (\(x=0\), \(dx=0\), \(Q=y\)): \(\int_{-2}^0y\,dy=-2\).
\[\int_{\text{arco}}=-\frac{16}3-(-2)\]</p>`,
r`\(-\dfrac{10}3\)`],
["2c2","cir","Integradora 15/8/2023, tema 1","2C",
r`Calculá la circulación de \(f(x,y,z)=(x^2+3y+z,\ y,\ z^2+x)\) sobre la curva intersección de \(x^2+y^2+z=2\) con el plano \(2x+2y-z=0\). Indicá la orientación elegida.`,
r`<p>La curva es cerrada: Stokes, tomando como superficie el trozo de <b>plano</b> \(z=2x+2y\).
\[\operatorname{rot}f=(0-0,\ 1-1,\ 0-3)=(0,0,-3)\]
Proyección: \(x^2+y^2+2x+2y=2\), es decir \((x+1)^2+(y+1)^2\le4\), un disco de área \(4\pi\).</p>
<p>Con normal hacia arriba \(N=(-2,-2,1)\): \(\operatorname{rot}f\cdot N=-3\).
\[\oint f\cdot ds=\iint_{D}(-3)\,dx\,dy=-3\cdot4\pi\]</p>`,
r`\(-12\pi\) con sentido antihorario visto desde arriba (\(12\pi\) con el contrario).`],
["2c3","vol","Integradora 15/8/2023, tema 1","2C",
r`Calculá la masa del cuerpo comprendido entre \(z=\sqrt{2x^2+y^2}\) y \(z=\sqrt{12-x^2-2y^2}\), si la densidad es proporcional a la distancia al plano \(xy\).`,
r`<p>\(\delta=k\,z\). Intersección: \(2x^2+y^2=12-x^2-2y^2\), o sea \(x^2+y^2=4\).
\[M=\iint_{x^2+y^2\le4}\int_{\text{piso}}^{\text{techo}}kz\,dz\,dA=\frac k2\iint\big(12-3x^2-3y^2\big)\,dA\]
\[=\frac k2\cdot2\pi\int_0^2(12-3r^2)\,r\,dr=k\pi\,(24-12)\]</p>`,
r`\(12\pi k\)`],
["2c4","flu","Integradora 17/7/2018, tema 1","2C",
r`Sea \(f(x,y,z)=(x\,g(x),\ z^2-2xy,\ xy)\) con \(g\in C^1\) para \(x>0\) y \(g(1)=3\). Hallá \(g\) para que el flujo saliente de \(f\) por el borde de \((x-2)^2+y^2+z^2\le1\) sea igual al volumen de esa esfera.`,
r`<p>La superficie es cerrada y \(f\) es \(C^1\) en la esfera (ahí \(1\le x\le3\)). Por Gauss, alcanza con \(\operatorname{div}f=1\):
\[(x\,g)'-2x=1\;\Rightarrow\;x\,g=x+x^2+C\]
Con \(g(1)=3\): \(3=2+C\), así que \(C=1\).</p>`,
r`\(g(x)=1+x+\dfrac1x\)`],
["2c5","vol","Integradora 17/7/2018, tema 1","2C",
r`\(f(x,y,z)=(2x,\ 8y,\ -1)\) tiene función potencial \(\varphi\) con \(\varphi(0,0,1)=2\). Calculá el volumen del cuerpo limitado por la superficie \(\varphi=3\) y el plano \(z=4\).`,
r`<p>\(\varphi=x^2+4y^2-z+C\). Con \(\varphi(0,0,1)=-1+C=2\), \(C=3\). La superficie \(\varphi=3\) es \(z=x^2+4y^2\).</p>
<p>Proyección \(x^2+4y^2\le4\). Elípticas: \(x=2r\cos\theta\), \(y=r\operatorname{sen}\theta\), \(|J|=2r\), \(0\le r\le1\).
\[V=\int_0^{2\pi}\!\!\int_0^1(4-4r^2)\,2r\,dr\,d\theta=2\pi\,(4-2)\]</p>`,
r`\(4\pi\)`],
/* Segundo parcial, extra */
["2x1","flu","Integradora 6/8/2019, tema 1","",
r`Calculá el flujo de \(f(x,y,z)=(xy,\ xz,\ 2yz)\) a través de la porción de \(z=9-x^2\) con \(z\ge y\), \(x\ge0\), \(y\ge0\), orientada hacia \(z\) positivo.`,
r`<p>Gráfico \(z=9-x^2\): \(N=(2x,\,0,\,1)\), que apunta hacia arriba.
\[f\cdot N=2x^2y+2y\,(9-x^2)=18y\]
Dominio: \(0\le x\le3\), \(0\le y\le9-x^2\).
\[\int_0^3\!\int_0^{9-x^2}18y\,dy\,dx=9\int_0^3(9-x^2)^2\,dx=9\cdot\frac{648}5\]</p>`,
r`\(\dfrac{5832}5\)`],
["2x2","edo","Integradora 6/8/2019, tema 1","",
r`Sea \(f(x,y,z)=\big(2+x\,g(x),\ 3+y\,g(x),\ 4-3z\,g(x)\big)\). Hallá \(g\) con \(g(1)=0\) para que \(\operatorname{div}f=-2\) en todo punto.`,
r`<p>\(\operatorname{div}f=g+x\,g'+g-3g=x\,g'-g=-2\). Para \(x\ne0\), dividiendo por \(x^2\): \(\left(\frac gx\right)'=-\frac2{x^2}\), entonces \(\frac gx=\frac2x+C\) y \(g=2+Cx\). Con \(g(1)=0\), \(C=-2\).</p>`,
r`\(g(x)=2-2x\)`],
["2x3","are","Integradora 10/7/2018, tema 1","",
r`Sea \(\pi_0\) el plano normal en \(A=(2,1,1)\) a la curva intersección de \(x+z\,e^{yz-1}=3\) y \(xy+\ln(xy-z)-2yz=0\). Calculá el área del trozo de \(\pi_0\) cuya proyección sobre el plano \(xz\) es \([1,2]\times[2,4]\).`,
r`<p>Gradientes en \(A\): \(\nabla F=(1,\,z^2e^{yz-1},\,(1+yz)e^{yz-1})=(1,1,2)\) y \(\nabla G=\left(y+\frac y{xy-z},\ x+\frac x{xy-z}-2z,\ -\frac1{xy-z}-2y\right)=(2,2,-3)\).</p>
<p>Tangente a la curva: \((1,1,2)\times(2,2,-3)=(-7,7,0)\parallel(-1,1,0)\). Es la normal del plano: \(y=x-1\).</p>
<p>Como gráfico \(y=x-1\) sobre \(xz\): \(dS=\sqrt{1+1^2+0^2}\,dx\,dz=\sqrt2\,dx\,dz\), y el rectángulo tiene área 2.</p>`,
r`\(2\sqrt2\)`]
];

/* ---------- interfaz ---------- */
(function(){
const box=$("#v-parciales");
let par=store.get("par",1), sub=store.get("parsub","toman"), sim=store.get("parsim",{1:"1A",2:"2D"}), tipo="", marks=store.get("parmarks",{});
let t0=null, tick=null;
const NOM={1:"Primer parcial",2:"Segundo parcial"};
const tipos=()=>Object.entries(PT).filter(([,x])=>x.p===par);
const esc=s=>String(s).padStart(2,"0");
function reloj(){if(!t0)return "00:00";const s=Math.floor((Date.now()-t0)/1000);return (s>=3600?Math.floor(s/3600)+":":"")+esc(Math.floor(s/60)%60)+":"+esc(s%60)}
function pararReloj(){clearInterval(tick);tick=null;t0=null}

function ejercicio(e,n){
  const [id,tp,src,,q,sol,res]=e, m=marks[id];
  return `<div class="sec pe" id="pe-${id}"><div class="eyebrow">${n?"Ejercicio "+n+" · ":""}${src}</div><div class="peq">${q}</div>
  <details><summary>Ver resolución</summary><p class="eyebrow">${PT[tp].t}</p>${sol}<div class="key"><b>Resultado:</b> ${res}</div>
  <div class="pem"><span>¿Te salió entero, con hipótesis?</span><button class="btn ${m===1?"ok":""}" data-e="${id}" data-r="1" aria-pressed="${m===1}">Sí</button><button class="btn ${m===0?"bad":""}" data-e="${id}" data-r="0" aria-pressed="${m===0}">No</button></div></details></div>`;
}
function toman(){
  const base=par===1
    ?`Conteo sobre 14 temas de primer parcial y recuperatorio tomados entre mayo de 2025 y julio de 2026. En uno (10/5/2025, tema 2) sólo pudimos ver tres de los cinco ejercicios.`
    :`Conteo sobre 13 fechas, mirando el tema 1 o el que está publicado: el segundo parcial del 6/12/2025 y 12 exámenes integradores (2011, 2018, 2019, 2023, 2024 y 2025), que toman lo mismo pero a veces suman algo de la primera parte. El simulacro 1 es el segundo parcial real.`;
  const filas=tipos().sort((a,b)=>parseInt(b[1].f)-parseInt(a[1].f)).map(([k,x])=>`<tr><td><b>${x.t}</b></td><td class="n">${x.f}</td><td><button class="btn" data-t="${k}">Practicar</button></td></tr>`).join("");
  return `<div class="sec"><h2>Cómo se aprueba</h2><p>Cada parcial trae <b>5 problemas y se aprueba con 3 bien resueltos</b>. ${par===1?"El primero entra hasta extremos libres y condicionados (guías I a V, unidades 1 a 5 de este sitio).":"El segundo va desde ecuaciones diferenciales hasta los teoremas integrales (guías VI a X, unidades 6 a 11 de este sitio)."}</p>
  <p>Según el cronograma de la cátedra del primer cuatrimestre de 2026, hay tres fechas de recuperatorio y un mismo parcial se puede rendir hasta tres veces. Confirmá que valga para tu cursada en la <a href="https://campusgrado.fi.uba.ar/course/view.php?id=37" target="_blank" rel="noopener">página de la cátedra</a>.</p></div>
  <div class="sec"><h2>Qué toman</h2><div class="tw"><table><tr><th>Tipo de ejercicio</th><th>Aparece en</th><th></th></tr>${filas}</table></div><p class="counter">${base}</p>
  <div class="key">${par===1?"<b>Por dónde empezar:</b> extremos, regla de la cadena, y curvas y superficies. Con esos tres tipos firmes ya llegás a los 3 problemas; dominio e implícita son tu margen.":"<b>Por dónde empezar:</b> circulación, flujo y ecuaciones diferenciales. Volumen y masa son tu margen, y además los necesitás para usar Gauss."}</div></div>
  <div class="sec"><h2>De dónde salen los ejercicios</h2><p>Los datos son de exámenes reales de FIUBA, reescritos con otras palabras. Las resoluciones son propias, <b>no son oficiales de la cátedra</b>.</p>
  <ul>${par===1?`<li><a href="https://guiasdeingenieria.com.ar/materias/fiuba-analisis-matematico-2-parcial/tablas/analisis-2-primer-parcial-resueltos.pdf" target="_blank" rel="noopener">Primeros parciales 2025 y 2026 (PDF, sitio de terceros)</a></li>`:`<li><a href="https://campusgrado.fi.uba.ar/pluginfile.php/2217/mod_page/content/34/Evaluaciones_integradoras-julio-2018.pdf" target="_blank" rel="noopener">Integradoras de julio de 2018 (PDF, cátedra)</a></li><li><a href="https://campusgrado.fi.uba.ar/mod/forum/discuss.php?d=50102" target="_blank" rel="noopener">Integradoras de 2019 resueltas (campus, curso 4)</a></li><li><a href="https://campusgrado.fi.uba.ar/course/view.php?id=45&section=30" target="_blank" rel="noopener">Segundos parciales para practicar (campus, curso 4): de ahí salen los simulacros 1 a 3</a></li>`}</ul></div>`;
}
function puntaje(){
  const ids=PE.filter(e=>e[3]===sim[par]).map(e=>e[0]), ok=ids.filter(i=>marks[i]===1).length, hechos=ids.filter(i=>i in marks).length;
  if(!hechos)return "Resolvé los cinco en papel antes de abrir las resoluciones.";
  return `<b>${ok} de 5 bien.</b> `+(hechos<5?`Te falta${5-hechos===1?"":"n"} corregir ${5-hechos}.`:ok>=3?"Con esto aprobás.":"Todavía no llega a los 3 que piden. Repasá los tipos que fallaste en «Por tema».");
}
function simulacro(){
  const sims=[...new Set(PE.filter(e=>e[3]&&+e[3][0]===par).map(e=>e[3]))];
  return `<div class="toolbar">${sims.map((s,i)=>`<button class="btn ${s===sim[par]?"pri":""}" data-s="${s}" aria-pressed="${s===sim[par]}">Simulacro ${i+1}</button>`).join("")}
  <button class="btn" id="pr-reloj">${t0?"Parar reloj":"Arrancar reloj"}</button><span class="counter" id="pr-t">${reloj()}</span><button class="btn" id="pr-borrar">Borrar marcas</button></div>
  <div class="key" id="pr-punt" aria-live="polite">${puntaje()}</div>
  ${PE.filter(e=>e[3]===sim[par]).map((e,i)=>ejercicio(e,i+1)).join("")}`;
}
function portema(){
  const ts=tipos(); if(!ts.some(([k])=>k===tipo))tipo=ts[0][0];
  const x=PT[tipo];
  return `<div class="toolbar"><select id="pr-tipo" aria-label="Tipo de ejercicio">${ts.map(([k,y])=>`<option value="${k}" ${k===tipo?"selected":""}>${y.t}</option>`).join("")}</select><button class="btn" id="pr-teo">Ver la teoría (U${x.u.slice(1)})</button></div>
  <div class="sec"><h2>Receta: ${x.t}</h2>${x.rec}</div>${PE.filter(e=>e[1]===tipo).map(e=>ejercicio(e)).join("")}`;
}
function draw(){
  box.innerHTML=`<div class="mhead" style="--c:${par===1?"#0b6e8a":"#5b4bc4"}"><div class="eyebrow">Ejercicios de examen</div><h1>${NOM[par]}</h1><p>Qué toman, cómo se resuelve cada tipo y simulacros de cinco problemas.</p></div>
  <div class="toolbar">${[1,2].map(p=>`<button class="btn ${p===par?"pri":""}" data-p="${p}" aria-pressed="${p===par}">${NOM[p]}</button>`).join("")}</div>
  <div class="toolbar">${[["toman","Qué toman"],["sim","Simulacros"],["tema","Por tema"]].map(([k,n])=>`<button class="btn ${k===sub?"pri":""}" data-sub="${k}" aria-pressed="${k===sub}">${n}</button>`).join("")}</div>
  ${sub==="toman"?toman():sub==="sim"?simulacro():portema()}`;
  tex(box);
}
box.addEventListener("click",e=>{
  const b=e.target.closest("button"); if(!b)return; const d=b.dataset;
  if(d.e){
    const v=+d.r; if(marks[d.e]===v)delete marks[d.e];else marks[d.e]=v;
    store.set("parmarks",marks);
    b.parentElement.querySelectorAll("button").forEach(x=>{const on=marks[d.e]===+x.dataset.r;x.classList.toggle(x.dataset.r==="1"?"ok":"bad",on);x.setAttribute("aria-pressed",on)});
    if($("#pr-punt"))$("#pr-punt").innerHTML=puntaje(); return}
  if(b.id==="pr-reloj"){if(t0){clearInterval(tick);tick=null;b.textContent="Arrancar reloj";$("#pr-t").textContent=reloj();t0=null}
    else{t0=Date.now();b.textContent="Parar reloj";tick=setInterval(()=>{const s=$("#pr-t");if(s)s.textContent=reloj()},1000)}return}
  if(b.id==="pr-borrar"){PE.filter(x=>x[3]===sim[par]).forEach(x=>delete marks[x[0]]);store.set("parmarks",marks);draw();return}
  if(b.id==="pr-teo"){cur=PT[tipo].u;store.set("mod",cur);show("estudiar");renderModule();scrollTo({top:0});return}
  if(d.p){par=+d.p;store.set("par",par);pararReloj()}
  else if(d.sub){sub=d.sub;store.set("parsub",sub)}
  else if(d.s){sim[par]=d.s;store.set("parsim",sim);pararReloj()}
  else if(d.t){tipo=d.t;sub="tema";store.set("parsub",sub);draw();scrollTo({top:0});return}
  else return;
  draw();
});
box.addEventListener("change",e=>{if(e.target.id==="pr-tipo"){tipo=e.target.value;draw();$("#pr-tipo").focus()}});
draw();
})();
