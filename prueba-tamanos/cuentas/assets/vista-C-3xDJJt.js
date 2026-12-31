import{a as e,c as t,d,f,i,l,n,t as s}from"./modelo-D6SF2MhY.js";import{M,k,n as u,t as o,v}from"./index-fceXcxC9.js";import{Ar as p,Ga as m,U as h,ir as g,qa as _,ro as r,ta as y,tr as b}from"./three.core-BYoksY3U.js";var x=parseInt(`188`.replace(/\D+/g,``)),S=M(k()),C=M(k(),1),w=function(e,t,d,f){var i=class extends y{constructor(f){super({vertexShader:t,fragmentShader:d,...f});for(let t in e)this.uniforms[t]=new m(e[t]),Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(e){this.uniforms[t].value=e}});this.uniforms=_.clone(this.uniforms)}};return i.key=b.generateUUID(),i}({cellSize:.5,sectionSize:1,fadeDistance:100,fadeStrength:1,fadeFrom:1,cellThickness:.5,sectionThickness:1,cellColor:new h,sectionColor:new h,infiniteGrid:!1,followCamera:!1,worldCamProjPosition:new r,worldPlanePosition:new r},`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform vec3 worldPlanePosition;
    uniform float fadeDistance;
    uniform bool infiniteGrid;
    uniform bool followCamera;

    void main() {
      localPosition = position.xzy;
      if (infiniteGrid) localPosition *= 1.0 + fadeDistance;
      
      worldPosition = modelMatrix * vec4(localPosition, 1.0);
      if (followCamera) {
        worldPosition.xyz += (worldCamProjPosition - worldPlanePosition);
        localPosition = (inverse(modelMatrix) * worldPosition).xyz;
      }

      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,`
    varying vec3 localPosition;
    varying vec4 worldPosition;

    uniform vec3 worldCamProjPosition;
    uniform float cellSize;
    uniform float sectionSize;
    uniform vec3 cellColor;
    uniform vec3 sectionColor;
    uniform float fadeDistance;
    uniform float fadeStrength;
    uniform float fadeFrom;
    uniform float cellThickness;
    uniform float sectionThickness;

    float getGrid(float size, float thickness) {
      vec2 r = localPosition.xz / size;
      vec2 grid = abs(fract(r - 0.5) - 0.5) / fwidth(r);
      float line = min(grid.x, grid.y) + 1.0 - thickness;
      return 1.0 - min(line, 1.0);
    }

    void main() {
      float g1 = getGrid(cellSize, cellThickness);
      float g2 = getGrid(sectionSize, sectionThickness);

      vec3 from = worldCamProjPosition*vec3(fadeFrom);
      float dist = distance(from, worldPosition.xyz);
      float d = 1.0 - min(dist / fadeDistance, 1.0);
      vec3 color = mix(cellColor, sectionColor, min(1.0, sectionThickness * g2));

      gl_FragColor = vec4(color, (g1 + g2) * pow(d, fadeStrength));
      gl_FragColor.a = mix(0.75 * gl_FragColor.a, gl_FragColor.a, g2);
      if (gl_FragColor.a <= 0.0) discard;

      #include <tonemapping_fragment>
      #include <${x>=154?`colorspace_fragment`:`encodings_fragment`}>
    }
  `),T=S.forwardRef(({args:e,cellColor:d=`#000000`,sectionColor:i=`#2080ff`,cellSize:n=.5,sectionSize:s=1,followCamera:M=!1,infiniteGrid:k=!1,fadeDistance:u=100,fadeStrength:o=1,fadeFrom:v=1,cellThickness:m=.5,sectionThickness:h=1,side:g=1,..._},y)=>{t({GridMaterial:w});let b=S.useRef(null);S.useImperativeHandle(y,()=>b.current,[]);let x=new p,C=new r(0,1,0),T=new r(0,0,0);l(e=>{x.setFromNormalAndCoplanarPoint(C,T).applyMatrix4(b.current.matrixWorld);let t=b.current.material,d=t.uniforms.worldCamProjPosition,f=t.uniforms.worldPlanePosition;x.projectPoint(e.camera.position,d.value),f.value.set(0,0,0).applyMatrix4(b.current.matrixWorld)});let E={cellSize:n,sectionSize:s,cellColor:d,sectionColor:i,cellThickness:m,sectionThickness:h},D={fadeDistance:u,fadeStrength:o,fadeFrom:v,infiniteGrid:k,followCamera:M};return S.createElement(`mesh`,f({ref:b,frustumCulled:!1},_),S.createElement(`gridMaterial`,f({transparent:!0,"extensions-derivatives":!0,side:g},E,D)),S.createElement(`planeGeometry`,{args:e}))}),E=v(),D=2,O=[[1,0,0],[0,1,0],[0,0,1]];function a({min:e,max:t},d,f){return O.flatMap((i,l)=>{let n=e=>(e-f[l])*d,s=new r(...i);return[Number.isFinite(e[l])&&new p(s.clone(),-n(e[l])),Number.isFinite(t[l])&&new p(s.clone().negate(),n(t[l]))].filter(e=>e!==!1)})}function A({guardado:e,ajuste:t,marco:f,queda:l}){let n=s(e),M=d(e=>e.invalidate),k=D/(Math.max(...f.max.map((e,t)=>e-f.min[t]))||1),v=[(f.min[0]+f.max[0])/2,f.min[1],(f.min[2]+f.max[2])/2],p=a(o(f,t),k,v),{parado:m,giro:h}=t,_=C.useMemo(()=>new g().fromArray(u({parado:m,giro:h})),[m,h]);C.useEffect(()=>M());let r=(e,t)=>t.map((t,d)=>(e.min[d]+t*(e.max[d]-e.min[d])-v[d])*k),y=r(l,[.5,.5,.5]),b=l.max.map((e,t)=>Math.max(.001,(e-l.min[t])*k)),x=r(l,[.5,0,1]);return E.jsxs(E.Fragment,{children:[E.jsx(`hemisphereLight`,{args:[`#ffffff`,`#c4b8a8`,1.6]}),E.jsx(`directionalLight`,{position:[2,4,3],intensity:1.6}),E.jsx(T,{args:[6,6],cellSize:.25,sectionSize:1,cellColor:`#aab4b0`,sectionColor:`#8b9893`,fadeDistance:9,"position-y":y[1]-b[1]/2-.002}),n&&E.jsx(`group`,{scale:k,position:v.map(e=>-e*k),children:E.jsx(`mesh`,{geometry:n.geometria,matrix:_,matrixAutoUpdate:!1,frustumCulled:!1,children:E.jsx(`primitive`,{object:n.material,attach:`material`,clippingPlanes:p})})}),E.jsxs(`mesh`,{position:y,children:[E.jsx(`boxGeometry`,{args:b}),E.jsx(`meshBasicMaterial`,{color:`#1f5a4e`,wireframe:!0,transparent:!0,opacity:.25})]}),E.jsx(i,{position:[x[0],x[1],x[2]+.12],center:!0,zIndexRange:[5,0],className:`etiqueta-3d`,children:`Frente`})]})}var j=e=>void e?.setTarget(0,.5,0,!1);function c(t){return E.jsxs(e,{frameloop:`demand`,dpr:[1,2],camera:{fov:38,near:.05,far:40,position:[1.3,1.7,3.6]},gl:{localClippingEnabled:!0},children:[E.jsx(A,{...t}),E.jsx(n,{makeDefault:!0,minDistance:.8,maxDistance:9,maxPolarAngle:1.6,ref:j})]})}export{A as EscenaEscaneo,c as default};