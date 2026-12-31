function t(t,e,i,a){var o,r=arguments.length,n=r<3?e:null===a?a=Object.getOwnPropertyDescriptor(e,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,i,a);else for(var s=t.length-1;s>=0;s--)(o=t[s])&&(n=(r<3?o(n):r>3?o(e,i,n):o(e,i))||n);return r>3&&n&&Object.defineProperty(e,i,n),n}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,a=Symbol(),o=new WeakMap;let r=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==a)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const n=t=>new r("string"==typeof t?t:t+"",void 0,a),s=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,a)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[a+1],t[0]);return new r(i,t,a)},l=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return n(e)})(t):t,{is:c,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:m,getPrototypeOf:u}=Object,f=globalThis,g=f.trustedTypes,y=g?g.emptyScript:"",v=f.reactiveElementPolyfillSupport,b=(t,e)=>t,x={toAttribute(t,e){switch(e){case Boolean:t=t?y:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},w=(t,e)=>!c(t,e),$={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:w};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let _=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),a=this.getPropertyDescriptor(t,i,e);void 0!==a&&d(this.prototype,t,a)}}static getPropertyDescriptor(t,e,i){const{get:a,set:o}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:a,set(e){const r=a?.call(this);o?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...p(t),...m(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(l(t))}else void 0!==t&&e.push(l(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,a)=>{if(i)t.adoptedStyleSheets=a.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of a){const a=document.createElement("style"),o=e.litNonce;void 0!==o&&a.setAttribute("nonce",o),a.textContent=i.cssText,t.appendChild(a)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),a=this.constructor._$Eu(t,i);if(void 0!==a&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:x).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(a):this.setAttribute(a,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,a=i._$Eh.get(t);if(void 0!==a&&this._$Em!==a){const t=i.getPropertyOptions(a),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:x;this._$Em=a;const r=o.fromAttribute(e,t.type);this[a]=r??this._$Ej?.get(a)??r,this._$Em=null}}requestUpdate(t,e,i,a=!1,o){if(void 0!==t){const r=this.constructor;if(!1===a&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??w)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:a,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===a&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,a=this[e];!0!==t||this._$AL.has(e)||void 0===a||this.C(e,void 0,i,a)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[b("elementProperties")]=new Map,_[b("finalized")]=new Map,v?.({ReactiveElement:_}),(f.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const k=globalThis,A=t=>t,C=k.trustedTypes,E=C?C.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",z=`lit$${Math.random().toFixed(9).slice(2)}$`,T="?"+z,P=`<${T}>`,N=document,H=()=>N.createComment(""),O=t=>null===t||"object"!=typeof t&&"function"!=typeof t,U=Array.isArray,R="[ \t\n\f\r]",I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,M=/-->/g,D=/>/g,q=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),L=/'/g,j=/"/g,B=/^(?:script|style|textarea|title)$/i,W=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),F=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),V=new WeakMap,X=N.createTreeWalker(N,129);function Y(t,e){if(!U(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const Z=(t,e)=>{const i=t.length-1,a=[];let o,r=2===e?"<svg>":3===e?"<math>":"",n=I;for(let e=0;e<i;e++){const i=t[e];let s,l,c=-1,d=0;for(;d<i.length&&(n.lastIndex=d,l=n.exec(i),null!==l);)d=n.lastIndex,n===I?"!--"===l[1]?n=M:void 0!==l[1]?n=D:void 0!==l[2]?(B.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=q):void 0!==l[3]&&(n=q):n===q?">"===l[0]?(n=o??I,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,s=l[1],n=void 0===l[3]?q:'"'===l[3]?j:L):n===j||n===L?n=q:n===M||n===D?n=I:(n=q,o=void 0);const h=n===q&&t[e+1].startsWith("/>")?" ":"";r+=n===I?i+P:c>=0?(a.push(s),i.slice(0,c)+S+i.slice(c)+z+h):i+z+(-2===c?e:h)}return[Y(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),a]};class K{constructor({strings:t,_$litType$:e},i){let a;this.parts=[];let o=0,r=0;const n=t.length-1,s=this.parts,[l,c]=Z(t,e);if(this.el=K.createElement(l,i),X.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(a=X.nextNode())&&s.length<n;){if(1===a.nodeType){if(a.hasAttributes())for(const t of a.getAttributeNames())if(t.endsWith(S)){const e=c[r++],i=a.getAttribute(t).split(z),n=/([.?@])?(.*)/.exec(e);s.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?it:"?"===n[1]?at:"@"===n[1]?ot:et}),a.removeAttribute(t)}else t.startsWith(z)&&(s.push({type:6,index:o}),a.removeAttribute(t));if(B.test(a.tagName)){const t=a.textContent.split(z),e=t.length-1;if(e>0){a.textContent=C?C.emptyScript:"";for(let i=0;i<e;i++)a.append(t[i],H()),X.nextNode(),s.push({type:2,index:++o});a.append(t[e],H())}}}else if(8===a.nodeType)if(a.data===T)s.push({type:2,index:o});else{let t=-1;for(;-1!==(t=a.data.indexOf(z,t+1));)s.push({type:7,index:o}),t+=z.length-1}o++}}static createElement(t,e){const i=N.createElement("template");return i.innerHTML=t,i}}function J(t,e,i=t,a){if(e===F)return e;let o=void 0!==a?i._$Co?.[a]:i._$Cl;const r=O(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,i,a)),void 0!==a?(i._$Co??=[])[a]=o:i._$Cl=o),void 0!==o&&(e=J(t,o._$AS(t,e.values),o,a)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,a=(t?.creationScope??N).importNode(e,!0);X.currentNode=a;let o=X.nextNode(),r=0,n=0,s=i[0];for(;void 0!==s;){if(r===s.index){let e;2===s.type?e=new tt(o,o.nextSibling,this,t):1===s.type?e=new s.ctor(o,s.name,s.strings,this,t):6===s.type&&(e=new rt(o,this,t)),this._$AV.push(e),s=i[++n]}r!==s?.index&&(o=X.nextNode(),r++)}return X.currentNode=N,a}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,a){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=J(this,t,e),O(t)?t===G||null==t||""===t?(this._$AH!==G&&this._$AR(),this._$AH=G):t!==this._$AH&&t!==F&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>U(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==G&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(N.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,a="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(e);else{const t=new Q(a,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new K(t)),e}k(t){U(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,a=0;for(const o of t)a===e.length?e.push(i=new tt(this.O(H()),this.O(H()),this,this.options)):i=e[a],i._$AI(o),a++;a<e.length&&(this._$AR(i&&i._$AB.nextSibling,a),e.length=a)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,a,o){this.type=1,this._$AH=G,this._$AN=void 0,this.element=t,this.name=e,this._$AM=a,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(t,e=this,i,a){const o=this.strings;let r=!1;if(void 0===o)t=J(this,t,e,0),r=!O(t)||t!==this._$AH&&t!==F,r&&(this._$AH=t);else{const a=t;let n,s;for(t=o[0],n=0;n<o.length-1;n++)s=J(this,a[i+n],e,n),s===F&&(s=this._$AH[n]),r||=!O(s)||s!==this._$AH[n],s===G?t=G:t!==G&&(t+=(s??"")+o[n+1]),this._$AH[n]=s}r&&!a&&this.j(t)}j(t){t===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===G?void 0:t}}class at extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==G)}}class ot extends et{constructor(t,e,i,a,o){super(t,e,i,a,o),this.type=5}_$AI(t,e=this){if((t=J(this,t,e,0)??G)===F)return;const i=this._$AH,a=t===G&&i!==G||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==G&&(i===G||a);a&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}}const nt=k.litHtmlPolyfillSupport;nt?.(K,tt),(k.litHtmlVersions??=[]).push("3.3.3");const st=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let lt=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const a=i?.renderBefore??e;let o=a._$litPart$;if(void 0===o){const t=i?.renderBefore??null;a._$litPart$=o=new tt(e.insertBefore(H(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}};lt._$litElement$=!0,lt.finalized=!0,st.litElementHydrateSupport?.({LitElement:lt});const ct=st.litElementPolyfillSupport;ct?.({LitElement:lt}),(st.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const dt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ht={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:w},pt=(t=ht,e,i)=>{const{kind:a,metadata:o}=i;let r=globalThis.litPropertyMetadata.get(o);if(void 0===r&&globalThis.litPropertyMetadata.set(o,r=new Map),"setter"===a&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===a){const{name:a}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(a,o,t,!0,i)},init(e){return void 0!==e&&this.C(a,void 0,t,e),e}}}if("setter"===a){const{name:a}=i;return function(i){const o=this[a];e.call(this,i),this.requestUpdate(a,o,t,!0,i)}}throw Error("Unsupported decorator location: "+a)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function mt(t){return(e,i)=>"object"==typeof i?pt(t,e,i):((t,e,i)=>{const a=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),a?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ut(t){return mt({...t,state:!0,attribute:!1})}const ft=s`
  ${n("\n  :host {\n    display: block;\n    /* Chip styling variables */\n    --chip-padding: 2px 2px;\n    --chip-text-font-weight: 700;\n    --chip-text-font-size: var(--chip-font-size, 12px);\n    --chip-background-color: color-mix(in srgb, var(--primary-text-color) 9%, transparent);\n    --chip-border-radius: var(--ha-badge-border-radius, 999px);\n    --chip-gap: 6px;\n    --main-light-on-bg: linear-gradient(135deg,#ffcf57,#ffb200);\n    --main-light-off-bg: rgba(0,0,0,0.06);\n    --main-light-icon-on-color: #ffffff;\n    --main-light-icon-off-color: var(--secondary-text-color);\n    --switch-on-color: var(--switch-on-yellow, #ffc107);\n    --switch-smart-on-color: var(--switch-on-green, #00c853);\n    --switch-lock-unlocked-color: var(--switch-unlocked-red, #e53935);\n    --lock-spinner-color: var(--primary-text-color, #ffffff);\n    --switch-chip-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --switch-icon-size: 28px;\n    --ac-chip-bg-off: rgba(158,158,158,0.95);\n    --ac-chip-bg-cool: #00aaff;\n    --ac-chip-bg-heat: #ff7043;\n    --ac-chip-bg-dry: #ffca28;\n    --ac-chip-bg-fan: #66bb6a;\n    --ac-chip-bg-auto: #26c6da;\n    --ac-chip-bg-default: rgba(0,0,0,0.06);\n    --ac-chip-icon-color: #ffffff;\n    --ac-chip-icon-off-color: #ffffff;\n    --ac-fan-color-off: gray;\n    --ac-fan-color-cool: #00aaff;\n    --ac-fan-color-heat: #ff7043;\n    --ac-fan-color-dry: #ffca28;\n    --ac-fan-color-fan: #66bb6a;\n    --ac-fan-color-auto: #26c6da;\n    --ac-fan-color-default: var(--paper-item-icon-color);\n    --thermostat-heating-color: #ff7043;\n    --thermostat-idle-color: #66bb6a;\n    --thermostat-off-color: gray;\n    --thermostat-pill-heating-bg: var(--state-climate-heat-color, #ff7043);\n    --thermostat-pill-heating-fg: var(--primary-background-color, #fff);\n    --thermostat-pill-idle-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --thermostat-pill-idle-fg: var(--secondary-text-color);\n\n    /* Shared semantic status palette (single source of truth across cards) */\n    --status-on-color: #ffc107;\n    --status-active-color: #42a5f5;\n    --status-success-color: #66bb6a;\n    --status-alert-color: #e53935;\n    --status-warn-color: #ff9800;\n    --status-caution-color: #ffca28;\n    --status-cool-color: #00aaff;\n    --status-heat-color: #ff7043;\n    --status-dry-color: #ffca28;\n    --status-fan-color: #66bb6a;\n    --status-auto-color: #26c6da;\n    --status-smartplug-on-color: #ff9800;\n    --status-presence-color: #42a5f5;\n    --status-icon-on-color: #ffffff;\n\n    /* Positioning variables */\n    --tile-padding: 8px;\n    --tile-padding-large: 12px;\n    --chip-z-index: 3;\n    --tile-z-index: 2;\n    --glow-z-index: 1;\n\n    /* Tile shape control */\n    /* Rounder than a chip and tighter than the card around the tiles. */\n    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));\n\n    /* Common gaps and spacing */\n    --small-gap: 2px;\n    --medium-gap: 6px;\n    --large-gap: 12px;\n    /* Between tiles, and between a tile and the row under it. */\n    --tile-gap: 8px;\n\n    /* Shadow variables */\n    /* Tiles are flat: the face separates them, and only a glow surrounds one. */\n    --tile-shadow-default: none;\n    --tile-shadow-hover: none;\n    --tile-shadow-active: 0 18px 40px var(--pulse-strong, rgba(0,0,0,0.18)), 0 6px 18px var(--pulse-weak, rgba(0,0,0,0.10));\n  }\n")}
`,gt={close:"mdi:close",settings:"mdi:cog-outline",details:"mdi:information-outline",history:"mdi:history",back:"mdi:arrow-left",next:"mdi:chevron-right",expand:"mdi:chevron-down",drag:"mdi:drag",add:"mdi:plus",remove:"mdi:minus",check:"mdi:check",edit:"mdi:pencil-outline",undo:"mdi:undo",search:"mdi:magnify"};function yt(t){return W`<ha-icon .icon=${gt[t]} aria-hidden="true"></ha-icon>`}const vt=s`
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
`,bt=s`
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
`;const xt=s`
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
`,wt=new WeakMap;function $t(t,e={}){if(t.open)return;wt.get(t)?.cleanup();const i=e.opener||function(t){let e=t.activeElement;for(;e&&e.shadowRoot&&e.shadowRoot.activeElement;)e=e.shadowRoot.activeElement;return e instanceof HTMLElement?e:void 0}(t.ownerDocument);let a=!1;const o=e=>{const i=t.getBoundingClientRect();return e.target===t&&(e.clientX<i.left||e.clientX>i.right||e.clientY<i.top||e.clientY>i.bottom)},r=t=>{a=o(t)},n=t=>{const i=a&&o(t);a=!1,i&&e.onBackdrop?.()},s=()=>{a=!1},l=()=>{t.removeEventListener("close",c),t.removeEventListener("pointerdown",r),t.removeEventListener("pointerup",n),t.removeEventListener("pointercancel",s),wt.delete(t)},c=()=>{l(),i?.isConnected&&!i.closest("[inert]")&&i.focus({preventScroll:!0})};t.addEventListener("close",c),t.addEventListener("pointerdown",r),t.addEventListener("pointerup",n),t.addEventListener("pointercancel",s),wt.set(t,{opener:i,cleanup:l});try{t.showModal()}catch(t){throw l(),t}e.initialFocus?.focus({preventScroll:!0})}function _t(t){t&&(wt.get(t)?.cleanup(),t.open&&t.close())}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const kt=2;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class At{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ct=(t,e)=>{const i=t._$AN;if(void 0===i)return!1;for(const t of i)t._$AO?.(e,!1),Ct(t,e);return!0},Et=t=>{let e,i;do{if(void 0===(e=t._$AM))break;i=e._$AN,i.delete(t),t=e}while(0===i?.size)},St=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(void 0===i)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),Pt(e)}};function zt(t){void 0!==this._$AN?(Et(this),this._$AM=t,St(this)):this._$AM=t}function Tt(t,e=!1,i=0){const a=this._$AH,o=this._$AN;if(void 0!==o&&0!==o.size)if(e)if(Array.isArray(a))for(let t=i;t<a.length;t++)Ct(a[t],!1),Et(a[t]);else null!=a&&(Ct(a,!1),Et(a));else Ct(this,t)}const Pt=t=>{t.type==kt&&(t._$AP??=Tt,t._$AQ??=zt)};class Nt extends At{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),St(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(Ct(this,t),Et(this))}setValue(t){if((t=>void 0===t.strings)(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}}const Ht=new WeakMap,Ot=(t=>(...e)=>({_$litDirective$:t,values:e}))(class extends Nt{render(t){return G}update(t,[e]){const i=e!==this.G;return i&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=e,this.ht=t.options?.host,this.rt(this.ct=t.element)),G}rt(t){if(void 0!==this.G)if(this.isConnected||(t=void 0),"function"==typeof this.G){const e=this.ht??globalThis;let i=Ht.get(e);void 0===i&&(i=new WeakMap,Ht.set(e,i)),void 0!==i.get(this.G)&&this.G.call(this.ht,void 0),i.set(this.G,t),void 0!==t&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){return"function"==typeof this.G?Ht.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});class Ut{constructor(t,e={}){this.host=t,this.options=e,this.routes=[],this.focusAfterUpdate=!1,this.revision=0,this.scrollPositions=new Map,this.confirmationScroll=0,this.returnToDraft=!1,this.confirmation="",this.notice="",this.back=()=>this.canBack?this.attempt("back",()=>{const t=this.current;this.routes.pop(),this.update(t)}):this.close(),this.close=()=>this.attempt("close",()=>this.forceClose()),this.requestBack=()=>this.back(),this.requestClose=()=>this.close(),this.keepEditing=()=>{this.confirmation="",this.deferred=void 0,this.notice="",this.returnToDraft=!0,this.focusAfterUpdate=!0,this.host.requestUpdate()},this.discardAndContinue=()=>{this.deferred?.()},this.onCancel=t=>{t.preventDefault(),this.confirmation?this.keepEditing():this.close()},this.dialogRef=t=>{const e=t;this.dialog&&e!==this.dialog&&_t(this.dialog),this.dialog=e},t.addController?.(this)}get current(){return this.routes[this.routes.length-1]}get stack(){return[...this.routes]}get active(){return this.routes.length>0}get canBack(){return this.routes.length>1}get generation(){return this.revision}isCurrent(t){return this.active&&t===this.revision}configure(t){this.options=t}update(t){t&&this.dialog&&this.scrollPositions.set(t,this.dialog.querySelector(".family-dialog-body")?.scrollTop||0),this.confirmation="",this.notice="",this.deferred=void 0,this.revision++,this.focusAfterUpdate=!0,this.options.onChange?.(this.current,t),this.host.requestUpdate()}open(t,e){return this.attempt("navigate",()=>{const i=this.current;this.active||(this.opener=e),this.scrollPositions.clear(),this.routes=[t],this.update(i)})}push(t){return this.attempt("navigate",()=>{const e=this.current;this.routes.push(t),this.update(e)})}replace(t){return this.attempt("navigate",()=>{const e=this.current;this.routes.splice(Math.max(0,this.routes.length-1),1,t),this.update(e)})}forceClose(t=!0){if(!this.active)return;const e=this.current;var i;t?(i=this.dialog,i?.open&&i.close()):_t(this.dialog),this.routes=[],this.update(e),this.options.onClose?.()}handoff(t){return this.attempt("close",()=>{this.forceClose(!1),t()})}attempt(t,e){const i=this.active?this.options.guard?.(t,this.current):void 0;if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",this.host.requestUpdate(),!1;if(i?.dirty){if(!this.confirmation){const t=this.dialog?.getRootNode();this.confirmationFocus=t?.activeElement instanceof HTMLElement?t.activeElement:void 0,this.confirmationScroll=this.dialog?.querySelector(".family-dialog-body")?.scrollTop||0}return this.confirmation=i.message||"Discard unsaved changes?",this.deferred=()=>{const i=this.options.guard?.(t,this.current);if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",void this.host.requestUpdate();i?.discard?.(),e()},this.focusAfterUpdate=!0,this.host.requestUpdate(),!1}return e(),!0}hostUpdated(){if(this.dialog&&this.active&&($t(this.dialog,{opener:this.opener,onBackdrop:this.close}),this.focusAfterUpdate)){this.focusAfterUpdate=!1;const t=this.dialog.querySelector(".family-dialog-body");if(this.returnToDraft&&(this.returnToDraft=!1,t&&(t.scrollTop=this.confirmationScroll),this.confirmationFocus?.isConnected&&this.dialog.contains(this.confirmationFocus)))return void this.confirmationFocus.focus({preventScroll:!0});t&&!this.confirmation&&this.current&&(t.scrollTop=this.scrollPositions.get(this.current)||0);const e=this.dialog.querySelector("[data-family-initial-focus]");(this.confirmation?this.dialog.querySelector("[data-family-keep]"):e||this.dialog.querySelector("[data-family-heading]"))?.focus({preventScroll:!0})}}hostDisconnected(){_t(this.dialog),this.dialog=void 0,this.routes=[],this.scrollPositions.clear(),this.confirmationFocus=void 0,this.returnToDraft=!1,this.deferred=void 0,this.confirmation="",this.notice="",this.revision++}}function Rt(t,e){return t.active?W`<dialog
    class="family-dialog ${e.long?"long":""} ${e.className||""}"
    id=${e.id||G}
    style=${e.wide?"--family-dialog-width:720px":""}
    aria-label=${e.title}
    aria-describedby=${e.ariaDescribedBy||G}
    @cancel=${t.onCancel}
    ${Ot(t.dialogRef)}
  >
    <header class="family-dialog-header">
      ${t.canBack&&!t.confirmation?W`<button
            type="button"
            class="family-icon-button"
            title="Back"
            aria-label="Back"
            @click=${t.back}
          >
            ${yt("back")}
          </button>`:G}
      <h2 tabindex="-1" data-family-heading>${t.confirmation?"Unsaved changes":e.title}</h2>
      ${i=`Close ${e.title}`,a=t.close,W`<button
    type="button"
    class="family-icon-button"
    title="Close"
    aria-label=${i}
    @click=${a}
  >
    ${yt("close")}
  </button>`}
    </header>
    <div class="family-dialog-body ${e.bodyClass||""}">
      ${t.notice?W`<p class="family-notice" role="status">${t.notice}</p>`:G}
      ${t.confirmation?W`<section aria-label="Unsaved changes">
            <p class="family-message">${t.confirmation}</p>
          </section>`:G}
      <div ?hidden=${!!t.confirmation}>${e.content}</div>
    </div>
    ${t.confirmation?W`<footer class="family-dialog-footer equal">
          <button class="family-action" type="button" data-family-keep @click=${t.keepEditing}>
            Keep editing
          </button>
          <button class="family-action destructive" type="button" @click=${t.discardAndContinue}>
            Discard changes
          </button>
        </footer>`:null!=e.footer&&e.footer!==G&&!1!==e.footer?W`<footer class="family-dialog-footer ${"equal"===e.footerLayout?"equal":""}">${e.footer}</footer>`:G}
  </dialog>`:G;var i,a}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const It=t=>t??G,Mt=s`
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
`,Dt={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"},qt=t=>t?W`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`:G;function Lt(){return W`<span class="family-pending-indicator" aria-hidden="true"></span>`}function jt(t){return t.icon?W`<span
        class=${t.on?"family-row-disc on":"family-row-disc"}
        data-tone=${t.on?"neutral":t.tone||"neutral"}
        data-device-tone=${It(t.on?t.activeTone||"on":void 0)}
        >${qt(t.icon)}</span
      >`:G}const Bt=(t,e)=>W`<span class="family-control-copy"
  ><strong>${t}</strong>${e?W`<small>${e}</small>`:G}</span
>`;function Wt(t){const e=W`<span class="family-fact-label">${t.label}</span
    ><strong class=${t.missing?"family-fact-value family-unavailable":"family-fact-value"}
      >${t.value}${t.unit&&!t.missing?W`<small>&nbsp;${t.unit}</small>`:G}</strong
    >`,i=`family-fact ${t.className||""}`.trim();return t.onClick?W`<button
        type="button"
        class=${i}
        aria-label=${It(t.ariaLabel)}
        aria-haspopup=${It(t.hasPopup)}
        @click=${t.onClick}
      >${e}<ha-icon class="family-row-next" .icon=${gt.next} aria-hidden="true"></ha-icon></button>`:W`<div class=${i}>${e}</div>`}function Ft(t){return W`<button
    type="button"
    class="family-action ${function(t){return t.emphasis&&"secondary"!==t.emphasis?t.emphasis:[t.primary?"primary":"",t.destructive?"destructive":""].filter(Boolean).join(" ")}(t)} ${t.className||""}"
    title=${t.title||t.label}
    aria-label=${It(t.ariaLabel)}
    aria-haspopup=${It(t.hasPopup)}
    ?data-family-initial-focus=${!!t.initialFocus}
    ?disabled=${!!t.disabled&&!t.pending}
    aria-disabled=${t.disabled||t.pending?"true":"false"}
    aria-busy=${t.pending?"true":"false"}
    @click=${t.pending?G:t.onClick}
  >
    ${t.pending?Lt():qt(t.icon)}${t.pending?t.pendingLabel||"Saving…":t.label}
  </button>`}function Gt(t){const e=t.ariaLabel?[t.ariaLabel,t.secondary].filter(Boolean).join(", "):void 0,i=W`${qt(t.icon)}<span
      class="family-chip-text"
      aria-hidden=${It(e?"true":void 0)}
      ><span>${t.label}</span>${t.secondary?W`<span class="family-chip-secondary">${t.secondary}</span>`:G}</span
    >${e&&!t.onClick?W`<span class="family-visually-hidden">${e}</span>`:G}`,a=`family-chip ${t.className||""}`;return t.onClick?W`<button
        type="button"
        class=${a}
        data-tone=${t.tone||"neutral"}
        title=${t.title||t.label}
        aria-label=${It(e)}
        aria-haspopup=${It(t.hasPopup)}
        @click=${t.onClick}
      >
        ${i}
      </button>`:W`<span
        class=${a}
        data-tone=${t.tone||"neutral"}
        title=${t.title||t.label}
        >${i}</span
      >`}function Vt(t){const e=t.tone||"neutral",i=!1===t.icon?void 0:t.icon||Dt[e],a=[...t.action?[t.action]:[],...t.actions||[]];return W`<div
    class="family-notice ${t.className||""}"
    data-tone=${e}
    role=${t.role||("error"===e?"alert":"status")}
  >
    ${i?W`<ha-icon class="family-notice-icon" .icon=${i} aria-hidden="true"></ha-icon>`:G}<div class="family-notice-content">
      ${t.title?W`<strong class="family-notice-title">${t.title}</strong>`:G}<span class="family-notice-message">${t.message}</span>${t.body?W`<div class="family-notice-body">${t.body}</div>`:G}
    </div>${a.length?W`<div class="family-notice-actions">${a.map(t=>Ft(t))}</div>`:G}
  </div>`}function Xt(t){return"loading"===t.state?W`<div class="family-async-state" role="status">
      ${Lt()}<span>${t.message||"Loading…"}</span>
    </div>`:"empty"===t.state?W`<div class="family-async-state" role="status">
      <span>${t.message||"Nothing to show yet"}</span>
    </div>`:Vt({tone:"error",message:t.message||"Could not load data",action:t.onRetry?{label:t.retryLabel||"Try again",icon:"mdi:refresh",onClick:t.onRetry,pending:t.retrying,pendingLabel:"Retrying…"}:void 0})}const Yt=s`
  ${Mt}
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
  .family-fact-value {
    flex: 0 1 auto;
    min-width: 0;
    max-width: 62%;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: end;
    overflow-wrap: anywhere;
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
`;function Zt(t){const{field:e}=t,i=!!t.disabled||!!t.pending,a=(e,a)=>W`<button
    type="button"
    data-step=${e<0?"down":"up"}
    aria-label=${`${e<0?"Decrease":"Increase"} ${t.label}`}
    ?disabled=${i||!a}
    @click=${()=>t.onStep(e)}
  >
    <ha-icon .icon=${e<0?gt.remove:gt.add} aria-hidden="true"></ha-icon>
  </button>`;return W`<div
    class="family-stepper ${t.className||""}"
    role="group"
    aria-label=${t.label}
    aria-busy=${t.pending?"true":"false"}
  >
    ${a(-1,!1!==t.canDecrease)}
    ${e?W`<label class="family-stepper-field"
          ><input
            type="number"
            inputmode="numeric"
            aria-label=${t.unit?`${t.label}, ${t.unit}`:t.label}
            min=${It(e.min)}
            max=${It(e.max)}
            step=${It(e.step)}
            .value=${void 0===e.value?"":String(e.value)}
            ?disabled=${i}
            @input=${t=>{const i=t.target.valueAsNumber;Number.isFinite(i)&&e.onInput?.(i)}}
            @change=${t=>{const i=t.target,a=""===i.value.trim()?NaN:Number(i.value);if(!Number.isFinite(a))return void(i.value=void 0===e.value?"":String(e.value));const o=Math.min(e.max??a,Math.max(e.min??a,a));i.value=String(o),e.onChange(o)}}
          />${t.unit?W`<span aria-hidden="true">${t.unit}</span>`:G}</label
        >`:W`<output
          >${t.value}${t.unit?W`<small>${t.unit}</small>`:G}</output
        >`}
    ${a(1,!1!==t.canIncrease)}
  </div>`}function Kt(t){const e=W`${jt(t)}${Bt(t.label,t.secondary)}`;return W`<div class="family-control-row ${t.className||""}">
    ${t.for?W`<label class="family-control-label" for=${t.for}>${e}</label>`:e}
    <div class="family-control-end">${t.control}</div>
  </div>`}const Jt=s`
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
  .family-segment:focus-visible {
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
`,Qt=(t,e,i)=>({weak:`color-mix(in srgb, ${t} ${e}%, transparent)`,strong:`color-mix(in srgb, ${t} ${i}%, transparent)`}),te={heat:Qt("var(--status-heat-color, #ff7043)",12,26),active:Qt("var(--family-active, #42a5f5)",12,26)};function ee(t,e="static",i=!1){if(!t||"none"===e||!i)return{style:"",overlay:G};return{style:`${`--pulse-weak: ${t.weak}; --pulse-strong: ${t.strong};`} ${"pulse"===e?"animation: glowPulse 2.4s ease-in-out infinite;":""} ${`box-shadow: 0 18px 40px var(--pulse-strong, ${t.strong}), 0 6px 18px var(--pulse-weak, ${t.weak});`}`,overlay:W`<div class="glow-overlay" aria-hidden="true"></div>`}}const ie=s`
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
`;function ae(t){return W`<div class="glow-under" style=${t.style} aria-hidden="true">
    ${t.overlay}
  </div>`}const oe="Unavailable",re="Not configured",ne=t=>t?.locale?.language||t?.language||"en";const se=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function le(t){try{return t()}catch{return oe}}const ce=t=>"none"!==t?.locale?.number_format;function de(t,e,i={}){const a=function(t){if("number"==typeof t)return Number.isFinite(t)?t:void 0;if("string"!=typeof t||!se.test(t.trim()))return;const e=Number(t.trim());return Number.isFinite(e)?e:void 0}(e);if(void 0===a)return oe;const o=le(()=>new Intl.NumberFormat(function(t){switch(t?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return ne(t)}}(t),{minimumFractionDigits:i.digits??i.minimumFractionDigits,maximumFractionDigits:i.digits??i.maximumFractionDigits,signDisplay:i.signDisplay,useGrouping:ce(t)}).format(a));return i.unit&&o!==oe?`${o} ${i.unit}`:o}function he(t,e,i){const a=function(t){if(null==t||""===t)return;const e=t instanceof Date?t:new Date(t);return Number.isFinite(e.getTime())?e:void 0}(e);if(!a)return oe;const o="hour"in i||"minute"in i?function(t){switch(t?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const t=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===t||"h12"===t}default:return}}(t):void 0,r=void 0===o?{}:{hourCycle:o?"h12":"h23"},n=e=>new Intl.DateTimeFormat(ne(t),{...i,...r,timeZone:e}).format(a);return le(()=>{try{return n(function(t){const e=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==t?.locale?.time_zone||!e||"UTC"===e)return t?.config?.time_zone||void 0}(t))}catch{return n(void 0)}})}function pe(t,e,i={}){return he(t,e,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}function me(t){const e=t.unavailable?"mdi:alert-circle-outline":t.icon,i=t.controlUnavailable&&!t.unavailable,a=t.controlUnavailableLabel||"Control unavailable",o=t.unavailable?oe:t.state,r=(t.readings||[]).filter(Boolean).slice(0,2),n=["family-device-disc",t.on&&!t.unavailable?"on":"",t.unavailable?"unavailable":""].filter(Boolean).join(" "),s=void 0!==t.value,l=!t.status||"neutral"===t.status||t.on||t.unavailable?void 0:t.status;return W`<div
    class=${`family-device-tile ${s?"reading":""} ${t.className||""}`.replace(/\s+/g," ").trim()}
    style=${t.style||G}
  >
    <div class="family-device-layout">
      ${!t.disc||t.pending||t.unavailable?e||t.pending?W`<span class=${n} data-device-tone=${t.tone||"on"} data-tone=${It(l)}
            >${t.pending?Lt():W`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`}</span
          >`:G:t.disc}
      <span class="family-device-text">
        ${t.name?t.shortName?W`<span class="family-device-name full">${t.name}</span
                ><span class="family-device-name short" aria-hidden="true">${t.shortName}</span>`:W`<span class="family-device-name">${t.name}</span>`:G}
        ${t.value&&!t.unavailable?W`<span class="family-device-value"
              >${t.value}${t.unit?W`<small>${t.unit}</small>`:G}</span
            >`:G}
        ${t.body??G}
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
            >${r.map(t=>W`<span>${t}</span>`)}</span
          >`:G}
    </div>
  </div>`}const ue=t=>{return e={...t,state:t.secondary,hasPopup:!1===t.hasPopup?void 0:"dialog",nav:t.id},W`<button
  type="button"
  class=${e.on?"family-device-face on":"family-device-face"}
  data-nav=${It(e.nav)}
  data-action=${It(e.action)}
  title=${It(e.title)}
  aria-label=${It(e.ariaLabel)}
  aria-pressed=${It(void 0===e.pressed?void 0:String(e.pressed))}
  aria-haspopup=${It(e.hasPopup)}
  aria-busy=${It(e.pending?"true":void 0)}
  aria-disabled=${It(e.pending?"true":void 0)}
  ?disabled=${!(!e.disabled&&!e.unavailable||e.pending)}
  @click=${t=>{e.pending||e.onClick(t)}}
>${me({name:e.label,icon:e.icon,state:e.state,on:e.on,tone:e.tone,pending:e.pending,unavailable:e.unavailable})}</button>`;var e};const fe=s`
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
  /* Without readings the text, or a bar in it, goes to the edge. */
  .family-device-text:last-child:not(:first-child) { grid-column: 2 / -1; }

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
`,ge=new Set(["","unavailable","unknown","offline","none"]),ye=new Set(["button","input_button","scene","event"]),ve=/^\d{4}-\d{2}-\d{2}T/,be=t=>t.split(".")[0];function xe(t){const e=String(t??"").replace(/_/g," ").trim();return e?e.charAt(0).toUpperCase()+e.slice(1):""}function we(t,e){if(!e||!t)return!1;const i=t.states?.[e];if(!i)return!0;const a=String(i.state??"").toLowerCase();return("unknown"!==a||!ye.has(be(e)))&&ge.has(a)}function $e(t,e){if(!e||!t)return"";if(we(t,e))return oe;if(ye.has(be(e)))return"";const i=t.states?.[e],a=String(i?.state??"");if(ve.test(a))return"";if("function"==typeof t.formatEntityState){const e=t.formatEntityState(i);if(e)return String(e)}return xe(a)}const _e=[vt,bt,xt,ie,Yt,Jt,fe,s`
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
  `],ke={indoor:["Indoor temperature","sensor","sensor.home_temperature_average"],outdoor:["Outdoor temperature","sensor","sensor.bt1_outdoor_temperature_40004"],target:["House comfort target","input_number","input_number.indoor_target_temperature"],autopilot:["Autopilot master","input_boolean","input_boolean.nibe_autopilot_state"],heater_cap:["Heater user cap","input_number","input_number.nibe_max_add_heat_kw"],bias:["Manual heat trim","input_number","input_number.nibe_heat_bias"],priority:["Operating priority","sensor","sensor.prio_43086"],alarm:["Active alarm code","sensor","sensor.alarm_45001"],mode:["Operating mode","select","select.operational_mode_47137"],hot_water:["DHW charging (BT6)","sensor","sensor.bt6_hw_load_40014"],tank_top:["DHW tank top (BT7)","sensor","sensor.bt7_hw_top_40013"],periodic_enabled:["Periodic boost enabled","switch","switch.periodic_hw_47050"],periodic_interval:["Periodic interval","number","number.periodic_hw_interval_47051"],periodic_stop:["Periodic stop setting","number","number.stop_temperature_periodic_hw_47046"],circuit_power:["Whole heat-pump circuit input","sensor","sensor.nibe_circuit_input_power_kw"],compressor_power:["Compressor input","sensor","sensor.compr_in_power_43141"],heater_power:["Electric heater input","sensor","sensor.int_el_add_power_43084"],heater_permission:["Controller heater permission","number","number.max_int_add_power_47212"],allowance:["Electrical allowance","sensor","sensor.nibe_electrical_allowance_kw"],mains_fresh:["Mains readings fresh","binary_sensor","binary_sensor.nibe_mains_fresh"],frequency:["Compressor actual","sensor","sensor.compressor_frequency_actual_43136"],frequency_limit:["Controller frequency cap","number","number.max_comp_freq_47104"],supply:["Supply (BT2)","sensor","sensor.bt2_supply_temp_s1_40008"],return:["Return (BT3)","sensor","sensor.eb100_ep14_bt3_return_temp_40012"],supply_target:["Calculated supply","sensor","sensor.calc_supply_s1_43009"],supply_ceiling:["Supply target ceiling","number","number.max_supply_system_1_47019"],offset:["Heating curve offset","number","number.heat_offset_s1_47011"],degree_minutes:["Degree minutes","number","number.degree_minutes_16_bit_43005"],brine_in:["Brine in (BT10)","sensor","sensor.eb100_ep14_bt10_brine_in_temp_40015"],brine_out:["Brine out (BT11)","sensor","sensor.eb100_ep14_bt11_brine_out_temp_40016"],hot_gas:["Hot gas (BT14)","sensor","sensor.eb100_ep14_bt14_hot_gas_temp_40018"],condenser:["Condenser out (BT12)","sensor","sensor.eb100_ep14_bt12_condensor_out_40017"],pump_speed:["Heating pump (GP1)","sensor","sensor.supply_pump_speed_ep14_43437"],brine_speed:["Brine pump (GP2)","sensor","sensor.ep14_gp2_brine_pump_status_ep14_43439"],ready_zones:["Delayed zone requests","sensor","sensor.nibe_ready_zone_count"],warm_guard:["Warm-room guard","input_boolean","input_boolean.nibe_warm_room_guard"],global_hold:["Global fault hold until","input_datetime","input_datetime.nibe_overheat_until"],condenser_hold:["Condenser space-heat hold until","input_datetime","input_datetime.nibe_condenser_hold_until"]},Ae=new Set(["target","heater_cap","bias","autopilot"]),Ce={target:"comfort_target",heater_cap:"heater_cap",bias:"heat_bias",autopilot:"enabled"},Ee=new Set([...Ae,"indoor","circuit_power","allowance","ready_zones","warm_guard","mains_fresh","global_hold","condenser_hold"]),Se=/^[a-z_]+\.[a-z0-9_]+$/;function ze(t,e=!1){return e?"autopilot"===t?["switch"]:Ae.has(t)?["number"]:"warm_guard"===t?["binary_sensor"]:"global_hold"===t||"condenser_hold"===t?["sensor"]:[ke[t][1]]:[ke[t][1]]}function Te(t,e){const i=t.controller_entity?e?.states[t.controller_entity]:void 0;return Oe(i)&&!0===i.attributes.nibe_autopilot?i:void 0}function Pe(t,e,i){const a=t.entities?.[e];if(void 0!==a)return a??void 0;if(t.controller_entity){const a=Te(t,i)?.attributes.dashboard_entities,o=a?.[e];if("string"==typeof o&&Se.test(o)&&ze(e,!0).some(t=>o.startsWith(`${t}.`)))return o;if(Ee.has(e))return}return ke[e][2]}function Ne(t,e,i){const a=Pe(t,e,i);if(!a)return;if(!t.controller_entity)return a.startsWith(`${ke[e][1]}.`)?ke[e][1]:void 0;const o=Te(t,i),r=o?.attributes.dashboard_entities,n=i?.states[a];return r?.[e]===a&&n?.attributes.nibe_autopilot_control===Ce[e]?a.split(".")[0]:void 0}function He(t,e){if(void 0!==t.rooms)return t.rooms;const i=Te(t,e)?.attributes.room_entities;return Array.isArray(i)?[...new Set(i.filter(t=>"string"==typeof t&&/^climate\.[a-z0-9_]+$/.test(t)))].map(t=>({entity:t})):[]}function Oe(t){return!!t&&!["unknown","unavailable",""].includes(t.state.toLowerCase())}function Ue(t){if("string"!=typeof t&&"number"!=typeof t||"string"==typeof t&&!t.trim())return;const e=Number(t);return Number.isFinite(e)?e:void 0}function Re(t){return!!t&&!1!==t.connected&&!1!==t.connection?.connected}function Ie(t){const e=Oe(t)?t.state.trim().toUpperCase():"";return"HEAT"===e||"HEATING"===e?{label:"Heating your home",icon:"mdi:radiator",tone:"heat"}:e.includes("HOT WATER")?{label:"Heating hot water",icon:"mdi:water-thermometer",tone:"water"}:"OFF"===e||"STANDBY"===e?{label:"On standby",icon:"mdi:heat-pump-outline",tone:"idle"}:"COOL"===e||"COOLING"===e?{label:"Cooling your home",icon:"mdi:snowflake",tone:"cool"}:{label:e?`Priority: ${t.state}`:"Priority unavailable",icon:"mdi:heat-pump-outline",tone:"idle"}}function Me(t,e,i=!1){const a=function(t,e=!1){if(!Oe(t))return;const i=Ue(e?t.attributes.temperature:t.state),a=Ue(t.attributes[e?"min_temp":"min"]),o=Ue(t.attributes[e?"max_temp":"max"]),r=Ue(t.attributes[e?"target_temp_step":"step"]);return void 0===i||void 0===a||void 0===o||void 0===r||a>=o||r<=0||r>o-a||i<a||i>o||e&&!(1&Number(t.attributes.supported_features))?void 0:{current:i,min:a,max:o,step:r}}(t,i);if(!a||1!==e&&-1!==e)return;const o=Math.round(1e6*Math.min(a.max,Math.max(a.min,a.current+e*a.step)))/1e6;return o===a.current?void 0:o}function De(t,e,i=1){return de(t,e,{minimumFractionDigits:1===i?0:i,maximumFractionDigits:i})}function qe(t,e){const i=t?.states[e];if(!i||we(t,e))return{value:oe,missing:!0};const a=Ue(i.state),o=i.attributes.unit_of_measurement;return{value:void 0===a?$e(t,e)||pe(t,i.state):De(t,a,"kW"===o?2:1),unit:o?String(o):void 0}}function Le({value:t,unit:e}){return e?`${t} ${e}`:t}const je={heat:"var(--status-heat-color)",water:"var(--family-active)",cool:"var(--status-cool-color)"};let Be=class extends lt{constructor(){super(...arguments),this.page="home",this.flow=new Ut(this,{onClose:()=>{this.expanded=[]}}),this.expanded=[],this.feedback="",this.failed=!1,this.histories=[],this.historyError="",this.historyEmpty=!1,this.historyLoading=!1,this.generation=0}setConfig(t){this.config=function(t){if(!t||"custom:nibe-dashboard"!==t.type)throw new Error("Use type: custom:nibe-dashboard");if(void 0!==t.controller_entity&&("string"!=typeof t.controller_entity||!/^sensor\.[a-z0-9_]+$/.test(t.controller_entity)))throw new Error("controller_entity must be the NIBE Autopilot status sensor");for(const e of["title","subtitle"])if(void 0!==t[e]&&"string"!=typeof t[e])throw new Error(`${e} must be text`);if(void 0!==t.read_only&&"boolean"!=typeof t.read_only)throw new Error("read_only must be true or false");if(void 0!==t.entities&&(!t.entities||Array.isArray(t.entities)||"object"!=typeof t.entities))throw new Error("entities must be a mapping");for(const[e,i]of Object.entries(t.entities??{})){if(!(e in ke))throw new Error(`Unknown entity role: ${e}`);if(null===i)continue;const a=ze(e,!!t.controller_entity);if("string"!=typeof i||!Se.test(i)||!a.some(t=>i.startsWith(`${t}.`)))throw new Error(`${e} must be a ${a.join("/")} entity or null`)}if(void 0!==t.rooms&&!Array.isArray(t.rooms))throw new Error("rooms must be a list");for(const e of t.rooms??[]){if(!e||"string"!=typeof e.entity||!/^climate\.[a-z0-9_]+$/.test(e.entity))throw new Error("Each room needs a climate entity");if(void 0!==e.name&&"string"!=typeof e.name)throw new Error("Room name must be text")}if(new Set((t.rooms??[]).map(t=>t.entity)).size!==(t.rooms??[]).length)throw new Error("Room entities must be unique");if(void 0!==t.watch_automations&&(!Array.isArray(t.watch_automations)||t.watch_automations.some(t=>"string"!=typeof t||!/^automation\.[a-z0-9_]+$/.test(t))))throw new Error("watch_automations must contain automation entities");if(void 0!==t.history_hours&&(!Number.isInteger(t.history_hours)||t.history_hours<1||t.history_hours>168))throw new Error("history_hours must be an integer from 1 to 168");return{...t,entities:{...t.entities},rooms:t.rooms?.map(t=>({...t})),watch_automations:[...t.watch_automations??[]]}}(t),this.flow.forceClose(!1),this.cancelPending(),this.generation++,this.histories=[],this.historyLoading=!1,this.historyError="",this.historyEmpty=!1,this.feedback=""}getCardSize(){return"home"===this.page?8:11}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}static async getConfigElement(){return await Promise.resolve().then(function(){return Fe}),document.createElement("nibe-dashboard-editor")}static getStubConfig(){return{type:"custom:nibe-dashboard",title:"Heat pump",rooms:[]}}disconnectedCallback(){super.disconnectedCallback(),this.cancelPending(),this.generation++,this.historyLoading=!1}updated(t){if(t.has("hass")){this.acknowledge();for(const t of this.histories)t.hass=this.hass;this.historyEmpty&&this.historyGroups().length&&(this.historyEmpty=!1)}"history"!==this.flow.current||this.histories.length||this.historyLoading||this.historyError||this.historyEmpty||this.loadHistory()}roleId(t){return this.config?Pe(this.config,t,this.hass):void 0}get rooms(){return this.config?He(this.config,this.hass):[]}entity(t){const e=this.roleId(t);return e?this.hass?.states[e]:void 0}reading(t){const e=this.roleId(t);return e?qe(this.hass,e):{value:re,missing:!0}}cancelPending(){this.pending?.timer&&clearTimeout(this.pending.timer),this.pending=void 0}canWrite(t){return!this.config?.read_only&&Re(this.hass)&&!this.pending&&!!t&&Oe(this.hass?.states[t])}acknowledge(){const t=this.pending;if(!t?.accepted)return;const e=this.hass?.states[t.id];if(!Oe(e))return;const i=t.attribute?e.attributes[t.attribute]:e.state;("number"==typeof t.expected?void 0!==Ue(i)&&Math.abs(Number(i)-t.expected)<1e-5:i===t.expected)&&(this.cancelPending(),this.feedback="Setting updated in Home Assistant. Pump response may take time.",this.failed=!1)}async command(t,e,i,a,o,r){if(!this.canWrite(t)||!this.hass)return;const n={id:t,expected:o,attribute:r,accepted:!1};this.pending=n,this.failed=!1,this.feedback="Sending setting to Home Assistant…",n.timer=setTimeout(()=>{this.pending===n&&(this.cancelPending(),this.feedback="No confirmation received. Check the current setting before trying again.",this.failed=!0)},15e3);try{if(await this.hass.callService(e,i,{entity_id:t,...a}),this.pending!==n)return;n.accepted=!0,this.feedback="Request accepted. Waiting for the entity to update…",this.acknowledge()}catch(t){if(this.pending!==n)return;this.cancelPending(),this.failed=!0,this.feedback=`Setting failed: ${t instanceof Error?t.message:"Home Assistant rejected the request"}`}}adjust(t,e){if(!Ae.has(t))return;const i=this.roleId(t),a=Me(this.entity(t),e),o=this.config?Ne(this.config,t,this.hass):void 0;i&&o&&void 0!==a&&this.command(i,o,"set_value",{value:a},a)}adjustRoom(t,e){if(!this.rooms.some(e=>e.entity===t.entity))return;const i=this.hass?.states[t.entity];if("off"===i?.state)return;const a=Me(i,e,!0);void 0!==a&&this.command(t.entity,"climate","set_temperature",{temperature:a},a,"temperature")}moreInfo(t){t&&/^(sensor|binary_sensor|climate)\./.test(t)&&this.hass?.states[t]&&this.flow.handoff(()=>this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0})))}show(t,e){"home"===t?(this.flow.close(),this.page=t):this.flow.active?this.flow.push(t):this.flow.open(t,e)}feedbackMessage(){return this.feedback?Vt({message:this.feedback,tone:this.failed?"error":"neutral",className:"feedback"}):G}dialog(){const t=this.flow.current;if(!t)return G;const e="rooms"===t?this.roomsPage():"settings"===t?this.settingsPage():"details"===t?this.detailsPage():"water"===t?this.waterPage():this.historyPage();return Rt(this.flow,{title:{rooms:"Rooms",settings:"Settings",details:"Details",history:"History",water:"Hot water"}[t],content:W`<div class="modal-content">
        ${this.notices()}${e}${this.feedbackMessage()}
      </div>`,wide:"history"===t,long:"history"===t})}stepper(t,e){const i=this.entity(t),a=this.roleId(t),o=Oe(i)?Ue(i.state):void 0;return Zt({label:ke[t][0],value:this.setpoint(o),unit:void 0===o?void 0:e,disabled:!this.canWrite(a)||!this.config||!Ne(this.config,t,this.hass),canDecrease:void 0!==Me(i,-1),canIncrease:void 0!==Me(i,1),pending:!!a&&this.pending?.id===a,onStep:e=>this.adjust(t,e),className:`adjust-${t} ${void 0===o?"missing":""}`})}setpoint(t){return void 0===t?oe:de(this.hass,t,{maximumFractionDigits:2})}notices(){const t=this.entity("alarm"),e=Oe(t)?Ue(t.state):void 0,i=this.config?Te(this.config,this.hass):void 0,a=xe(i?.attributes.error||i?.attributes.interlock),o=(this.config?.controller_entity?[]:this.config?.watch_automations??[]).filter(t=>"on"!==this.hass?.states[t]?.state);return W`${this.config?.controller_entity&&"active"!==i?.state?Vt({tone:"warning",title:i?"monitor"===i.state?"Monitor only":"Controller blocked":"Controller unavailable",message:i?"monitor"===i.state?"The integration is observing without controlling the pump. Complete the ownership review before enabling it.":a||"Check the integration diagnostics before enabling control.":"Integration controls are unavailable; legacy helpers are not used as a fallback."}):G}
    ${Re(this.hass)?G:Vt({tone:"warning",title:"Home Assistant is disconnected",message:"Readings may be out of date, and controls are paused."})}
    ${this.roleId("alarm")&&void 0===e?Vt({tone:"warning",title:"Alarm status unavailable",message:"Check the pump display. Missing telemetry is not an all-clear."}):G}
    ${void 0!==e&&0!==e?Vt({tone:"error",title:181===e?"Periodic hot-water boost failed":`NIBE alarm ${e}`,message:181===e?"Alarm 181. A successful hygiene cycle has not been confirmed. Check the pump and the cause of the failure.":"Check the pump display and investigate the cause. This card will not reset the alarm."}):G}
    ${"off"===this.entity("periodic_enabled")?.state?Vt({tone:"warning",title:"Periodic hot-water boost is disabled",message:"Review the hygiene schedule on the pump."}):G}
    ${!this.config?.controller_entity&&this.roleId("autopilot")&&"on"!==this.entity("autopilot")?.state?Vt({tone:"warning",title:"Autopilot is not active",message:"Check the controller in Home Assistant settings."}):G}
    ${o.length?Vt({tone:"warning",title:"Controller needs attention",message:`${o.map(t=>String(this.hass?.states[t]?.attributes.friendly_name??t)).join(", ")}: off or unavailable. Autopilot master alone does not prove the controllers are running.`}):G}`}work(){const t=Ie(this.entity("priority"));return!Re(this.hass)||(e=t.tone,i=this.entity("frequency"),"idle"===e||Oe(i)&&0===Ue(i.state))?void 0:t.tone;var e,i}header(){const t=Ie(this.entity("priority")),e=this.work();return W`<header class="family-header">
      <span
        class="family-brand ${e?"on":""}"
        style=${e?`--family-brand-fill:${je[e]}`:G}
        ><ha-icon aria-hidden="true" icon="mdi:heat-pump-outline"></ha-icon
      ></span>
      <div class="family-identity">
        <div class="family-title-row">
          <h1 class="family-title">${this.config?.title??"Heat pump"}</h1>
          ${Gt({label:t.label,tone:"idle"!==t.tone&&Re(this.hass)?"accent":"neutral",className:`state ${t.tone}`})}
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
        @click=${t=>this.show("settings",t.currentTarget)}
      >
        <ha-icon aria-hidden="true" icon=${gt.settings}></ha-icon>
      </button>
    </header>`}metric(t){const{role:e,label:i,page:a}=t,o=!!this.roleId(e),r=this.reading(e),n=o&&!!r.missing,s=t.on&&!n,l=`${i}: ${Le(r)}${t.on?", heating now":""}`;return W`<div class="family-tile-wrap" data-metric=${e}>
      ${ae(ee(te.active,"static",s))}
      ${function(t){const e=!1===t.available,i=W`${me({name:t.label,shortName:t.shortLabel,icon:t.icon,disc:t.disc,value:t.value??"",unit:t.unit,state:t.note,status:t.tone,on:t.on,tone:t.activeTone,unavailable:e})}${!t.status||e||t.ariaLabel?G:W`<span class="family-visually-hidden">${t.status}</span>`}`,a=`family-device-face ${t.on&&!e?"on":""} ${t.className||""}`.replace(/\s+/g," ").trim();return t.onClick?W`<button
        type="button"
        class=${a}
        title=${It(t.status)}
        aria-label=${It(t.ariaLabel)}
        aria-haspopup=${It(t.hasPopup)}
        @click=${t.onClick}
      >${i}</button>`:W`<div class=${a} title=${It(t.status)}>${i}</div>`}({label:i,shortLabel:t.shortLabel,icon:t.icon,value:o?r.value:void 0,unit:r.unit,available:!n,note:o?void 0:re,on:s,activeTone:"active",ariaLabel:a&&`${l}. Open details`,hasPopup:a&&"dialog",onClick:a&&(t=>this.show(a,t.currentTarget))})}
    </div>`}home(){const t=this.work(),e=this.entity("indoor"),i=Oe(e)?Ue(e.state):void 0,a=void 0===i,o="heat"===t&&!a,r=a?"unavailable":o?"on":"";return W`<div class="family-tile-wrap">
        ${ae(ee(te.heat,"static",o))}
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
            ${n={label:"Inside",value:a?void 0:de(this.hass,i,{digits:1}),unit:String(e?.attributes.unit_of_measurement??"")},W`<span class=${`family-main-reading ${n.className||""}`.trim()}
    >${n.label?W`<span class="family-main-label">${n.label}</span>`:G}${void 0===n.value?W`<strong class="family-main-value family-unavailable">${n.missing||oe}</strong>`:W`<strong class="family-main-value"
          >${n.value}${n.unit?W`<small>${n.unit}</small>`:G}</strong
        >`}</span
  >`}
            ${this.config?.read_only?Gt({label:"Read only"}):G}
          </div>
          ${this.roleId("target")?Kt({label:"Comfort target",secondary:"Autopilot reference",control:this.stepper("target")}):G}
        </section>
      </div>
      <div class="family-tile-grid">
        ${this.metric({role:"hot_water",label:"Hot water",icon:"mdi:water-thermometer",page:"water",on:"water"===t})}
        ${this.roleId("outdoor")?this.metric({role:"outdoor",label:"Outside",icon:"mdi:thermometer"}):G}
        ${this.metric({role:"circuit_power",label:"Electrical input",shortLabel:"Power",icon:"mdi:flash-outline",page:"details"})}
      </div>`;var n}roomCard(t){const e=this.hass?.states[t.entity],i=Oe(e),a=i&&"heating"===e.attributes.hvac_action,o=a&&Re(this.hass),r=i?Ue(e.attributes.current_temperature):void 0,n=i?Ue(e.attributes.temperature):void 0,s=t.name??String(e?.attributes.friendly_name??t.entity),l=i?a?"Heat requested":"off"===e.state?"Off":"idle"===e.attributes.hvac_action?"Satisfied":xe(e.attributes.hvac_action)||"State unknown":void 0;return W`<div class="family-tile-wrap" data-room=${t.entity}>
      ${ae(ee(te.heat,"static",o))}
      <div class="family-surface family-group ${o?"on":""}">
        ${Kt({label:s,icon:i?String(e.attributes.icon??"mdi:thermostat"):"mdi:alert-circle-outline",tone:i?"neutral":"error",on:o,activeTone:"heat",secondary:void 0===r?W`${oe}${l?W`<br />${l}`:G}`:W`<span class="room-temp"
                    >${de(this.hass,r,{digits:1})}<span class="room-unit">°</span></span
                  ><span class="room-state">${l}</span>`,control:Zt({label:`${s} target`,value:this.setpoint(n),disabled:!this.canWrite(t.entity)||"off"===e?.state,canDecrease:void 0!==Me(e,-1,!0),canIncrease:void 0!==Me(e,1,!0),pending:this.pending?.id===t.entity,className:void 0===n?"missing":"",onStep:e=>this.adjustRoom(t,e)})})}
      </div>
    </div>`}roomsPage(){return this.rooms.length?W`${this.rooms.map(t=>this.roomCard(t))}
      <p class="family-hint">
        Each room keeps its own target. A heat request indicates relay demand,
        not confirmed valve position or water flow.
      </p>`:Vt({message:"Choose your room thermostats in the card editor to show them here. An explicitly selected controller supplies its configured rooms; nothing is controlled without a user action."})}fact(t){const e=this.roleId(t);if(!e)return G;const i=ke[t][0],a=this.reading(t),o=/^(sensor|binary_sensor)\./.test(e)&&!!this.entity(t);return Wt({label:i,...a,onClick:o?()=>this.moreInfo(e):void 0,ariaLabel:`${i}: ${Le(a)}. Open history`})}facts(t,e){return e.some(t=>this.roleId(t))?W`<h3>${t}</h3>
      <div class="family-facts">${e.map(t=>this.fact(t))}</div>`:G}group(t,e){const i=this.facts(t,e);return i===G?G:W`<section class="family-surface family-group">${i}</section>`}section(t,e,i){const a=this.expanded.includes(t);return o={label:t,icon:e,expanded:a,onToggle:()=>{this.expanded=a?this.expanded.filter(e=>e!==t):[...this.expanded,t]},content:a?W`<div class="family-group">${i()}</div>`:G},W`<section
    class=${`family-disclosure ${!1===o.surface?"":"family-surface"} ${o.className||""}`.replace(/\s+/g," ").trim()}
  >
    <button
      class="family-row family-disclosure-toggle"
      type="button"
      aria-expanded=${String(o.expanded)}
      @click=${o.onToggle}
    >
      ${jt(o)}${Bt(o.label,o.secondary)}${o.summary?W`<span class="family-row-trailing">${o.summary}</span>`:G}<ha-icon
        class="family-row-next"
        .icon=${o.expanded?"mdi:chevron-up":"mdi:chevron-down"}
        aria-hidden="true"
      ></ha-icon></button
    >${o.expanded?W`<div class="family-disclosure-content">${o.content}</div>`:G}
  </section>`;var o}waterPage(){return W`${this.group("Cylinder",["hot_water","tank_top"])}
      ${t={label:"View history",icon:gt.history,onClick:()=>this.show("history")},W`<button
    type="button"
    class="family-row family-navigation-row ${!1===t.surface?"":"family-surface"} ${t.className||""}"
    data-nav=${It(t.id)}
    aria-label=${It(t.ariaLabel)}
    aria-haspopup=${It(void 0)}
    ?disabled=${!!t.disabled}
    @click=${t.onClick}
  >
    ${jt(t)}${Bt(t.label,t.secondary)}${t.trailing?W`<span class="family-row-trailing">${t.trailing}</span>`:G}<ha-icon class="family-row-next" .icon=${gt.next} aria-hidden="true"></ha-icon>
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
      </p>`;var t}detailsPage(){const t=this.config?.watch_automations??[];return W`${this.group("Electrical input",["circuit_power","compressor_power","heater_power","heater_permission","allowance","mains_fresh"])}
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
            ${t.length?W`<h3>Controller automations</h3>
                  <div class="family-facts">
                    ${t.map(t=>Wt({label:String(this.hass?.states[t]?.attributes.friendly_name??t),...qe(this.hass,t)}))}
                  </div>`:G}`)}`}settingsPage(){const t=!!this.roleId("heater_cap")||!!this.roleId("bias");return W`${t?W`<section
            class="family-surface family-group"
            aria-label="Comfort settings"
          >
            ${this.roleId("heater_cap")?Kt({label:"Heater allowance",icon:"mdi:radiator",secondary:"User cap",control:this.stepper("heater_cap",String(this.entity("heater_cap")?.attributes.unit_of_measurement??"kW"))}):G}
            ${this.roleId("bias")?Kt({label:"Heating trim",icon:"mdi:tune-variant",secondary:"Manual bias",control:this.stepper("bias")}):G}
          </section>`:Vt({message:"Comfort controls are not configured for this card."})}
      ${t?W`<p class="family-hint">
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
      </p>`}historyGroups(){return[["Temperatures",["indoor","hot_water","tank_top"]],["Electrical input",["circuit_power","compressor_power","heater_power"]],["Compressor",["frequency"]]].flatMap(([t,e])=>{const i=e.map(t=>({entity:this.roleId(t),name:ke[t][0]})).filter(t=>t.entity&&this.hass?.states[t.entity]);return i.length?[[t,i]]:[]})}async loadHistory(){if(!this.config||!this.hass||!this.isConnected)return;this.historyLoading=!0;const t=this.generation;try{if(!window.loadCardHelpers)throw new Error("Home Assistant history cards are not available in this preview. Open this card in a dashboard to view recorded history.");const e=await window.loadCardHelpers();if(t!==this.generation||!this.isConnected)return;this.histories=this.historyGroups().map(([t,i])=>{const a=e.createCardElement({type:"history-graph",title:t,hours_to_show:this.config.history_hours??24,entities:i});return a.hass=this.hass,a}),this.histories.length||(this.historyEmpty=!0)}catch(e){t===this.generation&&(this.historyError=e instanceof Error?e.message:"History could not be loaded.")}finally{t===this.generation&&(this.historyLoading=!1,this.requestUpdate())}}historyPage(){const t=this.config?.history_hours??24;return W`${this.histories}
      ${this.historyError?Xt({state:"error",message:this.historyError,onRetry:()=>{this.historyError=""}}):this.historyEmpty?Xt({state:"empty",message:"No configured history entities are available."}):this.histories.length?G:Xt({state:"loading",message:"Loading history…"})}
      <p class="family-hint">
        The last ${1===t?"hour":`${t} hours`}, recorded by Home
        Assistant. Gaps mean missing data, not zero. Tap a sensor in Details for
        its full history.
      </p>`}render(){if(!this.config)return G;const t=[["rooms","Rooms","mdi:floor-plan"],["history","History",gt.history],["details","Details",gt.details]];return W`<ha-card
        ><div class="root">
          ${this.header()} ${this.notices()}
          <main class="panel" aria-label=${`${this.page} panel`}>
            ${this.home()}
          </main>
          ${this.flow.active?G:this.feedbackMessage()}
          ${e={label:"Heat pump sections",items:t.map(([t,e,i])=>({id:t,label:e,icon:i,onClick:e=>this.show(t,e.currentTarget)}))},W`<nav class="family-navigation family-tile-grid" aria-label=${e.label}>
    ${e.items.map(ue)}
  </nav>`}
        </div></ha-card
      >
      ${this.dialog()}`;var e}};Be.styles=[ft,_e],t([mt({attribute:!1})],Be.prototype,"hass",void 0),t([ut()],Be.prototype,"config",void 0),t([ut()],Be.prototype,"page",void 0),t([ut()],Be.prototype,"expanded",void 0),t([ut()],Be.prototype,"feedback",void 0),t([ut()],Be.prototype,"failed",void 0),t([ut()],Be.prototype,"pending",void 0),t([ut()],Be.prototype,"histories",void 0),t([ut()],Be.prototype,"historyError",void 0),t([ut()],Be.prototype,"historyEmpty",void 0),Be=t([dt("nibe-dashboard")],Be),window.customCards=window.customCards??[],window.customCards.some(t=>"nibe-dashboard"===t.type)||window.customCards.push({type:"nibe-dashboard",name:"NIBE Dashboard",description:"Heat-pump comfort, hot water and clear diagnostics. Space Hub design, automation-owned controls.",preview:!0});let We=class extends lt{setConfig(t){this.config={...t,entities:{...t.entities},rooms:t.rooms?.map(t=>({...t})),watch_automations:[...t.watch_automations??[]]}}updated(){const t=this.renderRoot.querySelector("select[data-controller]");t&&(t.value=this.config?.controller_entity??"");const e=this.renderRoot.querySelector('select[aria-label="Control access"]');e&&(e.value=String(!!this.config?.read_only));for(const t of this.renderRoot.querySelectorAll("select[data-role]"))t.value=Pe(this.config,t.dataset.role,this.hass)??"";for(const t of this.renderRoot.querySelectorAll("select[data-room-index]"))t.value=He(this.config,this.hass)[Number(t.dataset.roomIndex)].entity}change(t){this.config&&(this.config={...this.config,...t},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:!0,composed:!0})))}options(t,e,i){const a=!!this.config?.controller_entity&&!!i&&Ae.has(i),o=a?Pe({...this.config,entities:{}},i,this.hass):void 0,r=Object.keys(this.hass?.states??{}).filter(e=>e.startsWith(`${t}.`)&&(!a||e===o));return e&&!r.includes(e)&&r.push(e),r.sort().map(t=>{const i=this.hass?.states[t],a=i?.attributes.friendly_name?`${i.attributes.friendly_name} (${t})`:`${t}${i?"":" (unavailable)"}`;return W`<option value=${t} ?selected=${e===t}>${a}</option>`})}field(t){if(!this.config)return G;const e=Pe(this.config,t,this.hass);return W`<label>${ke[t][0]}<select data-role=${t} aria-label=${ke[t][0]} @change=${e=>this.change({entities:{...this.config.entities,[t]:e.target.value||null}})}><option value="" ?selected=${!e}>Not configured</option>${ze(t,!!this.config.controller_entity).map(i=>this.options(i,e,t))}</select></label>`}render(){if(!this.config)return G;const t=He(this.config,this.hass),e=this.config.watch_automations??[],i=[...new Set([...Object.keys(this.hass?.states??{}).filter(t=>t.startsWith("automation.")),...e])].sort();return W`<p>One card for daily comfort and on-demand diagnostics. Default entity IDs match the NibeGW F-series integration and the optional NIBE autopilot helpers. Map renamed entities below; no setup action changes the heat pump.</p>
      <label>NIBE Autopilot integration<select data-controller aria-label="NIBE Autopilot integration" @change=${t=>this.change({controller_entity:t.target.value||void 0,entities:{},rooms:void 0,watch_automations:[]})}><option value="">Legacy YAML helpers</option>${[...new Set([...Object.keys(this.hass?.states??{}).filter(t=>t.startsWith("sensor.")&&!0===this.hass?.states[t]?.attributes.nibe_autopilot),...this.config.controller_entity?[this.config.controller_entity]:[]])].map(t=>W`<option value=${t}>${String(this.hass?.states[t]?.attributes.friendly_name??t)}</option>`)}</select></label><p>Selecting a controller resets this card's mappings and uses its configured comfort entities and rooms. It does not enable the controller or change the pump.</p>
      <div class="row"><label>Title<input .value=${this.config.title??""} placeholder="Heat pump" @change=${t=>this.change({title:t.target.value||void 0})}></label><label>Subtitle<input .value=${this.config.subtitle??""} placeholder="NIBE / room-aware comfort" @change=${t=>this.change({subtitle:t.target.value||void 0})}></label></div>
      <label>Control access<select aria-label="Control access" @change=${t=>this.change({read_only:"true"===t.target.value})}><option value="false" ?selected=${!this.config.read_only}>Allow comfort and room-target controls</option><option value="true" ?selected=${!!this.config.read_only}>Read only</option></select></label>
      <details open><summary>Daily controls &amp; readings</summary>${["indoor","outdoor","target","autopilot","heater_cap","bias","circuit_power","hot_water","priority","alarm"].map(t=>this.field(t))}<p>Controls accept legacy helpers or verified comfort entities from the selected NIBE Autopilot integration. Controller-owned pump registers are always read-only.</p></details>
      <details><summary>Room thermostats (${t.length})</summary><p>Explicitly select your underfloor thermostats. Each uses its own target. Adjustments require the entity to expose min_temp, max_temp, target_temp_step and the target-temperature feature.</p>
        ${t.map((e,i)=>W`<div class="room"><header><strong>Room ${i+1}</strong><button aria-label=${`Remove room ${i+1}`} @click=${()=>this.change({rooms:t.filter((t,e)=>e!==i)})}>Remove</button></header><label>Thermostat<select data-room-index=${i} aria-label=${`Room ${i+1} thermostat`} @change=${e=>{const a=e.target.value;t.some((t,e)=>e!==i&&t.entity===a)?this.requestUpdate():this.change({rooms:t.map((t,e)=>e===i?{...t,entity:a}:t)})}}>${this.options("climate",e.entity)}</select></label><label>Display name<input aria-label=${`Room ${i+1} name`} .value=${e.name??""} placeholder="Use entity name" @change=${e=>this.change({rooms:t.map((t,a)=>a===i?{...t,name:e.target.value||void 0}:t)})}></label></div>`)}
        <label>Add a room<select aria-label="Add a room" .value=${""} @change=${e=>{const i=e.target;i.value&&!t.some(t=>t.entity===i.value)&&this.change({rooms:[...t,{entity:i.value}]}),i.value=""}}><option value="">Choose thermostat</option>${Object.keys(this.hass?.states??{}).filter(e=>e.startsWith("climate.")&&!t.some(t=>t.entity===e)).sort().map(t=>W`<option value=${t}>${String(this.hass.states[t].attributes.friendly_name??t)}</option>`)}</select></label>
      </details>
      <details><summary>Hot water &amp; pump diagnostics</summary>${Object.keys(ke).filter(t=>!["indoor","outdoor","target","autopilot","heater_cap","bias","circuit_power","hot_water","priority","alarm"].includes(t)).map(t=>this.field(t))}</details>
      <details><summary>Controller health &amp; history</summary><p>Watch the controller automations to warn if any are off or unavailable. This does not enable, disable or create automations.</p>${i.map(t=>W`<label class="watch"><input type="checkbox" aria-label=${`Watch ${t}`} .checked=${e.includes(t)} @change=${i=>this.change({watch_automations:i.target.checked?[...e,t]:e.filter(e=>e!==t)})}>${String(this.hass?.states[t]?.attributes.friendly_name??t)}</label>`)}<label>History hours (1-168)<input type="number" min="1" max="168" step="1" .value=${String(this.config.history_hours??24)} @change=${t=>{const e=Number(t.target.value);Number.isInteger(e)&&e>=1&&e<=168&&this.change({history_hours:e})}}></label></details>`}};We.styles=s`
    :host{display:block;color:var(--primary-text-color);font-family:inherit}*{box-sizing:border-box}label{display:grid;gap:6px;font-size:13px;margin:12px 0}input,select,button{font:inherit;color:inherit;min-height:44px;border:1px solid var(--divider-color,#888);border-radius:10px;padding:10px;background:var(--card-background-color,#fff);max-width:100%;width:100%}input,select{font-size:16px}input:focus-visible,select:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}.row{display:grid;grid-template-columns:1fr 1fr;gap:12px}.room{border:1px solid var(--divider-color,#aaa);border-radius:12px;padding:12px;margin:12px 0}.room header{display:flex;justify-content:space-between;align-items:center;gap:8px}.room header button{font-size:12px;width:auto}h3{font-size:15px;margin:20px 0 8px}p{color:var(--secondary-text-color);font-size:12px;line-height:1.6}summary{cursor:pointer;min-height:44px;padding:14px 0;font-weight:600;font-size:14px}.watch{display:flex;align-items:center;gap:10px}.watch input{min-height:24px;width:24px}@media(max-width:420px){.row{grid-template-columns:1fr}}
  `,t([mt({attribute:!1})],We.prototype,"hass",void 0),t([ut()],We.prototype,"config",void 0),We=t([dt("nibe-dashboard-editor")],We);var Fe=Object.freeze({__proto__:null,get NibeDashboardEditor(){return We}});export{Be as NibeDashboard};
