function e(e,t,i,a){var o,r=arguments.length,n=r<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,i,a);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(n=(r<3?o(n):r>3?o(t,i,n):o(t,i))||n);return r>3&&n&&Object.defineProperty(t,i,n),n}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,a=Symbol(),o=new WeakMap;let r=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==a)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=o.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(t,e))}return e}toString(){return this.cssText}};const n=e=>new r("string"==typeof e?e:e+"",void 0,a),s=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,a)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[a+1],e[0]);return new r(i,e,a)},l=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return n(t)})(e):e,{is:c,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:m,getPrototypeOf:u}=Object,f=globalThis,g=f.trustedTypes,y=g?g.emptyScript:"",v=f.reactiveElementPolyfillSupport,b=(e,t)=>e,x={toAttribute(e,t){switch(t){case Boolean:e=e?y:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},w=(e,t)=>!c(e,t),$={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:w};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let _=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),a=this.getPropertyDescriptor(e,i,t);void 0!==a&&d(this.prototype,e,a)}}static getPropertyDescriptor(e,t,i){const{get:a,set:o}=h(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:a,set(t){const r=a?.call(this);o?.call(this,t),this.requestUpdate(e,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...p(e),...m(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(l(e))}else void 0!==e&&t.push(l(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,a)=>{if(i)e.adoptedStyleSheets=a.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of a){const a=document.createElement("style"),o=t.litNonce;void 0!==o&&a.setAttribute("nonce",o),a.textContent=i.cssText,e.appendChild(a)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,i);if(void 0!==a&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:x).toAttribute(t,i.type);this._$Em=e,null==o?this.removeAttribute(a):this.setAttribute(a,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,a=i._$Eh.get(e);if(void 0!==a&&this._$Em!==a){const e=i.getPropertyOptions(a),o="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:x;this._$Em=a;const r=o.fromAttribute(t,e.type);this[a]=r??this._$Ej?.get(a)??r,this._$Em=null}}requestUpdate(e,t,i,a=!1,o){if(void 0!==e){const r=this.constructor;if(!1===a&&(o=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??w)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:a,wrapped:o},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),!0!==o||void 0!==r)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===a&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,a=this[t];!0!==e||this._$AL.has(t)||void 0===a||this.C(t,void 0,i,a)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[b("elementProperties")]=new Map,_[b("finalized")]=new Map,v?.({ReactiveElement:_}),(f.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const k=globalThis,A=e=>e,C=k.trustedTypes,E=C?C.createPolicy("lit-html",{createHTML:e=>e}):void 0,S="$lit$",z=`lit$${Math.random().toFixed(9).slice(2)}$`,T="?"+z,P=`<${T}>`,N=document,H=()=>N.createComment(""),O=e=>null===e||"object"!=typeof e&&"function"!=typeof e,U=Array.isArray,R="[ \t\n\f\r]",I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,M=/-->/g,D=/>/g,q=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),L=/'/g,j=/"/g,B=/^(?:script|style|textarea|title)$/i,W=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),F=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),V=new WeakMap,X=N.createTreeWalker(N,129);function Y(e,t){if(!U(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(t):t}const Z=(e,t)=>{const i=e.length-1,a=[];let o,r=2===t?"<svg>":3===t?"<math>":"",n=I;for(let t=0;t<i;t++){const i=e[t];let s,l,c=-1,d=0;for(;d<i.length&&(n.lastIndex=d,l=n.exec(i),null!==l);)d=n.lastIndex,n===I?"!--"===l[1]?n=M:void 0!==l[1]?n=D:void 0!==l[2]?(B.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=q):void 0!==l[3]&&(n=q):n===q?">"===l[0]?(n=o??I,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,s=l[1],n=void 0===l[3]?q:'"'===l[3]?j:L):n===j||n===L?n=q:n===M||n===D?n=I:(n=q,o=void 0);const h=n===q&&e[t+1].startsWith("/>")?" ":"";r+=n===I?i+P:c>=0?(a.push(s),i.slice(0,c)+S+i.slice(c)+z+h):i+z+(-2===c?t:h)}return[Y(e,r+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),a]};class K{constructor({strings:e,_$litType$:t},i){let a;this.parts=[];let o=0,r=0;const n=e.length-1,s=this.parts,[l,c]=Z(e,t);if(this.el=K.createElement(l,i),X.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(a=X.nextNode())&&s.length<n;){if(1===a.nodeType){if(a.hasAttributes())for(const e of a.getAttributeNames())if(e.endsWith(S)){const t=c[r++],i=a.getAttribute(e).split(z),n=/([.?@])?(.*)/.exec(t);s.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?ie:"?"===n[1]?ae:"@"===n[1]?oe:te}),a.removeAttribute(e)}else e.startsWith(z)&&(s.push({type:6,index:o}),a.removeAttribute(e));if(B.test(a.tagName)){const e=a.textContent.split(z),t=e.length-1;if(t>0){a.textContent=C?C.emptyScript:"";for(let i=0;i<t;i++)a.append(e[i],H()),X.nextNode(),s.push({type:2,index:++o});a.append(e[t],H())}}}else if(8===a.nodeType)if(a.data===T)s.push({type:2,index:o});else{let e=-1;for(;-1!==(e=a.data.indexOf(z,e+1));)s.push({type:7,index:o}),e+=z.length-1}o++}}static createElement(e,t){const i=N.createElement("template");return i.innerHTML=e,i}}function J(e,t,i=e,a){if(t===F)return t;let o=void 0!==a?i._$Co?.[a]:i._$Cl;const r=O(t)?void 0:t._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(e),o._$AT(e,i,a)),void 0!==a?(i._$Co??=[])[a]=o:i._$Cl=o),void 0!==o&&(t=J(e,o._$AS(e,t.values),o,a)),t}class Q{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,a=(e?.creationScope??N).importNode(t,!0);X.currentNode=a;let o=X.nextNode(),r=0,n=0,s=i[0];for(;void 0!==s;){if(r===s.index){let t;2===s.type?t=new ee(o,o.nextSibling,this,e):1===s.type?t=new s.ctor(o,s.name,s.strings,this,e):6===s.type&&(t=new re(o,this,e)),this._$AV.push(t),s=i[++n]}r!==s?.index&&(o=X.nextNode(),r++)}return X.currentNode=N,a}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ee{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,a){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=J(this,e,t),O(e)?e===G||null==e||""===e?(this._$AH!==G&&this._$AR(),this._$AH=G):e!==this._$AH&&e!==F&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>U(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==G&&O(this._$AH)?this._$AA.nextSibling.data=e:this.T(N.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,a="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=K.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(t);else{const e=new Q(a,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=V.get(e.strings);return void 0===t&&V.set(e.strings,t=new K(e)),t}k(e){U(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,a=0;for(const o of e)a===t.length?t.push(i=new ee(this.O(H()),this.O(H()),this,this.options)):i=t[a],i._$AI(o),a++;a<t.length&&(this._$AR(i&&i._$AB.nextSibling,a),t.length=a)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=A(e).nextSibling;A(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class te{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,a,o){this.type=1,this._$AH=G,this._$AN=void 0,this.element=e,this.name=t,this._$AM=a,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(e,t=this,i,a){const o=this.strings;let r=!1;if(void 0===o)e=J(this,e,t,0),r=!O(e)||e!==this._$AH&&e!==F,r&&(this._$AH=e);else{const a=e;let n,s;for(e=o[0],n=0;n<o.length-1;n++)s=J(this,a[i+n],t,n),s===F&&(s=this._$AH[n]),r||=!O(s)||s!==this._$AH[n],s===G?e=G:e!==G&&(e+=(s??"")+o[n+1]),this._$AH[n]=s}r&&!a&&this.j(e)}j(e){e===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ie extends te{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===G?void 0:e}}class ae extends te{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==G)}}class oe extends te{constructor(e,t,i,a,o){super(e,t,i,a,o),this.type=5}_$AI(e,t=this){if((e=J(this,e,t,0)??G)===F)return;const i=this._$AH,a=e===G&&i!==G||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==G&&(i===G||a);a&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class re{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){J(this,e)}}const ne=k.litHtmlPolyfillSupport;ne?.(K,ee),(k.litHtmlVersions??=[]).push("3.3.3");const se=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let le=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const a=i?.renderBefore??t;let o=a._$litPart$;if(void 0===o){const e=i?.renderBefore??null;a._$litPart$=o=new ee(t.insertBefore(H(),e),e,void 0,i??{})}return o._$AI(e),o})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}};le._$litElement$=!0,le.finalized=!0,se.litElementHydrateSupport?.({LitElement:le});const ce=se.litElementPolyfillSupport;ce?.({LitElement:le}),(se.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const de=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},he={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:w},pe=(e=he,t,i)=>{const{kind:a,metadata:o}=i;let r=globalThis.litPropertyMetadata.get(o);if(void 0===r&&globalThis.litPropertyMetadata.set(o,r=new Map),"setter"===a&&((e=Object.create(e)).wrapped=!0),r.set(i.name,e),"accessor"===a){const{name:a}=i;return{set(i){const o=t.get.call(this);t.set.call(this,i),this.requestUpdate(a,o,e,!0,i)},init(t){return void 0!==t&&this.C(a,void 0,e,t),t}}}if("setter"===a){const{name:a}=i;return function(i){const o=this[a];t.call(this,i),this.requestUpdate(a,o,e,!0,i)}}throw Error("Unsupported decorator location: "+a)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function me(e){return(t,i)=>"object"==typeof i?pe(e,t,i):((e,t,i)=>{const a=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),a?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ue(e){return me({...e,state:!0,attribute:!1})}const fe=s`
  ${n("\n  :host {\n    display: block;\n    /* Chip styling variables */\n    --chip-padding: 2px 2px;\n    --chip-text-font-weight: 700;\n    --chip-text-font-size: var(--chip-font-size, 12px);\n    --chip-background-color: color-mix(in srgb, var(--primary-text-color) 9%, transparent);\n    --chip-border-radius: var(--ha-badge-border-radius, 999px);\n    --chip-gap: 6px;\n    --main-light-on-bg: linear-gradient(135deg,#ffcf57,#ffb200);\n    --main-light-off-bg: rgba(0,0,0,0.06);\n    --main-light-icon-on-color: #ffffff;\n    --main-light-icon-off-color: var(--secondary-text-color);\n    --switch-on-color: var(--switch-on-yellow, #ffc107);\n    --switch-smart-on-color: var(--switch-on-green, #00c853);\n    --switch-lock-unlocked-color: var(--switch-unlocked-red, #e53935);\n    --lock-spinner-color: var(--primary-text-color, #ffffff);\n    --switch-chip-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --switch-icon-size: 28px;\n    --ac-chip-bg-off: rgba(158,158,158,0.95);\n    --ac-chip-bg-cool: #00aaff;\n    --ac-chip-bg-heat: #ff7043;\n    --ac-chip-bg-dry: #ffca28;\n    --ac-chip-bg-fan: #66bb6a;\n    --ac-chip-bg-auto: #26c6da;\n    --ac-chip-bg-default: rgba(0,0,0,0.06);\n    --ac-chip-icon-color: #ffffff;\n    --ac-chip-icon-off-color: #ffffff;\n    --ac-fan-color-off: gray;\n    --ac-fan-color-cool: #00aaff;\n    --ac-fan-color-heat: #ff7043;\n    --ac-fan-color-dry: #ffca28;\n    --ac-fan-color-fan: #66bb6a;\n    --ac-fan-color-auto: #26c6da;\n    --ac-fan-color-default: var(--paper-item-icon-color);\n    --thermostat-heating-color: #ff7043;\n    --thermostat-idle-color: #66bb6a;\n    --thermostat-off-color: gray;\n    --thermostat-pill-heating-bg: var(--state-climate-heat-color, #ff7043);\n    --thermostat-pill-heating-fg: var(--primary-background-color, #fff);\n    --thermostat-pill-idle-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --thermostat-pill-idle-fg: var(--secondary-text-color);\n\n    /* Shared semantic status palette (single source of truth across cards) */\n    --status-on-color: #ffc107;\n    --status-active-color: #42a5f5;\n    --status-success-color: #66bb6a;\n    --status-alert-color: #e53935;\n    --status-warn-color: #ff9800;\n    --status-caution-color: #ffca28;\n    --status-cool-color: #00aaff;\n    --status-heat-color: #ff7043;\n    --status-dry-color: #ffca28;\n    --status-fan-color: #66bb6a;\n    --status-auto-color: #26c6da;\n    --status-smartplug-on-color: #ff9800;\n    --status-presence-color: #42a5f5;\n    --status-icon-on-color: #ffffff;\n\n    /* Positioning variables */\n    --tile-padding: 8px;\n    --tile-padding-large: 12px;\n    --chip-z-index: 3;\n    --tile-z-index: 2;\n    --glow-z-index: 1;\n\n    /* Tile shape control */\n    /* Rounder than a chip and tighter than the card around the tiles. */\n    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));\n\n    /* Common gaps and spacing */\n    --small-gap: 2px;\n    --medium-gap: 6px;\n    --large-gap: 12px;\n    /* Between tiles, and between a tile and the row under it. */\n    --tile-gap: 8px;\n\n    /* Shadow variables */\n    /* Tiles are flat: the face separates them, and only a glow surrounds one. */\n    --tile-shadow-default: none;\n    --tile-shadow-hover: none;\n    --tile-shadow-active: 0 18px 40px var(--pulse-strong, rgba(0,0,0,0.18)), 0 6px 18px var(--pulse-weak, rgba(0,0,0,0.10));\n  }\n")}
`,ge={close:"mdi:close",settings:"mdi:cog-outline",details:"mdi:information-outline",history:"mdi:history",back:"mdi:arrow-left",next:"mdi:chevron-right",expand:"mdi:chevron-down",drag:"mdi:drag",add:"mdi:plus",remove:"mdi:minus",check:"mdi:check",edit:"mdi:pencil-outline",undo:"mdi:undo",search:"mdi:magnify"};function ye(e){return W`<ha-icon .icon=${ge[e]} aria-hidden="true"></ha-icon>`}const ve=s`
  :host {
    --family-gap: 12px;
    --family-grid-gap: 8px;
    --family-surface: var(
      --ha-card-background,
      var(--card-background-color, #fff)
    );
    /* The Space Hub tile faces. Opaque, so a glow shows around a tile and never through it. */
    --tile-face: color-mix(in srgb, var(--family-surface) 91%, var(--primary-text-color) 9%);
    --tile-face-active: color-mix(in srgb, var(--family-surface) 86%, var(--primary-text-color) 14%);
    --family-tile: var(--tile-face);
    /* Secondary text on the brighter active face, where the plain secondary colour is too faint. */
    --family-muted-active: color-mix(in srgb, var(--secondary-text-color) 50%, var(--primary-text-color));
    /* Icon discs and status chips at rest, and a dark icon on the amber, green and blue
       fills: white is unreadable there in every theme. */
    --disc-rest: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    --icon-on-fill: rgba(0, 0, 0, 0.82);
    --family-muted: var(--secondary-text-color);
    --family-radius: var(--ha-card-border-radius, 24px);
    --family-font: var(
      --ha-font-family-body,
      var(--paper-font-body1_-_font-family, inherit)
    );
    font-family: var(--family-font);
    /* Semantic aliases: one resolution order for every card. The HA theme's
       --success/--warning/--error-color win, so user themes keep working; the
       family --status-* palette is the fallback. Card CSS uses these aliases. */
    --family-success: var(--success-color, var(--status-success-color, #66bb6a));
    --family-caution: var(--status-caution-color, #ffca28);
    --family-warning: var(--warning-color, var(--status-warn-color, #ff9800));
    --family-error: var(--error-color, var(--status-alert-color, #e53935));
    /* The same tones as words: at least 4.5:1 on a resting tile face in the owner's theme and in
       Home Assistant's own dark and light themes. */
    --family-accent-text: color-mix(in srgb, var(--primary-color) 55%, var(--primary-text-color));
    --family-active-text: color-mix(in srgb, var(--family-active) 55%, var(--primary-text-color));
    --family-heat-text: color-mix(in srgb, var(--status-heat-color, #ff7043) 45%, var(--primary-text-color));
    --family-success-text: color-mix(in srgb, var(--family-success) 60%, var(--primary-text-color));
    --family-caution-text: color-mix(in srgb, var(--family-caution) 40%, var(--primary-text-color));
    --family-warning-text: color-mix(in srgb, var(--family-warning) 45%, var(--primary-text-color));
    --family-error-text: color-mix(in srgb, var(--family-error) 55%, var(--primary-text-color));
    --family-active: var(--status-active-color, #42a5f5);
    /* Readable text colour for missing data; always paired with a text label. */
    --family-unavailable: var(--secondary-text-color);
  }
  .family-icon-button {
    display: inline-grid;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    cursor: pointer;
    flex: 0 0 44px;
    touch-action: manipulation;
  }
  .family-icon-button ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-icon-button:focus-visible,
  .family-action:focus-visible,
  .family-chip:is(button):focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-icon-button:disabled,
  .family-action:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .family-action[aria-busy="true"] {
    opacity: 1;
    cursor: progress;
  }
  .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
  .family-action {
    min-width: 44px;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 8px 14px;
    border: 0;
    border-radius: var(--chip-border-radius, 999px);
    background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    color: var(--primary-text-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-action ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-action.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, var(--primary-background-color));
  }
  .family-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 28px;
    padding: 4px 8px;
    border-radius: var(--chip-border-radius, 999px);
    background: var(--chip-background-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  button.family-chip {
    min-height: 44px;
    cursor: pointer;
  }
  .family-surface {
    position: relative;
    z-index: 1;
    background: var(--family-tile);
    border-radius: var(--tile-border-radius, 12px);
    box-shadow: var(--tile-shadow-default);
  }
  /* A large tile whose device is at work: the brighter face of a tile that is on, with its glow. */
  .family-surface.on {
    --secondary-text-color: var(--family-muted-active);
    background: var(--tile-face-active);
  }
  /* The fill of an icon disc while on, in a tile and in a row. */
  :is(.family-device-disc, .family-row-disc).on {
    background: var(--switch-on-color, #ffc107);
    color: var(--icon-on-fill);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="power"] {
    background: var(--switch-smart-on-color, #00c853);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="alert"] {
    background: var(--switch-lock-unlocked-color, #e53935);
    color: var(--status-icon-on-color, #ffffff);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="heat"] {
    background: var(--status-heat-color, #ff7043);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="active"] {
    background: var(--family-active);
  }
  @media (hover: hover) {
    .family-icon-button:not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-action,
    .family-icon-button {
      transition: none !important;
      animation: none !important;
    }
  }
`,be=s`
  .family-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 4px 4px 4px;
  }
  /* The disc of a room in Space Hub, in its size and place. */
  .family-brand {
    width: 56px;
    height: 56px;
    flex: 0 0 56px;
    border-radius: 31%;
    display: grid;
    place-items: center;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .family-brand ha-icon {
    width: 36px;
    height: 36px;
    --mdc-icon-size: 36px;
  }
  /* The device is at work: the disc lights up, as a room's does with its light. */
  .family-brand.on {
    background: var(--family-brand-fill, var(--family-active));
    color: var(--icon-on-fill);
  }
  .family-identity {
    min-width: 0;
    flex: 1;
  }
  /* The title with its state chip beside it. */
  .family-title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
    min-width: 0;
  }
  .family-title {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.25;
    margin: 0;
    overflow-wrap: anywhere;
  }
  .family-subtitle {
    margin-top: 4px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  @media (prefers-reduced-motion: reduce) {
    .family-brand { transition: none; }
  }
`;s`
  .family-telemetry {
    display: grid;
    grid-template-columns: repeat(
      var(--family-telemetry-columns, 3),
      minmax(0, 1fr)
    );
    padding: 8px 0;
  }
  .family-telemetry-cell {
    min-width: 0;
    min-height: 48px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 5px;
    padding: 4px 12px;
    border: 0;
    border-inline-end: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    background: transparent;
    text-align: start;
    color: inherit;
    font: inherit;
  }
  .family-telemetry-cell:last-child {
    border-inline-end: 0;
  }
  .family-telemetry-label {
    font-size: 12px;
    color: var(--secondary-text-color);
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-telemetry-value {
    max-width: 100%;
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  /* Small readings inside a tile, as in Space Hub's weather: the icon on the left of both lines,
   * and a fainter face of its own instead of a line between them. */
  .family-telemetry.icons {
    gap: 6px;
    padding: 0;
  }
  .family-telemetry.icons .family-telemetry-cell {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-auto-rows: auto;
    align-content: center;
    align-items: center;
    justify-items: start;
    gap: 1px 7px;
    min-height: 44px;
    padding: 5px 8px;
    border: 0;
    border-radius: calc(var(--tile-border-radius, 12px) - 4px);
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }
  .family-telemetry.icons ha-icon {
    grid-row: 1 / span 2;
    display: flex;
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color);
  }
  .family-telemetry.icons .on ha-icon {
    color: var(--family-active-text);
  }
  .family-telemetry.icons .on.heat ha-icon {
    color: var(--family-heat-text);
  }
  .family-telemetry.icons .family-telemetry-label {
    font-size: 11px;
    line-height: 1.3;
  }
  .family-telemetry.icons .family-telemetry-value {
    line-height: 1.3;
  }
  /* "Unavailable" stays one word in a third of a phone. */
  .family-telemetry.icons .family-telemetry-value.family-unavailable {
    font-size: 11px;
    font-weight: 400;
  }
  button.family-telemetry-cell {
    cursor: pointer;
  }
  button.family-telemetry-cell:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
  }
  @container (max-width:340px) {
    .family-telemetry-cell {
      padding-inline: 10px;
    }
    .family-telemetry.icons {
      gap: 4px;
    }
    .family-telemetry.icons .family-telemetry-cell {
      column-gap: 5px;
      padding-inline: 5px;
    }
    .family-telemetry.icons .family-telemetry-value.family-unavailable {
      font-size: 10px;
    }
  }
`;const xe=s`
  .family-dialog {
    --family-safe-top: var(
      --safe-area-inset-top,
      env(safe-area-inset-top, 0px)
    );
    --family-safe-bottom: var(
      --safe-area-inset-bottom,
      env(safe-area-inset-bottom, 0px)
    );
    --family-safe-left: var(
      --safe-area-inset-left,
      env(safe-area-inset-left, 0px)
    );
    --family-safe-right: var(
      --safe-area-inset-right,
      env(safe-area-inset-right, 0px)
    );
    --family-available-height: calc(
      100vh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
    );
    position: fixed;
    inset: calc(12px + var(--family-safe-top))
      calc(12px + var(--family-safe-right))
      calc(12px + var(--family-safe-bottom))
      calc(12px + var(--family-safe-left));
    margin: auto;
    padding: 0;
    box-sizing: border-box;
    width: calc(
      100vw - 24px - var(--family-safe-left) - var(--family-safe-right)
    );
    max-width: var(--family-dialog-width, 480px);
    max-height: var(--family-available-height);
    border: 1px solid var(--divider-color, #8883);
    border-radius: var(--family-radius, 24px);
    color: var(--primary-text-color);
    background: var(--family-surface);
    box-shadow: 0 24px 90px #0005;
    overflow: hidden;
    font-family: var(--family-font);
  }
  .family-dialog[open] {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
  }
  .family-dialog.long {
    height: min(760px, var(--family-available-height));
  }
  .family-dialog::backdrop {
    background: #070a1480;
    backdrop-filter: blur(4px);
  }
  .family-dialog-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-header h2,
  .family-dialog-header h3 {
    min-width: 0;
    margin: 0;
    font-size: 18px;
    font-weight: 650;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-dialog-body {
    min-width: 0;
    min-height: 0;
    padding: 16px;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .family-dialog-footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-footer.equal {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
  }
  .family-dialog-footer.equal > .family-action {
    min-width: 0;
    width: 100%;
    min-height: 48px;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .family-dialog button:focus-visible,
  .family-dialog input:focus-visible,
  .family-dialog select:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-dialog input,
  .family-dialog select {
    font-size: 16px;
  }
  @supports (height: 100dvh) {
    .family-dialog {
      --family-available-height: calc(
        100dvh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
      );
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-dialog,
    .family-dialog * {
      animation: none !important;
      transition: none !important;
    }
  }
`,we=new WeakMap;function $e(e,t={}){if(e.open)return;we.get(e)?.cleanup();const i=t.opener||function(e){let t=e.activeElement;for(;t&&t.shadowRoot&&t.shadowRoot.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement?t:void 0}(e.ownerDocument);let a=!1;const o=t=>{const i=e.getBoundingClientRect();return t.target===e&&(t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom)},r=e=>{a=o(e)},n=e=>{const i=a&&o(e);a=!1,i&&t.onBackdrop?.()},s=()=>{a=!1},l=()=>{e.removeEventListener("close",c),e.removeEventListener("pointerdown",r),e.removeEventListener("pointerup",n),e.removeEventListener("pointercancel",s),we.delete(e)},c=()=>{l(),i?.isConnected&&!i.closest("[inert]")&&i.focus({preventScroll:!0})};e.addEventListener("close",c),e.addEventListener("pointerdown",r),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",s),we.set(e,{opener:i,cleanup:l});try{e.showModal()}catch(e){throw l(),e}t.initialFocus?.focus({preventScroll:!0})}function _e(e){e&&(we.get(e)?.cleanup(),e.open&&e.close())}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ke=2;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class Ae{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ce=(e,t)=>{const i=e._$AN;if(void 0===i)return!1;for(const e of i)e._$AO?.(t,!1),Ce(e,t);return!0},Ee=e=>{let t,i;do{if(void 0===(t=e._$AM))break;i=t._$AN,i.delete(e),e=t}while(0===i?.size)},Se=e=>{for(let t;t=e._$AM;e=t){let i=t._$AN;if(void 0===i)t._$AN=i=new Set;else if(i.has(e))break;i.add(e),Pe(t)}};function ze(e){void 0!==this._$AN?(Ee(this),this._$AM=e,Se(this)):this._$AM=e}function Te(e,t=!1,i=0){const a=this._$AH,o=this._$AN;if(void 0!==o&&0!==o.size)if(t)if(Array.isArray(a))for(let e=i;e<a.length;e++)Ce(a[e],!1),Ee(a[e]);else null!=a&&(Ce(a,!1),Ee(a));else Ce(this,e)}const Pe=e=>{e.type==ke&&(e._$AP??=Te,e._$AQ??=ze)};class Ne extends Ae{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,i){super._$AT(e,t,i),Se(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Ce(this,e),Ee(this))}setValue(e){if((e=>void 0===e.strings)(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}const He=new WeakMap,Oe=(e=>(...t)=>({_$litDirective$:e,values:t}))(class extends Ne{render(e){return G}update(e,[t]){const i=t!==this.G;return i&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=t,this.ht=e.options?.host,this.rt(this.ct=e.element)),G}rt(e){if(void 0!==this.G)if(this.isConnected||(e=void 0),"function"==typeof this.G){const t=this.ht??globalThis;let i=He.get(t);void 0===i&&(i=new WeakMap,He.set(t,i)),void 0!==i.get(this.G)&&this.G.call(this.ht,void 0),i.set(this.G,e),void 0!==e&&this.G.call(this.ht,e)}else this.G.value=e}get lt(){return"function"==typeof this.G?He.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});class Ue{constructor(e,t={}){this.host=e,this.options=t,this.routes=[],this.focusAfterUpdate=!1,this.revision=0,this.scrollPositions=new Map,this.confirmationScroll=0,this.returnToDraft=!1,this.confirmation="",this.notice="",this.back=()=>this.canBack?this.attempt("back",()=>{const e=this.current;this.routes.pop(),this.update(e)}):this.close(),this.close=()=>this.attempt("close",()=>this.forceClose()),this.requestBack=()=>this.back(),this.requestClose=()=>this.close(),this.keepEditing=()=>{this.confirmation="",this.deferred=void 0,this.notice="",this.returnToDraft=!0,this.focusAfterUpdate=!0,this.host.requestUpdate()},this.discardAndContinue=()=>{this.deferred?.()},this.onCancel=e=>{e.preventDefault(),this.confirmation?this.keepEditing():this.close()},this.dialogRef=e=>{const t=e;this.dialog&&t!==this.dialog&&_e(this.dialog),this.dialog=t},e.addController?.(this)}get current(){return this.routes[this.routes.length-1]}get stack(){return[...this.routes]}get active(){return this.routes.length>0}get canBack(){return this.routes.length>1}get generation(){return this.revision}isCurrent(e){return this.active&&e===this.revision}configure(e){this.options=e}update(e){e&&this.dialog&&this.scrollPositions.set(e,this.dialog.querySelector(".family-dialog-body")?.scrollTop||0),this.confirmation="",this.notice="",this.deferred=void 0,this.revision++,this.focusAfterUpdate=!0,this.options.onChange?.(this.current,e),this.host.requestUpdate()}open(e,t){return this.attempt("navigate",()=>{const i=this.current;this.active||(this.opener=t),this.scrollPositions.clear(),this.routes=[e],this.update(i)})}push(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.push(e),this.update(t)})}replace(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.splice(Math.max(0,this.routes.length-1),1,e),this.update(t)})}forceClose(e=!0){if(!this.active)return;const t=this.current;var i;e?(i=this.dialog,i?.open&&i.close()):_e(this.dialog),this.routes=[],this.update(t),this.options.onClose?.()}handoff(e){return this.attempt("close",()=>{this.forceClose(!1),e()})}attempt(e,t){const i=this.active?this.options.guard?.(e,this.current):void 0;if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",this.host.requestUpdate(),!1;if(i?.dirty){if(!this.confirmation){const e=this.dialog?.getRootNode();this.confirmationFocus=e?.activeElement instanceof HTMLElement?e.activeElement:void 0,this.confirmationScroll=this.dialog?.querySelector(".family-dialog-body")?.scrollTop||0}return this.confirmation=i.message||"Discard unsaved changes?",this.deferred=()=>{const i=this.options.guard?.(e,this.current);if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",void this.host.requestUpdate();i?.discard?.(),t()},this.focusAfterUpdate=!0,this.host.requestUpdate(),!1}return t(),!0}hostUpdated(){if(this.dialog&&this.active&&($e(this.dialog,{opener:this.opener,onBackdrop:this.close}),this.focusAfterUpdate)){this.focusAfterUpdate=!1;const e=this.dialog.querySelector(".family-dialog-body");if(this.returnToDraft&&(this.returnToDraft=!1,e&&(e.scrollTop=this.confirmationScroll),this.confirmationFocus?.isConnected&&this.dialog.contains(this.confirmationFocus)))return void this.confirmationFocus.focus({preventScroll:!0});e&&!this.confirmation&&this.current&&(e.scrollTop=this.scrollPositions.get(this.current)||0);const t=this.dialog.querySelector("[data-family-initial-focus]");(this.confirmation?this.dialog.querySelector("[data-family-keep]"):t||this.dialog.querySelector("[data-family-heading]"))?.focus({preventScroll:!0})}}hostDisconnected(){_e(this.dialog),this.dialog=void 0,this.routes=[],this.scrollPositions.clear(),this.confirmationFocus=void 0,this.returnToDraft=!1,this.deferred=void 0,this.confirmation="",this.notice="",this.revision++}}function Re(e,t){return e.active?W`<dialog
    class="family-dialog ${t.long?"long":""} ${t.className||""}"
    id=${t.id||G}
    style=${t.wide?"--family-dialog-width:720px":""}
    aria-label=${t.title}
    aria-describedby=${t.ariaDescribedBy||G}
    @cancel=${e.onCancel}
    ${Oe(e.dialogRef)}
  >
    <header class="family-dialog-header">
      ${e.canBack&&!e.confirmation?W`<button
            type="button"
            class="family-icon-button"
            title="Back"
            aria-label="Back"
            @click=${e.back}
          >
            ${ye("back")}
          </button>`:G}
      <h2 tabindex="-1" data-family-heading>${e.confirmation?"Unsaved changes":t.title}</h2>
      ${i=`Close ${t.title}`,a=e.close,W`<button
    type="button"
    class="family-icon-button"
    title="Close"
    aria-label=${i}
    @click=${a}
  >
    ${ye("close")}
  </button>`}
    </header>
    <div class="family-dialog-body ${t.bodyClass||""}">
      ${e.notice?W`<p class="family-notice" role="status">${e.notice}</p>`:G}
      ${e.confirmation?W`<section aria-label="Unsaved changes">
            <p class="family-message">${e.confirmation}</p>
          </section>`:G}
      <div ?hidden=${!!e.confirmation}>${t.content}</div>
    </div>
    ${e.confirmation?W`<footer class="family-dialog-footer equal">
          <button class="family-action" type="button" data-family-keep @click=${e.keepEditing}>
            Keep editing
          </button>
          <button class="family-action destructive" type="button" @click=${e.discardAndContinue}>
            Discard changes
          </button>
        </footer>`:null!=t.footer&&t.footer!==G&&!1!==t.footer?W`<footer class="family-dialog-footer ${"equal"===t.footerLayout?"equal":""}">${t.footer}</footer>`:G}
  </dialog>`:G;var i,a}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ie=e=>e??G,Me=s`
  .family-level-meter {
    position: relative;
    height: 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    overflow: hidden;
  }
  /* Behind the fill: a level already above the range's start covers that part. */
  .family-level-range {
    position: absolute;
    top: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      135deg,
      color-mix(in srgb, var(--primary-text-color) 38%, transparent) 0 1.5px,
      transparent 1.5px 4.5px
    );
  }
  .family-level-fill {
    position: relative;
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--family-level-color, var(--family-tone, var(--primary-color)));
    transition: width 0.3s;
  }
  .family-level-target {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 2px;
    transform: translateX(-1px);
    background: var(--primary-text-color);
    opacity: 0.6;
  }
  @media (prefers-reduced-motion: reduce) {
    .family-level-fill {
      transition: none;
    }
  }
`,De={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"},qe=e=>e?W`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`:G;function Le(){return W`<span class="family-pending-indicator" aria-hidden="true"></span>`}function je(e){return e.icon?W`<span
        class=${e.on?"family-row-disc on":"family-row-disc"}
        data-tone=${e.on?"neutral":e.tone||"neutral"}
        data-device-tone=${Ie(e.on?e.activeTone||"on":void 0)}
        >${qe(e.icon)}</span
      >`:G}const Be=(e,t)=>W`<span class="family-control-copy"
  ><strong>${e}</strong>${t?W`<small>${t}</small>`:G}</span
>`;function We(e){const t=W`<span class="family-fact-label">${e.label}</span
    ><strong class=${e.missing?"family-fact-value family-unavailable":"family-fact-value"}
      >${e.value}${e.unit&&!e.missing?W`<small>&nbsp;${e.unit}</small>`:G}</strong
    >`,i=`family-fact ${e.className||""}`.trim();return e.onClick?W`<button
        type="button"
        class=${i}
        aria-label=${Ie(e.ariaLabel)}
        aria-haspopup=${Ie(e.hasPopup)}
        @click=${e.onClick}
      >${t}<ha-icon class="family-row-next" .icon=${ge.next} aria-hidden="true"></ha-icon></button>`:W`<div class=${i}>${t}</div>`}function Fe(e){return W`<button
    type="button"
    class="family-action ${function(e){return e.emphasis&&"secondary"!==e.emphasis?e.emphasis:[e.primary?"primary":"",e.destructive?"destructive":""].filter(Boolean).join(" ")}(e)} ${e.className||""}"
    title=${e.title||e.label}
    aria-label=${Ie(e.ariaLabel)}
    aria-haspopup=${Ie(e.hasPopup)}
    ?data-family-initial-focus=${!!e.initialFocus}
    ?disabled=${!!e.disabled&&!e.pending}
    aria-disabled=${e.disabled||e.pending?"true":"false"}
    aria-busy=${e.pending?"true":"false"}
    @click=${e.pending?G:e.onClick}
  >
    ${e.pending?Le():qe(e.icon)}${e.pending?e.pendingLabel||"Saving…":e.label}
  </button>`}function Ge(e){const t=e.ariaLabel?[e.ariaLabel,e.secondary].filter(Boolean).join(", "):void 0,i=W`${qe(e.icon)}<span
      class="family-chip-text"
      aria-hidden=${Ie(t?"true":void 0)}
      ><span>${e.label}</span>${e.secondary?W`<span class="family-chip-secondary">${e.secondary}</span>`:G}</span
    >${t&&!e.onClick?W`<span class="family-visually-hidden">${t}</span>`:G}`,a=`family-chip ${e.className||""}`;return e.onClick?W`<button
        type="button"
        class=${a}
        data-tone=${e.tone||"neutral"}
        title=${e.title||e.label}
        aria-label=${Ie(t)}
        aria-haspopup=${Ie(e.hasPopup)}
        @click=${e.onClick}
      >
        ${i}
      </button>`:W`<span
        class=${a}
        data-tone=${e.tone||"neutral"}
        title=${e.title||e.label}
        >${i}</span
      >`}function Ve(e){const t=e.tone||"neutral",i=!1===e.icon?void 0:e.icon||De[t],a=[...e.action?[e.action]:[],...e.actions||[]];return W`<div
    class="family-notice ${e.className||""}"
    data-tone=${t}
    role=${e.role||("error"===t?"alert":"status")}
  >
    ${i?W`<ha-icon class="family-notice-icon" .icon=${i} aria-hidden="true"></ha-icon>`:G}<div class="family-notice-content">
      ${e.title?W`<strong class="family-notice-title">${e.title}</strong>`:G}<span class="family-notice-message">${e.message}</span>${e.body?W`<div class="family-notice-body">${e.body}</div>`:G}
    </div>${a.length?W`<div class="family-notice-actions">${a.map(e=>Fe(e))}</div>`:G}
  </div>`}function Xe(e){return"loading"===e.state?W`<div class="family-async-state" role="status">
      ${Le()}<span>${e.message||"Loading…"}</span>
    </div>`:"empty"===e.state?W`<div class="family-async-state" role="status">
      <span>${e.message||"Nothing to show yet"}</span>
    </div>`:Ve({tone:"error",message:e.message||"Could not load data",action:e.onRetry?{label:e.retryLabel||"Try again",icon:"mdi:refresh",onClick:e.onRetry,pending:e.retrying,pendingLabel:"Retrying…"}:void 0})}const Ye=s`
  ${Me}
  .family-pending-indicator {
    display: inline-block;
    width: 22px;
    height: 22px;
    flex: 0 0 22px;
    box-sizing: border-box;
    border: 2px solid color-mix(in srgb, currentColor 24%, transparent);
    border-top-color: currentColor;
    border-radius: 50%;
    animation: family-pending-spin 800ms linear infinite;
  }
  @keyframes family-pending-spin {
    to { transform: rotate(360deg); }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-pending-indicator {
      animation: none;
    }
  }

  .family-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .family-action.destructive {
    color: var(--family-error-text, var(--error-color, var(--status-alert-color, #e53935)));
    background: color-mix(in srgb, var(--family-error, var(--error-color, var(--status-alert-color, #e53935))) 10%, transparent);
  }
  .family-action.quiet {
    background: transparent;
    color: var(--family-accent-text, var(--primary-color));
  }
  @media (hover: hover) {
    .family-action.quiet:not([aria-disabled="true"]):not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  .family-toggle[aria-pressed="true"] {
    background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    box-shadow: inset 0 0 0 1px var(--family-accent-text);
    /* Forced colours drop the tint and the ring. */
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-toggle[aria-pressed="true"]:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-toggle[aria-pressed="true"] ha-icon {
    color: var(--family-accent-text);
  }
  .family-chip .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .family-chip-text {
    display: inline-flex;
    flex-direction: column;
    min-width: 0;
  }
  .family-chip-secondary {
    color: color-mix(in srgb, var(--secondary-text-color) 70%, var(--primary-text-color));
    font-size: 12px;
    font-weight: 400;
  }
  .family-unavailable {
    color: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip {
    border: 0;
    color: var(--primary-text-color);
  }
  .family-chip ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    flex: 0 0 18px;
  }
  /* One resolution order for every tone: the family --family-* aliases from familyStyles. */
  [data-tone="accent"] {
    --family-tone: var(--primary-color);
  }
  [data-tone="success"] {
    --family-tone: var(--family-success, var(--success-color, var(--status-success-color, #66bb6a)));
  }
  [data-tone="caution"] {
    --family-tone: var(--family-caution, var(--status-caution-color, #ffca28));
  }
  [data-tone="warning"] {
    --family-tone: var(--family-warning, var(--warning-color, var(--status-warn-color, #ff9800)));
  }
  [data-tone="error"] {
    --family-tone: var(--family-error, var(--error-color, var(--status-alert-color, #e53935)));
  }
  [data-tone="unavailable"] {
    --family-tone: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip[data-tone]:not([data-tone="neutral"]):not([data-tone="unavailable"]) {
    color: var(--primary-text-color);
    /* Over whatever is under the chip: the card surface in a header, a lighter face in a tile. */
    background: color-mix(in srgb, var(--family-tone) 14%, transparent);
  }
  .family-chip[data-tone="unavailable"] {
    color: var(--family-unavailable, var(--secondary-text-color));
    background: transparent;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--secondary-text-color) 40%, transparent);
  }
  .family-notice {
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 12px;
    border-radius: var(--tile-border-radius, 12px);
    font-size: 13px;
    line-height: 1.5;
    background: color-mix(
      in srgb,
      var(--family-tone, var(--primary-text-color)) 8%,
      var(--family-surface)
    );
  }
  .family-notice-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
    align-self: flex-start;
    color: var(--family-tone, var(--secondary-text-color));
  }
  .family-notice-content {
    /* An entity id has no spaces to wrap at. */
    overflow-wrap: anywhere;
    display: grid;
    gap: 2px;
    flex: 1 1 180px;
    min-width: 0;
  }
  .family-notice-title {
    font-weight: 600;
  }
  .family-notice-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .family-async-state {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    color: var(--secondary-text-color);
    font-size: 13px;
    line-height: 1.5;
  }
  .family-disclosure.family-surface > .family-disclosure-toggle {
    min-height: 56px;
    padding: 10px 12px;
    border-radius: inherit;
  }
  .family-disclosure.family-surface > .family-disclosure-content {
    padding: 0 12px 10px;
  }

  /* A dialog page is a column of these: settings, facts or a note, each group on one tile face. */
  .family-group {
    display: grid;
    gap: 8px;
    min-width: 0;
    padding: 10px 12px;
  }
  .family-group > :is(h2, h3) {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  .family-facts {
    display: grid;
    min-width: 0;
  }
  /* A group of facts only: their own height is the space above and below. */
  .family-group:has(> .family-facts:only-child) {
    padding-block: 2px;
  }
  .family-fact {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 6px 0;
    border: 0;
    color: var(--primary-text-color);
    background: transparent;
    font: inherit;
    font-size: 13px;
    line-height: 1.4;
    text-align: start;
  }
  .family-fact + .family-fact {
    border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 7%, transparent);
  }
  .family-fact-label {
    flex: 1 1 auto;
    min-width: 0;
    color: var(--secondary-text-color);
    overflow-wrap: anywhere;
  }
  /* A number and its unit stay whole, the label wraps instead. Only a word longer than its share breaks. */
  .family-fact-value {
    flex: 0 1 auto;
    min-width: auto;
    max-width: 62%;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: end;
    overflow-wrap: break-word;
  }
  .family-fact-value.family-unavailable {
    font-weight: 400;
  }
  .family-fact-value small {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
  }
  .family-fact > .family-row-next {
    --family-row-icon-size: 18px;
    margin-inline-start: -4px;
  }
  /* Where one fact opens something, the values of the others end on the same line. */
  .family-facts:has(> button.family-fact) > :not(button).family-fact {
    padding-inline-end: 26px;
  }
  button.family-fact {
    cursor: pointer;
    touch-action: manipulation;
  }
  button.family-fact:focus-visible {
    border-radius: 8px;
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  /* An explanation under the group it belongs to. Its own layer: the glow of a lit row stays behind it. */
  .family-hint {
    position: relative;
    z-index: 1;
    margin: 0;
    padding-inline: 12px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  :is(.family-group, .family-disclosure-content, .family-notice-body) > .family-hint {
    padding-inline: 0;
  }
  /* What a dialog asks or explains in a sentence or two. */
  .family-message {
    margin: 0;
    font-size: 14px;
    line-height: 1.5;
  }
  /* The name of a grid of tiles in a dialog, in line with the text of a group. */
  .family-section-title {
    position: relative;
    z-index: 1;
    margin: 0;
    padding: 6px 12px 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  /* A group inside a folded list has that list's face and edges. */
  .family-disclosure-content > .family-group {
    padding: 0;
  }
  .family-dialog-header h2 {
    flex: 1;
  }
  .family-dialog [hidden] {
    display: none !important;
  }
`;function Ze(e){const{field:t}=e,i=!!e.disabled||!!e.pending,a=(t,a)=>W`<button
    type="button"
    data-step=${t<0?"down":"up"}
    aria-label=${`${t<0?"Decrease":"Increase"} ${e.label}`}
    ?disabled=${i||!a}
    @click=${()=>e.onStep(t)}
  >
    <ha-icon .icon=${t<0?ge.remove:ge.add} aria-hidden="true"></ha-icon>
  </button>`;return W`<div
    class="family-stepper ${e.className||""}"
    role="group"
    aria-label=${e.label}
    aria-busy=${e.pending?"true":"false"}
  >
    ${a(-1,!1!==e.canDecrease)}
    ${t?W`<label class="family-stepper-field"
          ><input
            type="number"
            inputmode="numeric"
            aria-label=${e.unit?`${e.label}, ${e.unit}`:e.label}
            min=${Ie(t.min)}
            max=${Ie(t.max)}
            step=${Ie(t.step)}
            .value=${void 0===t.value?"":String(t.value)}
            ?disabled=${i}
            @input=${e=>{const i=e.target.valueAsNumber;Number.isFinite(i)&&t.onInput?.(i)}}
            @change=${e=>{const i=e.target,a=""===i.value.trim()?NaN:Number(i.value);if(!Number.isFinite(a))return void(i.value=void 0===t.value?"":String(t.value));const o=Math.min(t.max??a,Math.max(t.min??a,a));i.value=String(o),t.onChange(o)}}
          />${e.unit?W`<span aria-hidden="true">${e.unit}</span>`:G}</label
        >`:W`<output
          >${e.value}${e.unit?W`<small>${e.unit}</small>`:G}</output
        >`}
    ${a(1,!1!==e.canIncrease)}
  </div>`}function Ke(e){const t=W`${je(e)}${Be(e.label,e.secondary)}`;return W`<div class="family-control-row ${e.className||""}">
    ${e.for?W`<label class="family-control-label" for=${e.for}>${t}</label>`:t}
    <div class="family-control-end">${e.control}</div>
  </div>`}const Je=s`
  .family-stepper {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    gap: 3px;
    padding: 3px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .family-stepper button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    color: inherit;
    background: var(--family-surface);
    cursor: pointer;
    /* Quick presses do not zoom the page. */
    touch-action: manipulation;
  }
  .family-stepper button:disabled {
    cursor: default;
    opacity: 0.45;
  }
  .family-stepper output,
  .family-stepper-field {
    display: inline-flex;
    align-items: baseline;
    justify-content: center;
    min-width: 49px;
    gap: 2px;
    font-size: 14px;
    font-weight: 650;
    font-variant-numeric: tabular-nums;
  }
  .family-stepper output small,
  .family-stepper-field span {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
  }
  .family-stepper-field input {
    box-sizing: border-box;
    width: 4ch;
    min-width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    color: inherit;
    background: transparent;
    font: inherit;
    /* 16px keeps iOS from zooming the page when the field takes focus. */
    font-size: 16px;
    text-align: end;
    appearance: textfield;
    -moz-appearance: textfield;
  }
  .family-stepper-field input::-webkit-inner-spin-button,
  .family-stepper-field input::-webkit-outer-spin-button {
    margin: 0;
    appearance: none;
    -webkit-appearance: none;
  }
  .family-stepper button:focus-visible,
  .family-stepper-field input:focus-visible,
  .family-range input:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-range {
    display: grid;
    min-width: 0;
    font-size: 13px;
  }
  /* The disc stands beside both lines, as in the rows around it. */
  .family-range.with-disc {
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 12px;
  }
  .family-range.with-disc > .family-row-disc {
    grid-row: 1 / span 2;
    align-self: center;
  }
  .family-range-label {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
  }
  .family-range-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 24px;
  }
  .family-range-value {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-variant-numeric: tabular-nums;
  }
  /* The track and fill of levelMeter with a thumb on it: the browser's own track is nearly black
     in a light theme and brown in a dark one. */
  .family-range input {
    --thumb: 20px;
    --stop: calc(var(--thumb) / 2 + (100% - var(--thumb)) * var(--family-range-fill, 0));
    --rail: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    --fill: var(--family-range-color, var(--primary-color));
    --to: right;
    -webkit-appearance: none;
    appearance: none;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    height: 44px;
    margin: 0;
    border-radius: 8px;
    background: transparent;
    cursor: pointer;
    /* Vertical page scrolling still starts on the slider. */
    touch-action: pan-y;
  }
  .family-range input:dir(rtl) {
    --to: left;
  }
  .family-range input::-webkit-slider-runnable-track {
    box-sizing: border-box;
    height: 6px;
    border-radius: 999px;
    background: linear-gradient(to var(--to), var(--fill) var(--stop), var(--rail) var(--stop));
    /* Forced colours drop the fill. */
    outline: 1px solid transparent;
  }
  .family-range input::-moz-range-track {
    box-sizing: border-box;
    height: 6px;
    border-radius: 999px;
    background: linear-gradient(to var(--to), var(--fill) var(--stop), var(--rail) var(--stop));
    outline: 1px solid transparent;
  }
  .family-range input::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    box-sizing: border-box;
    width: var(--thumb);
    height: var(--thumb);
    margin-top: calc((6px - var(--thumb)) / 2);
    border: 1px solid transparent;
    border-radius: 50%;
    background: var(--fill);
    background-clip: border-box;
  }
  .family-range input::-moz-range-thumb {
    box-sizing: border-box;
    width: var(--thumb);
    height: var(--thumb);
    border: 1px solid transparent;
    border-radius: 50%;
    background: var(--fill);
    background-clip: border-box;
  }
  .family-range input[aria-disabled="true"] {
    cursor: default;
    opacity: 0.45;
  }
  .family-control-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    min-height: 44px;
  }
  .family-control-label {
    display: flex;
    flex: 1 1 124px;
    align-items: center;
    gap: 12px;
    min-width: 0;
    min-height: 44px;
    cursor: pointer;
  }
  /* The name keeps a narrow column before its control moves to the next line. */
  .family-control-copy {
    display: grid;
    flex: 1 1 76px;
    gap: 2px;
    min-width: 0;
  }
  .family-control-copy strong {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-control-copy small {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  .family-control-end {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-inline-start: auto;
  }

  .family-segmented {
    display: grid;
    gap: 6px;
    min-width: 0;
  }
  /* Equal columns. One whose longest word does not fit takes what it needs from the others, and
     only a row of words that cannot fit at all scrolls. */
  .family-segmented-track {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(min-content, 1fr);
    overflow-x: auto;
    scrollbar-width: none;
    gap: 4px;
    box-sizing: border-box;
    min-width: 0;
    padding: 3px;
    border-radius: var(--family-segmented-radius, var(--tile-border-radius, 12px));
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .family-segment {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: 44px;
    min-height: 44px;
    margin: 0;
    padding: 4px 8px;
    border: 0;
    border-radius: calc(var(--family-segmented-radius, var(--tile-border-radius, 12px)) - 3px);
    color: var(--secondary-text-color);
    background: transparent;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.15;
    text-align: center;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-segment[aria-checked="true"] {
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    box-shadow: inset 0 0 0 1px var(--family-segmented-ring, var(--family-accent-text));
    /* Forced colours drop the tint and the ring. */
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-segmented[aria-busy="true"] .family-segment {
    cursor: progress;
  }
  .family-segment:disabled {
    cursor: default;
    opacity: 0.45;
  }
  /* A narrow segment wraps its label onto a second line before it is cut; the title has it all.
     The clip needs the line height: 1.15 cuts the tail of a "g". */
  .family-segment-label {
    line-height: 1.25;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    min-width: 0;
    overflow: hidden;
  }
  /* In the corner, so neither takes width from the label. */
  .family-segment-warning,
  .family-segment .family-pending-indicator {
    position: absolute;
    top: 4px;
    inset-inline-end: 4px;
  }
  .family-segment-warning {
    top: 6px;
    inset-inline-end: 6px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--family-warning);
  }
  .family-segment .family-pending-indicator {
    width: 10px;
    height: 10px;
  }
  .family-segmented-reason {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  /* Two classes: inside a dialog its own ring lies outside the button, where the scrolling track would cut it. */
  .family-segmented .family-segment:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
  }

  .family-row {
    display: flex;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 8px;
    color: var(--primary-text-color);
    background: transparent;
    font: inherit;
    text-align: start;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-row.family-surface {
    min-height: 48px;
    padding: 10px 12px;
    border-radius: var(--tile-border-radius, 12px);
    background: var(--family-tile);
  }
  .family-row:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-row[aria-busy="true"] {
    cursor: progress;
  }
  /* Only the contents fade, also where the card dims its disabled buttons: a see-through tile
     would show a neighbour's glow, and the second line may say why the row is disabled. */
  .family-row:disabled {
    cursor: default;
    opacity: 1;
  }
  .family-row:disabled > :not(.family-control-copy),
  .family-row:disabled strong {
    opacity: 0.45;
  }
  .family-row-disc {
    display: grid;
    flex: none;
    place-items: center;
    width: var(--family-row-disc-size, 36px);
    height: var(--family-row-disc-size, 36px);
    border-radius: 50%;
    color: var(--secondary-text-color);
    background: var(--disc-rest);
  }
  .family-row-disc[data-tone]:not([data-tone="neutral"]) {
    color: var(--family-tone);
    background: color-mix(in srgb, var(--family-tone) 16%, transparent);
  }
  .family-row-disc ha-icon,
  .family-row-next {
    display: flex;
    flex: none;
    width: var(--family-row-icon-size, 20px);
    height: var(--family-row-icon-size, 20px);
    --mdc-icon-size: var(--family-row-icon-size, 20px);
  }
  .family-row-trailing {
    flex: 0 1 auto;
    min-width: 0;
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    text-align: end;
  }
  .family-row-next {
    color: var(--secondary-text-color);
    /* Home Assistant sets -1 for right-to-left languages. */
    transform: scaleX(var(--scale-direction, 1));
  }

  .family-switch {
    --switch-w: var(--family-switch-width, 44px);
    --switch-h: var(--family-switch-height, 26px);
    --thumb: calc(var(--switch-h) - 6px);
    position: relative;
    flex: none;
    width: var(--switch-w);
    height: var(--switch-h);
    border-radius: 999px;
    background: color-mix(in srgb, var(--secondary-text-color) 34%, transparent);
    transition: background-color 0.15s ease;
    forced-color-adjust: none;
  }
  .family-switch::before,
  .family-switch .family-pending-indicator {
    position: absolute;
    top: 3px;
    inset-inline-start: 3px;
    width: var(--thumb);
    height: var(--thumb);
  }
  .family-switch::before {
    content: "";
    border-radius: 50%;
    background: var(--text-primary-color, #fff);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
    transition: inset-inline-start 0.15s ease;
  }
  .family-switch .family-pending-indicator {
    color: var(--primary-color);
  }
  [aria-checked="true"] > .family-switch {
    background: var(--primary-color);
  }
  [aria-checked="true"] > .family-switch::before,
  [aria-checked="true"] > .family-switch .family-pending-indicator {
    inset-inline-start: calc(var(--switch-w) - var(--thumb) - 3px);
  }

  @media (hover: hover) {
    .family-segment:not(:disabled):not([aria-checked="true"]):hover {
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-switch,
    .family-switch::before {
      transition: none;
    }
  }
`,Qe=(e,t,i)=>({weak:`color-mix(in srgb, ${e} ${t}%, transparent)`,strong:`color-mix(in srgb, ${e} ${i}%, transparent)`}),et={heat:Qe("var(--status-heat-color, #ff7043)",12,26),active:Qe("var(--family-active, #42a5f5)",12,26)};function tt(e,t="static",i=!1){if(!e||"none"===t||!i)return{style:"",overlay:G};return{style:`${`--pulse-weak: ${e.weak}; --pulse-strong: ${e.strong};`} ${"pulse"===t?"animation: glowPulse 2.4s ease-in-out infinite;":""} ${`box-shadow: 0 18px 40px var(--pulse-strong, ${e.strong}), 0 6px 18px var(--pulse-weak, ${e.weak});`}`,overlay:W`<div class="glow-overlay" aria-hidden="true"></div>`}}const it=s`
  .family-tile-group {
    isolation: isolate;
  }
  .tile-wrap,
  .family-tile-wrap {
    position: relative;
  }
  .tile-wrap .glow-under,
  .family-tile-wrap .glow-under {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    display: block;
    border-radius: var(--tile-border-radius, 12px);
  }
  .glow-under .glow-overlay {
    position: absolute;
    inset: -10px -14px -18px -14px;
    border-radius: inherit;
    pointer-events: none;
    mix-blend-mode: screen;
    opacity: 0.9;
    -webkit-mask-image: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.25) 18px,
      rgba(0, 0, 0, 0.9) 44px,
      rgba(0, 0, 0, 1) 100%
    );
    mask-image: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.25) 18px,
      rgba(0, 0, 0, 0.9) 44px,
      rgba(0, 0, 0, 1) 100%
    );
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
  .family-tile-face {
    position: relative;
    z-index: 1;
  }
  @keyframes glowPulse {
    0%,
    100% {
      box-shadow: 0 10px 20px var(--pulse-weak);
    }
    50% {
      box-shadow: 0 28px 56px var(--pulse-strong);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .glow-under,
    .glow-overlay {
      animation: none !important;
      transition: none !important;
    }
  }
`;function at(e){return W`<div class="glow-under" style=${e.style} aria-hidden="true">
    ${e.overlay}
  </div>`}const ot="Unavailable",rt="Not configured",nt=e=>e?.locale?.language||e?.language||"en";const st=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function lt(e){try{return e()}catch{return ot}}const ct=e=>"none"!==e?.locale?.number_format;function dt(e,t,i={}){const a=function(e){if("number"==typeof e)return Number.isFinite(e)?e:void 0;if("string"!=typeof e||!st.test(e.trim()))return;const t=Number(e.trim());return Number.isFinite(t)?t:void 0}(t);if(void 0===a)return ot;const o=lt(()=>new Intl.NumberFormat(function(e){switch(e?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return nt(e)}}(e),{minimumFractionDigits:i.digits??i.minimumFractionDigits,maximumFractionDigits:i.digits??i.maximumFractionDigits,signDisplay:i.signDisplay,useGrouping:ct(e)}).format(a));return i.unit&&o!==ot?`${o} ${i.unit}`:o}function ht(e,t,i){const a=function(e){if(null==e||""===e)return;const t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?t:void 0}(t);if(!a)return ot;const o="hour"in i||"minute"in i?function(e){switch(e?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const e=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===e||"h12"===e}default:return}}(e):void 0,r=void 0===o?{}:{hourCycle:o?"h12":"h23"},n=t=>new Intl.DateTimeFormat(nt(e),{...i,...r,timeZone:t}).format(a);return lt(()=>{try{return n(function(e){const t=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==e?.locale?.time_zone||!t||"UTC"===t)return e?.config?.time_zone||void 0}(e))}catch{return n(void 0)}})}function pt(e,t,i={}){return ht(e,t,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}function mt(e){const t=e.unavailable?"mdi:alert-circle-outline":e.icon,i=e.controlUnavailable&&!e.unavailable,a=e.controlUnavailableLabel||"Control unavailable",o=e.unavailable?ot:e.state,r=(e.readings||[]).filter(Boolean).slice(0,2),n=["family-device-disc",e.on&&!e.unavailable?"on":"",e.unavailable?"unavailable":""].filter(Boolean).join(" "),s=void 0!==e.value,l=!e.status||"neutral"===e.status||e.on||e.unavailable?void 0:e.status;return W`<div
    class=${`family-device-tile ${s?"reading":""} ${e.className||""}`.replace(/\s+/g," ").trim()}
    style=${e.style||G}
  >
    <div class="family-device-layout">
      ${!e.disc||e.pending||e.unavailable?t||e.pending?W`<span class=${n} data-device-tone=${e.tone||"on"} data-tone=${Ie(l)}
            >${e.pending?Le():W`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}</span
          >`:G:e.disc}
      <span class="family-device-text">
        ${e.name?e.shortName?W`<span class="family-device-name full">${e.name}</span
                ><span class="family-device-name short" aria-hidden="true">${e.shortName}</span>`:W`<span class="family-device-name">${e.name}</span>`:G}
        ${e.value&&!e.unavailable?W`<span class="family-device-value"
              >${e.value}${e.unit?W`<small>${e.unit}</small>`:G}</span
            >`:G}
        ${e.body??G}
        ${o||i?W`<span class="family-device-state"
              >${i?W`<ha-icon
                    .icon=${"mdi:alert-circle-outline"}
                    title=${a}
                    aria-hidden=${o?G:"true"}
                    role=${o?"img":G}
                    aria-label=${o?a:G}
                  ></ha-icon>`:G}<span>${o||a}</span></span
            >`:G}
      </span>
      ${r.length?W`<span class="family-device-readings"
            >${r.map(e=>W`<span>${e}</span>`)}</span
          >`:G}
    </div>
  </div>`}const ut=e=>{return t={...e,state:e.secondary,hasPopup:!1===e.hasPopup?void 0:"dialog",nav:e.id},W`<button
  type="button"
  class=${t.on?"family-device-face on":"family-device-face"}
  data-nav=${Ie(t.nav)}
  data-action=${Ie(t.action)}
  title=${Ie(t.title)}
  aria-label=${Ie(t.ariaLabel)}
  aria-pressed=${Ie(void 0===t.pressed?void 0:String(t.pressed))}
  aria-haspopup=${Ie(t.hasPopup)}
  aria-busy=${Ie(t.pending?"true":void 0)}
  aria-disabled=${Ie(t.pending?"true":void 0)}
  ?disabled=${!(!t.disabled&&!t.unavailable||t.pending)}
  @click=${e=>{t.pending||t.onClick(e)}}
>${mt({name:t.label,icon:t.icon,state:t.state,on:t.on,tone:t.tone,pending:t.pending,unavailable:t.unavailable})}</button>`;var t};const ft=s`
  /* Every tile of a card stands in this grid, so their edges line up. Three share a row; one or
   * two left over share theirs in halves, and four are two rows of two. Only a single tile takes
   * the whole width. */
  .family-tile-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: var(--tile-gap, 8px);
    min-width: 0;
  }
  .family-tile-grid > * { grid-column: span 2; min-width: 0; }
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(4),
  .family-tile-grid > :nth-child(3n + 2):nth-last-child(3),
  .family-tile-grid > :nth-child(3n + 3):nth-last-child(2),
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(1),
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(2),
  .family-tile-grid > :nth-child(3n + 2):nth-last-child(1) { grid-column: span 3; }
  .family-tile-grid > :first-child:last-child:only-child { grid-column: 1 / -1; }

  /* Face for a card's own <button>; the wrapper around it needs a definite width. */
  .family-device-face {
    position: relative;
    z-index: 1;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: var(--tile-h, 60px);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--tile-border-radius);
    background: var(--tile-face);
    color: var(--primary-text-color);
    font: inherit;
    overflow: hidden;
    cursor: pointer;
    touch-action: manipulation;
    transition: background-color 0.16s ease;
  }
  div.family-device-face { cursor: default; }
  /* The transparent outline shows in high contrast, which drops fills and glows. */
  .family-device-face.on { background: var(--tile-face-active); outline: 1px solid transparent; outline-offset: -1px; }
  .family-device-face.on .family-device-state,
  .family-device-face.on .family-device-readings,
  .family-device-face.on .reading .family-device-name,
  .family-device-face.on .family-device-value small { color: var(--family-muted-active); }
  /* The one picked out of a few, when nothing is on or at work: the tint and outline of a pressed toggle, and no glow. */
  .family-device-face.chosen {
    background: color-mix(in srgb, var(--primary-color) 16%, var(--tile-face));
    box-shadow: inset 0 0 0 1px var(--family-accent-text);
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-device-face.chosen .family-device-state,
  .family-device-face.chosen .family-device-readings,
  .family-device-face.chosen .reading .family-device-name,
  .family-device-face.chosen .family-device-value small { color: var(--family-muted-active); }
  /* Only the contents fade: a see-through face would show a neighbour's glow. */
  .family-device-face:disabled { cursor: default; opacity: 1; }
  .family-device-face:disabled:not([aria-busy="true"]) > .family-device-tile:not(:has(.family-device-disc.unavailable)) { opacity: 0.45; }
  /* A command on its way stays fully readable, also where the card dims its disabled buttons. */
  .family-device-face[aria-busy="true"]:disabled { opacity: 1; cursor: progress; }
  .family-device-face:focus-visible { outline: 3px solid var(--primary-color); outline-offset: -3px; }

  /* The container is inside the tile face, never on the tile wrapper: a container is a stacking
   * context in Safari, and a wrapper with its own would lift its glow above the next tile. */
  .family-device-tile {
    container: family-device-tile / inline-size;
    width: 100%;
    height: 100%;
  }
  .family-device-layout {
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-columns: auto minmax(min-content, 1fr) fit-content(65%);
    align-items: center;
    align-content: center;
    gap: 2px 10px;
    padding: 6px 12px;
    box-sizing: border-box;
    text-align: start;
  }
  /* Without readings the text, or a bar in it, goes to the edge, and a long word breaks there. */
  .family-device-layout:has(> .family-device-text:last-child:not(:first-child)) { grid-template-columns: auto minmax(0, 1fr); }

  .family-device-disc {
    --disc: min(max(36px, calc(var(--family-device-icon-size, 20px) * 1.5)), calc(var(--tile-h, 60px) - 16px));
    width: var(--disc);
    height: var(--disc);
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .family-device-disc ha-icon {
    --glyph: min(var(--family-device-icon-size, 20px), calc(var(--disc) - 8px));
    display: flex;
    width: var(--glyph);
    height: var(--glyph);
    --mdc-icon-size: var(--glyph);
    color: inherit;
  }
  /* The main tile of a card: one size for its disc everywhere. */
  .family-device-disc.large { --disc: 52px; }
  .family-device-disc.large ha-icon { --glyph: 30px; }
  /* What stands beside it. */
  .family-main-reading { display: grid; gap: 2px; min-width: 0; }
  .family-main-label { font-size: 12px; font-weight: 400; line-height: 1.3; color: var(--secondary-text-color); }
  .family-main-value {
    font-size: 38px;
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  .family-main-value small {
    margin-inline-start: 3px;
    font-size: 18px;
    font-weight: 400;
    letter-spacing: normal;
    color: var(--secondary-text-color);
  }
  /* A missing reading is a word at a calm size, not a number. */
  .family-main-value.family-unavailable { font-size: 18px; font-weight: 400; line-height: 1.4; letter-spacing: normal; color: var(--secondary-text-color); }
  .family-device-disc[data-tone] {
    background: color-mix(in srgb, var(--family-tone) 18%, transparent);
    color: color-mix(in srgb, var(--family-tone) 70%, var(--primary-text-color));
  }
  .family-device-disc.unavailable {
    background: color-mix(in srgb, var(--family-error) 22%, transparent);
    color: var(--family-error);
  }
  .family-device-disc .family-pending-indicator { width: 18px; height: 18px; flex-basis: 18px; }

  .family-device-text { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
  .family-device-name {
    font-size: var(--family-device-name-size, 14px);
    line-height: 1.25;
    font-weight: var(--family-device-name-weight, 600);
    color: var(--primary-text-color);
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: break-word;
  }
  .family-device-name.short { display: none; }
  /* A reading: its name is the label, and the value is what one looks for. */
  .reading .family-device-name {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-value {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 3px;
    font-size: var(--family-device-value-size, 18px);
    line-height: 22px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
    overflow-wrap: anywhere;
  }
  .family-device-value small {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-state {
    display: flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-state ha-icon {
    flex: none;
    display: flex;
    width: 14px;
    height: 14px;
    --mdc-icon-size: 14px;
    color: var(--family-error);
  }

  .family-device-readings {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    text-align: end;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
  }
  .family-device-readings span:first-child { font-size: 13px; font-weight: 600; color: var(--primary-text-color); }

  /* Half a phone: readings go under the state. */
  @container family-device-tile (max-width: 210px) {
    .family-device-layout { grid-template-columns: auto minmax(0, 1fr); padding: 6px 10px; }
    .family-device-disc { grid-row: 1 / span 2; }
    .family-device-text:last-child { grid-row: 1 / span 2; }
    /* The disc is taller than both lines: keep them together instead of spreading them. */
    .family-device-text:not(:last-child) { align-self: end; }
    .family-device-readings { grid-column: 2; align-self: start; flex-flow: row wrap; gap: 0 6px; align-items: baseline; text-align: start; }
    .family-device-readings span:first-child { font-size: 12px; }
    /* No icon: the name and the readings share the whole width. */
    .family-device-text:first-child,
    .family-device-text:first-child + .family-device-readings { grid-column: 1 / -1; }
    .family-device-text:first-child:last-child { grid-row: auto; }
  }
  /* A third of a phone: the icon stays on the left, smaller, so the name keeps its room.
   * The text is centred in the space beside it, so the weight is not all on the left. */
  @container family-device-tile (max-width: 135px) {
    /* As far from the edge as in wider tiles, less where a long word needs the room. */
    .family-device-layout { column-gap: 5px; padding: 6px 4px 6px clamp(4px, calc(100cqi - 100px), 10px); }
    .family-device-disc { --disc: 28px; }
    .family-device-name { font-size: var(--family-device-name-size, 12px); }
    .family-device-name.short { display: -webkit-box; }
    .family-device-name.full:not(:last-child) { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); }
    .family-device-value { justify-content: center; }
    .family-device-text { align-items: center; text-align: center; }
    .family-device-readings { justify-content: center; text-align: center; }
  }
  @container family-device-tile (max-width: 104px) {
    .family-device-layout { column-gap: 4px; padding: 6px 3px 6px clamp(3px, calc(100cqi - 94px), 8px); }
    .family-device-disc { --disc: 24px; }
    .family-device-name { -webkit-line-clamp: 3; -webkit-hyphens: auto; hyphens: auto; }
    /* "Unavailable" is just wider than the text column. */
    .family-device-disc.unavailable + .family-device-text .family-device-state { font-size: 11px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-device-disc, .family-device-face { transition: none; }
  }
`,gt=new Set(["","unavailable","unknown","offline","none"]),yt=new Set(["button","input_button","scene","event"]),vt=/^\d{4}-\d{2}-\d{2}T/,bt=e=>e.split(".")[0];function xt(e){const t=String(e??"").replace(/_/g," ").trim();return t?t.charAt(0).toUpperCase()+t.slice(1):""}function wt(e,t){if(!t||!e)return!1;const i=e.states?.[t];if(!i)return!0;const a=String(i.state??"").toLowerCase();return("unknown"!==a||!yt.has(bt(t)))&&gt.has(a)}function $t(e,t){if(!t||!e)return"";if(wt(e,t))return ot;if(yt.has(bt(t)))return"";const i=e.states?.[t],a=String(i?.state??"");if(vt.test(a))return"";if("function"==typeof e.formatEntityState){const t=e.formatEntityState(i);if(t)return String(t)}return xt(a)}const _t=[ve,be,xe,it,Ye,Je,ft,s`
    :host {
      color: var(--primary-text-color, #26352f);
      font-family: var(--family-font);
    }
    :host([hidden]) {
      display: none;
    }
    * {
      box-sizing: border-box;
    }
    ha-card {
      display: block;
      padding: var(--tile-padding-large);
      background: var(--family-surface);
      border: 1px solid var(--divider-color, #0001);
      border-radius: var(--ha-card-border-radius, 24px);
      /* Contain decoration at the card boundary; tile gutters stay unclipped. */
      overflow: clip;
    }
    .root {
      isolation: isolate;
    }
    .root,
    .panel,
    .modal-content {
      display: grid;
      gap: var(--tile-gap);
      min-width: 0;
    }
    button {
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
    }
    ha-icon {
      display: inline-flex;
      width: 22px;
      height: 22px;
      --mdc-icon-size: 22px;
      flex: 0 0 22px;
    }
    /* The state, in the colour of the disc beside it. */
    .state.heat {
      --family-tone: var(--status-heat-color);
    }
    .state.water {
      --family-tone: var(--family-active);
    }
    .state.cool {
      --family-tone: var(--status-cool-color);
    }
    /* The main tile: the shape of the others, larger. */
    .comfort {
      display: grid;
      gap: var(--tile-gap);
      padding: 12px;
    }
    .comfort-top {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .comfort-top .family-main-reading {
      flex: 1;
    }
    .comfort-top .family-chip {
      flex: none;
    }
    /* A word in the place of the number, as quiet as in a tile. */
    .family-stepper.missing output {
      padding: 0 4px;
      color: var(--secondary-text-color);
      font-size: 12px;
      font-weight: 400;
    }
    .room-temp {
      display: block;
      color: var(--primary-text-color);
      font-size: 18px;
      font-weight: 600;
      line-height: 22px;
      font-variant-numeric: tabular-nums;
    }
    /* The result of a command stays in view in a long list of rooms. */
    .modal-content > .feedback {
      position: sticky;
      bottom: 0;
    }
    @media (prefers-reduced-motion: reduce) {
      * {
        animation: none !important;
        transition: none !important;
      }
    }
  `],kt={indoor:["Indoor temperature","sensor","sensor.home_temperature_average"],outdoor:["Outdoor temperature","sensor","sensor.bt1_outdoor_temperature_40004"],target:["House comfort target","input_number","input_number.indoor_target_temperature"],autopilot:["Autopilot master","input_boolean","input_boolean.nibe_autopilot_state"],heater_cap:["Heater user cap","input_number","input_number.nibe_max_add_heat_kw"],bias:["Manual heat trim","input_number","input_number.nibe_heat_bias"],priority:["Operating priority","sensor","sensor.prio_43086"],alarm:["Active alarm code","sensor","sensor.alarm_45001"],mode:["Operating mode","select","select.operational_mode_47137"],hot_water:["DHW charging (BT6)","sensor","sensor.bt6_hw_load_40014"],tank_top:["DHW tank top (BT7)","sensor","sensor.bt7_hw_top_40013"],periodic_enabled:["Periodic boost enabled","switch","switch.periodic_hw_47050"],periodic_interval:["Periodic interval","number","number.periodic_hw_interval_47051"],periodic_stop:["Periodic stop setting","number","number.stop_temperature_periodic_hw_47046"],circuit_power:["Whole heat-pump circuit input","sensor","sensor.nibe_circuit_input_power_kw"],compressor_power:["Compressor input","sensor","sensor.compr_in_power_43141"],heater_power:["Electric heater input","sensor","sensor.int_el_add_power_43084"],heater_permission:["Controller heater permission","number","number.max_int_add_power_47212"],allowance:["Electrical allowance","sensor","sensor.nibe_electrical_allowance_kw"],mains_fresh:["Mains readings fresh","binary_sensor","binary_sensor.nibe_mains_fresh"],frequency:["Compressor actual","sensor","sensor.compressor_frequency_actual_43136"],frequency_limit:["Controller frequency cap","number","number.max_comp_freq_47104"],supply:["Supply (BT2)","sensor","sensor.bt2_supply_temp_s1_40008"],return:["Return (BT3)","sensor","sensor.eb100_ep14_bt3_return_temp_40012"],supply_target:["Calculated supply","sensor","sensor.calc_supply_s1_43009"],supply_ceiling:["Supply target ceiling","number","number.max_supply_system_1_47019"],offset:["Heating curve offset","number","number.heat_offset_s1_47011"],degree_minutes:["Degree minutes","number","number.degree_minutes_16_bit_43005"],brine_in:["Brine in (BT10)","sensor","sensor.eb100_ep14_bt10_brine_in_temp_40015"],brine_out:["Brine out (BT11)","sensor","sensor.eb100_ep14_bt11_brine_out_temp_40016"],hot_gas:["Hot gas (BT14)","sensor","sensor.eb100_ep14_bt14_hot_gas_temp_40018"],condenser:["Condenser out (BT12)","sensor","sensor.eb100_ep14_bt12_condensor_out_40017"],pump_speed:["Heating pump (GP1)","sensor","sensor.supply_pump_speed_ep14_43437"],brine_speed:["Brine pump (GP2)","sensor","sensor.ep14_gp2_brine_pump_status_ep14_43439"],ready_zones:["Delayed zone requests","sensor","sensor.nibe_ready_zone_count"],warm_guard:["Warm-room guard","input_boolean","input_boolean.nibe_warm_room_guard"],global_hold:["Global fault hold until","input_datetime","input_datetime.nibe_overheat_until"],condenser_hold:["Condenser space-heat hold until","input_datetime","input_datetime.nibe_condenser_hold_until"]},At=new Set(["target","heater_cap","bias","autopilot"]),Ct={target:"comfort_target",heater_cap:"heater_cap",bias:"heat_bias",autopilot:"enabled"},Et=new Set([...At,"indoor","circuit_power","allowance","ready_zones","warm_guard","mains_fresh","global_hold","condenser_hold"]),St=/^[a-z_]+\.[a-z0-9_]+$/;function zt(e,t=!1){return t?"autopilot"===e?["switch"]:At.has(e)?["number"]:"warm_guard"===e?["binary_sensor"]:"global_hold"===e||"condenser_hold"===e?["sensor"]:[kt[e][1]]:[kt[e][1]]}function Tt(e,t){const i=e.controller_entity?t?.states[e.controller_entity]:void 0;return Ot(i)&&!0===i.attributes.nibe_autopilot?i:void 0}function Pt(e,t,i){const a=e.entities?.[t];if(void 0!==a)return a??void 0;if(e.controller_entity){const a=Tt(e,i)?.attributes.dashboard_entities,o=a?.[t];if("string"==typeof o&&St.test(o)&&zt(t,!0).some(e=>o.startsWith(`${e}.`)))return o;if(Et.has(t))return}return kt[t][2]}function Nt(e,t,i){const a=Pt(e,t,i);if(!a)return;if(!e.controller_entity)return a.startsWith(`${kt[t][1]}.`)?kt[t][1]:void 0;const o=Tt(e,i),r=o?.attributes.dashboard_entities,n=i?.states[a];return r?.[t]===a&&n?.attributes.nibe_autopilot_control===Ct[t]?a.split(".")[0]:void 0}function Ht(e,t){if(void 0!==e.rooms)return e.rooms;const i=Tt(e,t)?.attributes.room_entities;return Array.isArray(i)?[...new Set(i.filter(e=>"string"==typeof e&&/^climate\.[a-z0-9_]+$/.test(e)))].map(e=>({entity:e})):[]}function Ot(e){return!!e&&!["unknown","unavailable",""].includes(e.state.toLowerCase())}function Ut(e){if("string"!=typeof e&&"number"!=typeof e||"string"==typeof e&&!e.trim())return;const t=Number(e);return Number.isFinite(t)?t:void 0}function Rt(e){return!!e&&!1!==e.connected&&!1!==e.connection?.connected}function It(e){const t=Ot(e)?e.state.trim().toUpperCase():"";return"HEAT"===t||"HEATING"===t?{label:"Heating your home",icon:"mdi:radiator",tone:"heat"}:t.includes("HOT WATER")?{label:"Heating hot water",icon:"mdi:water-thermometer",tone:"water"}:"OFF"===t||"STANDBY"===t?{label:"On standby",icon:"mdi:heat-pump-outline",tone:"idle"}:"COOL"===t||"COOLING"===t?{label:"Cooling your home",icon:"mdi:snowflake",tone:"cool"}:{label:t?`Priority: ${e.state}`:"Priority unavailable",icon:"mdi:heat-pump-outline",tone:"idle"}}function Mt(e,t,i=!1){const a=function(e,t=!1){if(!Ot(e))return;const i=Ut(t?e.attributes.temperature:e.state),a=Ut(e.attributes[t?"min_temp":"min"]),o=Ut(e.attributes[t?"max_temp":"max"]),r=Ut(e.attributes[t?"target_temp_step":"step"]);return void 0===i||void 0===a||void 0===o||void 0===r||a>=o||r<=0||r>o-a||i<a||i>o||t&&!(1&Number(e.attributes.supported_features))?void 0:{current:i,min:a,max:o,step:r}}(e,i);if(!a||1!==t&&-1!==t)return;const o=Math.round(1e6*Math.min(a.max,Math.max(a.min,a.current+t*a.step)))/1e6;return o===a.current?void 0:o}function Dt(e,t,i=1){return dt(e,t,{minimumFractionDigits:1===i?0:i,maximumFractionDigits:i})}function qt(e,t){const i=e?.states[t];if(!i||wt(e,t))return{value:ot,missing:!0};const a=Ut(i.state),o=i.attributes.unit_of_measurement;return{value:void 0===a?$t(e,t)||pt(e,i.state):Dt(e,a,"kW"===o?2:1),unit:o?String(o):void 0}}function Lt({value:e,unit:t}){return t?`${e} ${t}`:e}const jt={heat:"var(--status-heat-color)",water:"var(--family-active)",cool:"var(--status-cool-color)"};let Bt=class extends le{constructor(){super(...arguments),this.page="home",this.flow=new Ue(this,{onClose:()=>{this.expanded=[]}}),this.expanded=[],this.feedback="",this.failed=!1,this.histories=[],this.historyError="",this.historyEmpty=!1,this.historyLoading=!1,this.generation=0}setConfig(e){this.config=function(e){if(!e||"custom:nibe-dashboard"!==e.type)throw new Error("Use type: custom:nibe-dashboard");if(void 0!==e.controller_entity&&("string"!=typeof e.controller_entity||!/^sensor\.[a-z0-9_]+$/.test(e.controller_entity)))throw new Error("controller_entity must be the NIBE Autopilot status sensor");for(const t of["title","subtitle"])if(void 0!==e[t]&&"string"!=typeof e[t])throw new Error(`${t} must be text`);if(void 0!==e.read_only&&"boolean"!=typeof e.read_only)throw new Error("read_only must be true or false");if(void 0!==e.entities&&(!e.entities||Array.isArray(e.entities)||"object"!=typeof e.entities))throw new Error("entities must be a mapping");for(const[t,i]of Object.entries(e.entities??{})){if(!(t in kt))throw new Error(`Unknown entity role: ${t}`);if(null===i)continue;const a=zt(t,!!e.controller_entity);if("string"!=typeof i||!St.test(i)||!a.some(e=>i.startsWith(`${e}.`)))throw new Error(`${t} must be a ${a.join("/")} entity or null`)}if(void 0!==e.rooms&&!Array.isArray(e.rooms))throw new Error("rooms must be a list");for(const t of e.rooms??[]){if(!t||"string"!=typeof t.entity||!/^climate\.[a-z0-9_]+$/.test(t.entity))throw new Error("Each room needs a climate entity");if(void 0!==t.name&&"string"!=typeof t.name)throw new Error("Room name must be text")}if(new Set((e.rooms??[]).map(e=>e.entity)).size!==(e.rooms??[]).length)throw new Error("Room entities must be unique");if(void 0!==e.watch_automations&&(!Array.isArray(e.watch_automations)||e.watch_automations.some(e=>"string"!=typeof e||!/^automation\.[a-z0-9_]+$/.test(e))))throw new Error("watch_automations must contain automation entities");if(void 0!==e.history_hours&&(!Number.isInteger(e.history_hours)||e.history_hours<1||e.history_hours>168))throw new Error("history_hours must be an integer from 1 to 168");return{...e,entities:{...e.entities},rooms:e.rooms?.map(e=>({...e})),watch_automations:[...e.watch_automations??[]]}}(e),this.flow.forceClose(!1),this.cancelPending(),this.generation++,this.histories=[],this.historyLoading=!1,this.historyError="",this.historyEmpty=!1,this.feedback=""}getCardSize(){return"home"===this.page?8:11}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}static async getConfigElement(){return await Promise.resolve().then(function(){return Ft}),document.createElement("nibe-dashboard-editor")}static getStubConfig(){return{type:"custom:nibe-dashboard",title:"Heat pump",rooms:[]}}disconnectedCallback(){super.disconnectedCallback(),this.cancelPending(),this.generation++,this.historyLoading=!1}updated(e){if(e.has("hass")){this.acknowledge();for(const e of this.histories)e.hass=this.hass;this.historyEmpty&&this.historyGroups().length&&(this.historyEmpty=!1)}"history"!==this.flow.current||this.histories.length||this.historyLoading||this.historyError||this.historyEmpty||this.loadHistory()}roleId(e){return this.config?Pt(this.config,e,this.hass):void 0}get rooms(){return this.config?Ht(this.config,this.hass):[]}entity(e){const t=this.roleId(e);return t?this.hass?.states[t]:void 0}reading(e){const t=this.roleId(e);return t?qt(this.hass,t):{value:rt,missing:!0}}cancelPending(){this.pending?.timer&&clearTimeout(this.pending.timer),this.pending=void 0}canWrite(e){return!this.config?.read_only&&Rt(this.hass)&&!this.pending&&!!e&&Ot(this.hass?.states[e])}acknowledge(){const e=this.pending;if(!e?.accepted)return;const t=this.hass?.states[e.id];if(!Ot(t))return;const i=e.attribute?t.attributes[e.attribute]:t.state;("number"==typeof e.expected?void 0!==Ut(i)&&Math.abs(Number(i)-e.expected)<1e-5:i===e.expected)&&(this.cancelPending(),this.feedback="Setting updated in Home Assistant. Pump response may take time.",this.failed=!1)}async command(e,t,i,a,o,r){if(!this.canWrite(e)||!this.hass)return;const n={id:e,expected:o,attribute:r,accepted:!1};this.pending=n,this.failed=!1,this.feedback="Sending setting to Home Assistant…",n.timer=setTimeout(()=>{this.pending===n&&(this.cancelPending(),this.feedback="No confirmation received. Check the current setting before trying again.",this.failed=!0)},15e3);try{if(await this.hass.callService(t,i,{entity_id:e,...a}),this.pending!==n)return;n.accepted=!0,this.feedback="Request accepted. Waiting for the entity to update…",this.acknowledge()}catch(e){if(this.pending!==n)return;this.cancelPending(),this.failed=!0,this.feedback=`Setting failed: ${e instanceof Error?e.message:"Home Assistant rejected the request"}`}}adjust(e,t){if(!At.has(e))return;const i=this.roleId(e),a=Mt(this.entity(e),t),o=this.config?Nt(this.config,e,this.hass):void 0;i&&o&&void 0!==a&&this.command(i,o,"set_value",{value:a},a)}adjustRoom(e,t){if(!this.rooms.some(t=>t.entity===e.entity))return;const i=this.hass?.states[e.entity];if("off"===i?.state)return;const a=Mt(i,t,!0);void 0!==a&&this.command(e.entity,"climate","set_temperature",{temperature:a},a,"temperature")}moreInfo(e){e&&/^(sensor|binary_sensor|climate)\./.test(e)&&this.hass?.states[e]&&this.flow.handoff(()=>this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0})))}show(e,t){"home"===e?(this.flow.close(),this.page=e):this.flow.active?this.flow.push(e):this.flow.open(e,t)}feedbackMessage(){return this.feedback?Ve({message:this.feedback,tone:this.failed?"error":"neutral",className:"feedback"}):G}dialog(){const e=this.flow.current;if(!e)return G;const t="rooms"===e?this.roomsPage():"settings"===e?this.settingsPage():"details"===e?this.detailsPage():"water"===e?this.waterPage():this.historyPage();return Re(this.flow,{title:{rooms:"Rooms",settings:"Settings",details:"Details",history:"History",water:"Hot water"}[e],content:W`<div class="modal-content">
        ${this.notices()}${t}${this.feedbackMessage()}
      </div>`,wide:"history"===e,long:"history"===e})}stepper(e,t){const i=this.entity(e),a=this.roleId(e),o=Ot(i)?Ut(i.state):void 0;return Ze({label:kt[e][0],value:this.setpoint(o),unit:void 0===o?void 0:t,disabled:!this.canWrite(a)||!this.config||!Nt(this.config,e,this.hass),canDecrease:void 0!==Mt(i,-1),canIncrease:void 0!==Mt(i,1),pending:!!a&&this.pending?.id===a,onStep:t=>this.adjust(e,t),className:`adjust-${e} ${void 0===o?"missing":""}`})}setpoint(e){return void 0===e?ot:dt(this.hass,e,{maximumFractionDigits:2})}notices(){const e=this.entity("alarm"),t=Ot(e)?Ut(e.state):void 0,i=this.config?Tt(this.config,this.hass):void 0,a=xt(i?.attributes.error||i?.attributes.interlock),o=(this.config?.controller_entity?[]:this.config?.watch_automations??[]).filter(e=>"on"!==this.hass?.states[e]?.state);return W`${this.config?.controller_entity&&"active"!==i?.state?Ve({tone:"warning",title:i?"monitor"===i.state?"Monitor only":"Controller blocked":"Controller unavailable",message:i?"monitor"===i.state?"The integration is observing without controlling the pump. Complete the ownership review before enabling it.":a||"Check the integration diagnostics before enabling control.":"Integration controls are unavailable; legacy helpers are not used as a fallback."}):G}
    ${Rt(this.hass)?G:Ve({tone:"warning",title:"Home Assistant is disconnected",message:"Readings may be out of date, and controls are paused."})}
    ${this.roleId("alarm")&&void 0===t?Ve({tone:"warning",title:"Alarm status unavailable",message:"Check the pump display. Missing telemetry is not an all-clear."}):G}
    ${void 0!==t&&0!==t?Ve({tone:"error",title:181===t?"Periodic hot-water boost failed":`NIBE alarm ${t}`,message:181===t?"Alarm 181. A successful hygiene cycle has not been confirmed. Check the pump and the cause of the failure.":"Check the pump display and investigate the cause. This card will not reset the alarm."}):G}
    ${"off"===this.entity("periodic_enabled")?.state?Ve({tone:"warning",title:"Periodic hot-water boost is disabled",message:"Review the hygiene schedule on the pump."}):G}
    ${!this.config?.controller_entity&&this.roleId("autopilot")&&"on"!==this.entity("autopilot")?.state?Ve({tone:"warning",title:"Autopilot is not active",message:"Check the controller in Home Assistant settings."}):G}
    ${o.length?Ve({tone:"warning",title:"Controller needs attention",message:`${o.map(e=>String(this.hass?.states[e]?.attributes.friendly_name??e)).join(", ")}: off or unavailable. Autopilot master alone does not prove the controllers are running.`}):G}`}work(){const e=It(this.entity("priority"));return!Rt(this.hass)||(t=e.tone,i=this.entity("frequency"),"idle"===t||Ot(i)&&0===Ut(i.state))?void 0:e.tone;var t,i}header(){const e=It(this.entity("priority")),t=this.work();return W`<header class="family-header">
      <span
        class="family-brand ${t?"on":""}"
        style=${t?`--family-brand-fill:${jt[t]}`:G}
        ><ha-icon aria-hidden="true" icon="mdi:heat-pump-outline"></ha-icon
      ></span>
      <div class="family-identity">
        <div class="family-title-row">
          <h1 class="family-title">${this.config?.title??"Heat pump"}</h1>
          ${Ge({label:e.label,tone:"idle"!==e.tone&&Rt(this.hass)?"accent":"neutral",className:`state ${e.tone}`})}
        </div>
        <div class="family-subtitle">
          ${this.config?.subtitle??"NIBE / room-aware comfort"}
        </div>
      </div>
      <button
        class="family-icon-button"
        data-page="settings"
        aria-label="Settings"
        title="Settings"
        aria-haspopup="dialog"
        @click=${e=>this.show("settings",e.currentTarget)}
      >
        <ha-icon aria-hidden="true" icon=${ge.settings}></ha-icon>
      </button>
    </header>`}metric(e){const{role:t,label:i,page:a}=e,o=!!this.roleId(t),r=this.reading(t),n=o&&!!r.missing,s=e.on&&!n,l=`${i}: ${Lt(r)}${e.on?", heating now":""}`;return W`<div class="family-tile-wrap" data-metric=${t}>
      ${at(tt(et.active,"static",s))}
      ${function(e){const t=!1===e.available,i=W`${mt({name:e.label,shortName:e.shortLabel,icon:e.icon,disc:e.disc,value:e.value??"",unit:e.unit,state:e.note,status:e.tone,on:e.on,tone:e.activeTone,unavailable:t})}${!e.status||t||e.ariaLabel?G:W`<span class="family-visually-hidden">${e.status}</span>`}`,a=`family-device-face ${e.on&&!t?"on":""} ${e.className||""}`.replace(/\s+/g," ").trim();return e.onClick?W`<button
        type="button"
        class=${a}
        title=${Ie(t?void 0:e.status)}
        aria-label=${Ie(e.ariaLabel)}
        aria-haspopup=${Ie(e.hasPopup)}
        @click=${e.onClick}
      >${i}</button>`:W`<div class=${a} title=${Ie(t?void 0:e.status)}>${i}</div>`}({label:i,shortLabel:e.shortLabel,icon:e.icon,value:o?r.value:void 0,unit:r.unit,available:!n,note:o?void 0:rt,on:s,activeTone:"active",ariaLabel:a&&`${l}. Open details`,hasPopup:a&&"dialog",onClick:a&&(e=>this.show(a,e.currentTarget))})}
    </div>`}home(){const e=this.work(),t=this.entity("indoor"),i=Ot(t)?Ut(t.state):void 0,a=void 0===i,o="heat"===e&&!a,r=a?"unavailable":o?"on":"";return W`<div class="family-tile-wrap">
        ${at(tt(et.heat,"static",o))}
        <section class="family-surface comfort ${o?"on":""}">
          <div class="comfort-top">
            <span
              class="family-device-disc large ${r}"
              data-device-tone="heat"
              ><ha-icon
                aria-hidden="true"
                icon=${a?"mdi:alert-circle-outline":"mdi:home-thermometer-outline"}
              ></ha-icon
            ></span>
            ${n={label:"Inside",value:a?void 0:dt(this.hass,i,{digits:1}),unit:String(t?.attributes.unit_of_measurement??"")},W`<span class=${`family-main-reading ${n.className||""}`.trim()}
    >${n.label?W`<span class="family-main-label">${n.label}</span>`:G}${void 0===n.value?W`<strong class="family-main-value family-unavailable">${n.missing||ot}</strong>`:W`<strong class="family-main-value"
          >${n.value}${n.unit?W`<small>${n.unit}</small>`:G}</strong
        >`}</span
  >`}
            ${this.config?.read_only?Ge({label:"Read only"}):G}
          </div>
          ${this.roleId("target")?Ke({label:"Comfort target",secondary:"Autopilot reference",control:this.stepper("target")}):G}
        </section>
      </div>
      <div class="family-tile-grid">
        ${this.metric({role:"hot_water",label:"Hot water",icon:"mdi:water-thermometer",page:"water",on:"water"===e})}
        ${this.roleId("outdoor")?this.metric({role:"outdoor",label:"Outside",icon:"mdi:thermometer"}):G}
        ${this.metric({role:"circuit_power",label:"Electrical input",shortLabel:"Power",icon:"mdi:flash-outline",page:"details"})}
      </div>`;var n}roomCard(e){const t=this.hass?.states[e.entity],i=Ot(t),a=i&&"heating"===t.attributes.hvac_action,o=a&&Rt(this.hass),r=i?Ut(t.attributes.current_temperature):void 0,n=i?Ut(t.attributes.temperature):void 0,s=e.name??String(t?.attributes.friendly_name??e.entity),l=i?a?"Heat requested":"off"===t.state?"Off":"idle"===t.attributes.hvac_action?"Satisfied":xt(t.attributes.hvac_action)||"State unknown":void 0;return W`<div class="family-tile-wrap" data-room=${e.entity}>
      ${at(tt(et.heat,"static",o))}
      <div class="family-surface family-group ${o?"on":""}">
        ${Ke({label:s,icon:i?String(t.attributes.icon??"mdi:thermostat"):"mdi:alert-circle-outline",tone:i?"neutral":"error",on:o,activeTone:"heat",secondary:void 0===r?W`${ot}${l?W`<br />${l}`:G}`:W`<span class="room-temp"
                    >${dt(this.hass,r,{digits:1})}<span class="room-unit">°</span></span
                  ><span class="room-state">${l}</span>`,control:Ze({label:`${s} target`,value:this.setpoint(n),disabled:!this.canWrite(e.entity)||"off"===t?.state,canDecrease:void 0!==Mt(t,-1,!0),canIncrease:void 0!==Mt(t,1,!0),pending:this.pending?.id===e.entity,className:void 0===n?"missing":"",onStep:t=>this.adjustRoom(e,t)})})}
      </div>
    </div>`}roomsPage(){return this.rooms.length?W`${this.rooms.map(e=>this.roomCard(e))}
      <p class="family-hint">
        Each room keeps its own target. A heat request indicates relay demand,
        not confirmed valve position or water flow.
      </p>`:Ve({message:"Choose your room thermostats in the card editor to show them here. An explicitly selected controller supplies its configured rooms; nothing is controlled without a user action."})}fact(e){const t=this.roleId(e);if(!t)return G;const i=kt[e][0],a=this.reading(e),o=/^(sensor|binary_sensor)\./.test(t)&&!!this.entity(e);return We({label:i,...a,onClick:o?()=>this.moreInfo(t):void 0,ariaLabel:`${i}: ${Lt(a)}. Open history`})}facts(e,t){return t.some(e=>this.roleId(e))?W`<h3>${e}</h3>
      <div class="family-facts">${t.map(e=>this.fact(e))}</div>`:G}group(e,t){const i=this.facts(e,t);return i===G?G:W`<section class="family-surface family-group">${i}</section>`}section(e,t,i){const a=this.expanded.includes(e);return o={label:e,icon:t,expanded:a,onToggle:()=>{this.expanded=a?this.expanded.filter(t=>t!==e):[...this.expanded,e]},content:a?W`<div class="family-group">${i()}</div>`:G},W`<section
    class=${`family-disclosure ${!1===o.surface?"":"family-surface"} ${o.className||""}`.replace(/\s+/g," ").trim()}
  >
    <button
      class="family-row family-disclosure-toggle"
      type="button"
      aria-expanded=${String(o.expanded)}
      @click=${o.onToggle}
    >
      ${je(o)}${Be(o.label,o.secondary)}${o.summary?W`<span class="family-row-trailing">${o.summary}</span>`:G}<ha-icon
        class="family-row-next"
        .icon=${o.expanded?"mdi:chevron-up":"mdi:chevron-down"}
        aria-hidden="true"
      ></ha-icon></button
    >${o.expanded?W`<div class="family-disclosure-content">${o.content}</div>`:G}
  </section>`;var o}waterPage(){return W`${this.group("Cylinder",["hot_water","tank_top"])}
      ${e={label:"View history",icon:ge.history,onClick:()=>this.show("history")},W`<button
    type="button"
    class="family-row family-navigation-row ${!1===e.surface?"":"family-surface"} ${e.className||""}"
    data-nav=${Ie(e.id)}
    aria-label=${Ie(e.ariaLabel)}
    aria-haspopup=${Ie(void 0)}
    ?disabled=${!!e.disabled}
    @click=${e.onClick}
  >
    ${je(e)}${Be(e.label,e.secondary)}${e.trailing?W`<span class="family-row-trailing">${e.trailing}</span>`:G}<ha-icon class="family-row-next" .icon=${ge.next} aria-hidden="true"></ha-icon>
  </button>`}
      ${this.group("Periodic boost",["periodic_enabled","periodic_interval","periodic_stop"])}
      <p class="family-hint">
        These are readings and settings, not proof of a completed hygiene cycle.
        A hot tank top or no active alarm does not confirm success. Verify
        completion on the pump.
      </p>
      ${this.group("Available assistance",["heater_permission","heater_power","allowance"])}
      <p class="family-hint">
        Heater permission is a limit, not a request to consume that power. NIBE
        controls the hot-water cycle. This card does not change its schedule,
        temperatures or high-power mode.
      </p>`;var e}detailsPage(){const e=this.config?.watch_automations??[];return W`${this.group("Electrical input",["circuit_power","compressor_power","heater_power","heater_permission","allowance","mains_fresh"])}
      <p class="family-hint">
        This page is read only. Whole-circuit input includes auxiliaries.
        Compressor input is only part of that total. Produced heat and COP are
        not inferred from electrical input; this setup has no verified thermal
        measurement.
      </p>
      ${this.group("Heat pump",["mode","frequency","frequency_limit","ready_zones"])}
      ${this.section("Heating circuit & source","mdi:heating-coil",()=>W`${this.facts("Heating",["supply","return","supply_target","supply_ceiling","offset","degree_minutes","pump_speed"])}${this.facts("Ground source",["brine_in","brine_out","brine_speed"])}
            <p class="family-hint">
              The supply setting is a target ceiling, not a physical temperature
              cutoff. A frequency cap is permission, not actual speed.
            </p>`)}
      ${this.section("Protection & controller status","mdi:shield-outline",()=>W`${this.facts("Protection",["alarm","hot_gas","condenser","warm_guard","global_hold","condenser_hold"])}
            <p class="family-hint">
              Hold timestamps are shown as reported by Home Assistant. Condenser
              space-heating holds and global fault holds have different scope;
              neither is hardware protection.
            </p>
            ${e.length?W`<h3>Controller automations</h3>
                  <div class="family-facts">
                    ${e.map(e=>We({label:String(this.hass?.states[e]?.attributes.friendly_name??e),...qt(this.hass,e)}))}
                  </div>`:G}`)}`}settingsPage(){const e=!!this.roleId("heater_cap")||!!this.roleId("bias");return W`${e?W`<section
            class="family-surface family-group"
            aria-label="Comfort settings"
          >
            ${this.roleId("heater_cap")?Ke({label:"Heater allowance",icon:"mdi:radiator",secondary:"User cap",control:this.stepper("heater_cap",String(this.entity("heater_cap")?.attributes.unit_of_measurement??"kW"))}):G}
            ${this.roleId("bias")?Ke({label:"Heating trim",icon:"mdi:tune-variant",secondary:"Manual bias",control:this.stepper("bias")}):G}
          </section>`:Ve({message:"Comfort controls are not configured for this card."})}
      ${e?W`<p class="family-hint">
            Electrical limits still apply to the heater allowance. The trim is a
            manual bias for the room-aware controller.
          </p>`:G}
      <p class="family-hint">
        The house target is an autopilot reference, not a command to set every
        room to the same temperature. Room targets are separate.
      </p>
      <p class="family-hint">
        Compressor caps, curve offset and heater permission stay under
        controller ownership. Operating mode and periodic boost remain on the
        pump. Advanced controller tuning is available under Settings > Devices &
        services > NIBE Autopilot > Configure.
      </p>
      <p class="family-hint">
        Unavailable controls require an available comfort entity with numeric
        minimum, maximum and step. In read-only mode all card commands are
        disabled.
      </p>`}historyGroups(){return[["Temperatures",["indoor","hot_water","tank_top"]],["Electrical input",["circuit_power","compressor_power","heater_power"]],["Compressor",["frequency"]]].flatMap(([e,t])=>{const i=t.map(e=>({entity:this.roleId(e),name:kt[e][0]})).filter(e=>e.entity&&this.hass?.states[e.entity]);return i.length?[[e,i]]:[]})}async loadHistory(){if(!this.config||!this.hass||!this.isConnected)return;this.historyLoading=!0;const e=this.generation;try{if(!window.loadCardHelpers)throw new Error("Home Assistant history cards are not available in this preview. Open this card in a dashboard to view recorded history.");const t=await window.loadCardHelpers();if(e!==this.generation||!this.isConnected)return;this.histories=this.historyGroups().map(([e,i])=>{const a=t.createCardElement({type:"history-graph",title:e,hours_to_show:this.config.history_hours??24,entities:i});return a.hass=this.hass,a}),this.histories.length||(this.historyEmpty=!0)}catch(t){e===this.generation&&(this.historyError=t instanceof Error?t.message:"History could not be loaded.")}finally{e===this.generation&&(this.historyLoading=!1,this.requestUpdate())}}historyPage(){const e=this.config?.history_hours??24;return W`${this.histories}
      ${this.historyError?Xe({state:"error",message:this.historyError,onRetry:()=>{this.historyError=""}}):this.historyEmpty?Xe({state:"empty",message:"No configured history entities are available."}):this.histories.length?G:Xe({state:"loading",message:"Loading history…"})}
      <p class="family-hint">
        The last ${1===e?"hour":`${e} hours`}, recorded by Home
        Assistant. Gaps mean missing data, not zero. Tap a sensor in Details for
        its full history.
      </p>`}render(){if(!this.config)return G;const e=[["rooms","Rooms","mdi:floor-plan"],["history","History",ge.history],["details","Details",ge.details]];return W`<ha-card
        ><div class="root">
          ${this.header()} ${this.notices()}
          <main class="panel" aria-label=${`${this.page} panel`}>
            ${this.home()}
          </main>
          ${this.flow.active?G:this.feedbackMessage()}
          ${t={label:"Heat pump sections",items:e.map(([e,t,i])=>({id:e,label:t,icon:i,onClick:t=>this.show(e,t.currentTarget)}))},W`<nav class="family-navigation family-tile-grid" aria-label=${t.label}>
    ${t.items.map(ut)}
  </nav>`}
        </div></ha-card
      >
      ${this.dialog()}`;var t}};Bt.styles=[fe,_t],e([me({attribute:!1})],Bt.prototype,"hass",void 0),e([ue()],Bt.prototype,"config",void 0),e([ue()],Bt.prototype,"page",void 0),e([ue()],Bt.prototype,"expanded",void 0),e([ue()],Bt.prototype,"feedback",void 0),e([ue()],Bt.prototype,"failed",void 0),e([ue()],Bt.prototype,"pending",void 0),e([ue()],Bt.prototype,"histories",void 0),e([ue()],Bt.prototype,"historyError",void 0),e([ue()],Bt.prototype,"historyEmpty",void 0),Bt=e([de("nibe-dashboard")],Bt),window.customCards=window.customCards??[],window.customCards.some(e=>"nibe-dashboard"===e.type)||window.customCards.push({type:"nibe-dashboard",name:"NIBE Dashboard",description:"Heat-pump comfort, hot water and clear diagnostics. Space Hub design, automation-owned controls.",preview:!0});let Wt=class extends le{setConfig(e){this.config={...e,entities:{...e.entities},rooms:e.rooms?.map(e=>({...e})),watch_automations:[...e.watch_automations??[]]}}updated(){const e=this.renderRoot.querySelector("select[data-controller]");e&&(e.value=this.config?.controller_entity??"");const t=this.renderRoot.querySelector('select[aria-label="Control access"]');t&&(t.value=String(!!this.config?.read_only));for(const e of this.renderRoot.querySelectorAll("select[data-role]"))e.value=Pt(this.config,e.dataset.role,this.hass)??"";for(const e of this.renderRoot.querySelectorAll("select[data-room-index]"))e.value=Ht(this.config,this.hass)[Number(e.dataset.roomIndex)].entity}change(e){this.config&&(this.config={...this.config,...e},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:!0,composed:!0})))}options(e,t,i){const a=!!this.config?.controller_entity&&!!i&&At.has(i),o=a?Pt({...this.config,entities:{}},i,this.hass):void 0,r=Object.keys(this.hass?.states??{}).filter(t=>t.startsWith(`${e}.`)&&(!a||t===o));return t&&!r.includes(t)&&r.push(t),r.sort().map(e=>{const i=this.hass?.states[e],a=i?.attributes.friendly_name?`${i.attributes.friendly_name} (${e})`:`${e}${i?"":" (unavailable)"}`;return W`<option value=${e} ?selected=${t===e}>${a}</option>`})}field(e){if(!this.config)return G;const t=Pt(this.config,e,this.hass);return W`<label>${kt[e][0]}<select data-role=${e} aria-label=${kt[e][0]} @change=${t=>this.change({entities:{...this.config.entities,[e]:t.target.value||null}})}><option value="" ?selected=${!t}>Not configured</option>${zt(e,!!this.config.controller_entity).map(i=>this.options(i,t,e))}</select></label>`}render(){if(!this.config)return G;const e=Ht(this.config,this.hass),t=this.config.watch_automations??[],i=[...new Set([...Object.keys(this.hass?.states??{}).filter(e=>e.startsWith("automation.")),...t])].sort();return W`<p>One card for daily comfort and on-demand diagnostics. Default entity IDs match the NibeGW F-series integration and the optional NIBE autopilot helpers. Map renamed entities below; no setup action changes the heat pump.</p>
      <label>NIBE Autopilot integration<select data-controller aria-label="NIBE Autopilot integration" @change=${e=>this.change({controller_entity:e.target.value||void 0,entities:{},rooms:void 0,watch_automations:[]})}><option value="">Legacy YAML helpers</option>${[...new Set([...Object.keys(this.hass?.states??{}).filter(e=>e.startsWith("sensor.")&&!0===this.hass?.states[e]?.attributes.nibe_autopilot),...this.config.controller_entity?[this.config.controller_entity]:[]])].map(e=>W`<option value=${e}>${String(this.hass?.states[e]?.attributes.friendly_name??e)}</option>`)}</select></label><p>Selecting a controller resets this card's mappings and uses its configured comfort entities and rooms. It does not enable the controller or change the pump.</p>
      <div class="row"><label>Title<input .value=${this.config.title??""} placeholder="Heat pump" @change=${e=>this.change({title:e.target.value||void 0})}></label><label>Subtitle<input .value=${this.config.subtitle??""} placeholder="NIBE / room-aware comfort" @change=${e=>this.change({subtitle:e.target.value||void 0})}></label></div>
      <label>Control access<select aria-label="Control access" @change=${e=>this.change({read_only:"true"===e.target.value})}><option value="false" ?selected=${!this.config.read_only}>Allow comfort and room-target controls</option><option value="true" ?selected=${!!this.config.read_only}>Read only</option></select></label>
      <details open><summary>Daily controls &amp; readings</summary>${["indoor","outdoor","target","autopilot","heater_cap","bias","circuit_power","hot_water","priority","alarm"].map(e=>this.field(e))}<p>Controls accept legacy helpers or verified comfort entities from the selected NIBE Autopilot integration. Controller-owned pump registers are always read-only.</p></details>
      <details><summary>Room thermostats (${e.length})</summary><p>Explicitly select your underfloor thermostats. Each uses its own target. Adjustments require the entity to expose min_temp, max_temp, target_temp_step and the target-temperature feature.</p>
        ${e.map((t,i)=>W`<div class="room"><header><strong>Room ${i+1}</strong><button aria-label=${`Remove room ${i+1}`} @click=${()=>this.change({rooms:e.filter((e,t)=>t!==i)})}>Remove</button></header><label>Thermostat<select data-room-index=${i} aria-label=${`Room ${i+1} thermostat`} @change=${t=>{const a=t.target.value;e.some((e,t)=>t!==i&&e.entity===a)?this.requestUpdate():this.change({rooms:e.map((e,t)=>t===i?{...e,entity:a}:e)})}}>${this.options("climate",t.entity)}</select></label><label>Display name<input aria-label=${`Room ${i+1} name`} .value=${t.name??""} placeholder="Use entity name" @change=${t=>this.change({rooms:e.map((e,a)=>a===i?{...e,name:t.target.value||void 0}:e)})}></label></div>`)}
        <label>Add a room<select aria-label="Add a room" .value=${""} @change=${t=>{const i=t.target;i.value&&!e.some(e=>e.entity===i.value)&&this.change({rooms:[...e,{entity:i.value}]}),i.value=""}}><option value="">Choose thermostat</option>${Object.keys(this.hass?.states??{}).filter(t=>t.startsWith("climate.")&&!e.some(e=>e.entity===t)).sort().map(e=>W`<option value=${e}>${String(this.hass.states[e].attributes.friendly_name??e)}</option>`)}</select></label>
      </details>
      <details><summary>Hot water &amp; pump diagnostics</summary>${Object.keys(kt).filter(e=>!["indoor","outdoor","target","autopilot","heater_cap","bias","circuit_power","hot_water","priority","alarm"].includes(e)).map(e=>this.field(e))}</details>
      <details><summary>Controller health &amp; history</summary><p>Watch the controller automations to warn if any are off or unavailable. This does not enable, disable or create automations.</p>${i.map(e=>W`<label class="watch"><input type="checkbox" aria-label=${`Watch ${e}`} .checked=${t.includes(e)} @change=${i=>this.change({watch_automations:i.target.checked?[...t,e]:t.filter(t=>t!==e)})}>${String(this.hass?.states[e]?.attributes.friendly_name??e)}</label>`)}<label>History hours (1-168)<input type="number" min="1" max="168" step="1" .value=${String(this.config.history_hours??24)} @change=${e=>{const t=Number(e.target.value);Number.isInteger(t)&&t>=1&&t<=168&&this.change({history_hours:t})}}></label></details>`}};Wt.styles=s`
    :host{display:block;color:var(--primary-text-color);font-family:inherit}*{box-sizing:border-box}label{display:grid;gap:6px;font-size:13px;margin:12px 0}input,select,button{font:inherit;color:inherit;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:10px;padding:10px;background:var(--card-background-color,#fff);max-width:100%;width:100%}input,select{font-size:16px}input:focus-visible,select:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}.row{display:grid;grid-template-columns:1fr 1fr;gap:12px}.room{border:1px solid var(--divider-color,#aaa);border-radius:12px;padding:12px;margin:12px 0}.room header{display:flex;justify-content:space-between;align-items:center;gap:8px}.room header button{font-size:12px;width:auto}h3{font-size:15px;margin:20px 0 8px}p{color:var(--secondary-text-color);font-size:12px;line-height:1.6}summary{cursor:pointer;min-height:44px;padding:14px 0;font-weight:600;font-size:14px}.watch{display:flex;align-items:center;gap:10px}.watch input{min-height:24px;width:24px}@media(max-width:420px){.row{grid-template-columns:1fr}}
  `,e([me({attribute:!1})],Wt.prototype,"hass",void 0),e([ue()],Wt.prototype,"config",void 0),Wt=e([de("nibe-dashboard-editor")],Wt);var Ft=Object.freeze({__proto__:null,get NibeDashboardEditor(){return Wt}});export{Bt as NibeDashboard};
