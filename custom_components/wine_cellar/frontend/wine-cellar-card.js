function e(e,t,i,n){var a,s=arguments.length,o=s<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(e,t,i,n);else for(var r=e.length-1;r>=0;r--)(a=e[r])&&(o=(s<3?a(o):s>3?a(t,i,o):a(t,i))||o);return s>3&&o&&Object.defineProperty(t,i,o),o}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n=Symbol(),a=new WeakMap;let s=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=a.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&a.set(t,e))}return e}toString(){return this.cssText}};const o=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,n)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[n+1],e[0]);return new s(i,e,n)},r=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new s("string"==typeof e?e:e+"",void 0,n))(t)})(e):e,{is:l,defineProperty:d,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,g=globalThis,v=g.trustedTypes,b=v?v.emptyScript:"",m=g.reactiveElementPolyfillSupport,_=(e,t)=>e,f={toAttribute(e,t){switch(t){case Boolean:e=e?b:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},w=(e,t)=>!l(e,t),y={attribute:!0,type:String,converter:f,reflect:!1,useDefault:!1,hasChanged:w};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let k=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=y){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(e,i,t);void 0!==n&&d(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){const{get:n,set:a}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:n,set(t){const s=n?.call(this);a?.call(this,t),this.requestUpdate(e,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??y}static _$Ei(){if(this.hasOwnProperty(_("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_("properties"))){const e=this.properties,t=[...h(e),...p(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(r(e))}else void 0!==e&&t.push(r(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,n)=>{if(i)e.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of n){const n=document.createElement("style"),a=t.litNonce;void 0!==a&&n.setAttribute("nonce",a),n.textContent=i.cssText,e.appendChild(n)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(void 0!==n&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:f).toAttribute(t,i.type);this._$Em=e,null==a?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(e,t){const i=this.constructor,n=i._$Eh.get(e);if(void 0!==n&&this._$Em!==n){const e=i.getPropertyOptions(n),a="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:f;this._$Em=n;const s=a.fromAttribute(t,e.type);this[n]=s??this._$Ej?.get(n)??s,this._$Em=null}}requestUpdate(e,t,i,n=!1,a){if(void 0!==e){const s=this.constructor;if(!1===n&&(a=this[e]),i??=s.getPropertyOptions(e),!((i.hasChanged??w)(a,t)||i.useDefault&&i.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:a},s){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),!0!==a||void 0!==s)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===n&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,n=this[t];!0!==e||this._$AL.has(t)||void 0===n||this.C(t,void 0,i,n)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};k.elementStyles=[],k.shadowRootOptions={mode:"open"},k[_("elementProperties")]=new Map,k[_("finalized")]=new Map,m?.({ReactiveElement:k}),(g.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const x=globalThis,$=e=>e,S=x.trustedTypes,z=S?S.createPolicy("lit-html",{createHTML:e=>e}):void 0,C="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,F="?"+P,B=`<${F}>`,D=document,T=()=>D.createComment(""),A=e=>null===e||"object"!=typeof e&&"function"!=typeof e,L=Array.isArray,R="[ \t\n\f\r]",W=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,V=/-->/g,I=/>/g,E=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,M=/"/g,N=/^(?:script|style|textarea|title)$/i,O=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),H=Symbol.for("lit-noChange"),U=Symbol.for("lit-nothing"),q=new WeakMap,G=D.createTreeWalker(D,129);function K(e,t){if(!L(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==z?z.createHTML(t):t}let Z=class e{constructor({strings:t,_$litType$:i},n){let a;this.parts=[];let s=0,o=0;const r=t.length-1,l=this.parts,[d,c]=((e,t)=>{const i=e.length-1,n=[];let a,s=2===t?"<svg>":3===t?"<math>":"",o=W;for(let t=0;t<i;t++){const i=e[t];let r,l,d=-1,c=0;for(;c<i.length&&(o.lastIndex=c,l=o.exec(i),null!==l);)c=o.lastIndex,o===W?"!--"===l[1]?o=V:void 0!==l[1]?o=I:void 0!==l[2]?(N.test(l[2])&&(a=RegExp("</"+l[2],"g")),o=E):void 0!==l[3]&&(o=E):o===E?">"===l[0]?(o=a??W,d=-1):void 0===l[1]?d=-2:(d=o.lastIndex-l[2].length,r=l[1],o=void 0===l[3]?E:'"'===l[3]?M:j):o===M||o===j?o=E:o===V||o===I?o=W:(o=E,a=void 0);const h=o===E&&e[t+1].startsWith("/>")?" ":"";s+=o===W?i+B:d>=0?(n.push(r),i.slice(0,d)+C+i.slice(d)+P+h):i+P+(-2===d?t:h)}return[K(e,s+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),n]})(t,i);if(this.el=e.createElement(d,n),G.currentNode=this.el.content,2===i||3===i){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(a=G.nextNode())&&l.length<r;){if(1===a.nodeType){if(a.hasAttributes())for(const e of a.getAttributeNames())if(e.endsWith(C)){const t=c[o++],i=a.getAttribute(e).split(P),n=/([.?@])?(.*)/.exec(t);l.push({type:1,index:s,name:n[2],strings:i,ctor:"."===n[1]?ee:"?"===n[1]?te:"@"===n[1]?ie:X}),a.removeAttribute(e)}else e.startsWith(P)&&(l.push({type:6,index:s}),a.removeAttribute(e));if(N.test(a.tagName)){const e=a.textContent.split(P),t=e.length-1;if(t>0){a.textContent=S?S.emptyScript:"";for(let i=0;i<t;i++)a.append(e[i],T()),G.nextNode(),l.push({type:2,index:++s});a.append(e[t],T())}}}else if(8===a.nodeType)if(a.data===F)l.push({type:2,index:s});else{let e=-1;for(;-1!==(e=a.data.indexOf(P,e+1));)l.push({type:7,index:s}),e+=P.length-1}s++}}static createElement(e,t){const i=D.createElement("template");return i.innerHTML=e,i}};function Q(e,t,i=e,n){if(t===H)return t;let a=void 0!==n?i._$Co?.[n]:i._$Cl;const s=A(t)?void 0:t._$litDirective$;return a?.constructor!==s&&(a?._$AO?.(!1),void 0===s?a=void 0:(a=new s(e),a._$AT(e,i,n)),void 0!==n?(i._$Co??=[])[n]=a:i._$Cl=a),void 0!==a&&(t=Q(e,a._$AS(e,t.values),a,n)),t}class J{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??D).importNode(t,!0);G.currentNode=n;let a=G.nextNode(),s=0,o=0,r=i[0];for(;void 0!==r;){if(s===r.index){let t;2===r.type?t=new Y(a,a.nextSibling,this,e):1===r.type?t=new r.ctor(a,r.name,r.strings,this,e):6===r.type&&(t=new ne(a,this,e)),this._$AV.push(t),r=i[++o]}s!==r?.index&&(a=G.nextNode(),s++)}return G.currentNode=D,n}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}let Y=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,n){this.type=2,this._$AH=U,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),A(e)?e===U||null==e||""===e?(this._$AH!==U&&this._$AR(),this._$AH=U):e!==this._$AH&&e!==H&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>L(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==U&&A(this._$AH)?this._$AA.nextSibling.data=e:this.T(D.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,n="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Z.createElement(K(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(t);else{const e=new J(n,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=q.get(e.strings);return void 0===t&&q.set(e.strings,t=new Z(e)),t}k(t){L(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let n,a=0;for(const s of t)a===i.length?i.push(n=new e(this.O(T()),this.O(T()),this,this.options)):n=i[a],n._$AI(s),a++;a<i.length&&(this._$AR(n&&n._$AB.nextSibling,a),i.length=a)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=$(e).nextSibling;$(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}};class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,a){this.type=1,this._$AH=U,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=U}_$AI(e,t=this,i,n){const a=this.strings;let s=!1;if(void 0===a)e=Q(this,e,t,0),s=!A(e)||e!==this._$AH&&e!==H,s&&(this._$AH=e);else{const n=e;let o,r;for(e=a[0],o=0;o<a.length-1;o++)r=Q(this,n[i+o],t,o),r===H&&(r=this._$AH[o]),s||=!A(r)||r!==this._$AH[o],r===U?e=U:e!==U&&(e+=(r??"")+a[o+1]),this._$AH[o]=r}s&&!n&&this.j(e)}j(e){e===U?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ee extends X{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===U?void 0:e}}class te extends X{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==U)}}class ie extends X{constructor(e,t,i,n,a){super(e,t,i,n,a),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??U)===H)return;const i=this._$AH,n=e===U&&i!==U||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,a=e!==U&&(i===U||n);n&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ne{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}}const ae=x.litHtmlPolyfillSupport;ae?.(Z,Y),(x.litHtmlVersions??=[]).push("3.3.2");const se=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let oe=class extends k{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const n=i?.renderBefore??t;let a=n._$litPart$;if(void 0===a){const e=i?.renderBefore??null;n._$litPart$=a=new Y(t.insertBefore(T(),e),e,void 0,i??{})}return a._$AI(e),a})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return H}};oe._$litElement$=!0,oe.finalized=!0,se.litElementHydrateSupport?.({LitElement:oe});const re=se.litElementPolyfillSupport;re?.({LitElement:oe}),(se.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const le=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},de={attribute:!0,type:String,converter:f,reflect:!1,hasChanged:w},ce=(e=de,t,i)=>{const{kind:n,metadata:a}=i;let s=globalThis.litPropertyMetadata.get(a);if(void 0===s&&globalThis.litPropertyMetadata.set(a,s=new Map),"setter"===n&&((e=Object.create(e)).wrapped=!0),s.set(i.name,e),"accessor"===n){const{name:n}=i;return{set(i){const a=t.get.call(this);t.set.call(this,i),this.requestUpdate(n,a,e,!0,i)},init(t){return void 0!==t&&this.C(n,void 0,e,t),t}}}if("setter"===n){const{name:n}=i;return function(i){const a=this[n];t.call(this,i),this.requestUpdate(n,a,e,!0,i)}}throw Error("Unsupported decorator location: "+n)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function he(e){return(t,i)=>"object"==typeof i?ce(e,t,i):((e,t,i)=>{const n=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),n?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function pe(e){return he({...e,state:!0,attribute:!1})}const ue=O`<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
  <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
</svg>`;function ge(e,t){return O`
    <div class="dialog-close-bar">
      <button class="dialog-close" title=${t} aria-label=${t} @click=${e}>
        ${ue}
      </button>
    </div>
  `}const ve=o`
  :host {
    --wc-primary: #722f37;
    --wc-primary-light: #9a4a54;
    --wc-primary-text: #c48b91;
    /* Pop-ups, side panels and fields used to paint --ha-card-background,
       which a frosted/"liquid glass" theme makes nearly transparent — the
       card behind it is blurred by the theme, a pop-up floating over the
       whole page is not, so its text sat on whatever was underneath.
       They now use our own glass surface: translucent enough to look like
       glass, opaque enough to read on any wallpaper, and blurred by us.
       The --wc-glass-* values are set once on the card host (light or dark,
       from the theme's text colour) and inherited by every dialog, so they
       must not be declared here, where each component would reset them. */
    --wc-bg: var(--wc-glass-surface, rgba(250, 248, 247, 0.84));
    --wc-surface: var(--wc-glass-surface, rgba(250, 248, 247, 0.84));
    --wc-field-bg: var(--wc-glass-field, rgba(255, 255, 255, 0.6));
    --wc-text: var(--primary-text-color, #212121);
    --wc-text-secondary: var(--secondary-text-color, #727272);
    --wc-border: var(--wc-glass-line, rgba(0, 0, 0, 0.1));
    --wc-shadow: var(--ha-card-box-shadow, 0 2px 6px rgba(0, 0, 0, 0.1));
    --wc-hover: rgba(128, 128, 128, 0.14);
    --wc-blur: blur(28px) saturate(170%);
    --wc-edge: var(--wc-glass-edge, rgba(255, 255, 255, 0.7));
    --wc-sheen: var(--wc-glass-sheen, inset 0 1px 0 rgba(255, 255, 255, 0.75));
    --wc-primary-grad: linear-gradient(160deg, #9a4450 0%, #722f37 55%, #5a222a 100%);
    font-family: var(--paper-font-body1_-_font-family, "Roboto", sans-serif);
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 16px 0;
    font-size: 1.2em;
    font-weight: 500;
    color: var(--wc-text);
  }

  .card-content {
    padding: 16px;
  }

  .stats-bar {
    display: flex;
    gap: 16px;
    padding: 8px 16px;
    font-size: 0.85em;
    color: var(--wc-text-secondary);
  }

  .stats-bar .stat {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .stats-bar .stat-value {
    font-weight: 600;
    color: var(--wc-text);
  }

  .tab-bar {
    display: flex;
    gap: 4px;
    padding: 8px 16px;
    overflow-x: auto;
  }

  .tab {
    padding: 6px 16px;
    border-radius: 20px;
    border: 1px solid var(--wc-border);
    background: var(--wc-field-bg);
    box-shadow: var(--wc-sheen);
    color: var(--wc-text-secondary);
    cursor: pointer;
    white-space: nowrap;
    font-size: 0.85em;
    font-weight: 500;
    transition: background 0.2s, color 0.2s, box-shadow 0.2s, transform 0.15s;
  }

  .tab:hover {
    background: var(--wc-hover);
    color: var(--wc-text);
  }

  .tab:active {
    transform: scale(0.97);
  }

  .tab.active {
    background: var(--wc-primary-grad);
    color: #fff;
    border-color: transparent;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 3px 10px rgba(114, 47, 55, 0.35);
  }

  /* Manage Racks and Settings look like the other tabs; they're only
     pushed to the right end of the bar. Settings sits right after Manage
     Racks with the bar's normal gap — no margin-left: auto of its own, or
     it would claim the remaining space and drift away from it. */
  .manage-racks-btn {
    margin-left: auto;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    font-size: 0.9em;
    font-weight: 500;
    transition: background 0.2s, box-shadow 0.2s, transform 0.15s, filter 0.2s;
  }

  .btn:active:not(:disabled) {
    transform: scale(0.97);
  }

  .btn:disabled {
    opacity: 0.55;
    cursor: default;
  }

  /* No longer "background: var(--wc-primary)": many buttons override just
     their colour inline (style="background:#e65100"), and that still wins
     over the gradient, as it did over the flat fill. */
  .btn-primary {
    background: var(--wc-primary-grad);
    color: #fff;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 4px 14px rgba(114, 47, 55, 0.3);
  }

  .btn-primary:hover:not(:disabled) {
    filter: brightness(1.1);
  }

  .btn-outline {
    background: var(--wc-field-bg);
    color: var(--wc-text);
    border: 1px solid var(--wc-border);
    box-shadow: var(--wc-sheen);
  }

  .btn-outline:hover:not(:disabled) {
    background: var(--wc-hover);
  }

  .btn-icon {
    background: transparent;
    border: none;
    color: var(--wc-text-secondary);
    cursor: pointer;
    padding: 8px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .btn-icon:hover {
    background: var(--wc-hover);
  }

  .dialog-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(10, 6, 8, 0.38);
    -webkit-backdrop-filter: blur(6px);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999;
    animation: fadeIn 0.2s ease;
  }

  .dialog {
    background: var(--wc-bg);
    -webkit-backdrop-filter: var(--wc-blur);
    backdrop-filter: var(--wc-blur);
    border: 1px solid var(--wc-edge);
    border-radius: 22px;
    box-shadow: var(--wc-sheen), 0 24px 60px rgba(0, 0, 0, 0.3);
    color: var(--wc-text);
    max-width: 500px;
    width: 90%;
    max-height: 85vh;
    overflow-y: auto;
    animation: slideUp 0.3s ease;
    /* user-select is inherited, so it crosses the Shadow DOM boundary from
       whatever wraps this card (e.g. Home Assistant's dashboard drag-reorder
       chrome) — re-declare it explicitly so dialog text stays selectable
       regardless of what the host page sets. */
    user-select: text;
    -webkit-user-select: text;
    -webkit-touch-callout: default;
  }

  .dialog-close-bar {
    position: sticky;
    top: 0;
    height: 0;
    /* Under the in-dialog confirm overlays (z-index 10), which have their
       own Cancel, so the ✕ can't close the whole dialog out from under one. */
    z-index: 5;
    display: flex;
    justify-content: flex-end;
    pointer-events: none;
  }

  .dialog-close,
  .depth-panel-close {
    pointer-events: auto;
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    border: 1px solid var(--wc-border);
    background: var(--wc-bg);
    -webkit-backdrop-filter: var(--wc-blur);
    backdrop-filter: var(--wc-blur);
    box-shadow: var(--wc-sheen), 0 2px 10px rgba(0, 0, 0, 0.18);
    color: var(--wc-text);
    cursor: pointer;
    line-height: 1;
    transition: background 0.2s, transform 0.15s;
  }

  .dialog-close {
    margin: 12px 12px 0 0;
  }

  .dialog-close:hover,
  .depth-panel-close:hover {
    background: var(--wc-hover);
  }

  .dialog-close:active,
  .depth-panel-close:active {
    transform: scale(0.92);
  }

  .dialog-header {
    padding: 20px 64px 12px 20px;
    font-size: 1.2em;
    font-weight: 500;
    border-bottom: 1px solid var(--wc-border);
  }

  .dialog-body {
    padding: 16px 20px;
  }

  .dialog-footer {
    padding: 12px 20px 20px;
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }

  .form-group {
    margin-bottom: 16px;
  }

  .form-group label {
    display: block;
    font-size: 0.85em;
    font-weight: 500;
    color: var(--wc-text-secondary);
    margin-bottom: 4px;
  }

  /* A field title with a checkbox on the same line (purchase price / gift).
     The checkbox has its own label so tapping the title doesn't toggle it. */
  .form-group .label-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }
  .form-group .label-row label {
    margin-bottom: 0;
  }
  .form-group .label-row label.inline-check {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    text-transform: none;
    letter-spacing: 0;
    white-space: nowrap;
    cursor: pointer;
  }
  .form-group .label-row label.inline-check input[type="checkbox"] {
    width: auto;
    margin: 0;
    padding: 0;
  }

  .form-group input,
  .form-group select,
  .form-group textarea {
    width: 100%;
    padding: 8px 12px;
    border: 1px solid var(--wc-border);
    border-radius: 10px;
    font-size: 0.95em;
    background: var(--wc-field-bg);
    color: var(--wc-text);
    box-sizing: border-box;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .form-group input:focus,
  .form-group select:focus,
  .form-group textarea:focus {
    outline: none;
    border-color: var(--wc-primary-text);
    box-shadow: 0 0 0 3px rgba(154, 74, 84, 0.2);
  }

  /* A <select>'s open list is drawn by the OS from this element's own
     background; a translucent one gives white-on-white options in some
     browsers, so the options get a solid colour of their own. */
  option {
    background: var(--wc-glass-solid, #fff);
    color: var(--wc-text);
  }

  .form-group textarea {
    min-height: 60px;
    resize: vertical;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }

  /* Room for the status bar, the notch and the gesture bar. Home Assistant's
     own variables come first: its Android app sets them, and there env()
     alone can read 0. They are all 0 in a desktop browser. */

  /* Phone: full-screen dialogs, compact forms */
  @media (max-width: 599px) {
    /* The sheet stops below the iPhone's Dynamic Island / notch / status
       bar: Home Assistant draws edge to edge (viewport-fit=cover), so a
       sheet allowed the full 100vh slid under it. The overlay keeps that
       strip clear and the sheet fills at most what's left. */
    .dialog {
      width: 100%;
      max-width: 100%;
      /* Stay below the status bar / notch. In the Companion app the page runs
         edge-to-edge, so a full-height dialog put its top-right close button
         under the clock and battery, where touches never reach it. */
      max-height: calc(100vh - var(--safe-area-inset-top, env(safe-area-inset-top, 0px)));
      border-radius: 20px 20px 0 0;
      border-bottom: none;
      /* One wide child (a long unbroken name, a row of chips) must not make
         the whole sheet scroll sideways; and scrolling the sheet to its end
         must not carry on into the dashboard behind it. */
      overflow-x: hidden;
      overscroll-behavior: contain;
      overflow-wrap: anywhere;
      margin-top: auto;
      box-sizing: border-box;
      padding-bottom: var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));
    }
    .dialog-overlay {
      align-items: flex-end;
      padding-top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
      box-sizing: border-box;
    }
    .dialog-header {
      padding: 16px 64px 10px 16px;
      font-size: 1.1em;
    }
    .dialog-body {
      padding: 12px 16px;
    }
    .dialog-footer {
      padding: 10px 16px 16px;
    }
    .form-row {
      grid-template-columns: 1fr;
      gap: 8px;
    }
    .tab-bar {
      padding: 6px 12px;
      gap: 3px;
    }
    .tab {
      padding: 5px 12px;
      font-size: 0.8em;
    }
    .depth-panel {
      width: 100% !important;
      border-radius: 0 !important;
    }
  }

  /* --- Depth Side Panel --- */
  .depth-panel-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(10, 6, 8, 0.3);
    -webkit-backdrop-filter: blur(4px);
    backdrop-filter: blur(4px);
    z-index: 99;
    animation: fadeIn 0.2s ease;
  }

  /* While dragging a wine out of the panel, let the backdrop pass drag/drop
     events through to the racks behind it instead of swallowing them. */
  .depth-panel-backdrop.drag-through {
    pointer-events: none;
  }

  .depth-panel {
    position: fixed;
    right: 0;
    top: 0;
    bottom: 0;
    width: 300px;
    /* Against the screen's edges at every width, so it always clears them. */
    padding: var(--safe-area-inset-top, env(safe-area-inset-top, 0px))
      var(--safe-area-inset-right, env(safe-area-inset-right, 0px))
      var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)) 0;
    background: var(--wc-bg);
    -webkit-backdrop-filter: var(--wc-blur);
    backdrop-filter: var(--wc-blur);
    border-left: 1px solid var(--wc-edge);
    color: var(--wc-text);
    z-index: 100;
    box-shadow: -8px 0 40px rgba(0, 0, 0, 0.25);
    display: flex;
    flex-direction: column;
    transform: translateX(100%);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    overflow-y: auto;
  }

  .depth-panel.open {
    transform: translateX(0);
  }

  .depth-panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    /* 13px top/right puts the ✕ exactly where the dialogs' one sits. */
    padding: 13px 13px 13px 16px;
    border-bottom: 1px solid var(--wc-border, #e0e0e0);
    flex-shrink: 0;
    /* Pinned, like the dialogs' ✕, so the panel's close never scrolls away. */
    position: sticky;
    top: 0;
    z-index: 4;
    background: var(--wc-bg);
    -webkit-backdrop-filter: var(--wc-blur);
    backdrop-filter: var(--wc-blur);
  }

  .depth-panel-title {
    font-weight: 600;
    font-size: 1em;
    color: var(--wc-text, #333);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .depth-panel-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .depth-panel-sort {
    background: none;
    border: 1px solid var(--wc-border, #ddd);
    border-radius: 12px;
    color: var(--wc-text-secondary, #888);
    cursor: pointer;
    font-size: 0.72em;
    padding: 4px 9px;
    white-space: nowrap;
  }

  .depth-panel-sort:hover:not(:disabled) {
    border-color: var(--wc-primary, #722f37);
    color: var(--wc-primary, #722f37);
  }

  .depth-panel-sort:disabled {
    opacity: 0.5;
    cursor: default;
  }

  .depth-panel-confirm {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin: 0 12px 8px;
    padding: 10px 12px;
    border: 1px solid #c98a00;
    border-radius: 8px;
    background: rgba(201, 138, 0, 0.08);
    font-size: 0.76em;
    color: var(--wc-text-secondary, #888);
    line-height: 1.4;
  }

  .depth-panel-confirm strong {
    color: var(--wc-text, #333);
  }

  .depth-panel-confirm-btns {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 2px;
  }

  .depth-panel-confirm-btns button {
    background: none;
    border: 1px solid var(--wc-border, #ddd);
    border-radius: 8px;
    color: var(--wc-text-secondary, #888);
    cursor: pointer;
    font-size: 1em;
    padding: 5px 12px;
  }

  .depth-panel-confirm-btns button.primary {
    background: var(--wc-primary, #722f37);
    border-color: var(--wc-primary, #722f37);
    color: #fff;
    font-weight: 600;
  }

  .depth-panel-rack {
    font-size: 0.78em;
    font-weight: 500;
    color: var(--wc-text-secondary, #888);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .depth-panel-subtitle {
    font-size: 0.8em;
    font-weight: 400;
    color: var(--wc-text-secondary, #888);
  }

  .depth-panel-slots {
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .depth-slot {
    position: relative;
    border-radius: 10px;
    cursor: pointer;
    transition: background 0.15s, box-shadow 0.15s;
  }

  .depth-slot:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  /* Not among the bottles the search bar's filters keep. */
  .depth-slot.filtered-out {
    opacity: 0.4;
  }

  .depth-slot.drag-over {
    box-shadow: 0 0 0 2px rgba(66, 165, 245, 0.8);
    background: rgba(66, 165, 245, 0.15);
  }

  .depth-slot.highlight {
    box-shadow: 0 0 0 2px rgba(196, 139, 145, 0.9);
    animation: highlightPulse 1.2s ease-in-out 3;
  }

  @keyframes highlightPulse {
    0%, 100% { box-shadow: 0 0 0 2px rgba(196, 139, 145, 0.9); }
    50% { box-shadow: 0 0 0 5px rgba(196, 139, 145, 0.4); }
  }

  .depth-slot-delete {
    position: absolute;
    top: 6px;
    right: 6px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8em;
    line-height: 1;
    color: var(--wc-text-secondary, #888);
    background: rgba(0, 0, 0, 0.06);
    z-index: 3;
  }

  .depth-slot-delete:hover {
    background: #c62828;
    color: #fff;
  }

  .depth-panel-add-box {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 4px;
  }

  .depth-panel-add-box select {
    flex: 1;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--wc-border, #ddd);
    background: var(--wc-field-bg);
    color: var(--wc-text, #333);
    font-size: 0.85em;
  }

  .depth-panel-add-box .depth-panel-grow {
    flex-shrink: 0;
    padding: 8px 14px;
    margin-top: 0;
  }

  .depth-slot-label {
    font-size: 0.7em;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: var(--wc-text-secondary, #888);
    padding: 0 4px 4px;
  }

  .depth-slot-wine {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    background: var(--wc-field-bg);
    border: 1px solid var(--wc-border);
    border-radius: 10px;
  }

  .depth-slot-avatar {
    position: relative;
    flex-shrink: 0;
  }

  .depth-slot-thumb {
    width: 32px;
    height: 44px;
    border-radius: 4px;
    object-fit: cover;
    flex-shrink: 0;
  }

  .depth-slot-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .depth-slot-disposition {
    position: absolute;
    bottom: -3px;
    right: -4px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    font-size: 8px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    border: 1.5px solid var(--wc-bg, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
    line-height: 1;
  }

  .depth-slot-disposition.drink {
    background: #2e7d32;
  }

  .depth-slot-disposition.hold {
    background: #1565c0;
  }

  .depth-slot-disposition.past {
    background: #c62828;
  }

  /* Dot style: same badge, no letter — see cabinet-grid.ts's .dot-style for
     the rack-drawing equivalent. Past Peak uses red to align with all other
     decline indicators throughout the interface. */
  .depth-slot-disposition.dot-style.past {
    background: #c62828;
  }

  .depth-slot-info {
    flex: 1;
    min-width: 0;
  }

  .depth-slot-name {
    font-weight: 600;
    font-size: 0.88em;
    color: var(--wc-text, #333);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .depth-slot-meta {
    font-size: 0.78em;
    color: var(--wc-text-secondary, #888);
    margin-top: 2px;
  }

  .depth-slot-empty {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 14px 12px;
    border: 2px dashed var(--wc-border, #ddd);
    border-radius: 10px;
    color: var(--wc-text-secondary, #aaa);
    font-size: 0.85em;
  }

  .depth-slot.empty:hover .depth-slot-empty {
    border-color: var(--wc-primary-text);
    color: var(--wc-primary-text);
  }

  .depth-slot-plus {
    font-size: 1.3em;
    font-weight: 300;
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--wc-hover);
  }

  .depth-slot.empty:hover .depth-slot-plus {
    background: rgba(196, 139, 145, 0.2);
  }

  .depth-panel-grow {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px;
    margin-top: 4px;
    border-radius: 10px;
    border: 1px dashed var(--wc-border, #ddd);
    color: var(--wc-text-secondary, #888);
    cursor: pointer;
    font-size: 0.85em;
    font-weight: 600;
    transition: background 0.15s, color 0.15s;
  }

  .depth-panel-grow:hover {
    border-color: var(--wc-primary-text);
    color: var(--wc-primary-text);
  }
`,be=o`
  @media (pointer: coarse) {
    /* 36px, not the 44px guideline: at 44 every button on a phone looked
       a size bigger than the same card in a desktop browser. Fields keep
       44 (below). */
    button,
    .tab,
    .btn,
    .file-input-label {
      min-height: 36px;
    }

    /* Icon-only buttons by name, not every button: an explicit min-width on a
       flex item replaces its default min-width: auto, letting labelled
       buttons (the tabs) shrink below their text and overlap. */
    .btn-icon,
    .icon-btn,
    .inv-sort-dir,
    .small-btn,
    .bl-remove-btn,
    .search-clear,
    .edit-toggle {
      min-width: 44px;
    }

    /* Round buttons keep their drawn size, or the minimums above stretch the
       circle into an oval; an invisible margin takes the finger instead. */
    .dialog-close,
    .depth-panel-close,
    .photo-action-btn {
      position: relative;
      min-height: 0;
    }
    .dialog-close::after,
    .depth-panel-close::after,
    .photo-action-btn::after {
      content: "";
      position: absolute;
      inset: -4px;
    }
    .photo-action-btn {
      padding: 0;
    }
    .photo-action-btn::after {
      inset: -6px -3px;
    }

    input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="file"]),
    select,
    textarea {
      min-height: 44px;
      /* Under 16px, Safari zooms the whole page when the field takes focus,
         and doesn't zoom back out — the "page I have to pinch out of".
         !important because a bare "select"/"textarea" here lost to every
         component rule like ".edit-form .form-group select" and to inline
         font-size styles, leaving eight fields at 11–15px. */
      font-size: 16px !important;
    }

    input[type="checkbox"],
    input[type="radio"] {
      width: 22px;
      height: 22px;
    }

    /* Leave room between neighbours so a fat finger doesn't hit two. */
    .tab-bar,
    .dialog-footer {
      gap: 8px;
    }

    .depth-panel-slots {
      gap: 12px;
    }

    .depth-slot-delete {
      width: 32px;
      height: 32px;
      top: 4px;
      right: 4px;
      font-size: 1em;
    }

    .depth-slot-wine,
    .depth-slot-empty,
    .depth-panel-grow {
      min-height: 52px;
      box-sizing: border-box;
    }

    .depth-panel {
      width: 360px;
    }
  }
`,me=o`
  .type-chip {
    --chip-color: #722f37;
    --chip-tint: rgba(114, 47, 55, 0.12);
    --chip-glow: rgba(114, 47, 55, 0.35);
    --chip-ink: #fff;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    border-radius: 999px;
    border: 1px solid var(--wc-border);
    background: linear-gradient(var(--chip-tint), var(--chip-tint)), var(--wc-field-bg);
    box-shadow: var(--wc-sheen);
    color: var(--wc-text);
    cursor: pointer;
    font-size: 0.78em;
    font-weight: 500;
    white-space: nowrap;
    transition: background 0.2s, box-shadow 0.2s, color 0.2s, transform 0.15s;
  }

  .type-chip:hover {
    background: linear-gradient(var(--chip-tint), var(--chip-tint)),
      linear-gradient(var(--chip-tint), var(--chip-tint)), var(--wc-field-bg);
  }

  .type-chip:active {
    transform: scale(0.96);
  }

  .type-chip.active {
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0) 65%), var(--chip-color);
    color: var(--chip-ink);
    border-color: transparent;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 3px 12px var(--chip-glow);
  }

  .type-chip.all.active {
    background: var(--wc-primary-grad);
  }
`;const _e={en:{wineType:{red:"Red",white:"White","rosé":"Rosé",sparkling:"Sparkling",dessert:"Dessert",whisky:"Whisky",spirit:"Spirit",cider:"Cider"},bottleFields:{winery:"Winery",distillery:"Distillery",ciderHouse:"Cider house",cask:"Cask",apples:"Apples",style:"Style",grape:"Grape",grapeVariety:"Grape Variety"},storageRowType:{bulk:"Bulk Bin",box:"Wine Box",shelf:"Shelf (Front/Back)",stepped:"Staggered Shelf"},removalReason:{drank:"Drank",gifted:"Gifted",sold:"Sold",broken:"Broken",spoiled:"Spoiled",other:"Other"},wineLocation:{unassigned:"Unassigned",storage:"Storage",slot:"Slot"},bottleSize:{quarter:"Quarter bottle",chopine:"Chopine",half:"Half bottle",half_litre:"Half litre",clavelin:"Clavelin",spirits:"Spirits bottle",standard:"Bottle",litre:"Litre",magnum:"Magnum",jeroboam:"Jeroboam",rehoboam:"Rehoboam",methuselah:"Methuselah",salmanazar:"Salmanazar",balthazar:"Balthazar",nebuchadnezzar:"Nebuchadnezzar"},foodCategory:{aperitif:"Aperitif & snacks",charcuterie:"Charcuterie",foie_gras:"Foie gras",cheese:"Cheese",seafood:"Seafood",fish:"Fish",duck:"Duck",poultry:"Poultry",lamb:"Lamb",game:"Game",beef:"Beef & red meat",pork:"Pork & veal",stew:"Stews & braised dishes",grill:"Grills & barbecue",spicy:"Spicy & world cuisine",pasta:"Pasta & pizza",mediterranean:"Mediterranean cuisine",salad:"Salads",vegetarian:"Vegetarian dishes",dessert:"Desserts",other:"Other pairings"},ui:{sectionCard:{loading:"Loading…",unavailable:"Cork Dork is not available.",noSectionNamed:"No section named {name}.",chooseSection:"Choose a section for this card.",sectionsList:"Sections: {names}",bottlesOne:"{n} bottle",bottlesMany:"{n} bottles",free:"{n} free",slotTitle:"Row {row}, slot {col}",addHere:"+ Add a bottle here",fullCardOnly:"Moving and copying bottles is done in the full Cork Dork card.",editor:{section:"Section",title:"Title (optional)",showHeader:"Show bottle count (and title)",language:"Language (defaults to your Home Assistant language)"}},common:{nonVintage:"NV",cancel:"Cancel",empty:"Empty",edit:"Edit",notRated:"Not rated",start:"Start",close:"Close",any:"Any",replace:"replace",new:"new",colonSep:": ",clearSearch:"Clear search",save:"Save"},disposition:{drink:"Drink",drinkNow:"Drink Now",thisYear:"Drink this year",atPeak:"At peak",hold:"Hold",pastPeak:"Past Peak",past:"Past"},arrangement:{header:"🧹 Arrangement",intro:"Read from where your bottles already are — there are no rules to configure. Tick a move once you have actually made it; nothing is recorded before that.",emptyState:"Nothing worth moving. Your cellar agrees with itself.",sectionScatteredTitle:"Scattered",sectionScatteredBlurb:"Bottles of one wine sitting in several places.",sectionOutlierTitle:"Odd ones out",sectionOutlierBlurb:"Bins that are almost entirely one kind of wine, with a stray or two.",sectionBuriedTitle:"Hard to reach",sectionBuriedBlurb:"Bottles due soon, stuck behind ones you meant to keep.",bottleFallback:"Bottle",recordingBtn:"Recording...",movedOneBtn:"I moved it",movedAllBtn:"I moved all {n}",leaveAsIsBtn:"Leave it as it is",notedBtn:"Noted",moveFailedFull:"{label} filled up before the move could be recorded.",moveRecordError:"Could not record the move: {detail}",findings:{consolidateFallbackName:"This wine",consolidateTitle:"{name} — {n} bottle{plural} across {m} place{placesPlural}",consolidateDetailPartial:"{targetLabel} holds {held} of them and has room for {movable} more, not all {strays}. Gathering what fits still cuts the search in half.",consolidateDetailFull:"{targetLabel} already holds {held} of them and has room for the other {movable}.",outlierTitle:"{label} is {pct}% {type}",outlierDetailOne:"One bottle does not belong to that group. Nothing says this bin is only for {type} — but it nearly is.",outlierDetailMany:"{n} bottles do not belong to that group. Nothing says this bin is only for {type} — but it nearly is.",buriedFallbackName:"A bottle",buriedTitleNoYear:"{name} is hard to reach",buriedTitleWithYear:"{name} is due by {year} but hard to reach",buriedDetailOne:"It sits at slot {slot} of {label}, behind a bottle marked to keep. Swap them by hand next time the door is open.",buriedDetailMany:"It sits at slot {slot} of {label}, behind {n} bottles marked to keep. Swap them by hand next time the door is open.",wrongLevelDetailOne:"It sits on a lower board of {label} than a bottle marked to keep — the higher board is the easier one to reach. Swap them next time the door is open.",wrongLevelDetailMany:"It sits on a lower board of {label} than {n} bottles marked to keep — the higher board is the easier one to reach. Swap them next time the door is open."}},barcode:{notSupported:"Barcode scanning is not supported on this browser. Please enter the barcode manually below.",enterManually:"Enter the barcode manually below.",pointAtBarcode:"Point the camera at the barcode on the bottle"},card:{loading:"Loading wine cellar...",noSearchResults:"No wines match your search",vivinoBatchScanTitle:"Vivino Batch Scan",somePhotosQuestion:"Some wines already have a photo. What should happen to those photos?",tryAiNoMatch:"Try AI for wines with no confident Vivino match",keepExistingPhotos:"Keep My Existing Photos",replaceWithVivinoPhotos:"Replace With Vivino Photos",runAiBatchTitle:"Run AI Batch Scan?",runAiBatchBody:"This will run a full AI analysis on all {n} bottles. Identical bottles (same name, producer and vintage) are analysed only once, so {m} API calls are needed. This can take a while and use a significant amount of AI quota.",runOnNWines:"Run on {n} Wines",priceLockNote:"Retail prices are re-estimated, except for the {n} bottle(s) whose price is locked, which stay unchanged.",aiBatchScanBtn:"🤖 AI Batch Scan",aiScanning:"AI Scanning...",batchScanBtn:"🔎 Batch analysis",vivinoBatchScanBtn:"🍇 Vivino Batch Scan",vivinoScanning:"Vivino Scanning...",vivinoSyncBtn:"🔄 Vivino Sync",vivinoSyncing:"Vivino Syncing...",inventoryBtn:"📦 Inventory",pairingsBtn:"🍽️ Pairings",pairingsTitle:"Find a wine to go with what you're eating",addWineBtn:"+ Add Wine",fullAiAnalysisTitle:"Full AI analysis on all wines (disposition, ratings, price, description)",refreshVivinoTitle:"Refresh all wines from Vivino (ratings, description, drinking window, profile)",importVivinoTitle:"Import your Vivino cellar and wishlist into Cork Dork (never writes to Vivino)",syncVivinoTitle:"Two-way sync: import from Vivino and push your Cork Dork changes back",vivinoImporting:"Vivino Importing...",vivinoImportBtn:"⬇️ Vivino Import",removeThisBottleTitle:"Remove this bottle?",removeThisBottleHint:"removed on Vivino, archived to history here",removeThisBottleBtn:"Remove this bottle",bottlePositionZone:"zone {zone}",bottlePositionRowSlot:"row {row}, slot {col}",unknownWine:"Unknown wine",removalPanelTitle:"🍷 Vivino removed bottles — pick which ones to remove here",removalChooseCount:"choose {n}",removalHint:"Candidates are ringed in orange below — click the bottle that is actually gone.",conflictPanelTitle:"⚠️ Sync conflicts — both sides changed; you decide the truth",conflictCounts:"Vivino: {vivino} · here: {here}",conflictHint:"Your bottles are ringed below. Correct them if needed (open a bottle to remove it, paste to add), then confirm:",conflictConfirmBtn:"Cork Dork is right — set Vivino to {n}",conflictSyncing:"Syncing to Vivino...",vivinoWineFallback:"Vivino wine {vid}",syncCountConfirmTitle:"Sync this count to Vivino?",syncCountConfirmBodyOne:"Vivino will be set to {n} bottle — the count in Cork Dork right now. The adjustment shows up in your Vivino cellar history and can be undone there.",syncCountConfirmBodyMany:"Vivino will be set to {n} bottles — the count in Cork Dork right now. The adjustment shows up in your Vivino cellar history and can be undone there.",syncCountConfirmBtn:"Yes — update Vivino",inventoryTitle:"Browse full cellar inventory",unplacedTitle:"Bottles in Unassigned, not yet placed on a rack",suggestionsTitle:"Suggestions read from where your bottles already are",statBottles:"bottles",statCapacity:"capacity",statUnplaced:"unplaced",gainTitle:"Gain on the bottles with a purchase price: current value minus what they cost",statValue:"value",statTotalValue:"Total value",tidyUp:"tidy-up",tidyUps:"tidy-ups",allSections:"All Sections",unassignedTab:"Unassigned ({n})",unassignedSectionHeader:"📦 Unassigned ({n})",buyListTab:"Buy List ({n})",manageRacks:"Manage Racks",vivinoAiSettings:"⚙️ Settings",buyListEmpty:"Your buy list is empty",buyListEmptyHint:"Use 🛒 Buy List in Add Wine, or 🛒 Buy in the list scanner",moveToCellar:"Move to cellar",addToCellarBtn:"+ Cellar",removeFromBuyList:"Remove from buy list",unassignedHint:"These wines are not assigned to any rack. Press and hold a wine (or drag it with the mouse), then tap a cell to place it. A short tap opens its details.",cellarEmpty:"Your cellar is empty",cellarEmptyHint:'Tap "Add Wine" to start building your collection',slot:"Slot {n}",sortByDate:"↕ Sort by date",sorting:"Sorting…",renumberTitle:"Renumber the slots to match when bottles were added",reorderByDateTitle:"Reorder by date added?",reorderByDateBody:"Every bottle in {zone} moves to a slot matching when it was added. Any order you arranged by hand is lost. Slot 1 is the most accessible position.",oldestFirst:"Oldest first",newestFirst:"Newest first",oldestFirstTitle:"Slot 1 holds the bottle that has been in this bin longest — for a bin you fill in a row",newestFirstTitle:"Slot 1 holds the bottle you added last — for a bin you stack, where the newest sits on top",deleteThisSlot:"Delete this slot",addBox:"Add Box",addSlot:"Add Slot",panelStored:"stored",titleCredit:"originally created by @ionflarelabs",copyBannerText:'Copying "{name}" — tap empty cells or bulk/box zones to place copies',moveBannerText:'Moving "{name}" — tap a cell to place it',buyListMoveBannerText:'Placing "{name}" — tap a cell in your cellar',doneBtn:"Done",depthPanelRowCol:"Row {row}, Col {col}",depthPanelDeepCount:"{n}/{max} deep",rackPanelBottlesCount:"{n}/{max} bottles",boxHeader:"Box {n} ({size}-pack)",shelfGroupHeader:"Board {n} · {lane}",steppedGroupHeader:"Row {n}",shelfFront:"Front",shelfBack:"Back",deepSuffix:"{n} deep",emptyCellTitle:"Empty – Row {row}, Col {col}",reorderRackTitle:"Tap to view and reorder this rack"},inventory:{reviewBtn:"🔎 Inventory analysis",selectedOne:"{n} bottle selected",selectedMany:"{n} bottles selected",selectAllShown:"Select all ({n})",unselectShown:"Unselect all",unselectAll:"Clear selection",bulkEditBtn:"✏️ Edit details",bulkEditTitleOne:"Edit {n} bottle",bulkEditTitleMany:"Edit {n} bottles",bulkEditIntro:"Only the ticked fields change; everything else stays as it is.",bulkGiftYes:"Yes",bulkGiftNo:"No",bulkGiftClearsPrice:"A gift has no purchase price: the selected bottles' price will be cleared.",bulkDateLabel:"Date purchased / received",bulkApplyOne:"Apply to {n} bottle",bulkApplyMany:"Apply to {n} bottles",bulkDoneOne:"{n} bottle updated",bulkDoneMany:"{n} bottles updated",bulkFailed:"Edit failed: {error}",reviewTitle:"Inventory analysis",reviewIntro:"Re-check every bottle in the cellar. Choose a source:",title:"📦 Inventory",tabInventory:"Inventory",tabHistory:"History",loadingHistory:"Loading history...",noHistory:"No history yet — bottles you drink or remove show up here",winesRemoved:"{n} wines removed",restoreBtn:"Restore",clearHistoryBtn:"Clear History",historyCleared:"History cleared",wineRestoredUnassigned:"Wine restored to Unassigned",restoreWineFailed:"Failed to restore wine",enrichMissingVivino:"missing pairings or description, never checked against Vivino",enrichMissingAI:"missing a drink window or verdict, never analyzed by AI",enrichRetryVivino:"checked against Vivino, still nothing — Vivino does add bottles over time",enrichRetryAI:"analyzed by AI, still without a verdict",fillFromVivino:"Fill from Vivino",analyzeWithAi:"Analyze with AI",retryVivino:"Retry Vivino",retryAI:"Retry AI",working:"Working…",retryVivinoQ:"🍇 Retry Vivino?",fillFromVivinoQ:"🍇 Fill from Vivino?",retryAiQ:"🤖 Retry AI analysis?",analyzeWithAiQ:"🤖 Analyze with AI?",enrichConfirmBodyOne:"{count} wine will be looked up. This is a slow, rate-limited network call — expect it to run for a while, and leave the dialog open until it finishes.",enrichConfirmBodyMany:"{count} wines will be looked up one at a time. This is a slow, rate-limited network call — expect it to run for a while, and leave the dialog open until it finishes.",retryExplain:"These were already checked and came back empty. The check date is updated either way, so you can always see when the last attempt was.",newExplain:"Some will come back with nothing new — not every bottle exists in {source}. Those move to the retry line below rather than staying here.",vivinoCatalogue:"Vivino's catalogue",whatAiInfer:"what the AI can infer",vivinoFillsExplain:"Fills food pairings, description, rating and the label photo where Vivino has them. Existing values are kept.",aiFillsExplain:"Fills the drinking verdict, drink window and critic scores where the AI can infer them. Existing values are kept.",dbSize:"Database {total} · history {history} ({share}%) · {wines} wines, {archived} archived",heavyHistoryHint:"Home Assistant rewrites this whole file on every change — clearing old history speeds up every edit.",refreshingWines:"Refreshing {n} wines via {source}…",refreshFailed:"Refresh failed: {error}",enrichUpdated:"{n} updated",enrichUnchanged:"{n} had nothing new on {source}",enrichErrors:"{n} could not be reached",enrichRetryNote:"Their check date is updated — try again later.",enrichMoveToRetryNote:"Their check date is updated; they move to the retry line.",backupSaved:"Backup saved — {wines} wines, {cabinets} racks, {buyList} buy list",backupFailed:"Backup failed: {error}",importFailed:"Import failed: {error}",importUpdated:"Updated {updated} wines{addedPart}.",importAddedPart:", added {n} new",importSuccess:"Imported {n} wines successfully!",importSkippedNoteOne:"{skipped} row kept its previous spot — the location given was unknown, out of range or already taken.",importSkippedNoteMany:"{skipped} rows kept their previous spot — the location given was unknown, out of range or already taken.",invalidBackupWines:"Invalid backup file: missing wines array.",invalidBackupCabinets:"Invalid backup file: missing cabinets array.",invalidJsonFile:"Invalid JSON file: {error}",restoreFailed:"Restore failed: {error}",restoredCount:"Restored {wines} wines, {cabinets} racks, {buyList} buy list items!",savingEllipsis:"Saving…",serverBackupFailed:"Server backup failed: {error}",savedToServer:"Saved {wines} wines, {cabinets} racks to server",savedCheckmark:"✅ Saved!",listBackupsFailed:"Failed to list backups: {error}",keepEveryBackup:"Keeping every server backup.",keepNBackups:"Keeping the {n} most recent server backups.",retentionSaveFailed:"Could not save retention: {error}",deleteFailed:"Delete failed: {error}",deletedFile:"Deleted {filename}",restoredFromServer:"Restored {wines} wines, {cabinets} racks from {filename}",readyToDrink:"Ready to drink",filterDrinkNow:"Drink now",filterHold:"Hold",filterPastPeak:"Past peak",filterNotAnalyzed:"Not analyzed",pairsWith:"Pairs with",anyFood:"Any food",pairingTitle:"What are you eating?",pairingIntro:"Pick a dish to see the wines that go with it.",pairingEmpty:"No wines have food pairings yet. A Vivino lookup adds them.",pairingBanner:"Pairs with {food}",pairingChange:"Change",missingPairingsHintOne:"{n} wine has no pairing data. Vivino or an AI analysis can fill them in.",missingPairingsHintMany:"{n} wines have no pairing data. Vivino or an AI analysis can fill them in.",country:"Country",grape:"Grape",cabinet:"Cabinet",minRating:"Min rating",maxPrice:"Max price",pricedOnly:"Priced wines only.",vintage:"Vintage",fromPlaceholder:"From",toPlaceholder:"To",byYear:"by {year}",ofNBottles:"of {n} bottles",estValue:"est. value",searchPlaceholder:"Search wines...",ascending:"Ascending",descending:"Descending",filtersBtn:"⚙︎ Filters",moreFiltersTitle:"More filters",sort:{name:"Name",winery:"Winery",vintage:"Vintage",type:"Type",rating:"Rating",myRating:"My Rating",price:"Price",drinkBy:"Drink By",urgency:"Urgency",purchaseDate:"Purchase Date",dateAdded:"Date Added",cabinet:"Cabinet"},preset:{allLabel:"All",allHint:"Every wine in the cellar",drinkThisYearLabel:"Drink this year",drinkThisYearHint:'Drink-by year {year} or earlier, or marked "Drink now" with no year. Excludes past peak.',pastPeakLabel:"Past peak",pastPeakHint:'Marked "Past peak" by the AI analysis',unratedLabel:"Not rated",unratedHint:"You have not given these a personal star rating",incompleteLabel:"Missing data",incompleteHint:"Missing at least one of: food pairings, description, drink window, label photo",recentLabel:"Added recently",recentHint:"Added to the cellar in the last 30 days",noPriceLabel:"No purchase price",noPriceHint:"No purchase price and not marked as a gift"},winesShown:"{shown} of {total} wines shown",filtersActive:" · {n} filter{plural} active",clearAll:"Clear all",footerCountAll:"{n} wines",footerCountFiltered:"{shown} of {total} wines",saveServerBackupTitle:"Save timestamped backup to HA server",serverBackupBtn:"Server Backup",restoreServerBackupTitle:"Restore from a server backup",restoringEllipsis:"Restoring…",serverRestoreBtn:"Server Restore",downloadBackupTitle:"Download full cellar backup as JSON",downloadBtn:"Download",restoreFromFileTitle:"Restore cellar from a JSON backup file",uploadBtn:"Upload",importCsvTitle:"Import wines from a CSV or TSV file: a Cork Dork export, a CellarTracker export, or any spreadsheet with a Name column",importingEllipsis:"Importing…",importCsvBtn:"Import CSV",exportCsvTitle:"Export wines as CSV",exportCsvBtn:"Export CSV",serverBackupsTitle:"Server Backups",keepTheLast:"Keep the last",allNeverDelete:"All (never delete)",nBackups:"{n} backups",noServerBackups:'No server backups found. Use "Server Backup" to create one.',selectBackupToRestore1:"Select a backup to restore — this will",selectBackupToRestore2:"all current data. {n} stored, {size} on disk.",unreadableFile:"unreadable file",backupMeta:"{wines} wines, {cabinets} racks · {size}",deleteThisBackup:"Delete this backup",updateExistingQ:"📄 Update existing wines?",csvEditedExportNote:"This CSV looks like an edited export — some rows carry the ID of a wine already in your cellar.",rowsMatchExisting:"row{plural} match existing wines",updateOnlyTouchesNote:"Updating only touches the columns present in the file; blank cells leave the stored value alone.",addAllAsNew:"Add all as new",updateNWines:"Update {n} wine{plural}",restoreBackupQ:"🔄 Restore Backup?",restoreWillReplaceNote:"This will replace all your current cellar data with the backup. This action cannot be undone.",backupContains:"Backup contains:",backupStats:"{wines} wines · {cabinets} racks · {buyList} buy list items",winesWord:"wines",racksWord:"racks",buyListItemsWord:"buy list items",createdLabel:"Created: {date}",restoreNowBtn:"Restore Now",buyAgainOnly:"🛒 Buy again only",noBuyAgain:"No wines marked “buy again” yet",buyAgainTitle:"Buy again — on your Buy List",addNotesBtn:"📝 Add notes",editNotesBtn:"📝 Notes",myRatingLabel:"My rating",drinkNotesPlaceholder:"How was it? What did you pair it with?",buyAgainLabel:"Buy again?",buyAgainHint:"Adds it to your Buy List",historySaved:"Saved",historySaveFailed:"Failed to save",deleteBtn:"Delete",deleteConfirmBtn:"Tap to confirm",historyEntryDeleted:"Entry deleted",deleteHistoryEntryFailed:"Failed to delete entry",csvNoRows:"The file needs a header row and at least one row of wines.",csvNoNameColumn:'No wine name column found. Name it "Name", "Wine Name" or "Wine".',csvAllConsumed:"Every row is marked as consumed or has no bottles left, so there is nothing to import.",csvNoWines:"No wines found in the file.",importDrunkOne:"{n} row skipped as already drunk or with no bottles left.",importDrunkMany:"{n} rows skipped as already drunk or with no bottles left.",importCappedOne:"{n} row listed more than {max} bottles; {max} were imported for it.",importCappedMany:"{n} rows listed more than {max} bottles; {max} were imported for each.",importNoteStore:"Purchased from",importNoteLocation:"Location",importNoteBin:"bin",importNoteSize:"Bottle size"},addWine:{title:"Add Wine",titleBuyList:"Add to Buy List",lookingUpBarcode:"Looking up barcode...",cancelScan:"Cancel Scan",analyzingLabel:"Analyzing label with AI...",frontLabelCaptured:"Front label captured",addBackPhotoQuestion:"Add a photo of the back label too? It often has the vintage year (and sometimes a barcode).",addBackPhotoBtn:"📷 Add Back Photo",skipUseFrontOnly:"Skip, Use Front Only",photographBackLabel:"Now photograph the back label",scanBarcodeTitle:"Scan Barcode",scanBarcodeDesc:"Point camera at wine bottle barcode",recognizeLabelTitle:"Recognize Label",configureGeminiTitle:"Configure Gemini API key in integration settings",takePhotoOfLabel:"Take a photo of the wine label",requiresGeminiKey:"Requires Gemini API key in settings",recognizingLabelVivino:"Recognizing label with Vivino...",configureLabelScanTitle:"Sign in to Vivino or configure an AI provider in the integration settings",requiresLabelScan:"Requires a Vivino sign-in or an AI provider in settings",scanListTitle:"Scan Wine List",scanListDesc:"Photo of a wine list or receipt — ratings and value",orEnterManually:"or enter manually",barcodePlaceholder:"Enter barcode...",lookUpBtn:"Look Up",orSearchByName:"or search by name",searchNamePlaceholder:"Search wine name...",searchBtn:"Search",resultsCount:"{n} result{plural} — tap to select",unknownName:"Unknown",skipManualEntry:"Skip → Manual Entry",back:"← Back",next:"Next →",wineNameLabel:"Wine Name *",wineryLabel:"Winery",vintageLabel:"Vintage",typeLabel:"Type",purchasePriceLabel:"Purchase Price",currentValueLabel:"Current Value",regionLabel:"Region",countryLabel:"Country",grapeVarietyLabel:"Grape Variety",purchaseDateLabel:"Purchase Date",drinkByLabel:"Drink By",drinkByPlaceholder:"e.g. 2030",notesLabel:"Notes",myRatingLabel:"My Rating",buyListBtnTitle:"Save to buy list instead of cellar",buyListBtn:"🛒 Buy List",suggestedTitle:"Suggested — where its relatives are",fullUsage:"Full · {used}/{capacity}",room:"Room",oneFree:"1 free",nFree:"{n} free",noRoomSplit:"No room left there — split the series into",suggestedTitleByType:"Suggested — where this type is kept",noRoomPutIn:"No room left there — put it in",orFreeSlotFirst:", or free a slot first.",chooseLocation:"Choose Location",selectCabinetHint:"Select a cabinet and position for this bottle",slotsCount:"{rows}×{cols} slots",boxShort:"Box",shelfShort:"Shelf",fullTitle:"Full — free a slot or raise its capacity",zoneSlot:"slot {n}",slotSelected:"Row {row}, column {col}",slotFree:"Row {row}, column {col} — free",slotUsed:"Row {row}, column {col} — {used}/{depth}: {names}",slotGridLabel:"Slots of {cabinet}",nextOpenSlotHint:"Tap a slot, or continue to use the next open one (row {row}, column {col}).",gridFull:"Every grid slot in this rack is full — pick a zone or another rack.",pickZoneOrSlot:"Pick a slot on the grid or a zone.",slotOutside:"That slot is outside {cabinet} ({rows} rows × {cols} columns).",slotsTotal:"{n} slots",slotOutsideRow:"That slot is outside {cabinet}: row {row} has {n} slots.",rowIsBinOrBox:"That row is a bin or box, not grid slots — pick it from the zone list above.",slotFull:"Row {row}, column {col} is full ({used}/{depth} deep).",bottlesLabel:"Bottles",identicalUnassigned:"Identical bottles, added unassigned.",destinationFull:"That destination is full.",slotsFreeHere:"{n} slot{plural} free here.",consecutiveSlots:"The {n} bottles take consecutive free slots.",confirmAndAdd:"Confirm & Add",nameLabel:"Name",cabinetLabel:"Cabinet",positionLabel:"Position",notSpecified:"Not specified",addNBottles:"Add {n} Bottles",noBarcodeMatch:"No match for this barcode.",barcodeLookupFailed:"Barcode lookup failed.",takePhotoInstead:"{reason} Take a photo of the label instead.",enterManually:"{reason} You can enter details manually.",noResultsFound:"No results found. You can enter details manually.",searchFailed:"Search failed. You can enter details manually.",labelRecognitionFailed:"Label recognition failed: {error}",unknownError:"Unknown error",labelRecognitionError:"Label recognition error: {msg}",zoneFull:"{label} is full ({used}/{capacity}). Free a slot, or raise its capacity in Manage Racks.",containerFull:"{label} is full. Free a slot, or raise its capacity in Manage Racks.",noFreeSlot:"No free slot left at that destination.",quickPutIn:"Put in {label}",quickInstead:"{label} is full: this is the nearest place with room.",quickTooMany:"Room for {n} of the {count} bottles only. Choose another place.",quickNoSuggestion:"No free place in the cellar takes this bottle.",quickAllDetails:"All details",quickOtherPlace:"Other place",addToBuyListFailed:"Failed to add to buy list.",addWineFailed:"Failed to add wine.",thisBox:"This box",thisBin:"This bin",thisShelf:"This shelf",thisStepped:"This staggered zone",posRowCol:"Row {row}, Col {col}",vivinoPriceLoading:"Looking up the price on Vivino...",vivinoPrice:"Current price on Vivino: {price}.",vivinoPriceOfVintage:"Current price on Vivino: {price} for the {vintage}.",vivinoPriceOtherVintage:"Vivino only sells another vintage: {price} for the {vintage}.",vivinoPriceUnknownVintage:"Vivino price, vintage not stated: {price}.",vivinoPriceUse:"Use this price"},wineDetail:{vivinoProfile:{title:"Vivino profile",light:"Light",bold:"Bold",smooth:"Smooth",tannic:"Tannic",dry:"Dry",sweet:"Sweet",soft:"Soft",acidic:"Acidic",gentle:"Gentle",fizzy:"Fizzy",critic:"Critic",medals:{gold:"Gold",double_gold:"Double gold",silver:"Silver",bronze:"Bronze",commended:"Commended",excellent:"Excellent",remarkable:"Remarkable",exceptional:"Exceptional",coup_de_coeur:"Coup de cœur"}},backLabelSuffix:" (back label)",backLabelBadge:"Back label",frontLabelTitle:"Front label",enlargePhotoTitle:"Enlarge photo",replacePhotoTitle:"Replace photo",replaceBackPhotoTitle:"Replace back label photo",deletePhotoTitle:"Delete photo",deleteBackPhotoTitle:"Delete back label photo",deletePhotoConfirm:"Delete this bottle's photo?",deleteBackPhotoConfirm:"Delete this bottle's back label photo?",tapToLocate:"Tap to locate",ratingsCountSuffix:" ({count} ratings)",myRating:"My Rating",aiScanBtn:"AI Scan",priceLockLabel:"Lock price",priceLockTitle:"Locked: AI and Vivino scans (single or batch) never change this price.",scanLabelBtn:"Label",lookupBtn:"Vivino / AI",lookupTitle:"Update this bottle's details from Vivino or AI",lookupChooserTitle:"Update details",lookupChooserIntro:"Choose a source:",lookupVivinoDesc:"Ratings, description, grapes and food pairings from Vivino",lookupAiDesc:"Full AI analysis: disposition, ratings, price, description",scanLabelTitle:"Take a fresh photo of the label to update this bottle's photo and details",resetAiContentBtn:"Reset text",resetAiContentTitle:"Clear the description and food pairings so the next Vivino/AI lookup regenerates them from scratch (fixes text stuck in the wrong language)",resetAiContentConfirm:"Clear this wine's description and food pairings? The next Vivino refresh or AI analysis will regenerate them from scratch.",copyBtn:"Copy",moveBtn:"Move",unassignBtn:"Unassign",removeBtn:"Remove",nothingFoundChecked:"nothing found · checked {date}",recheckedNothingNew:"{date1} · rechecked {date2}, nothing new",wineNameLabel:"Wine Name",wineryLabel:"Winery",vintageLabel:"Vintage",typeLabel:"Type",purchasePriceLabel:"Purchase Price",currentValueLabel:"Current Value",regionLabel:"Region",countryLabel:"Country",grapeVarietyLabel:"Grape Variety",alcoholLabel:"Alcohol",alcoholPlaceholder:"e.g. 13.5%",servingTempLabel:"Serving temp.",servingTempPlaceholder:"e.g. 16-18°C",servingTempPlaceholderF:"e.g. 61-64°F",purchaseDateLabel:"Purchase Date",drinkFromLabel:"Drink From",drinkFromPlaceholder:"e.g. 2025",drinkByLabel:"Drink By",drinkByPlaceholder:"e.g. 2030",peakWindowLabel:"Peak (Optional)",peakWindowPlaceholder:"e.g. 2028-2029 or 2028",peakEstimateNote:"The peak is an AI estimate based on the type of wine, not specific to this vintage. The drinking window comes from Vivino when the wine is linked.",notesLabel:"Notes",saving:"Saving...",save:"Save",priceLabel:"Price",purchasedLabel:"Purchased",receivedLabel:"Received",receivedDateLabel:"Date received",giftLabel:"🎁 Gift",giftTitle:"Received as a gift: no purchase price",barcodeLabel:"Barcode",grapeLabel:"Grape",drinkWindowPrefix:"Drink window: {window}",tastingNotesTitle:"Tasting Notes",aromaLabel:"Aroma",aromaPlaceholder:"Berries, oak, vanilla...",tasteLabel:"Taste",tastePlaceholder:"Full-bodied, tannic...",finishLabel:"Finish",finishPlaceholder:"Long, smooth...",overallLabel:"Overall",overallPlaceholder:"Overall impression...",noTastingNotes:"No tasting notes yet. Tap Edit to add your thoughts.",removeWineTitle:"Remove Wine",removeWineQuestion:"Why are you removing this bottle?",vivinoPhotoAvailableTitle:"Vivino Photo Available",vivinoPhotoAvailableBody:"Vivino found a different bottle photo. Keep your current photo or use Vivino's?",currentPhotoLabel:"Current",keepMyPhotoBtn:"Keep My Photo",useVivinoPhotoBtn:"Use Vivino's",linkVivinoBtn:"Link a Vivino page",linkVivinoChange:"Change the Vivino link",linkTitle:"Link a Vivino page",linkBody:"Find the wine on vivino.com and paste the address of its page here. It becomes this wine's reference for future updates.",linkPlaceholder:"https://www.vivino.com/…/w/12345678",linkSubmit:"Link",linkInvalid:"This isn't a Vivino wine page link (it should contain /w/ followed by a number).",linkNotFound:"Vivino has no wine with this id.",linkFailed:"The link could not be applied. Try again.",wrongWineBtn:"Not the right wine",wrongWineFailed:"Could not undo the Vivino match. Try again.",keepPhotoForWine:"Don't offer another photo for this wine",offerPhotoAgainBtn:"Offer Vivino's photo again",linkedLabel:"Linked Vivino page",matchedLabel:"Vivino page (found automatically)",linkCurrent:"Current link",linkCurrentManual:"linked by hand",linkCurrentAuto:"found automatically",linkRemoveBtn:"Remove the link",linkRemoveConfirm:"Remove the link to this Vivino page? The data already fetched is kept.",linkRemoveFailed:"Could not remove the link. Try again.",noVivinoMatchTitle:"No Vivino Match",noPriceFoundTitle:"No Price Found",vivinoNoMatchBody:"Vivino couldn't find a confident match for this wine. Try AI instead?",vivinoNoPriceBody:"Vivino has no price for this wine in the selected currency. Estimate it with AI?",useAiOnceBtn:"Use AI Once",alwaysUseAiBtn:"Always Use AI Automatically",couldNotIdentifyLabel:"Could not identify the label. Try a clearer photo.",labelScanFailed:"Label scan failed. Please try again.",applyNoteConfirm:"Apply this note to your other {count} bottle{plural} of {name} too?",drinkNowWithWindow:"Drink now • {window}",drinkNowWithPeak:"Drink now • {window} (Peak: {peak})",drinkNowPlain:"Drink now",holdWithWindow:"Hold • drink {window}",holdWithPeak:"Hold • drink {window} (Peak: {peak})",holdUntil:"Hold until {date}",holdPlain:"Hold",pastPeakWithWindow:"Past peak • was {window}",pastPeakWithPeak:"Past peak • was {window} (Peak was: {peak})",pastPeakPlain:"Past peak",chamberingReady:"🌡️ Ready to serve",chamberingWarmUp:"🌡️ Take out {duration} before serving",chamberingChill:"🧊 Chill ~15–20 min before serving",aiLabel:"AI",drinkBtn:"Drink",drinkTitle:"🍷 Cheers!",drinkIntro:"Log how it was — or skip and add notes later from History.",drinkNotesPlaceholder:"How was it? What did you pair it with?",buyAgainLabel:"Buy again?",buyAgainHint:"Adds it to your Buy List",drinkConfirmBtn:"Drink it",deleteBtn:"Delete permanently",deleteConfirmBtn:"Tap again to delete",deleteHint:"For mistakes or test entries — not kept in History."},rack:{failedToAddRack:"Failed to add rack.",failedToUpdateRack:"Failed to update rack.",failedToDeleteRack:"Failed to delete rack.",failedToReorderRacks:"Failed to reorder racks.",gridDimensions:"{rows} × {cols} grid",gridDeepSuffix:" × {depth} deep",staggeredRows:"{rows} staggered rows ({pattern})",staggeredBtn:"Staggered rows (e.g. 3/2/3/2)",staggeredReset:"Staggered ✓ — reset to full rows",staggeredHint:"Rows alternate full width and one slot less, offset by half a slot (honeycomb rack)",bottlesCountSuffix:" · {n} bottle{plural}",shelfCountSuffixOne:" · {n} shelf",shelfCountSuffixMany:" · {n} shelves",boxCountSuffixOne:" · {n} box",boxCountSuffixMany:" · {n} boxes",moveUpTitle:"Move up",moveDownTitle:"Move down",delBtn:"Del",addRackBtn:"+ Add Rack",rackNameLabel:"Rack Name",cabinetSensorsLabel:"Sensors (temperature / humidity)",sensorNone:"—",gridLayoutTitle:"Grid Layout",styleLabel:"Rack style",styleGrid:"Classic grid",shelfCountLabel:"Shelves",shelfFrontLabel:"Front",shelfBackLabel:"Back",shelfLevelsLabel:"Rows per shelf",shelfAlternateHint:"Front/back counts swap on every other row of a shelf (bottom row starts front-heavy).",shelfNamePlaceholder:"Shelf {n}",bulkCapacityLabel:"Bottles",boxCountLabel:"Boxes",secondaryStyleLabel:"Secondary storage",secondaryNone:"None",secondaryHint:"A second storage zone, of a different (or the same) style, stacked above or below the primary one.",secondaryPositionLabel:"Secondary zone position",secondaryAbove:"Above",secondaryBelow:"Below",secondaryGridHint:"Uses the same columns and depth as the main grid.",steppedCountLabel:"Quinconces",steppedFirstRowLabel:"Bottom row bottles",steppedRowCountLabel:"Number of rows",steppedNamePlaceholder:"Quinconce {n}",rowsLabel:"Rows",columnsLabel:"Columns",depthLabel:"Depth",slotsOption:"Slots",zoneNamePlaceholder:"Zone name",newRackName:"New Rack",boxSizeOption:"{s}-pk",colsCount:"{n} col{plural}",warningBeforeOne:"This leaves 1 bottle without a slot. It will be moved to",warningBeforeMany:"This leaves {n} bottles without a slot. They will be moved to",warningAfterOne:"— nothing is deleted, and you can put it back anywhere.",warningAfterMany:"— nothing is deleted, and you can put them back anywhere.",unnamedWine:"Unnamed wine",andNMore:"…and {n} more",deletingBtn:"Deleting...",deleteBtn:"Delete",deleteConfirmQuestion:'Are you sure you want to delete "{name}"?',deleteWinesUnassignedOne:"1 wine will be unassigned.",deleteWinesUnassignedMany:"{count} wines will be unassigned.",dialogTitleManage:"Manage Racks",dialogTitleAdd:"Add Rack",dialogTitleEdit:"Edit Rack",dialogTitleDeleteConfirm:"Delete Rack?",sensorManual:"Manual entry",manualLastEntry:"Last entered: {date}",manualReadingTitle:"Manual reading, entered {date} — tap to update",quickEditTitle:"Update the reading",quickEditSave:"Save",positionLabel:"Position on the card",positionAuto:"Automatic: next to the previous rack when there is room",positionNewLine:"Start on a new line",positionFullWidth:"Full width: a line of its own"},vivinoAiSettings:{title:"Settings",alwaysTryAi:"Always try AI when Vivino finds no match",keepMyPhoto:"Always keep my photo when Vivino offers a different one",enableWhisky:'Track whisky and other spirits (offer "Whisky" and "Spirit" as types)',enableCider:'Track cider bottles (offer "Cider" as a type)',showVintage:"Show the vintage on the bottles in the rack view",quickAdd:"Quick add: photograph the label, check, place in one tap (the Add Wine button)",showVivinoAwards:"Show competition medals in the Vivino profile",defaultWineTypeLabel:"Default wine type",dispositionDisplayLabel:"Maturity shown on the bottles in the rack view",dispositionDisplayLetter:"Letter badge",dispositionDisplayLabelText:"Text label",dispositionDisplayDot:"Colored circle",dispositionDisplayOff:"Hidden",languageLabel:"Vivino/AI language",currencyLabel:"Currency",followHa:"Same as Home Assistant: {value}",infoTitle:"Vivino vs AI — What Each Provides",vivinoProvidesTitle:"Vivino provides:",vivinoBottlePhoto:"Bottle photo",vivinoCommunityRating:"Community rating (★) and number of ratings, the vintage's own when Vivino has it",vivinoMarketPrice:"Market price (rarely available)",vivinoDescription:"Wine description (when Vivino has one)",vivinoDrinkingWindow:"The vintage's drinking window",vivinoProfile:"Vivino profile: wine style, structure (body, sweetness, tannin, acidity, fizziness), main flavours, critic reviews and, when the option is ticked, competition medals",vivinoFoodPairings:"Food pairings",vivinoAlcohol:"Alcohol %",vivinoGrapeInfo:"Grape variety, region, country, type (when found)",aiProvidesTitle:"AI provides:",aiEstimatedPrice:"Estimated price (only fills in when Vivino has none)",aiTastingDescription:"Tasting description",aiFoodPairings:"Food pairings (when the wine has none yet)",aiCriticScores:"Critic scores (Wine Spectator, Robert Parker, Jeb Dunnuck, Antonio Galloni)",aiDispositionInfo:"{drinkNow} / {hold} / {pastPeak} + {window}",drinkingWindow:"peak window (and drinking window when Vivino gives none)",aiGrapeInfo:"Grape variety, region, country, type — only when scanning a label photo, not on a refresh",infoNote:"AI never provides a photo, a Vivino community rating or a Vivino profile — when Vivino finds no confident match, AI fills in what it can (mostly price, description, pairings and critic scores), not everything Vivino would have provided.",cardBackgroundLabel:"Card background",cardBackgroundTheme:"Theme default",cardBackgroundUpload:"Upload photo",cardBackgroundChange:"Change",cardBackgroundRemove:"Remove"},camera:{blockedInsecure:"The live camera needs a secure connection. Home Assistant is being served over http://, and browsers only allow camera access over https:// (or on localhost).",notOffered:"This browser does not offer live camera access.",accessDenied:"Camera access was denied. Allow it for this site in your browser settings.",notFound:"No camera found on this device.",busy:"The camera is busy or unavailable — another app may be using it.",genericError:"Could not access the camera{detail}.",fallbackHint:'"Take a photo" opens your device\'s own camera, which works either way; or pick an existing photo from your library.',pointAtLabel:"Point the camera at the wine label",takePhotoBtn:"📷 Take a photo",uploadGalleryBtn:"📁 Upload from gallery",chooseFromLibraryBtn:"📁 Choose from library",takePhotoTitle:"Take photo"},wineList:{scanTitle:"🍽️ Scan List",scannedListTitle:"🍽️ Scanned List",alreadyScannedHintOne:"{n} wine already scanned. Take another photo to add more.",alreadyScannedHintMany:"{n} wines already scanned. Take another photo to add more.",captureSubtitle:"Take a photo of a wine list or receipt to see ratings, scores, and value.",backToResults:"Back to Results ({n})",pointAtList:"Point the camera at the wine list or receipt",analyzingList:"Analyzing list...",geminiReading:"Gemini is reading wines and scoring them",longListsHint:"Long lists may take up to 3 minutes",winesFoundOne:"{n} wine found",winesFoundMany:"{n} wines found",pricesInCurrency:" • Prices in {currency}",getVivinoScoresBtn:"🍇 Get Vivino Scores",scanAnotherPageBtn:"📷 Scan Another Page",inCellarBadge:"IN CELLAR",drinkWindowLabel:"Drink window:",byTheGlassLabel:"By the glass:",sizeLabel:"Size:",vivinoLabel:"Vivino:",greatValue:"Great Value",fairPrice:"Fair Price",typical:"Typical",premium:"Premium",addBtn:"+ Add",buyBtn:"🛒 Buy",noWinesFoundImage:"No wines found in the image. Try a clearer photo.",extractionFailed:"Extraction failed: {error}"},suggest:{bottleOne:"{n} bottle",bottleMany:"{n} bottles",exactWine:"{bottles} of this exact wine already here",wineYears:"{bottles} of this wine here ({years})",wineAlready:"{bottles} of this wine already here",thisWinery:"this winery",fromWinery:"{bottles} from {winery} here",ofKind:"{bottles} of {kind} here",freePlace:"No similar bottle in the cellar yet: here is a free place.",freeElsewhere:"No room near the similar bottles: here is a free place.",matchesRules:"This place matches your preferences.",againstRules:"Outside your preferences: no other free place is suitable."},bottleSizes:{enable:"Manage bottle sizes (half bottle, magnum…)",unitLabel:"Unit of volume",unitAuto:"By country ({unit})",listLabel:"Sizes to offer",nameLabel:"Name",quantityLabel:"Quantity ({unit})",add:"Add a size",edit:"Edit this size",remove:"Delete this size",save:"Save",invalid:"Enter a name and a quantity between {min} and {max}.",inUse:"This size is still used by a bottle or a rack: turn it off instead",changeFailed:"Failed to change the bottle sizes",fieldLabel:"Bottle size",acceptedLabel:"Accepted bottle sizes",acceptedAll:"All",acceptedWarnOne:"1 bottle already there is of another size. It stays where it is.",acceptedWarnMany:"{n} bottles already there are of another size. They stay where they are.",refused:"{size} does not fit there: this place takes {accepted}",noPlace:"This zone does not take this bottle size",labelVolumeUnknown:"The label reads {volume}, which is not one of your sizes. Check the size."},rules:{typesLabel:"Wines wanted here",any:"All",stageAny:"Drink or hold",stageSoon:"To drink soon",stageKeep:"To keep",notePlaceholder:"Hint for the AI (optional), e.g. mostly Bordeaux",hint:"These preferences guide the suggested places. You can still put any bottle anywhere."},plan:{button:"AI placement plan",header:"✨ Placement plan",thinking:"The AI is preparing the plan…",intro:"Untick what you do not want. Nothing moves until you agree.",noRules:"No preferences are set. You can add some in each rack's settings.",limited:"Plan for the first {n} bottles out of {total}.",noPlace:"No free place for this bottle",byCard:"{reason} (chosen by the card, the AI gave no usable place)",apply:"Place ({n})",applying:"Placing…",done:"Bottles placed: {n}.",skipped:"Left out, their place was taken in the meantime: {n}.",undo:"Undo this placement",undoHint:"You can undo as long as this window stays open.",undone:"Placement undone. Bottles unassigned again: {n}.",undoPartial:"Not put back, moved in the meantime: {n}.",failed:"The plan failed: {detail}",applyFailed:"Placement stopped: {detail}"}},toast:{zoneFull:'"{zone}" is full — cannot paste here.',zoneFullMove:'"{zone}" is full — cannot move here.',zoneResizeFailed:"Failed to resize zone",slotDeletedUnassigned:"Slot deleted, wine unassigned",slotDeleted:"Slot deleted",deleteSlotFailed:"Failed to delete slot",wineReordered:"Wine reordered",reorderFailed:"Failed to reorder wine",newestFirstToast:"Newest bottles first",oldestFirstToast:"Oldest bottles first",sortFailed:"Failed to sort",wineUnassigned:"This wine is unassigned",inLocation:"In {location}",rackResizeFailed:"Failed to resize rack",rackTooSmall:"Rack can't get any smaller",deleteSlotConfirmNamed:'Delete Slot {n}? "{name}" will be moved to Unassigned.',deleteSlotConfirm:"Delete Slot {n}?",deleteThisSlotConfirmNamed:'Delete this slot? "{name}" will be moved to Unassigned.',deleteThisSlotConfirm:"Delete this slot?",wineMoved:'Moved "{name}"',moveFailed:"Failed to move wine",wineSwapped:"Swapped wines",wineMovedShort:"Wine moved",moveUndoFailed:"Move failed and could not be undone — check both slots",wineCopied:'Copied "{name}" — tap empty cells or bulk/box zones to paste',winePasted:"Wine pasted! Tap more empty cells or click ✕ to stop.",pasteFailed:"Failed to paste wine.",aiBatchRunning:"Running full AI analysis on all wines...",aiBatchFailedError:"AI Batch failed: {error}",aiBatchComplete:"AI Batch complete! {updated}/{total} updated",errorsCount:"({n} errors)",aiBatchFailed:"AI Batch analysis failed.",dismissSuggestionFailed:"Failed to dismiss the suggestion",changeLanguageFailed:"Failed to change language",changeCurrencyFailed:"Failed to change currency",changeAiFallbackFailed:"Failed to change AI fallback setting",changeEnableWhiskyFailed:"Failed to change the whisky setting",changeEnableCiderFailed:"Failed to change the cider setting",changeShowVintageFailed:"Failed to change the vintage setting",changeQuickAddFailed:"Failed to change the quick add setting",changeShowVivinoAwardsFailed:"Failed to change the medals setting",changeDispositionDisplayFailed:"Failed to change the disposition badge setting",changeDefaultWineTypeFailed:"Failed to change the default wine type",vivinoRefreshing:"Refreshing all wines from Vivino...",vivinoBatchFailedError:"Vivino Batch failed: {error}",vivinoBatchComplete:"Vivino Batch complete! {updated}/{total} updated",vivinoPhotosUpdated:"{n} photos updated",vivinoPhotosKept:"{n} kept",vivinoAiFallbackUsed:"{n} used AI instead",vivinoNoMatch:"{n} no match at all",vivinoBatchRefreshFailed:"Vivino Batch refresh failed.",vivinoSyncing:"Syncing your Vivino cellar & wishlist...",vivinoSyncFailedError:"Vivino sync failed: {error}",vivinoSyncCompleteOne:"Vivino sync complete! {n} bottle imported",vivinoSyncCompleteMany:"Vivino sync complete! {n} bottles imported",vivinoWishlistAdded:"+ {n} to buy list",vivinoPushedCount:"({n} pushed to Vivino)",vivinoRemovedCountOne:"· {n} bottle removed",vivinoRemovedCountMany:"· {n} bottles removed",vivinoSyncFailed:"Vivino sync failed.",vivinoImporting:"Importing your Vivino cellar & wishlist...",vivinoImportFailedError:"Vivino import failed: {error}",vivinoImportCompleteOne:"Vivino import complete! {n} bottle imported",vivinoImportCompleteMany:"Vivino import complete! {n} bottles imported",vivinoImportFailed:"Vivino import failed.",vivinoRemovalChoicesOne:"— {n} removal needs your choice",vivinoRemovalChoicesMany:"— {n} removals need your choice",bottleRemovedMoreToChoose:"Bottle removed — {n} more to choose",bottleRemovedAllResolved:"Bottle removed — all Vivino removals resolved",removeBottleFailed:"Failed to remove the bottle.",vivinoConflictsOne:"— {n} conflict needs your decision",vivinoConflictsMany:"— {n} conflicts need your decision",vivinoConflictUpdatedOne:"Vivino updated to {n} bottle.",vivinoConflictUpdatedMany:"Vivino updated to {n} bottles.",vivinoConflictUpdateFailed:"Failed to update Vivino.",removedFromBuyList:"Removed from buy list",removeFromBuyListFailed:"Failed to remove from buy list",tapToPlace:'Tap a cell to place "{name}"',movedToCellar:'Moved "{name}" to cellar',moveToCellarFailed:"Failed to move to cellar",tapToMove:'Tap a cell to move "{name}"',wineDrunk:"Cheers! {name} is now in History",removeWineFailed:"Failed to remove wine",changeCardBackgroundFailed:"Failed to change the card background",wineDeleted:"{name} deleted"}},fr:{wineType:{red:"Rouge",white:"Blanc","rosé":"Rosé",sparkling:"Pétillant",dessert:"Sucré",whisky:"Whisky",spirit:"Spiritueux",cider:"Cidre"},bottleFields:{winery:"Domaine",distillery:"Distillerie",ciderHouse:"Cidrerie",cask:"Fût",apples:"Pommes",style:"Style",grape:"Cépage",grapeVariety:"Cépage"},storageRowType:{bulk:"Casier en vrac",box:"Caisse à vin",shelf:"Tête-bêche (avant/arrière)",stepped:"Quinconce"},removalReason:{drank:"Bue",gifted:"Offerte",sold:"Vendue",broken:"Cassée",spoiled:"Défectueuse",other:"Autre"},wineLocation:{unassigned:"Non assignée",storage:"Stockage",slot:"Emplacement"},bottleSize:{quarter:"Quart",chopine:"Chopine",half:"Demi-bouteille",half_litre:"Demi-litre",clavelin:"Clavelin",spirits:"Bouteille de spiritueux",standard:"Bouteille",litre:"Litre",magnum:"Magnum",jeroboam:"Jéroboam",rehoboam:"Réhoboam",methuselah:"Mathusalem",salmanazar:"Salmanazar",balthazar:"Balthazar",nebuchadnezzar:"Nabuchodonosor"},foodCategory:{aperitif:"Apéritif & tapas",charcuterie:"Charcuterie",foie_gras:"Foie gras",cheese:"Fromages",seafood:"Fruits de mer",fish:"Poissons",duck:"Canard",poultry:"Volaille",lamb:"Agneau",game:"Gibier",beef:"Bœuf & viandes rouges",pork:"Porc & veau",stew:"Plats mijotés & en sauce",grill:"Grillades & barbecue",spicy:"Cuisine épicée & du monde",pasta:"Pâtes & pizzas",mediterranean:"Cuisine méditerranéenne",salad:"Salades",vegetarian:"Plats végétariens",dessert:"Desserts",other:"Autres accords"},ui:{sectionCard:{loading:"Chargement…",unavailable:"Cork Dork n'est pas disponible.",noSectionNamed:"Aucune section nommée {name}.",chooseSection:"Choisissez une section pour cette carte.",sectionsList:"Sections : {names}",bottlesOne:"{n} bouteille",bottlesMany:"{n} bouteilles",free:"{n} libres",slotTitle:"Rangée {row}, emplacement {col}",addHere:"+ Ajouter une bouteille ici",fullCardOnly:"Déplacer ou copier une bouteille se fait dans la carte Cork Dork complète.",editor:{section:"Section",title:"Titre (facultatif)",showHeader:"Afficher le nombre de bouteilles (et le titre)",language:"Langue (par défaut, celle de votre Home Assistant)"}},common:{nonVintage:"NM",cancel:"Annuler",empty:"Vide",edit:"Modifier",notRated:"Non noté",start:"Démarrer",close:"Fermer",any:"Tous",replace:"remplacer",new:"nouveau{plural}",colonSep:" : ",clearSearch:"Effacer la recherche",save:"Enregistrer"},disposition:{drink:"Boire",drinkNow:"À boire",thisYear:"À boire cette année",atPeak:"À l'apogée",hold:"À garder",pastPeak:"Sur le déclin",past:"Déclin"},arrangement:{header:"🧹 Rangement",intro:"Basé sur l'emplacement actuel de vos bouteilles — il n'y a aucune règle à configurer. Cochez un déplacement une fois que vous l'avez réellement effectué ; rien n'est enregistré avant cela.",emptyState:"Rien à déplacer. Votre cave est en accord avec elle-même.",sectionScatteredTitle:"Dispersés",sectionScatteredBlurb:"Bouteilles d'un même vin réparties à plusieurs endroits.",sectionOutlierTitle:"Intrus",sectionOutlierBlurb:"Casiers presque entièrement dédiés à un seul type de vin, avec une ou deux exceptions.",sectionBuriedTitle:"Difficiles d'accès",sectionBuriedBlurb:"Bouteilles à boire bientôt, coincées derrière celles que vous comptiez garder.",bottleFallback:"Bouteille",recordingBtn:"Enregistrement...",movedOneBtn:"Je l'ai déplacée",movedAllBtn:"J'ai tout déplacé ({n})",leaveAsIsBtn:"Laisser tel quel",notedBtn:"Noté",moveFailedFull:"{label} s'est rempli avant que le déplacement ait pu être enregistré.",moveRecordError:"Impossible d'enregistrer le déplacement : {detail}",findings:{consolidateFallbackName:"Ce vin",consolidateTitle:"{name} — {n} bouteille{plural} dans {m} endroit{placesPlural}",consolidateDetailPartial:"{targetLabel} en contient déjà {held} et peut en accueillir {movable} de plus, pas la totalité des {strays}. Regrouper ce qui rentre réduit déjà la recherche de moitié.",consolidateDetailFull:"{targetLabel} en contient déjà {held} et a de la place pour les {movable} autres.",outlierTitle:"{label} est à {pct} % de type {type}",outlierDetailOne:"Une bouteille n'appartient pas à ce groupe. Rien n'indique que ce casier est réservé au type {type} — mais c'est presque le cas.",outlierDetailMany:"{n} bouteilles n'appartiennent pas à ce groupe. Rien n'indique que ce casier est réservé au type {type} — mais c'est presque le cas.",buriedFallbackName:"Une bouteille",buriedTitleNoYear:"{name} est difficile à atteindre",buriedTitleWithYear:"{name} est à boire avant {year} mais difficile à atteindre",buriedDetailOne:"Elle se trouve à l'emplacement {slot} de {label}, derrière une bouteille à garder. Échangez-les à la main la prochaine fois que la porte est ouverte.",buriedDetailMany:"Elle se trouve à l'emplacement {slot} de {label}, derrière {n} bouteilles à garder. Échangez-les à la main la prochaine fois que la porte est ouverte.",wrongLevelDetailOne:"Elle est sur une planche plus basse de {label} qu'une bouteille à garder — la planche du haut est plus facile d'accès. Échangez-les la prochaine fois que la porte est ouverte.",wrongLevelDetailMany:"Elle est sur une planche plus basse de {label} que {n} bouteilles à garder — la planche du haut est plus facile d'accès. Échangez-les la prochaine fois que la porte est ouverte."}},barcode:{notSupported:"La lecture de code-barres n'est pas prise en charge par ce navigateur. Saisissez le code-barres manuellement ci-dessous.",enterManually:"Saisissez le code-barres manuellement ci-dessous.",pointAtBarcode:"Pointez la caméra vers le code-barres sur la bouteille"},card:{loading:"Chargement de la cave à vin...",noSearchResults:"Aucun vin ne correspond à votre recherche",vivinoBatchScanTitle:"Analyse Vivino groupée",somePhotosQuestion:"Certains vins ont déjà une photo. Que faire de ces photos ?",tryAiNoMatch:"Essayer l'IA pour les vins sans correspondance Vivino fiable",keepExistingPhotos:"Garder mes photos actuelles",replaceWithVivinoPhotos:"Remplacer par les photos Vivino",runAiBatchTitle:"Lancer l'analyse IA groupée ?",runAiBatchBody:"Cela va lancer une analyse IA complète sur les {n} bouteilles. Les bouteilles identiques (même nom, producteur et millésime) ne sont analysées qu'une fois : {m} appels API. Cela peut prendre du temps et consommer un quota IA important.",runOnNWines:"Lancer sur {n} vins",priceLockNote:"Les prix sont ré-estimés, sauf pour les {n} bouteille(s) dont le prix est bloqué, qui restent inchangées.",aiBatchScanBtn:"🤖 Analyse IA groupée",aiScanning:"Analyse IA en cours...",batchScanBtn:"🔎 Analyse groupée",vivinoBatchScanBtn:"🍇 Analyse Vivino groupée",vivinoScanning:"Analyse Vivino en cours...",vivinoSyncBtn:"🔄 Synchro Vivino",vivinoSyncing:"Synchro Vivino en cours...",inventoryBtn:"📦 Inventaire",pairingsBtn:"🍽️ Accords",pairingsTitle:"Trouver un vin pour accompagner votre plat",addWineBtn:"+ Ajouter un vin",fullAiAnalysisTitle:"Analyse IA complète sur tous les vins (disposition, notes, prix, description)",refreshVivinoTitle:"Rafraîchir tous les vins depuis Vivino (notes, description, fenêtre de garde, profil)",importVivinoTitle:"Importer votre cave et la liste des souhaits Vivino dans Cork Dork (n'écrit jamais dans Vivino)",syncVivinoTitle:"Synchronisation bidirectionnelle : importe depuis Vivino et renvoie vos changements Cork Dork",vivinoImporting:"Import Vivino en cours...",vivinoImportBtn:"⬇️ Import Vivino",removeThisBottleTitle:"Retirer cette bouteille ?",removeThisBottleHint:"retirée sur Vivino, archivée dans l'historique ici",removeThisBottleBtn:"Retirer cette bouteille",bottlePositionZone:"zone {zone}",bottlePositionRowSlot:"rangée {row}, emplacement {col}",unknownWine:"Vin inconnu",removalPanelTitle:"🍷 Bouteilles retirées sur Vivino — choisissez lesquelles retirer ici",removalChooseCount:"choisir {n}",removalHint:"Les candidates sont entourées en orange ci-dessous — cliquez sur la bouteille réellement disparue.",conflictPanelTitle:"⚠️ Conflits de synchro — les deux côtés ont changé ; à vous de trancher",conflictCounts:"Vivino : {vivino} · ici : {here}",conflictHint:"Vos bouteilles sont entourées ci-dessous. Corrigez-les si besoin (ouvrir une bouteille pour la retirer, coller pour en ajouter), puis confirmez :",conflictConfirmBtn:"Cork Dork a raison — régler Vivino sur {n}",conflictSyncing:"Synchronisation vers Vivino...",vivinoWineFallback:"Vin Vivino {vid}",syncCountConfirmTitle:"Synchroniser ce nombre vers Vivino ?",syncCountConfirmBodyOne:"Vivino sera réglé sur {n} bouteille — le nombre actuel dans Cork Dork. L'ajustement apparaît dans l'historique de votre cave Vivino et peut y être annulé.",syncCountConfirmBodyMany:"Vivino sera réglé sur {n} bouteilles — le nombre actuel dans Cork Dork. L'ajustement apparaît dans l'historique de votre cave Vivino et peut y être annulé.",syncCountConfirmBtn:"Oui — mettre à jour Vivino",inventoryTitle:"Parcourir l'inventaire complet de la cave",unplacedTitle:"Bouteilles non assignées, pas encore placées",suggestionsTitle:"Suggestions basées sur l'emplacement actuel de vos bouteilles",statBottles:"bouteilles",statCapacity:"capacité",statUnplaced:"non placées",gainTitle:"Plus-value des bouteilles dont le prix d'achat est connu : valeur actuelle moins prix d'achat",statValue:"valeur",statTotalValue:"Valeur totale",tidyUp:"à ranger",tidyUps:"à ranger",allSections:"Toutes les sections",unassignedTab:"Non assignés ({n})",unassignedSectionHeader:"📦 Non assignés ({n})",buyListTab:"Liste d'achat ({n})",manageRacks:"Gérer les racks",vivinoAiSettings:"⚙️ Paramètres",buyListEmpty:"Votre liste d'achat est vide",buyListEmptyHint:"Utilisez 🛒 Liste d'achat dans Ajouter un vin, ou 🛒 Acheter dans le scanner de liste",moveToCellar:"Déplacer vers la cave",addToCellarBtn:"+ Cave",removeFromBuyList:"Retirer de la liste d'achat",unassignedHint:"Ces vins ne sont assignés à aucun rack. Touchez longuement un vin (ou faites-le glisser à la souris), puis touchez une case pour le placer. Un appui court ouvre sa fiche.",cellarEmpty:"Votre cave est vide",cellarEmptyHint:"Touchez « Ajouter un vin » pour commencer votre collection",slot:"Emplacement {n}",sortByDate:"↕ Trier par date",sorting:"Tri en cours…",renumberTitle:"Renuméroter les emplacements selon l'ordre d'ajout des bouteilles",reorderByDateTitle:"Réorganiser par date d'ajout ?",reorderByDateBody:"Chaque bouteille de {zone} est déplacée vers un emplacement correspondant à sa date d'ajout. Tout ordre que vous avez arrangé manuellement est perdu. L'emplacement 1 est la position la plus accessible.",oldestFirst:"Plus anciennes d'abord",newestFirst:"Plus récentes d'abord",oldestFirstTitle:"L'emplacement 1 contient la bouteille présente depuis le plus longtemps dans ce casier — pour un casier que vous remplissez en rangée",newestFirstTitle:"L'emplacement 1 contient la dernière bouteille ajoutée — pour un casier que vous empilez, où la plus récente est sur le dessus",deleteThisSlot:"Supprimer cet emplacement",addBox:"Ajouter une caisse",addSlot:"Ajouter un emplacement",panelStored:"stockées",titleCredit:"créé à l'origine par @ionflarelabs",copyBannerText:"Copie de « {name} » — touchez des cases vides ou des zones casier/caisse pour placer les copies",moveBannerText:"Déplacement de « {name} » — touchez une case pour le placer",buyListMoveBannerText:"Placement de « {name} » — touchez une case dans votre cave",doneBtn:"Terminé",depthPanelRowCol:"Ligne {row}, Col {col}",depthPanelDeepCount:"{n}/{max} en profondeur",rackPanelBottlesCount:"{n}/{max} bouteilles",boxHeader:"Caisse {n} ({size} bouteilles)",shelfGroupHeader:"Planche {n} · {lane}",steppedGroupHeader:"Rangée {n}",shelfFront:"Avant",shelfBack:"Arrière",deepSuffix:"{n} en profondeur",emptyCellTitle:"Vide – Ligne {row}, Col {col}",reorderRackTitle:"Toucher pour voir et réorganiser ce rack"},inventory:{reviewBtn:"🔎 Analyse de l'inventaire",selectedOne:"{n} bouteille sélectionnée",selectedMany:"{n} bouteilles sélectionnées",selectAllShown:"Tout sélectionner ({n})",unselectShown:"Tout désélectionner",unselectAll:"Désélectionner",bulkEditBtn:"✏️ Modifier les données",bulkEditTitleOne:"Modifier {n} bouteille",bulkEditTitleMany:"Modifier {n} bouteilles",bulkEditIntro:"Seuls les champs cochés sont modifiés ; les autres restent tels quels.",bulkGiftYes:"Oui",bulkGiftNo:"Non",bulkGiftClearsPrice:"Un cadeau n'a pas de prix d'achat : celui des bouteilles sélectionnées sera effacé.",bulkDateLabel:"Date d'achat / de réception",bulkApplyOne:"Appliquer à {n} bouteille",bulkApplyMany:"Appliquer à {n} bouteilles",bulkDoneOne:"{n} bouteille modifiée",bulkDoneMany:"{n} bouteilles modifiées",bulkFailed:"Échec de la modification : {error}",reviewTitle:"Analyse de l'inventaire",reviewIntro:"Revérifier chaque bouteille de la cave. Choisissez une source :",title:"📦 Inventaire",tabInventory:"Inventaire",tabHistory:"Historique",loadingHistory:"Chargement de l'historique...",noHistory:"Aucun historique — les bouteilles bues ou retirées apparaissent ici",winesRemoved:"{n} vins retirés",restoreBtn:"Restaurer",clearHistoryBtn:"Effacer l'historique",historyCleared:"Historique effacé",wineRestoredUnassigned:"Vin restauré vers Non assignés",restoreWineFailed:"Échec de la restauration du vin",enrichMissingVivino:"sans accords ni description, jamais vérifiés auprès de Vivino",enrichMissingAI:"sans fenêtre de dégustation ni verdict, jamais analysés par l'IA",enrichRetryVivino:"vérifiés auprès de Vivino, toujours rien — Vivino ajoute des bouteilles au fil du temps",enrichRetryAI:"analysés par l'IA, toujours sans verdict",fillFromVivino:"Compléter depuis Vivino",analyzeWithAi:"Analyser avec l'IA",retryVivino:"Réessayer Vivino",retryAI:"Réessayer l'IA",working:"En cours…",retryVivinoQ:"🍇 Réessayer Vivino ?",fillFromVivinoQ:"🍇 Compléter depuis Vivino ?",retryAiQ:"🤖 Relancer l'analyse IA ?",analyzeWithAiQ:"🤖 Analyser avec l'IA ?",enrichConfirmBodyOne:"{count} vin sera recherché. Il s'agit d'un appel réseau lent et limité en débit — prévoyez que cela prenne du temps, et laissez la fenêtre ouverte jusqu'à la fin.",enrichConfirmBodyMany:"{count} vins seront recherchés un par un. Il s'agit d'un appel réseau lent et limité en débit — prévoyez que cela prenne du temps, et laissez la fenêtre ouverte jusqu'à la fin.",retryExplain:"Ces vins ont déjà été vérifiés et n'ont rien donné. La date de vérification est mise à jour dans tous les cas, pour que vous sachiez toujours quand a eu lieu la dernière tentative.",newExplain:"Certains ne donneront rien de nouveau — toutes les bouteilles n'existent pas dans {source}. Elles passent alors à la ligne « à réessayer » ci-dessous plutôt que de rester ici.",vivinoCatalogue:"le catalogue Vivino",whatAiInfer:"ce que l'IA peut déduire",vivinoFillsExplain:"Complète les accords mets-vins, la description, la note et la photo d'étiquette lorsque Vivino les a. Les valeurs existantes sont conservées.",aiFillsExplain:"Complète le verdict de dégustation, la fenêtre de dégustation et les notes des critiques lorsque l'IA peut les déduire. Les valeurs existantes sont conservées.",dbSize:"Base de données {total} · historique {history} ({share} %) · {wines} vins, {archived} archivés",heavyHistoryHint:"Home Assistant réécrit tout ce fichier à chaque modification — supprimer l'ancien historique accélère chaque modification.",refreshingWines:"Rafraîchissement de {n} vins via {source}…",refreshFailed:"Échec du rafraîchissement : {error}",enrichUpdated:"{n} mis à jour",enrichUnchanged:"{n} n'avaient rien de nouveau sur {source}",enrichErrors:"{n} n'ont pas pu être contactés",enrichRetryNote:"Leur date de vérification est mise à jour — réessayez plus tard.",enrichMoveToRetryNote:"Leur date de vérification est mise à jour ; ils passent à la ligne « à réessayer ».",backupSaved:"Sauvegarde enregistrée — {wines} vins, {cabinets} racks, {buyList} liste d'achat",backupFailed:"Échec de la sauvegarde : {error}",importFailed:"Échec de l'import : {error}",importUpdated:"{updated} vins mis à jour{addedPart}.",importAddedPart:", {n} nouveaux ajoutés",importSuccess:"{n} vins importés avec succès !",importSkippedNoteOne:"{skipped} ligne a gardé son emplacement précédent — l'emplacement indiqué était inconnu, hors limites ou déjà pris.",importSkippedNoteMany:"{skipped} lignes ont gardé leur emplacement précédent — l'emplacement indiqué était inconnu, hors limites ou déjà pris.",invalidBackupWines:"Fichier de sauvegarde invalide : tableau de vins manquant.",invalidBackupCabinets:"Fichier de sauvegarde invalide : tableau de racks manquant.",invalidJsonFile:"Fichier JSON invalide : {error}",restoreFailed:"Échec de la restauration : {error}",restoredCount:"Restauré : {wines} vins, {cabinets} racks, {buyList} éléments de liste d'achat !",savingEllipsis:"Enregistrement…",serverBackupFailed:"Échec de la sauvegarde serveur : {error}",savedToServer:"{wines} vins, {cabinets} racks enregistrés sur le serveur",savedCheckmark:"✅ Enregistré !",listBackupsFailed:"Échec du chargement des sauvegardes : {error}",keepEveryBackup:"Conservation de toutes les sauvegardes serveur.",keepNBackups:"Conservation des {n} sauvegardes serveur les plus récentes.",retentionSaveFailed:"Impossible d'enregistrer la rétention : {error}",deleteFailed:"Échec de la suppression : {error}",deletedFile:"{filename} supprimé",restoredFromServer:"Restauré : {wines} vins, {cabinets} racks depuis {filename}",readyToDrink:"Prêt à boire",filterDrinkNow:"À boire",filterHold:"À garder",filterPastPeak:"Sur le déclin",filterNotAnalyzed:"Non analysé",pairsWith:"Accords avec",anyFood:"Tout accord",pairingTitle:"Que mangez-vous ?",pairingIntro:"Choisissez un plat pour voir les vins qui l'accompagnent.",pairingEmpty:"Aucun vin n'a encore d'accords mets-vins. Une recherche Vivino les ajoute.",pairingBanner:"Accords avec {food}",pairingChange:"Changer",missingPairingsHintOne:"{n} vin n'a pas d'accords. Vivino ou une analyse IA peuvent les compléter.",missingPairingsHintMany:"{n} vins n'ont pas d'accords. Vivino ou une analyse IA peuvent les compléter.",country:"Pays",grape:"Cépage",cabinet:"Rack",minRating:"Note min",maxPrice:"Prix max",pricedOnly:"Vins avec prix uniquement.",vintage:"Millésime",fromPlaceholder:"De",toPlaceholder:"À",byYear:"avant {year}",ofNBottles:"sur {n} bouteilles",estValue:"estimation",searchPlaceholder:"Rechercher des vins...",ascending:"Croissant",descending:"Décroissant",filtersBtn:"⚙︎ Filtres",moreFiltersTitle:"Plus de filtres",sort:{name:"Nom",winery:"Domaine",vintage:"Millésime",type:"Type",rating:"Note",myRating:"Ma note",price:"Prix",drinkBy:"À boire avant",urgency:"Urgence",purchaseDate:"Date d'achat",dateAdded:"Date d'ajout",cabinet:"Rack"},preset:{allLabel:"Tous",allHint:"Tous les vins de la cave",drinkThisYearLabel:"À boire cette année",drinkThisYearHint:"Millésime à boire avant {year} ou plus tôt, ou marqué « À boire » sans année. Exclut les vins sur le déclin.",pastPeakLabel:"Sur le déclin",pastPeakHint:"Marqué « Sur le déclin » par l'analyse IA",unratedLabel:"Non noté",unratedHint:"Vous ne leur avez pas donné de note personnelle",incompleteLabel:"Données manquantes",incompleteHint:"Il manque au moins un élément parmi : accords, description, fenêtre de dégustation, photo d'étiquette",recentLabel:"Ajouté récemment",recentHint:"Ajouté à la cave dans les 30 derniers jours",noPriceLabel:"Sans prix d'achat",noPriceHint:"Ni prix d'achat ni case Cadeau cochée"},winesShown:"{shown} vins affichés sur {total}",filtersActive:" · {n} filtre{plural} actif{plural}",clearAll:"Tout effacer",footerCountAll:"{n} vins",footerCountFiltered:"{shown} vins sur {total}",saveServerBackupTitle:"Enregistrer une sauvegarde datée sur le serveur HA",serverBackupBtn:"Sauvegarde serveur",restoreServerBackupTitle:"Restaurer depuis une sauvegarde serveur",restoringEllipsis:"Restauration…",serverRestoreBtn:"Restauration serveur",downloadBackupTitle:"Télécharger une sauvegarde complète de la cave en JSON",downloadBtn:"Télécharger",restoreFromFileTitle:"Restaurer la cave depuis un fichier de sauvegarde JSON",uploadBtn:"Importer",importCsvTitle:"Importer des vins depuis un fichier CSV ou TSV : un export Cork Dork, un export CellarTracker ou tout tableur avec une colonne Name",importingEllipsis:"Import en cours…",importCsvBtn:"Importer CSV",exportCsvTitle:"Exporter les vins en CSV",exportCsvBtn:"Exporter CSV",serverBackupsTitle:"Sauvegardes serveur",keepTheLast:"Conserver les",allNeverDelete:"Toutes (ne jamais supprimer)",nBackups:"{n} sauvegardes",noServerBackups:"Aucune sauvegarde serveur trouvée. Utilisez « Sauvegarde serveur » pour en créer une.",selectBackupToRestore1:"Sélectionnez une sauvegarde à restaurer — cela va",selectBackupToRestore2:"toutes les données actuelles. {n} stockées, {size} sur le disque.",unreadableFile:"fichier illisible",backupMeta:"{wines} vins, {cabinets} racks · {size}",deleteThisBackup:"Supprimer cette sauvegarde",updateExistingQ:"📄 Mettre à jour les vins existants ?",csvEditedExportNote:"Ce CSV ressemble à un export modifié — certaines lignes portent l'ID d'un vin déjà présent dans votre cave.",rowsMatchExisting:"ligne{plural} correspondant à des vins existants",updateOnlyTouchesNote:"La mise à jour ne touche que les colonnes présentes dans le fichier ; les cellules vides laissent la valeur existante inchangée.",addAllAsNew:"Tout ajouter comme nouveau",updateNWines:"Mettre à jour {n} vin{plural}",restoreBackupQ:"🔄 Restaurer la sauvegarde ?",restoreWillReplaceNote:"Cela va remplacer toutes les données actuelles de votre cave par la sauvegarde. Cette action est irréversible.",backupContains:"La sauvegarde contient :",backupStats:"{wines} vins · {cabinets} racks · {buyList} éléments de liste d'achat",winesWord:"vins",racksWord:"racks",buyListItemsWord:"éléments de liste d'achat",createdLabel:"Créée le : {date}",restoreNowBtn:"Restaurer maintenant",buyAgainOnly:"🛒 À racheter uniquement",noBuyAgain:"Aucun vin marqué « à racheter » pour le moment",buyAgainTitle:"À racheter — dans votre liste d'achat",addNotesBtn:"📝 Ajouter des notes",editNotesBtn:"📝 Notes",myRatingLabel:"Ma note",drinkNotesPlaceholder:"Comment était-il ? Avec quoi l'avez-vous accompagné ?",buyAgainLabel:"À racheter ?",buyAgainHint:"L'ajoute à votre liste d'achat",historySaved:"Enregistré",historySaveFailed:"Échec de l'enregistrement",deleteBtn:"Supprimer",deleteConfirmBtn:"Confirmer",historyEntryDeleted:"Entrée supprimée",deleteHistoryEntryFailed:"Échec de la suppression",csvNoRows:"Le fichier doit contenir une ligne d'en-tête et au moins une ligne de vins.",csvNoNameColumn:"Aucune colonne de nom de vin trouvée. Nommez-la « Name », « Wine Name » ou « Wine ».",csvAllConsumed:"Chaque ligne est marquée comme consommée ou n'a plus de bouteilles, il n'y a donc rien à importer.",csvNoWines:"Aucun vin trouvé dans le fichier.",importDrunkOne:"{n} ligne ignorée car déjà bue ou sans bouteille restante.",importDrunkMany:"{n} lignes ignorées car déjà bues ou sans bouteille restante.",importCappedOne:"{n} ligne indiquait plus de {max} bouteilles ; {max} ont été importées.",importCappedMany:"{n} lignes indiquaient plus de {max} bouteilles ; {max} ont été importées pour chacune.",importNoteStore:"Acheté chez",importNoteLocation:"Emplacement",importNoteBin:"casier",importNoteSize:"Format"},addWine:{title:"Ajouter un vin",titleBuyList:"Ajouter à la liste d'achat",lookingUpBarcode:"Recherche du code-barres...",cancelScan:"Annuler le scan",analyzingLabel:"Analyse de l'étiquette par l'IA...",frontLabelCaptured:"Étiquette avant capturée",addBackPhotoQuestion:"Ajouter aussi une photo de l'étiquette arrière ? Elle contient souvent le millésime (et parfois un code-barres).",addBackPhotoBtn:"📷 Ajouter la photo arrière",skipUseFrontOnly:"Passer, utiliser l'avant seulement",photographBackLabel:"Photographiez maintenant l'étiquette arrière",scanBarcodeTitle:"Scanner le code-barres",scanBarcodeDesc:"Pointez la caméra vers le code-barres de la bouteille",recognizeLabelTitle:"Reconnaître l'étiquette",configureGeminiTitle:"Configurez la clé API Gemini dans les paramètres de l'intégration",takePhotoOfLabel:"Prenez une photo de l'étiquette du vin",requiresGeminiKey:"Nécessite une clé API Gemini dans les paramètres",recognizingLabelVivino:"Reconnaissance de l'étiquette par Vivino...",configureLabelScanTitle:"Connectez-vous à Vivino ou configurez un fournisseur d'IA dans les paramètres de l'intégration",requiresLabelScan:"Nécessite une connexion Vivino ou un fournisseur d'IA dans les paramètres",scanListTitle:"Scanner une liste",scanListDesc:"Photo d'une carte des vins ou d'un reçu — notes et valeur",orEnterManually:"ou entrez manuellement",barcodePlaceholder:"Entrez le code-barres...",lookUpBtn:"Rechercher",orSearchByName:"ou recherchez par nom",searchNamePlaceholder:"Rechercher un nom de vin...",searchBtn:"Rechercher",resultsCount:"{n} résultat{plural} — touchez pour sélectionner",unknownName:"Inconnu",skipManualEntry:"Passer → saisie manuelle",back:"← Retour",next:"Suivant →",wineNameLabel:"Nom du vin *",wineryLabel:"Domaine",vintageLabel:"Millésime",typeLabel:"Type",purchasePriceLabel:"Prix d'achat",currentValueLabel:"Valeur actuelle",regionLabel:"Région",countryLabel:"Pays",grapeVarietyLabel:"Cépage",purchaseDateLabel:"Date d'achat",drinkByLabel:"À boire avant",drinkByPlaceholder:"ex. 2030",notesLabel:"Notes",myRatingLabel:"Ma note",buyListBtnTitle:"Enregistrer dans la liste d'achat plutôt que dans la cave",buyListBtn:"🛒 Liste d'achat",suggestedTitle:"Suggéré — là où se trouvent ses semblables",fullUsage:"Plein · {used}/{capacity}",room:"De la place",oneFree:"1 libre",nFree:"{n} libres",noRoomSplit:"Plus de place là-bas — répartissez la série dans",suggestedTitleByType:"Suggéré — là où ce type est rangé",noRoomPutIn:"Plus de place là-bas — mettez-la dans",orFreeSlotFirst:", ou libérez d'abord un emplacement.",chooseLocation:"Choisir un emplacement",selectCabinetHint:"Choisissez un rack et une position pour cette bouteille",slotsCount:"{rows}×{cols} emplacements",boxShort:"Caisse",shelfShort:"Tête-bêche",fullTitle:"Plein — libérez un emplacement ou augmentez sa capacité",zoneSlot:"emplacement {n}",slotSelected:"Ligne {row}, colonne {col}",slotFree:"Ligne {row}, colonne {col} — libre",slotUsed:"Ligne {row}, colonne {col} — {used}/{depth} : {names}",slotGridLabel:"Emplacements de {cabinet}",nextOpenSlotHint:"Touchez une case, ou continuez pour utiliser la prochaine libre (ligne {row}, colonne {col}).",gridFull:"Tous les emplacements de la grille de ce rack sont pleins — choisissez une zone ou un autre rack.",pickZoneOrSlot:"Choisissez une case de la grille ou une zone.",slotOutside:"Cet emplacement est hors de {cabinet} ({rows} lignes × {cols} colonnes).",slotsTotal:"{n} emplacements",slotOutsideRow:"Cet emplacement est hors de {cabinet} : la ligne {row} a {n} emplacements.",rowIsBinOrBox:"Cette ligne est un casier ou une caisse, pas des emplacements de grille — choisissez-la dans la liste de zones ci-dessus.",slotFull:"Ligne {row}, colonne {col} est pleine ({used}/{depth} de profondeur).",bottlesLabel:"Bouteilles",identicalUnassigned:"Bouteilles identiques, ajoutées sans assignation.",destinationFull:"Cette destination est pleine.",slotsFreeHere:"{n} emplacement{plural} libre{plural} ici.",consecutiveSlots:"Les {n} bouteilles occupent des emplacements libres consécutifs.",confirmAndAdd:"Confirmer et ajouter",nameLabel:"Nom",cabinetLabel:"Rack",positionLabel:"Position",notSpecified:"Non spécifié",addNBottles:"Ajouter {n} bouteilles",noBarcodeMatch:"Aucune correspondance pour ce code-barres.",barcodeLookupFailed:"Échec de la recherche du code-barres.",takePhotoInstead:"{reason} Prenez plutôt une photo de l'étiquette.",enterManually:"{reason} Vous pouvez saisir les détails manuellement.",noResultsFound:"Aucun résultat trouvé. Vous pouvez saisir les détails manuellement.",searchFailed:"Échec de la recherche. Vous pouvez saisir les détails manuellement.",labelRecognitionFailed:"Échec de la reconnaissance de l'étiquette : {error}",unknownError:"Erreur inconnue",labelRecognitionError:"Erreur de reconnaissance de l'étiquette : {msg}",zoneFull:"{label} est pleine ({used}/{capacity}). Libérez un emplacement, ou augmentez sa capacité dans Gérer les racks.",containerFull:"{label} est pleine. Libérez un emplacement, ou augmentez sa capacité dans Gérer les racks.",noFreeSlot:"Plus d'emplacement libre à cette destination.",quickPutIn:"Ranger dans {label}",quickInstead:"{label} est plein : voici la place libre la plus proche.",quickTooMany:"Il n'y a de la place que pour {n} des {count} bouteilles. Choisissez un autre emplacement.",quickNoSuggestion:"Aucune place libre dans la cave pour cette bouteille.",quickAllDetails:"Tous les détails",quickOtherPlace:"Autre emplacement",addToBuyListFailed:"Échec de l'ajout à la liste d'achat.",addWineFailed:"Échec de l'ajout du vin.",thisBox:"Cette caisse",thisBin:"Ce casier",thisShelf:"Ce tête-bêche",thisStepped:"Ce quinconce",posRowCol:"Ligne {row}, Col {col}",vivinoPriceLoading:"Recherche du prix sur Vivino...",vivinoPrice:"Prix actuel sur Vivino : {price}.",vivinoPriceOfVintage:"Prix actuel sur Vivino : {price} pour le {vintage}.",vivinoPriceOtherVintage:"Vivino ne vend qu'un autre millésime : {price} pour le {vintage}.",vivinoPriceUnknownVintage:"Prix Vivino, millésime non précisé : {price}.",vivinoPriceUse:"Utiliser ce prix"},wineDetail:{vivinoProfile:{title:"Profil Vivino",light:"Léger",bold:"Puissant",smooth:"Souple",tannic:"Tannique",dry:"Sec",sweet:"Doux",soft:"Peu acide",acidic:"Acide",gentle:"Peu pétillant",fizzy:"Pétillant",critic:"Critique",medals:{gold:"Or",double_gold:"Double or",silver:"Argent",bronze:"Bronze",commended:"Mention",excellent:"Excellent",remarkable:"Remarquable",exceptional:"Exceptionnel",coup_de_coeur:"Coup de cœur"}},backLabelSuffix:" (étiquette arrière)",backLabelBadge:"Étiquette arrière",frontLabelTitle:"Étiquette avant",enlargePhotoTitle:"Agrandir la photo",replacePhotoTitle:"Remplacer la photo",replaceBackPhotoTitle:"Remplacer la photo de l'étiquette arrière",deletePhotoTitle:"Supprimer la photo",deleteBackPhotoTitle:"Supprimer la photo de l'étiquette arrière",deletePhotoConfirm:"Supprimer la photo de cette bouteille ?",deleteBackPhotoConfirm:"Supprimer la photo de l'étiquette arrière de cette bouteille ?",tapToLocate:"Toucher pour localiser",ratingsCountSuffix:" ({count} avis)",myRating:"Ma note",aiScanBtn:"Analyse IA",priceLockLabel:"Bloquer le prix",priceLockTitle:"Bloqué : les scans IA et Vivino (individuels ou groupés) ne modifient jamais ce prix.",scanLabelBtn:"Étiquette",lookupBtn:"Vivino / IA",lookupTitle:"Mettre à jour les détails de cette bouteille via Vivino ou l'IA",lookupChooserTitle:"Mettre à jour les détails",lookupChooserIntro:"Choisissez une source :",lookupVivinoDesc:"Notes, description, cépages et accords mets-vins depuis Vivino",lookupAiDesc:"Analyse IA complète : disposition, notes, prix, description",scanLabelTitle:"Prendre une nouvelle photo de l'étiquette pour mettre à jour la photo et les détails de cette bouteille",resetAiContentBtn:"Réinitialiser",resetAiContentTitle:"Effacer la description et les accords mets-vins pour que la prochaine recherche Vivino/IA les régénère entièrement (corrige un texte resté dans la mauvaise langue)",resetAiContentConfirm:"Effacer la description et les accords mets-vins de ce vin ? Le prochain rafraîchissement Vivino ou l'Analyse IA les régénérera entièrement.",copyBtn:"Copier",moveBtn:"Déplacer",unassignBtn:"Désassigner",removeBtn:"Retirer",nothingFoundChecked:"rien trouvé · vérifié {date}",recheckedNothingNew:"{date1} · revérifié {date2}, rien de nouveau",wineNameLabel:"Nom du vin",wineryLabel:"Domaine",vintageLabel:"Millésime",typeLabel:"Type",purchasePriceLabel:"Prix d'achat",currentValueLabel:"Valeur actuelle",regionLabel:"Région",countryLabel:"Pays",grapeVarietyLabel:"Cépage",alcoholLabel:"Alcool",alcoholPlaceholder:"ex. 13,5 %",servingTempLabel:"Température idéale",servingTempPlaceholder:"ex. 16-18°C",servingTempPlaceholderF:"ex. 61-64°F",purchaseDateLabel:"Date d'achat",drinkFromLabel:"À boire à partir de",drinkFromPlaceholder:"ex. 2025",drinkByLabel:"À boire avant",drinkByPlaceholder:"ex. 2030",peakWindowLabel:"Apogée (Optionnel)",peakWindowPlaceholder:"ex. 2028-2029 ou 2028",peakEstimateNote:"L'apogée est une estimation de l'IA basée sur le type de vin, pas spécifique à ce millésime. La fenêtre de garde vient de Vivino quand le vin est lié.",notesLabel:"Notes",saving:"Enregistrement...",save:"Enregistrer",priceLabel:"Prix",purchasedLabel:"Acheté le",receivedLabel:"Reçu le",receivedDateLabel:"Reçu le",giftLabel:"🎁 Cadeau",giftTitle:"Reçu en cadeau : pas de prix d'achat",barcodeLabel:"Code-barres",grapeLabel:"Cépage",drinkWindowPrefix:"Fenêtre de dégustation : {window}",tastingNotesTitle:"Notes de dégustation",aromaLabel:"Arôme",aromaPlaceholder:"Fruits rouges, chêne, vanille...",tasteLabel:"Bouche",tastePlaceholder:"Corsé, tannique...",finishLabel:"Finale",finishPlaceholder:"Longue, souple...",overallLabel:"Impression générale",overallPlaceholder:"Impression générale...",noTastingNotes:"Aucune note de dégustation pour le moment. Touchez Modifier pour ajouter vos impressions.",removeWineTitle:"Retirer le vin",removeWineQuestion:"Pourquoi retirez-vous cette bouteille ?",vivinoPhotoAvailableTitle:"Photo Vivino disponible",vivinoPhotoAvailableBody:"Vivino a trouvé une photo différente pour cette bouteille. Garder votre photo actuelle ou utiliser celle de Vivino ?",currentPhotoLabel:"Actuelle",keepMyPhotoBtn:"Garder ma photo",useVivinoPhotoBtn:"Utiliser celle de Vivino",linkVivinoBtn:"Lier une fiche Vivino",linkVivinoChange:"Modifier le lien Vivino",linkTitle:"Lier une fiche Vivino",linkBody:"Retrouvez le vin sur vivino.com et collez ici l'adresse de sa page. Elle devient la référence de ce vin pour les prochaines mises à jour.",linkPlaceholder:"https://www.vivino.com/…/w/12345678",linkSubmit:"Lier",linkInvalid:"Ce n'est pas un lien vers une fiche de vin Vivino (il doit contenir /w/ suivi d'un nombre).",linkNotFound:"Vivino ne connaît aucun vin avec cet identifiant.",linkFailed:"Le lien n'a pas pu être appliqué. Réessayez.",wrongWineBtn:"Ce n'est pas le bon vin",wrongWineFailed:"Impossible d'annuler la correspondance Vivino. Réessayez.",keepPhotoForWine:"Ne plus me proposer de photo pour ce vin",offerPhotoAgainBtn:"Reproposer la photo Vivino",linkedLabel:"Fiche Vivino liée",matchedLabel:"Fiche Vivino (trouvée automatiquement)",linkCurrent:"Lien actuel",linkCurrentManual:"lié à la main",linkCurrentAuto:"trouvé automatiquement",linkRemoveBtn:"Supprimer le lien",linkRemoveConfirm:"Supprimer le lien vers cette fiche Vivino ? Les données déjà récupérées sont conservées.",linkRemoveFailed:"Impossible de supprimer le lien. Réessayez.",noVivinoMatchTitle:"Aucune correspondance Vivino",noPriceFoundTitle:"Aucun prix trouvé",vivinoNoMatchBody:"Vivino n'a pas trouvé de correspondance fiable pour ce vin. Essayer avec l'IA ?",vivinoNoPriceBody:"Vivino n'a pas de prix pour ce vin dans la devise sélectionnée. L'estimer avec l'IA ?",useAiOnceBtn:"Utiliser l'IA une fois",alwaysUseAiBtn:"Toujours utiliser l'IA automatiquement",couldNotIdentifyLabel:"Impossible d'identifier l'étiquette. Essayez une photo plus nette.",labelScanFailed:"Échec du scan de l'étiquette. Veuillez réessayer.",applyNoteConfirm:"Appliquer aussi cette note à vos {count} autre{plural} bouteille{plural} de {name} ?",drinkNowWithWindow:"À boire maintenant • {window}",drinkNowWithPeak:"À boire maintenant • {window} (Apogée : {peak})",drinkNowPlain:"À boire maintenant",holdWithWindow:"À garder • à boire {window}",holdWithPeak:"À garder • à boire {window} (Apogée : {peak})",holdUntil:"À garder jusqu'à {date}",holdPlain:"À garder",pastPeakWithWindow:"Sur le déclin • était {window}",pastPeakWithPeak:"Sur le déclin • était {window} (Apogée : {peak})",pastPeakPlain:"Sur le déclin",chamberingReady:"🌡️ Prêt à servir",chamberingWarmUp:"🌡️ Sortir {duration} avant de servir",chamberingChill:"🧊 Rafraîchir ~15–20 min avant de servir",aiLabel:"IA",drinkBtn:"Boire",drinkTitle:"🍷 Santé !",drinkIntro:"Notez vos impressions — ou passez et ajoutez-les plus tard depuis l'Historique.",drinkNotesPlaceholder:"Comment était-il ? Avec quoi l'avez-vous accompagné ?",buyAgainLabel:"À racheter ?",buyAgainHint:"L'ajoute à votre liste d'achat",drinkConfirmBtn:"Boire",deleteBtn:"Supprimer définitivement",deleteConfirmBtn:"Appuyer à nouveau pour supprimer",deleteHint:"Pour les erreurs ou les tests — non conservé dans l'Historique."},rack:{failedToAddRack:"Échec de l'ajout du rack.",failedToUpdateRack:"Échec de la mise à jour du rack.",failedToDeleteRack:"Échec de la suppression du rack.",failedToReorderRacks:"Échec de la réorganisation des racks.",gridDimensions:"grille {rows} × {cols}",gridDeepSuffix:" × {depth} en profondeur",staggeredRows:"{rows} lignes en quinconce ({pattern})",staggeredBtn:"Lignes en quinconce (ex. 3/2/3/2)",staggeredReset:"En quinconce ✓ — revenir aux lignes pleines",staggeredHint:"Les lignes alternent pleine largeur et un emplacement de moins, décalées d'un demi-emplacement",bottlesCountSuffix:" · {n} bouteille{plural}",shelfCountSuffixOne:" · {n} tête-bêche",shelfCountSuffixMany:" · {n} tête-bêche",boxCountSuffixOne:" · {n} caisse",boxCountSuffixMany:" · {n} caisses",moveUpTitle:"Monter",moveDownTitle:"Descendre",delBtn:"Suppr",addRackBtn:"+ Ajouter un rack",rackNameLabel:"Nom du rack",cabinetSensorsLabel:"Capteurs (température / humidité)",sensorNone:"—",gridLayoutTitle:"Disposition de la grille",styleLabel:"Style du rack",styleGrid:"Grille classique",shelfCountLabel:"Tête-bêche",shelfFrontLabel:"Avant",shelfBackLabel:"Arrière",shelfLevelsLabel:"Rangées par tête-bêche",shelfAlternateHint:"Les quantités avant/arrière s'inversent à chaque rangée d'un tête-bêche (la rangée du bas commence avec le plus grand nombre à l'avant).",shelfNamePlaceholder:"Tête-bêche {n}",bulkCapacityLabel:"Bouteilles",boxCountLabel:"Caisses",secondaryStyleLabel:"Rangement secondaire",secondaryNone:"Aucun",secondaryHint:"Un second rangement, d'un style différent (ou identique), qui vient s'ajouter au-dessus ou en dessous du rangement principal.",secondaryPositionLabel:"Position du rangement secondaire",secondaryAbove:"Au-dessus",secondaryBelow:"En dessous",secondaryGridHint:"Utilise les mêmes colonnes et profondeur que la grille principale.",steppedCountLabel:"Quinconces",steppedFirstRowLabel:"Bouteilles en rangée du bas",steppedRowCountLabel:"Nombre de rangées",steppedNamePlaceholder:"Quinconce {n}",rowsLabel:"Lignes",columnsLabel:"Colonnes",depthLabel:"Profondeur",slotsOption:"Emplacements",zoneNamePlaceholder:"Nom de la zone",newRackName:"Nouveau rack",boxSizeOption:"{s} bout.",colsCount:"{n} colonne{plural}",warningBeforeOne:"Cela laisse 1 bouteille sans emplacement. Elle sera déplacée vers",warningBeforeMany:"Cela laisse {n} bouteilles sans emplacement. Elles seront déplacées vers",warningAfterOne:"— rien n'est supprimé, vous pourrez la remettre où vous voulez.",warningAfterMany:"— rien n'est supprimé, vous pourrez les remettre où vous voulez.",unnamedWine:"Vin sans nom",andNMore:"…et {n} de plus",deletingBtn:"Suppression...",deleteBtn:"Supprimer",deleteConfirmQuestion:"Voulez-vous vraiment supprimer « {name} » ?",deleteWinesUnassignedOne:"1 vin sera désassigné.",deleteWinesUnassignedMany:"{count} vins seront désassignés.",dialogTitleManage:"Gérer les racks",dialogTitleAdd:"Ajouter un rack",dialogTitleEdit:"Modifier le rack",dialogTitleDeleteConfirm:"Supprimer le rack ?",sensorManual:"Saisie manuelle",manualLastEntry:"Dernière saisie : {date}",manualReadingTitle:"Relevé manuel, saisi le {date} — toucher pour mettre à jour",quickEditTitle:"Mettre à jour le relevé",quickEditSave:"Enregistrer",positionLabel:"Position sur la carte",positionAuto:"Automatique : à côté du casier précédent s'il y a la place",positionNewLine:"Commencer sur une nouvelle ligne",positionFullWidth:"Pleine largeur : sur sa propre ligne"},vivinoAiSettings:{title:"Paramètres",alwaysTryAi:"Toujours essayer l'IA quand Vivino ne trouve pas de correspondance",keepMyPhoto:"Toujours garder ma photo quand Vivino en propose une autre",enableWhisky:'Suivre le whisky et les autres spiritueux (proposer "Whisky" et "Spiritueux" comme types)',enableCider:'Suivre les bouteilles de cidre (proposer "Cidre" comme type)',showVintage:"Afficher le millésime sur les bouteilles en vue par sections",quickAdd:"Ajout rapide : photo de l'étiquette, vérification, rangement en un appui (bouton Ajouter un vin)",showVivinoAwards:"Afficher les médailles de concours dans le profil Vivino",defaultWineTypeLabel:"Type de vin par défaut",dispositionDisplayLabel:"Affichage de la maturité sur les pastilles en vue par sections",dispositionDisplayLetter:"Pastille lettre",dispositionDisplayLabelText:"Label texte",dispositionDisplayDot:"Cercle de couleur",dispositionDisplayOff:"Masqué",languageLabel:"Langue Vivino/IA",currencyLabel:"Devise",followHa:"Comme Home Assistant : {value}",infoTitle:"Vivino vs IA — Ce que chacun fournit",vivinoProvidesTitle:"Vivino fournit :",vivinoBottlePhoto:"Photo de la bouteille",vivinoCommunityRating:"Note de la communauté (★) et nombre d'avis, celle du millésime quand Vivino la donne",vivinoMarketPrice:"Prix du marché (rarement disponible)",vivinoDescription:"Description du vin (quand Vivino en a une)",vivinoDrinkingWindow:"Fenêtre de garde du millésime",vivinoProfile:"Profil Vivino : style du vin, structure (corps, sucrosité, tanins, acidité, effervescence), arômes principaux, avis de critiques et, si l'option est cochée, médailles de concours",vivinoFoodPairings:"Accords mets-vins",vivinoAlcohol:"Taux d'alcool",vivinoGrapeInfo:"Cépage, région, pays, type (si trouvés)",aiProvidesTitle:"L'IA fournit :",aiEstimatedPrice:"Prix estimé (uniquement si Vivino n'en a pas)",aiTastingDescription:"Description de dégustation",aiFoodPairings:"Accords mets-vins (si le vin n'en a pas encore)",aiCriticScores:"Notes des critiques (Wine Spectator, Robert Parker, Jeb Dunnuck, Antonio Galloni)",aiDispositionInfo:"{drinkNow} / {hold} / {pastPeak} + {window}",drinkingWindow:"apogée (et fenêtre de garde quand Vivino n'en donne pas)",aiGrapeInfo:"Cépage, région, pays, type — uniquement lors du scan d'une photo d'étiquette, pas lors d'une actualisation",infoNote:"L'IA ne fournit jamais de photo, de note de la communauté Vivino ni de profil Vivino — quand Vivino ne trouve pas de correspondance fiable, l'IA complète ce qu'elle peut (surtout le prix, la description, les accords et les notes des critiques), pas tout ce que Vivino aurait fourni.",cardBackgroundLabel:"Arrière-plan de la carte",cardBackgroundTheme:"Thème par défaut",cardBackgroundUpload:"Importer une photo",cardBackgroundChange:"Changer",cardBackgroundRemove:"Retirer"},camera:{blockedInsecure:"La caméra en direct nécessite une connexion sécurisée. Home Assistant est servi en http://, et les navigateurs n'autorisent l'accès à la caméra qu'en https:// (ou sur localhost).",notOffered:"Ce navigateur ne permet pas l'accès à la caméra en direct.",accessDenied:"L'accès à la caméra a été refusé. Autorisez-le pour ce site dans les paramètres de votre navigateur.",notFound:"Aucune caméra trouvée sur cet appareil.",busy:"La caméra est occupée ou indisponible — une autre application l'utilise peut-être.",genericError:"Impossible d'accéder à la caméra{detail}.",fallbackHint:"« Prendre une photo » ouvre la caméra de votre appareil, qui fonctionne dans tous les cas ; ou choisissez une photo existante dans votre photothèque.",pointAtLabel:"Pointez la caméra vers l'étiquette du vin",takePhotoBtn:"📷 Prendre une photo",uploadGalleryBtn:"📁 Importer depuis la galerie",chooseFromLibraryBtn:"📁 Choisir dans la photothèque",takePhotoTitle:"Prendre une photo"},wineList:{scanTitle:"🍽️ Scanner une liste",scannedListTitle:"🍽️ Liste scannée",alreadyScannedHintOne:"{n} vin déjà scanné. Prenez une autre photo pour en ajouter d'autres.",alreadyScannedHintMany:"{n} vins déjà scannés. Prenez une autre photo pour en ajouter d'autres.",captureSubtitle:"Prenez en photo une carte des vins ou un reçu pour voir les notes et la valeur.",backToResults:"Retour aux résultats ({n})",pointAtList:"Pointez la caméra vers la carte des vins ou le reçu",analyzingList:"Analyse de la liste...",geminiReading:"Gemini lit les vins et les note",longListsHint:"Les longues listes peuvent prendre jusqu'à 3 minutes",winesFoundOne:"{n} vin trouvé",winesFoundMany:"{n} vins trouvés",pricesInCurrency:" • Prix en {currency}",getVivinoScoresBtn:"🍇 Obtenir les notes Vivino",scanAnotherPageBtn:"📷 Scanner une autre page",inCellarBadge:"EN CAVE",drinkWindowLabel:"Fenêtre de dégustation :",byTheGlassLabel:"Au verre :",sizeLabel:"Taille :",vivinoLabel:"Vivino :",greatValue:"Bonne affaire",fairPrice:"Prix correct",typical:"Standard",premium:"Premium",addBtn:"+ Ajouter",buyBtn:"🛒 Acheter",noWinesFoundImage:"Aucun vin trouvé dans l'image. Essayez une photo plus nette.",extractionFailed:"Échec de l'extraction : {error}"},suggest:{bottleOne:"{n} bouteille",bottleMany:"{n} bouteilles",exactWine:"{bottles} de ce vin exact déjà ici",wineYears:"{bottles} de ce vin ici ({years})",wineAlready:"{bottles} de ce vin déjà ici",thisWinery:"ce domaine",fromWinery:"{bottles} de {winery} ici",ofKind:"{bottles} de {kind} ici",freePlace:"Aucune bouteille semblable dans la cave : voici une place libre.",freeElsewhere:"Plus assez de place près des bouteilles semblables : voici une place libre.",matchesRules:"Cet emplacement correspond à vos critères.",againstRules:"Hors de vos critères : aucune autre place libre ne convient."},bottleSizes:{enable:"Gérer les tailles de bouteilles (demi-bouteille, magnum…)",unitLabel:"Unité de volume",unitAuto:"Selon le pays ({unit})",listLabel:"Tailles à proposer",nameLabel:"Nom",quantityLabel:"Quantité ({unit})",add:"Ajouter une taille",edit:"Modifier cette taille",remove:"Supprimer cette taille",save:"Enregistrer",invalid:"Indiquez un nom et une quantité entre {min} et {max}.",inUse:"Cette taille est encore utilisée par une bouteille ou une zone : décochez-la plutôt",changeFailed:"Échec du changement des tailles de bouteilles",fieldLabel:"Taille de bouteille",acceptedLabel:"Tailles de bouteilles acceptées",acceptedAll:"Toutes",acceptedWarnOne:"1 bouteille déjà rangée ici est d'une autre taille. Elle reste à sa place.",acceptedWarnMany:"{n} bouteilles déjà rangées ici sont d'une autre taille. Elles restent à leur place.",refused:"{size} : cette zone n'accepte que {accepted}",noPlace:"Cette zone n'accepte pas cette taille de bouteille",labelVolumeUnknown:"L'étiquette indique {volume}, qui ne correspond à aucune de vos tailles. Vérifiez la taille."},rules:{typesLabel:"Vins souhaités ici",any:"Tous",stageAny:"À boire ou à garder",stageSoon:"À boire bientôt",stageKeep:"À garder",notePlaceholder:"Précision pour l'IA (facultatif), ex. : plutôt des bordeaux",hint:"Ces critères guident les emplacements proposés. Vous pouvez toujours ranger une bouteille ailleurs."},plan:{button:"Plan de rangement par l'IA",header:"✨ Plan de rangement",thinking:"L'IA prépare le plan…",intro:"Décochez ce que vous ne voulez pas. Rien n'est déplacé avant votre accord.",noRules:"Aucun critère n'est défini. Vous pouvez en ajouter dans les réglages de chaque rack.",limited:"Plan pour les {n} premières bouteilles sur {total}.",noPlace:"Aucune place libre pour cette bouteille",byCard:"{reason} (choix de la carte, l'IA n'a pas donné de place utilisable)",apply:"Ranger ({n})",applying:"Rangement…",done:"Bouteilles rangées : {n}.",skipped:"Laissées de côté, leur place a été prise entre-temps : {n}.",undo:"Annuler ce rangement",undoHint:"L'annulation est possible tant que cette fenêtre reste ouverte.",undone:"Rangement annulé. Bouteilles de nouveau non assignées : {n}.",undoPartial:"Non remises, car déplacées entre-temps : {n}.",failed:"Le plan a échoué : {detail}",applyFailed:"Le rangement s'est arrêté : {detail}"}},toast:{zoneFull:"« {zone} » est pleine — impossible de coller ici.",zoneFullMove:"« {zone} » est pleine — impossible de déplacer ici.",zoneResizeFailed:"Échec du redimensionnement de la zone",slotDeletedUnassigned:"Emplacement supprimé, vin non assigné",slotDeleted:"Emplacement supprimé",deleteSlotFailed:"Échec de la suppression de l'emplacement",wineReordered:"Vin réorganisé",reorderFailed:"Échec de la réorganisation du vin",newestFirstToast:"Bouteilles les plus récentes en premier",oldestFirstToast:"Bouteilles les plus anciennes en premier",sortFailed:"Échec du tri",wineUnassigned:"Ce vin n'est pas assigné",inLocation:"Dans {location}",rackResizeFailed:"Échec du redimensionnement du rack",rackTooSmall:"Le rack ne peut pas être plus petit",deleteSlotConfirmNamed:"Supprimer l'emplacement {n} ? « {name} » sera déplacé vers Non assignés.",deleteSlotConfirm:"Supprimer l'emplacement {n} ?",deleteThisSlotConfirmNamed:"Supprimer cet emplacement ? « {name} » sera déplacé vers Non assignés.",deleteThisSlotConfirm:"Supprimer cet emplacement ?",wineMoved:"« {name} » déplacé",moveFailed:"Échec du déplacement du vin",wineSwapped:"Vins échangés",wineMovedShort:"Vin déplacé",moveUndoFailed:"Le déplacement a échoué et n'a pas pu être annulé — vérifiez les deux emplacements",wineCopied:"« {name} » copié — touchez des cases vides ou des zones casier/caisse pour coller",winePasted:"Vin collé ! Touchez d'autres cases vides ou cliquez sur ✕ pour arrêter.",pasteFailed:"Échec du collage du vin.",aiBatchRunning:"Analyse IA complète en cours sur tous les vins...",aiBatchFailedError:"Échec de l'analyse IA groupée : {error}",aiBatchComplete:"Analyse IA par groupée terminée ! {updated}/{total} mis à jour",errorsCount:"({n} erreurs)",aiBatchFailed:"L'analyse IA groupée a échoué.",dismissSuggestionFailed:"Échec du rejet de la suggestion",changeLanguageFailed:"Échec du changement de langue",changeCurrencyFailed:"Échec du changement de devise",changeAiFallbackFailed:"Échec du changement du paramètre de secours IA",changeEnableWhiskyFailed:"Échec du changement du paramètre whisky",changeEnableCiderFailed:"Échec du changement du paramètre cidre",changeShowVintageFailed:"Échec du changement d'affichage du millésime",changeQuickAddFailed:"Échec du changement de l'ajout rapide",changeShowVivinoAwardsFailed:"Échec du changement du paramètre des médailles",changeDispositionDisplayFailed:"Échec du changement d'affichage de la pastille",changeDefaultWineTypeFailed:"Échec du changement du type de vin par défaut",vivinoRefreshing:"Rafraîchissement de tous les vins depuis Vivino...",vivinoBatchFailedError:"Échec de l'analyse Vivino groupée : {error}",vivinoBatchComplete:"Analyse Vivino groupée terminée ! {updated}/{total} mis à jour",vivinoPhotosUpdated:"{n} photos mises à jour",vivinoPhotosKept:"{n} conservées",vivinoAiFallbackUsed:"{n} ont utilisé l'IA à la place",vivinoNoMatch:"{n} aucune correspondance",vivinoBatchRefreshFailed:"Le rafraîchissement Vivino groupée a échoué.",vivinoSyncing:"Synchronisation de votre cave et liste de souhaits Vivino...",vivinoSyncFailedError:"Échec de la synchro Vivino : {error}",vivinoSyncCompleteOne:"Synchro Vivino terminée ! {n} bouteille importée",vivinoSyncCompleteMany:"Synchro Vivino terminée ! {n} bouteilles importées",vivinoWishlistAdded:"+ {n} à la liste d'achat",vivinoPushedCount:"({n} renvoyée(s) vers Vivino)",vivinoRemovedCountOne:"· {n} bouteille retirée",vivinoRemovedCountMany:"· {n} bouteilles retirées",vivinoSyncFailed:"Échec de la synchro Vivino.",vivinoImporting:"Import de votre cave et liste de souhaits Vivino...",vivinoImportFailedError:"Échec de l'import Vivino : {error}",vivinoImportCompleteOne:"Import Vivino terminé ! {n} bouteille importée",vivinoImportCompleteMany:"Import Vivino terminé ! {n} bouteilles importées",vivinoImportFailed:"Échec de l'import Vivino.",vivinoRemovalChoicesOne:"— {n} suppression nécessite votre choix",vivinoRemovalChoicesMany:"— {n} suppressions nécessitent votre choix",bottleRemovedMoreToChoose:"Bouteille retirée — {n} de plus à choisir",bottleRemovedAllResolved:"Bouteille retirée — toutes les suppressions Vivino sont résolues",removeBottleFailed:"Échec du retrait de la bouteille.",vivinoConflictsOne:"— {n} conflit nécessite votre décision",vivinoConflictsMany:"— {n} conflits nécessitent votre décision",vivinoConflictUpdatedOne:"Vivino mis à jour à {n} bouteille.",vivinoConflictUpdatedMany:"Vivino mis à jour à {n} bouteilles.",vivinoConflictUpdateFailed:"Échec de la mise à jour de Vivino.",removedFromBuyList:"Retiré de la liste d'achat",removeFromBuyListFailed:"Échec du retrait de la liste d'achat",tapToPlace:"Touchez une case pour placer « {name} »",movedToCellar:"« {name} » déplacé vers la cave",moveToCellarFailed:"Échec du déplacement vers la cave",tapToMove:"Touchez une case pour déplacer « {name} »",wineDrunk:"Santé ! {name} est maintenant dans l'Historique",removeWineFailed:"Échec du retrait du vin",changeCardBackgroundFailed:"Échec du changement d'arrière-plan",wineDeleted:"{name} supprimé"}},de:{wineType:{red:"Rot",white:"Weiß","rosé":"Rosé",sparkling:"Schaumwein",dessert:"Dessertwein",whisky:"Whisky",spirit:"Spirituose",cider:"Cidre"},bottleFields:{winery:"Weingut",distillery:"Brennerei",ciderHouse:"Cidre-Hersteller",cask:"Fass",apples:"Äpfel",style:"Stil",grape:"Traube",grapeVariety:"Rebsorte"},storageRowType:{bulk:"Sammelfach",box:"Weinkiste",shelf:"Regalboden (vorne/hinten)",stepped:"Versetzte Ablage"},removalReason:{drank:"Getrunken",gifted:"Verschenkt",sold:"Verkauft",broken:"Zerbrochen",spoiled:"Verdorben",other:"Sonstiges"},wineLocation:{unassigned:"Nicht zugeordnet",storage:"Ablage",slot:"Platz"},bottleSize:{quarter:"Viertelflasche",chopine:"Chopine",half:"Halbe Flasche",half_litre:"Halbliterflasche",clavelin:"Clavelin",spirits:"Spirituosenflasche",standard:"Flasche",litre:"Literflasche",magnum:"Magnum",jeroboam:"Jeroboam",rehoboam:"Rehoboam",methuselah:"Methusalem",salmanazar:"Salmanazar",balthazar:"Balthazar",nebuchadnezzar:"Nebukadnezar"},foodCategory:{aperitif:"Aperitif & Häppchen",charcuterie:"Wurstwaren",foie_gras:"Foie gras",cheese:"Käse",seafood:"Meeresfrüchte",fish:"Fisch",duck:"Ente",poultry:"Geflügel",lamb:"Lamm",game:"Wild",beef:"Rind & rotes Fleisch",pork:"Schwein & Kalb",stew:"Eintöpfe & Schmorgerichte",grill:"Gegrilltes & Barbecue",spicy:"Scharfes & Weltküche",pasta:"Pasta & Pizza",mediterranean:"Mittelmeerküche",salad:"Salate",vegetarian:"Vegetarische Gerichte",dessert:"Desserts",other:"Weitere Empfehlungen"},ui:{sectionCard:{loading:"Wird geladen…",unavailable:"Cork Dork ist nicht verfügbar.",noSectionNamed:"Kein Bereich mit dem Namen {name}.",chooseSection:"Wähle einen Bereich für diese Karte.",sectionsList:"Bereiche: {names}",bottlesOne:"{n} Flasche",bottlesMany:"{n} Flaschen",free:"{n} frei",slotTitle:"Reihe {row}, Platz {col}",addHere:"+ Flasche hier hinzufügen",fullCardOnly:"Flaschen verschieben und kopieren geht in der vollständigen Cork Dork-Karte.",editor:{section:"Bereich",title:"Titel (optional)",showHeader:"Flaschenanzahl (und Titel) anzeigen",language:"Sprache (standardmäßig die deines Home Assistant)"}},common:{nonVintage:"o. J.",cancel:"Abbrechen",empty:"Leer",edit:"Bearbeiten",notRated:"Nicht bewertet",start:"Starten",close:"Schließen",any:"Beliebig",replace:"ersetzt",new:"{plural?neue:neuer}",colonSep:": ",clearSearch:"Suche löschen",save:"Speichern"},disposition:{drink:"Trinken",drinkNow:"Jetzt trinken",thisYear:"Dieses Jahr trinken",atPeak:"Auf dem Höhepunkt",hold:"Lagern",pastPeak:"Über dem Höhepunkt",past:"Vorbei"},arrangement:{header:"🧹 Ordnung",intro:"Abgeleitet aus den aktuellen Plätzen deiner Flaschen — es gibt keine Regeln einzustellen. Hake eine Umlagerung erst ab, wenn du sie wirklich gemacht hast; vorher wird nichts gespeichert.",emptyState:"Nichts, was sich zu verschieben lohnt. Dein Keller ist in sich stimmig.",sectionScatteredTitle:"Verstreut",sectionScatteredBlurb:"Flaschen eines Weins an mehreren Stellen.",sectionOutlierTitle:"Ausreißer",sectionOutlierBlurb:"Fächer, die fast nur eine Weinart enthalten, mit ein oder zwei Ausreißern.",sectionBuriedTitle:"Schwer erreichbar",sectionBuriedBlurb:"Bald fällige Flaschen hinter solchen, die du lagern wolltest.",bottleFallback:"Flasche",recordingBtn:"Wird gespeichert...",movedOneBtn:"Erledigt",movedAllBtn:"Alle {n} erledigt",leaveAsIsBtn:"So lassen",notedBtn:"Notiert",moveFailedFull:"{label} war voll, bevor die Umlagerung gespeichert werden konnte.",moveRecordError:"Umlagerung konnte nicht gespeichert werden: {detail}",findings:{consolidateFallbackName:"Dieser Wein",consolidateTitle:"{name} — {n} {plural?Flaschen:Flasche} an {m} {placesPlural?Stellen:Stelle}",consolidateDetailPartial:"{targetLabel} enthält {held} davon und hat Platz für {movable} weitere, nicht für alle {strays}. Zusammenlegen, was passt, halbiert trotzdem die Suche.",consolidateDetailFull:"{targetLabel} enthält bereits {held} davon und hat Platz für die übrigen {movable}.",outlierTitle:"{label} ist zu {pct} % {type}",outlierDetailOne:"Eine Flasche gehört nicht zu dieser Gruppe. Nichts besagt, dass dieses Fach nur für {type} ist — aber fast.",outlierDetailMany:"{n} Flaschen gehören nicht zu dieser Gruppe. Nichts besagt, dass dieses Fach nur für {type} ist — aber fast.",buriedFallbackName:"Eine Flasche",buriedTitleNoYear:"{name} ist schwer erreichbar",buriedTitleWithYear:"{name} ist bis {year} fällig, aber schwer erreichbar",buriedDetailOne:"Sie liegt auf Platz {slot} von {label}, hinter einer Flasche zum Lagern. Tausche sie von Hand, wenn die Tür das nächste Mal offen ist.",buriedDetailMany:"Sie liegt auf Platz {slot} von {label}, hinter {n} Flaschen zum Lagern. Tausche sie von Hand, wenn die Tür das nächste Mal offen ist.",wrongLevelDetailOne:"Sie liegt in {label} auf einem niedrigeren Boden als eine Flasche zum Lagern — der höhere Boden ist leichter erreichbar. Tausche sie, wenn die Tür das nächste Mal offen ist.",wrongLevelDetailMany:"Sie liegt in {label} auf einem niedrigeren Boden als {n} Flaschen zum Lagern — der höhere Boden ist leichter erreichbar. Tausche sie, wenn die Tür das nächste Mal offen ist."}},barcode:{notSupported:"Barcode-Scannen wird in diesem Browser nicht unterstützt. Bitte gib den Barcode unten manuell ein.",enterManually:"Gib den Barcode unten manuell ein.",pointAtBarcode:"Richte die Kamera auf den Barcode der Flasche"},card:{loading:"Weinkeller wird geladen...",noSearchResults:"Keine Weine entsprechen deiner Suche",vivinoBatchScanTitle:"Vivino-Sammelscan",somePhotosQuestion:"Einige Weine haben bereits ein Foto. Was soll mit diesen Fotos passieren?",tryAiNoMatch:"KI für Weine ohne sicheren Vivino-Treffer versuchen",keepExistingPhotos:"Meine Fotos behalten",replaceWithVivinoPhotos:"Durch Vivino-Fotos ersetzen",runAiBatchTitle:"KI-Sammelscan starten?",runAiBatchBody:"Dies startet eine vollständige KI-Analyse aller {n} Flaschen. Identische Flaschen (gleicher Name, Erzeuger und Jahrgang) werden nur einmal analysiert, daher sind {m} API-Aufrufe nötig. Das kann eine Weile dauern und viel KI-Kontingent verbrauchen.",runOnNWines:"Für {n} Weine starten",priceLockNote:"Die aktuellen Preise werden neu geschätzt, außer bei {n} Flasche(n) mit gesperrtem Preis; diese bleiben unverändert.",aiBatchScanBtn:"🤖 KI-Sammelscan",aiScanning:"KI-Scan läuft...",batchScanBtn:"🔎 Sammelanalyse",vivinoBatchScanBtn:"🍇 Vivino-Sammelscan",vivinoScanning:"Vivino-Scan läuft...",vivinoSyncBtn:"🔄 Vivino-Sync",vivinoSyncing:"Vivino-Sync läuft...",inventoryBtn:"📦 Bestand",pairingsBtn:"🍽️ Speisen",pairingsTitle:"Einen Wein zu deinem Essen finden",addWineBtn:"+ Wein hinzufügen",fullAiAnalysisTitle:"Vollständige KI-Analyse aller Weine (Empfehlung, Bewertungen, Preis, Beschreibung)",refreshVivinoTitle:"Alle Weine von Vivino aktualisieren (Bewertungen, Beschreibung, Trinkfenster, Profil)",importVivinoTitle:"Deinen Vivino-Keller und deine Wunschliste in Cork Dork importieren (schreibt nie in Vivino)",syncVivinoTitle:"Zwei-Wege-Sync: von Vivino importieren und deine Cork Dork-Änderungen zurückübertragen",vivinoImporting:"Vivino-Import läuft...",vivinoImportBtn:"⬇️ Vivino-Import",removeThisBottleTitle:"Diese Flasche entfernen?",removeThisBottleHint:"auf Vivino entfernt, hier im Verlauf archiviert",removeThisBottleBtn:"Diese Flasche entfernen",bottlePositionZone:"Zone {zone}",bottlePositionRowSlot:"Reihe {row}, Platz {col}",unknownWine:"Unbekannter Wein",removalPanelTitle:"🍷 Auf Vivino entfernte Flaschen — wähle hier aus, welche entfernt werden sollen",removalChooseCount:"{n} auswählen",removalHint:"Kandidaten sind unten orange umrandet — klicke auf die Flasche, die tatsächlich weg ist.",conflictPanelTitle:"⚠️ Sync-Konflikte — beide Seiten wurden geändert; du entscheidest, was stimmt",conflictCounts:"Vivino: {vivino} · hier: {here}",conflictHint:"Deine Flaschen sind unten umrandet. Korrigiere sie bei Bedarf (Flasche öffnen zum Entfernen, einfügen zum Hinzufügen) und bestätige dann:",conflictConfirmBtn:"Cork Dork stimmt — Vivino auf {n} setzen",conflictSyncing:"Wird mit Vivino synchronisiert...",vivinoWineFallback:"Vivino-Wein {vid}",syncCountConfirmTitle:"Diese Anzahl mit Vivino synchronisieren?",syncCountConfirmBodyOne:"Vivino wird auf {n} Flasche gesetzt — die aktuelle Anzahl in Cork Dork. Die Anpassung erscheint im Verlauf deines Vivino-Kellers und kann dort rückgängig gemacht werden.",syncCountConfirmBodyMany:"Vivino wird auf {n} Flaschen gesetzt — die aktuelle Anzahl in Cork Dork. Die Anpassung erscheint im Verlauf deines Vivino-Kellers und kann dort rückgängig gemacht werden.",syncCountConfirmBtn:"Ja — Vivino aktualisieren",inventoryTitle:"Gesamten Kellerbestand durchsuchen",unplacedTitle:"Flaschen unter „Nicht zugeordnet“, noch in keinem Regal",suggestionsTitle:"Vorschläge, abgeleitet aus den aktuellen Plätzen deiner Flaschen",statBottles:"Flaschen",statCapacity:"Kapazität",statUnplaced:"ohne Platz",gainTitle:"Gewinn bei den Flaschen mit Kaufpreis: aktueller Wert abzüglich der Kosten",statValue:"Wert",statTotalValue:"Gesamtwert",tidyUp:"Aufräumtipp",tidyUps:"Aufräumtipps",allSections:"Alle Bereiche",unassignedTab:"Nicht zugeordnet ({n})",unassignedSectionHeader:"📦 Nicht zugeordnet ({n})",buyListTab:"Einkaufsliste ({n})",manageRacks:"Regale verwalten",vivinoAiSettings:"⚙️ Einstellungen",buyListEmpty:"Deine Einkaufsliste ist leer",buyListEmptyHint:"Nutze 🛒 Einkaufsliste unter „Wein hinzufügen“ oder 🛒 Kaufen im Listen-Scanner",moveToCellar:"In den Keller verschieben",addToCellarBtn:"+ Keller",removeFromBuyList:"Von der Einkaufsliste entfernen",unassignedHint:"Diese Weine sind keinem Regal zugeordnet. Halte einen Wein gedrückt (oder ziehe ihn mit der Maus) und tippe dann auf einen Platz, um ihn abzulegen. Kurzes Tippen öffnet die Details.",cellarEmpty:"Dein Keller ist leer",cellarEmptyHint:"Tippe auf „Wein hinzufügen“, um deine Sammlung aufzubauen",slot:"Platz {n}",sortByDate:"↕ Nach Datum sortieren",sorting:"Wird sortiert…",renumberTitle:"Plätze nach dem Datum nummerieren, an dem die Flaschen hinzugefügt wurden",reorderByDateTitle:"Nach Hinzufügedatum neu ordnen?",reorderByDateBody:"Jede Flasche in {zone} kommt auf einen Platz, der ihrem Hinzufügedatum entspricht. Jede von Hand festgelegte Reihenfolge geht verloren. Platz 1 ist am besten erreichbar.",oldestFirst:"Älteste zuerst",newestFirst:"Neueste zuerst",oldestFirstTitle:"Auf Platz 1 liegt die Flasche, die am längsten in diesem Fach ist — für ein Fach, das du der Reihe nach füllst",newestFirstTitle:"Auf Platz 1 liegt die zuletzt hinzugefügte Flasche — für ein Fach, das du stapelst, mit der neuesten oben",deleteThisSlot:"Diesen Platz löschen",addBox:"Kiste hinzufügen",addSlot:"Platz hinzufügen",panelStored:"gelagert",titleCredit:"ursprünglich erstellt von @ionflarelabs",copyBannerText:"„{name}“ wird kopiert — tippe auf leere Plätze, Fächer oder Kisten, um Kopien abzulegen",moveBannerText:"„{name}“ wird verschoben — tippe auf einen Platz",buyListMoveBannerText:"„{name}“ wird platziert — tippe auf einen Platz in deinem Keller",doneBtn:"Fertig",depthPanelRowCol:"Reihe {row}, Spalte {col}",depthPanelDeepCount:"{n}/{max} tief",rackPanelBottlesCount:"{n}/{max} Flaschen",boxHeader:"Kiste {n} ({size}er)",shelfGroupHeader:"Boden {n} · {lane}",steppedGroupHeader:"Reihe {n}",shelfFront:"Vorne",shelfBack:"Hinten",deepSuffix:"{n} tief",emptyCellTitle:"Leer - Reihe {row}, Spalte {col}",reorderRackTitle:"Tippen, um dieses Regal anzuzeigen und neu zu ordnen"},inventory:{reviewBtn:"🔎 Bestandsanalyse",selectedOne:"{n} Flasche ausgewählt",selectedMany:"{n} Flaschen ausgewählt",selectAllShown:"Alle auswählen ({n})",unselectShown:"Alle abwählen",unselectAll:"Auswahl aufheben",bulkEditBtn:"✏️ Details bearbeiten",bulkEditTitleOne:"{n} Flasche bearbeiten",bulkEditTitleMany:"{n} Flaschen bearbeiten",bulkEditIntro:"Nur die angehakten Felder ändern sich; alles andere bleibt, wie es ist.",bulkGiftYes:"Ja",bulkGiftNo:"Nein",bulkGiftClearsPrice:"Ein Geschenk hat keinen Kaufpreis: Der Preis der ausgewählten Flaschen wird gelöscht.",bulkDateLabel:"Datum des Kaufs / Erhalts",bulkApplyOne:"Auf {n} Flasche anwenden",bulkApplyMany:"Auf {n} Flaschen anwenden",bulkDoneOne:"{n} Flasche aktualisiert",bulkDoneMany:"{n} Flaschen aktualisiert",bulkFailed:"Bearbeiten fehlgeschlagen: {error}",reviewTitle:"Bestandsanalyse",reviewIntro:"Alle Flaschen im Keller erneut prüfen. Wähle eine Quelle:",title:"📦 Bestand",tabInventory:"Bestand",tabHistory:"Verlauf",loadingHistory:"Verlauf wird geladen...",noHistory:"Noch kein Verlauf — Flaschen, die du trinkst oder entfernst, erscheinen hier",winesRemoved:"{n} Weine entnommen",restoreBtn:"Wiederherstellen",clearHistoryBtn:"Verlauf leeren",historyCleared:"Verlauf geleert",wineRestoredUnassigned:"Wein wiederhergestellt unter „Nicht zugeordnet“",restoreWineFailed:"Wein konnte nicht wiederhergestellt werden",enrichMissingVivino:"ohne Speiseempfehlungen oder Beschreibung, nie mit Vivino abgeglichen",enrichMissingAI:"ohne Trinkfenster oder Trinkempfehlung, nie von der KI analysiert",enrichRetryVivino:"mit Vivino abgeglichen, weiterhin nichts — Vivino ergänzt Flaschen aber mit der Zeit",enrichRetryAI:"von der KI analysiert, weiterhin ohne Trinkempfehlung",fillFromVivino:"Aus Vivino ergänzen",analyzeWithAi:"Mit KI analysieren",retryVivino:"Vivino erneut versuchen",retryAI:"KI erneut versuchen",working:"Wird bearbeitet…",retryVivinoQ:"🍇 Vivino erneut versuchen?",fillFromVivinoQ:"🍇 Aus Vivino ergänzen?",retryAiQ:"🤖 KI-Analyse erneut versuchen?",analyzeWithAiQ:"🤖 Mit KI analysieren?",enrichConfirmBodyOne:"{count} Wein wird abgefragt. Das ist ein langsamer, begrenzter Netzwerkaufruf — rechne damit, dass es eine Weile dauert, und lass den Dialog offen, bis er fertig ist.",enrichConfirmBodyMany:"{count} Weine werden einzeln abgefragt. Das ist ein langsamer, begrenzter Netzwerkaufruf — rechne damit, dass es eine Weile dauert, und lass den Dialog offen, bis er fertig ist.",retryExplain:"Diese wurden bereits geprüft und lieferten nichts. Das Prüfdatum wird in jedem Fall aktualisiert, sodass du immer siehst, wann der letzte Versuch war.",newExplain:"Bei einigen wird es nichts Neues geben — nicht jede Flasche ist zu finden über {source}. Diese wandern in die Zeile „erneut versuchen“ unten, statt hier zu bleiben.",vivinoCatalogue:"den Vivino-Katalog",whatAiInfer:"die KI",vivinoFillsExplain:"Ergänzt Speiseempfehlungen, Beschreibung, Bewertung und das Etikettfoto, sofern Vivino sie hat. Vorhandene Werte bleiben erhalten.",aiFillsExplain:"Ergänzt Trinkempfehlung, Trinkfenster und Kritikerwertungen, sofern die KI sie ableiten kann. Vorhandene Werte bleiben erhalten.",dbSize:"Datenbank {total} · Verlauf {history} ({share} %) · {wines} Weine, {archived} archiviert",heavyHistoryHint:"Home Assistant schreibt diese ganze Datei bei jeder Änderung neu — alten Verlauf zu leeren beschleunigt jede Bearbeitung.",refreshingWines:"{n} Weine werden aktualisiert über {source}…",refreshFailed:"Aktualisierung fehlgeschlagen: {error}",enrichUpdated:"{n} aktualisiert",enrichUnchanged:"{n} ohne Neuigkeiten bei {source}",enrichErrors:"{n} nicht erreichbar",enrichRetryNote:"Ihr Prüfdatum wurde aktualisiert — versuch es später erneut.",enrichMoveToRetryNote:"Ihr Prüfdatum wurde aktualisiert; sie wandern in die Zeile „erneut versuchen“.",backupSaved:"Backup gespeichert — {wines} Weine, {cabinets} Regale, {buyList} auf der Einkaufsliste",backupFailed:"Backup fehlgeschlagen: {error}",importFailed:"Import fehlgeschlagen: {error}",importUpdated:"{updated} Weine aktualisiert{addedPart}.",importAddedPart:", {n} neu hinzugefügt",importSuccess:"{n} Weine erfolgreich importiert!",importSkippedNoteOne:"{skipped} Zeile behielt ihren bisherigen Platz — der angegebene Ort war unbekannt, außerhalb des Bereichs oder bereits belegt.",importSkippedNoteMany:"{skipped} Zeilen behielten ihren bisherigen Platz — der angegebene Ort war unbekannt, außerhalb des Bereichs oder bereits belegt.",invalidBackupWines:"Ungültige Backup-Datei: Weinliste fehlt.",invalidBackupCabinets:"Ungültige Backup-Datei: Regalliste fehlt.",invalidJsonFile:"Ungültige JSON-Datei: {error}",restoreFailed:"Wiederherstellung fehlgeschlagen: {error}",restoredCount:"{wines} Weine, {cabinets} Regale und {buyList} Einträge der Einkaufsliste wiederhergestellt!",savingEllipsis:"Wird gespeichert…",serverBackupFailed:"Server-Backup fehlgeschlagen: {error}",savedToServer:"{wines} Weine, {cabinets} Regale auf dem Server gespeichert",savedCheckmark:"✅ Gespeichert!",listBackupsFailed:"Backups konnten nicht aufgelistet werden: {error}",keepEveryBackup:"Alle Server-Backups werden behalten.",keepNBackups:"Die {n} neuesten Server-Backups werden behalten.",retentionSaveFailed:"Aufbewahrung konnte nicht gespeichert werden: {error}",deleteFailed:"Löschen fehlgeschlagen: {error}",deletedFile:"{filename} gelöscht",restoredFromServer:"{wines} Weine, {cabinets} Regale aus {filename} wiederhergestellt",readyToDrink:"Trinkreif",filterDrinkNow:"Jetzt trinken",filterHold:"Lagern",filterPastPeak:"Über dem Höhepunkt",filterNotAnalyzed:"Nicht analysiert",pairsWith:"Passt zu",anyFood:"Beliebiges Essen",pairingTitle:"Was gibt es zu essen?",pairingIntro:"Wähle ein Gericht, um die passenden Weine zu sehen.",pairingEmpty:"Noch kein Wein hat Speiseempfehlungen. Eine Vivino-Abfrage ergänzt sie.",pairingBanner:"Passt zu {food}",pairingChange:"Ändern",missingPairingsHintOne:"{n} Wein hat keine Speiseempfehlungen. Vivino oder eine KI-Analyse kann sie ergänzen.",missingPairingsHintMany:"{n} Weine haben keine Speiseempfehlungen. Vivino oder eine KI-Analyse kann sie ergänzen.",country:"Land",grape:"Traube",cabinet:"Regal",minRating:"Mindestbewertung",maxPrice:"Höchstpreis",pricedOnly:"Nur Weine mit Preis.",vintage:"Jahrgang",fromPlaceholder:"Von",toPlaceholder:"Bis",byYear:"bis {year}",ofNBottles:"von {n} Flaschen",estValue:"geschätzter Wert",searchPlaceholder:"Weine suchen...",ascending:"Aufsteigend",descending:"Absteigend",filtersBtn:"⚙︎ Filter",moreFiltersTitle:"Weitere Filter",sort:{name:"Name",winery:"Weingut",vintage:"Jahrgang",type:"Typ",rating:"Bewertung",myRating:"Meine Bewertung",price:"Preis",drinkBy:"Trinken bis",urgency:"Dringlichkeit",purchaseDate:"Kaufdatum",dateAdded:"Hinzugefügt am",cabinet:"Regal"},preset:{allLabel:"Alle",allHint:"Jeder Wein im Keller",drinkThisYearLabel:"Dieses Jahr trinken",drinkThisYearHint:"Trinken bis {year} oder früher, oder als „Jetzt trinken“ ohne Jahr markiert. Ohne Weine über dem Höhepunkt.",pastPeakLabel:"Über dem Höhepunkt",pastPeakHint:"Von der KI-Analyse als „Über dem Höhepunkt“ markiert",unratedLabel:"Nicht bewertet",unratedHint:"Diesen Weinen hast du noch keine eigene Sternebewertung gegeben",incompleteLabel:"Fehlende Daten",incompleteHint:"Mindestens eines fehlt: Speiseempfehlungen, Beschreibung, Trinkfenster, Etikettfoto",recentLabel:"Kürzlich hinzugefügt",recentHint:"In den letzten 30 Tagen zum Keller hinzugefügt",noPriceLabel:"Ohne Kaufpreis",noPriceHint:"Kein Kaufpreis und nicht als Geschenk markiert"},winesShown:"{shown} von {total} Weinen angezeigt",filtersActive:" · {n} {plural?Filter:Filter} aktiv",clearAll:"Alle zurücksetzen",footerCountAll:"{n} Weine",footerCountFiltered:"{shown} von {total} Weinen",saveServerBackupTitle:"Backup mit Zeitstempel auf dem HA-Server speichern",serverBackupBtn:"Server-Backup",restoreServerBackupTitle:"Aus einem Server-Backup wiederherstellen",restoringEllipsis:"Wird wiederhergestellt…",serverRestoreBtn:"Server-Wiederherstellung",downloadBackupTitle:"Vollständiges Keller-Backup als JSON herunterladen",downloadBtn:"Herunterladen",restoreFromFileTitle:"Keller aus einer JSON-Backup-Datei wiederherstellen",uploadBtn:"Hochladen",importCsvTitle:"Weine aus einer CSV- oder TSV-Datei importieren: ein Cork-Dork-Export, ein CellarTracker-Export oder jede Tabelle mit einer Spalte Name",importingEllipsis:"Wird importiert…",importCsvBtn:"CSV importieren",exportCsvTitle:"Weine als CSV exportieren",exportCsvBtn:"CSV exportieren",serverBackupsTitle:"Server-Backups",keepTheLast:"Aufbewahren",allNeverDelete:"Alle (nie löschen)",nBackups:"{n} Backups",noServerBackups:"Keine Server-Backups gefunden. Erstelle eines mit „Server-Backup“.",selectBackupToRestore1:"Wähle ein Backup zum Wiederherstellen — das",selectBackupToRestore2:"alle aktuellen Daten. {n} gespeichert, {size} auf dem Datenträger.",unreadableFile:"unlesbare Datei",backupMeta:"{wines} Weine, {cabinets} Regale · {size}",deleteThisBackup:"Dieses Backup löschen",updateExistingQ:"📄 Vorhandene Weine aktualisieren?",csvEditedExportNote:"Diese CSV sieht nach einem bearbeiteten Export aus — einige Zeilen tragen die ID eines Weins, der schon in deinem Keller ist.",rowsMatchExisting:"{plural?Zeilen entsprechen:Zeile entspricht} vorhandenen Weinen",updateOnlyTouchesNote:"Beim Aktualisieren werden nur die Spalten der Datei berücksichtigt; leere Zellen lassen den gespeicherten Wert unverändert.",addAllAsNew:"Alle als neu hinzufügen",updateNWines:"{n} {plural?Weine:Wein} aktualisieren",restoreBackupQ:"🔄 Backup wiederherstellen?",restoreWillReplaceNote:"Dies ersetzt alle aktuellen Kellerdaten durch das Backup und kann nicht rückgängig gemacht werden.",backupContains:"Backup enthält:",backupStats:"{wines} Weine · {cabinets} Regale · {buyList} auf der Einkaufsliste",winesWord:"Weine",racksWord:"Regale",buyListItemsWord:"Einträge auf der Einkaufsliste",createdLabel:"Erstellt: {date}",restoreNowBtn:"Jetzt wiederherstellen",buyAgainOnly:"🛒 Nur „Wieder kaufen“",noBuyAgain:"Noch keine Weine als „Wieder kaufen“ markiert",buyAgainTitle:"Wieder kaufen — auf deiner Einkaufsliste",addNotesBtn:"📝 Notizen hinzufügen",editNotesBtn:"📝 Notizen",myRatingLabel:"Meine Bewertung",drinkNotesPlaceholder:"Wie war er? Was gab es dazu?",buyAgainLabel:"Wieder kaufen?",buyAgainHint:"Setzt ihn auf deine Einkaufsliste",historySaved:"Gespeichert",historySaveFailed:"Speichern fehlgeschlagen",deleteBtn:"Löschen",deleteConfirmBtn:"Zum Bestätigen tippen",historyEntryDeleted:"Eintrag gelöscht",deleteHistoryEntryFailed:"Eintrag konnte nicht gelöscht werden",csvNoRows:"Die Datei braucht eine Kopfzeile und mindestens eine Zeile mit Weinen.",csvNoNameColumn:"Keine Spalte mit dem Weinnamen gefunden. Nenne sie „Name“, „Wine Name“ oder „Wine“.",csvAllConsumed:"Jede Zeile ist als getrunken markiert oder hat keine Flaschen mehr, es gibt also nichts zu importieren.",csvNoWines:"Keine Weine in der Datei gefunden.",importDrunkOne:"{n} Zeile übersprungen, da bereits getrunken oder ohne verbleibende Flaschen.",importDrunkMany:"{n} Zeilen übersprungen, da bereits getrunken oder ohne verbleibende Flaschen.",importCappedOne:"{n} Zeile enthielt mehr als {max} Flaschen; {max} wurden dafür importiert.",importCappedMany:"{n} Zeilen enthielten mehr als {max} Flaschen; jeweils {max} wurden importiert.",importNoteStore:"Gekauft bei",importNoteLocation:"Lagerort",importNoteBin:"Fach",importNoteSize:"Flaschengröße"},addWine:{title:"Wein hinzufügen",titleBuyList:"Zur Einkaufsliste",lookingUpBarcode:"Barcode wird gesucht...",cancelScan:"Scan abbrechen",analyzingLabel:"Etikett wird per KI analysiert...",frontLabelCaptured:"Vorderetikett erfasst",addBackPhotoQuestion:"Auch ein Foto des Rückenetiketts hinzufügen? Dort steht oft der Jahrgang (und manchmal ein Barcode).",addBackPhotoBtn:"📷 Rückseite fotografieren",skipUseFrontOnly:"Überspringen, nur Vorderseite",photographBackLabel:"Fotografiere jetzt das Rückenetikett",scanBarcodeTitle:"Barcode scannen",scanBarcodeDesc:"Richte die Kamera auf den Barcode der Flasche",recognizeLabelTitle:"Etikett erkennen",configureGeminiTitle:"Gemini-API-Schlüssel in den Integrationseinstellungen hinterlegen",takePhotoOfLabel:"Mach ein Foto vom Weinetikett",requiresGeminiKey:"Erfordert einen Gemini-API-Schlüssel in den Einstellungen",recognizingLabelVivino:"Etikett wird mit Vivino erkannt...",configureLabelScanTitle:"Melde dich bei Vivino an oder richte in den Integrationseinstellungen einen KI-Anbieter ein",requiresLabelScan:"Erfordert eine Vivino-Anmeldung oder einen KI-Anbieter in den Einstellungen",scanListTitle:"Weinkarte scannen",scanListDesc:"Foto einer Weinkarte oder eines Kassenbons — Bewertungen und Preis-Leistung",orEnterManually:"oder manuell eingeben",barcodePlaceholder:"Barcode eingeben...",lookUpBtn:"Suchen",orSearchByName:"oder nach Namen suchen",searchNamePlaceholder:"Weinnamen suchen...",searchBtn:"Suchen",resultsCount:"{n} {plural?Ergebnisse:Ergebnis} — zum Auswählen tippen",unknownName:"Unbekannt",skipManualEntry:"Überspringen → Manuelle Eingabe",back:"← Zurück",next:"Weiter →",wineNameLabel:"Weinname *",wineryLabel:"Weingut",vintageLabel:"Jahrgang",typeLabel:"Typ",purchasePriceLabel:"Kaufpreis",currentValueLabel:"Aktueller Wert",regionLabel:"Region",countryLabel:"Land",grapeVarietyLabel:"Rebsorte",purchaseDateLabel:"Kaufdatum",drinkByLabel:"Trinken bis",drinkByPlaceholder:"z. B. 2030",notesLabel:"Notizen",myRatingLabel:"Meine Bewertung",buyListBtnTitle:"Auf die Einkaufsliste statt in den Keller",buyListBtn:"🛒 Einkaufsliste",suggestedTitle:"Vorschlag — dort, wo verwandte Weine liegen",fullUsage:"Voll · {used}/{capacity}",room:"Platz",oneFree:"1 frei",nFree:"{n} frei",noRoomSplit:"Dort ist kein Platz mehr — verteile die Flaschen auf",suggestedTitleByType:"Vorschlag — wo diese Weinart liegt",noRoomPutIn:"Dort ist kein Platz mehr — lege sie in",orFreeSlotFirst:", oder gib zuerst einen Platz frei.",chooseLocation:"Lagerort wählen",selectCabinetHint:"Wähle ein Regal und eine Position für diese Flasche",slotsCount:"{rows}×{cols} Plätze",boxShort:"Kiste",shelfShort:"Boden",fullTitle:"Voll — gib einen Platz frei oder erhöhe die Kapazität",zoneSlot:"Platz {n}",slotSelected:"Reihe {row}, Spalte {col}",slotFree:"Reihe {row}, Spalte {col} — frei",slotUsed:"Reihe {row}, Spalte {col} — {used}/{depth}: {names}",slotGridLabel:"Plätze in {cabinet}",nextOpenSlotHint:"Tippe auf einen Platz oder fahre fort, um den nächsten freien zu nehmen (Reihe {row}, Spalte {col}).",gridFull:"Alle Rasterplätze in diesem Regal sind voll — wähle eine Zone oder ein anderes Regal.",pickZoneOrSlot:"Wähle einen Platz im Raster oder eine Zone.",slotOutside:"Dieser Platz liegt außerhalb von {cabinet} ({rows} Reihen × {cols} Spalten).",slotsTotal:"{n} Plätze",slotOutsideRow:"Dieser Platz liegt außerhalb von {cabinet}: Reihe {row} hat {n} Plätze.",rowIsBinOrBox:"Diese Reihe ist ein Fach oder eine Kiste, keine Rasterplätze — wähle sie oben in der Zonenliste aus.",slotFull:"Reihe {row}, Spalte {col} ist voll ({used}/{depth} tief).",bottlesLabel:"Flaschen",identicalUnassigned:"Identische Flaschen, ohne Zuordnung hinzugefügt.",destinationFull:"Dieses Ziel ist voll.",slotsFreeHere:"{n} {plural?Plätze:Platz} hier frei.",consecutiveSlots:"Die {n} Flaschen belegen aufeinanderfolgende freie Plätze.",confirmAndAdd:"Bestätigen & hinzufügen",nameLabel:"Name",cabinetLabel:"Regal",positionLabel:"Position",notSpecified:"Nicht angegeben",addNBottles:"{n} Flaschen hinzufügen",noBarcodeMatch:"Kein Treffer für diesen Barcode.",barcodeLookupFailed:"Barcode-Suche fehlgeschlagen.",takePhotoInstead:"{reason} Fotografiere stattdessen das Etikett.",enterManually:"{reason} Du kannst die Details manuell eingeben.",noResultsFound:"Keine Ergebnisse gefunden. Du kannst die Details manuell eingeben.",searchFailed:"Suche fehlgeschlagen. Du kannst die Details manuell eingeben.",labelRecognitionFailed:"Etikettenerkennung fehlgeschlagen: {error}",unknownError:"Unbekannter Fehler",labelRecognitionError:"Fehler bei der Etikettenerkennung: {msg}",zoneFull:"{label} ist voll ({used}/{capacity}). Gib einen Platz frei oder erhöhe die Kapazität unter „Regale verwalten“.",containerFull:"{label} ist voll. Gib einen Platz frei oder erhöhe die Kapazität unter „Regale verwalten“.",noFreeSlot:"An diesem Ziel ist kein Platz mehr frei.",quickPutIn:"In {label} ablegen",quickInstead:"{label} ist voll: Dies ist der nächste freie Platz.",quickTooMany:"Nur Platz für {n} der {count} Flaschen. Wähle einen anderen Platz.",quickNoSuggestion:"Kein freier Platz im Keller für diese Flasche.",quickAllDetails:"Alle Angaben",quickOtherPlace:"Anderer Platz",addToBuyListFailed:"Hinzufügen zur Einkaufsliste fehlgeschlagen.",addWineFailed:"Wein konnte nicht hinzugefügt werden.",thisBox:"Diese Kiste",thisBin:"Dieses Fach",thisShelf:"Dieser Boden",thisStepped:"Diese versetzte Zone",posRowCol:"Reihe {row}, Spalte {col}",vivinoPriceLoading:"Preis wird auf Vivino gesucht...",vivinoPrice:"Aktueller Preis auf Vivino: {price}.",vivinoPriceOfVintage:"Aktueller Preis auf Vivino: {price} für den {vintage}er.",vivinoPriceOtherVintage:"Vivino verkauft nur einen anderen Jahrgang: {price} für den {vintage}er.",vivinoPriceUnknownVintage:"Vivino-Preis ohne Angabe des Jahrgangs: {price}.",vivinoPriceUse:"Diesen Preis verwenden"},wineDetail:{vivinoProfile:{title:"Vivino-Profil",light:"Leicht",bold:"Kräftig",smooth:"Samtig",tannic:"Tanninig",dry:"Trocken",sweet:"Süß",soft:"Mild",acidic:"Frisch",gentle:"Sanft",fizzy:"Spritzig",critic:"Kritiker",medals:{gold:"Gold",double_gold:"Doppelgold",silver:"Silber",bronze:"Bronze",commended:"Lobende Erwähnung",excellent:"Ausgezeichnet",remarkable:"Bemerkenswert",exceptional:"Außergewöhnlich",coup_de_coeur:"Coup de cœur"}},backLabelSuffix:" (Rückenetikett)",backLabelBadge:"Rückenetikett",frontLabelTitle:"Vorderetikett",enlargePhotoTitle:"Foto vergrößern",replacePhotoTitle:"Foto ersetzen",replaceBackPhotoTitle:"Foto des Rückenetiketts ersetzen",deletePhotoTitle:"Foto löschen",deleteBackPhotoTitle:"Foto des Rückenetiketts löschen",deletePhotoConfirm:"Das Foto dieser Flasche löschen?",deleteBackPhotoConfirm:"Das Foto des Rückenetiketts dieser Flasche löschen?",tapToLocate:"Zum Anzeigen tippen",ratingsCountSuffix:" ({count} Bewertungen)",myRating:"Meine Bewertung",aiScanBtn:"KI-Scan",priceLockLabel:"Preis sperren",priceLockTitle:"Gesperrt: KI- und Vivino-Scans (einzeln oder gesammelt) ändern diesen Preis nie.",scanLabelBtn:"Etikett",lookupBtn:"Vivino / KI",lookupTitle:"Die Details dieser Flasche über Vivino oder KI aktualisieren",lookupChooserTitle:"Details aktualisieren",lookupChooserIntro:"Wähle eine Quelle:",lookupVivinoDesc:"Bewertungen, Beschreibung, Rebsorten und Speiseempfehlungen von Vivino",lookupAiDesc:"Vollständige KI-Analyse: Empfehlung, Bewertungen, Preis, Beschreibung",scanLabelTitle:"Das Etikett neu fotografieren, um Foto und Details dieser Flasche zu aktualisieren",resetAiContentBtn:"Text zurücksetzen",resetAiContentTitle:"Beschreibung und Speiseempfehlungen löschen, damit die nächste Vivino-/KI-Abfrage sie neu erstellt (hilft, wenn ein Text in der falschen Sprache feststeckt)",resetAiContentConfirm:"Beschreibung und Speiseempfehlungen dieses Weins löschen? Die nächste Vivino-Aktualisierung oder KI-Analyse erstellt sie neu.",copyBtn:"Kopieren",moveBtn:"Verschieben",unassignBtn:"Zuordnung aufheben",removeBtn:"Entfernen",nothingFoundChecked:"nichts gefunden · geprüft am {date}",recheckedNothingNew:"{date1} · erneut geprüft am {date2}, nichts Neues",wineNameLabel:"Weinname",wineryLabel:"Weingut",vintageLabel:"Jahrgang",typeLabel:"Typ",purchasePriceLabel:"Kaufpreis",currentValueLabel:"Aktueller Wert",regionLabel:"Region",countryLabel:"Land",grapeVarietyLabel:"Rebsorte",alcoholLabel:"Alkohol",alcoholPlaceholder:"z. B. 13,5 %",servingTempLabel:"Serviertemp.",servingTempPlaceholder:"z. B. 16-18°C",servingTempPlaceholderF:"z. B. 61-64°F",purchaseDateLabel:"Kaufdatum",drinkFromLabel:"Trinken ab",drinkFromPlaceholder:"z. B. 2025",drinkByLabel:"Trinken bis",drinkByPlaceholder:"z. B. 2030",peakWindowLabel:"Höhepunkt (optional)",peakWindowPlaceholder:"z. B. 2028-2029 oder 2028",peakEstimateNote:"Der Höhepunkt ist eine KI-Schätzung anhand der Weinart, nicht speziell für diesen Jahrgang. Das Trinkfenster stammt von Vivino, wenn der Wein verknüpft ist.",notesLabel:"Notizen",saving:"Wird gespeichert...",save:"Speichern",priceLabel:"Preis",purchasedLabel:"Gekauft",receivedLabel:"Erhalten",receivedDateLabel:"Erhalten am",giftLabel:"🎁 Geschenk",giftTitle:"Als Geschenk erhalten: kein Kaufpreis",barcodeLabel:"Barcode",grapeLabel:"Traube",drinkWindowPrefix:"Trinkfenster: {window}",tastingNotesTitle:"Verkostungsnotizen",aromaLabel:"Aroma",aromaPlaceholder:"Beeren, Eiche, Vanille...",tasteLabel:"Geschmack",tastePlaceholder:"Vollmundig, tanninreich...",finishLabel:"Abgang",finishPlaceholder:"Lang, weich...",overallLabel:"Gesamteindruck",overallPlaceholder:"Gesamteindruck...",noTastingNotes:"Noch keine Verkostungsnotizen. Tippe auf Bearbeiten, um deine Eindrücke festzuhalten.",removeWineTitle:"Wein entfernen",removeWineQuestion:"Warum entfernst du diese Flasche?",vivinoPhotoAvailableTitle:"Vivino-Foto verfügbar",vivinoPhotoAvailableBody:"Vivino hat ein anderes Flaschenfoto gefunden. Dein aktuelles Foto behalten oder das von Vivino verwenden?",currentPhotoLabel:"Aktuell",keepMyPhotoBtn:"Mein Foto behalten",useVivinoPhotoBtn:"Vivino-Foto verwenden",linkVivinoBtn:"Vivino-Seite verknüpfen",linkVivinoChange:"Vivino-Verknüpfung ändern",linkTitle:"Vivino-Seite verknüpfen",linkBody:"Suche den Wein auf vivino.com und füge die Adresse seiner Seite hier ein. Sie dient diesem Wein künftig als Referenz für Aktualisierungen.",linkPlaceholder:"https://www.vivino.com/…/w/12345678",linkSubmit:"Verknüpfen",linkInvalid:"Das ist kein Link zu einer Vivino-Weinseite (er sollte /w/ gefolgt von einer Zahl enthalten).",linkNotFound:"Vivino kennt keinen Wein mit dieser ID.",linkFailed:"Die Verknüpfung konnte nicht übernommen werden. Versuch es erneut.",wrongWineBtn:"Nicht der richtige Wein",wrongWineFailed:"Der Vivino-Treffer konnte nicht rückgängig gemacht werden. Versuch es erneut.",keepPhotoForWine:"Für diesen Wein kein anderes Foto mehr vorschlagen",offerPhotoAgainBtn:"Vivino-Foto wieder vorschlagen",linkedLabel:"Verknüpfte Vivino-Seite",matchedLabel:"Vivino-Seite (automatisch gefunden)",linkCurrent:"Aktuelle Verknüpfung",linkCurrentManual:"von Hand verknüpft",linkCurrentAuto:"automatisch gefunden",linkRemoveBtn:"Verknüpfung entfernen",linkRemoveConfirm:"Verknüpfung zu dieser Vivino-Seite entfernen? Bereits abgerufene Daten bleiben erhalten.",linkRemoveFailed:"Die Verknüpfung konnte nicht entfernt werden. Versuch es erneut.",noVivinoMatchTitle:"Kein Vivino-Treffer",noPriceFoundTitle:"Kein Preis gefunden",vivinoNoMatchBody:"Vivino hat keinen sicheren Treffer für diesen Wein gefunden. Stattdessen KI versuchen?",vivinoNoPriceBody:"Vivino hat für diesen Wein keinen Preis in der gewählten Währung. Mit KI schätzen?",useAiOnceBtn:"KI einmal verwenden",alwaysUseAiBtn:"KI immer automatisch verwenden",couldNotIdentifyLabel:"Das Etikett konnte nicht erkannt werden. Versuch es mit einem schärferen Foto.",labelScanFailed:"Etikett-Scan fehlgeschlagen. Bitte versuch es erneut.",applyNoteConfirm:"Diese Notiz auch für deine {count} {plural?anderen Flaschen:andere Flasche} von {name} übernehmen?",drinkNowWithWindow:"Jetzt trinken • {window}",drinkNowWithPeak:"Jetzt trinken • {window} (Höhepunkt: {peak})",drinkNowPlain:"Jetzt trinken",holdWithWindow:"Lagern • trinken {window}",holdWithPeak:"Lagern • trinken {window} (Höhepunkt: {peak})",holdUntil:"Lagern bis {date}",holdPlain:"Lagern",pastPeakWithWindow:"Über dem Höhepunkt • war {window}",pastPeakWithPeak:"Über dem Höhepunkt • war {window} (Höhepunkt war: {peak})",pastPeakPlain:"Über dem Höhepunkt",chamberingReady:"🌡️ Servierfertig",chamberingWarmUp:"🌡️ {duration} vor dem Servieren herausnehmen",chamberingChill:"🧊 Vor dem Servieren ~15–20 Min. kühlen",aiLabel:"KI",drinkBtn:"Trinken",drinkTitle:"🍷 Zum Wohl!",drinkIntro:"Halte fest, wie er war — oder überspringe das und ergänze Notizen später im Verlauf.",drinkNotesPlaceholder:"Wie war er? Was gab es dazu?",buyAgainLabel:"Wieder kaufen?",buyAgainHint:"Setzt ihn auf deine Einkaufsliste",drinkConfirmBtn:"Trinken",deleteBtn:"Endgültig löschen",deleteConfirmBtn:"Zum Löschen erneut tippen",deleteHint:"Für Fehler oder Testeinträge — wird nicht im Verlauf behalten."},rack:{failedToAddRack:"Regal konnte nicht hinzugefügt werden.",failedToUpdateRack:"Regal konnte nicht aktualisiert werden.",failedToDeleteRack:"Regal konnte nicht gelöscht werden.",failedToReorderRacks:"Regale konnten nicht neu angeordnet werden.",gridDimensions:"{rows} × {cols} Raster",gridDeepSuffix:" × {depth} tief",staggeredRows:"{rows} versetzte Reihen ({pattern})",staggeredBtn:"Versetzte Reihen (z. B. 3/2/3/2)",staggeredReset:"Versetzt ✓ — auf volle Reihen zurücksetzen",staggeredHint:"Reihen wechseln zwischen voller Breite und einem Platz weniger, um einen halben Platz versetzt (Wabenregal)",bottlesCountSuffix:" · {n} {plural?Flaschen:Flasche}",shelfCountSuffixOne:" · {n} Boden",shelfCountSuffixMany:" · {n} Böden",boxCountSuffixOne:" · {n} Kiste",boxCountSuffixMany:" · {n} Kisten",moveUpTitle:"Nach oben",moveDownTitle:"Nach unten",delBtn:"Lösch.",addRackBtn:"+ Regal hinzufügen",rackNameLabel:"Regalname",cabinetSensorsLabel:"Sensoren (Temperatur / Luftfeuchtigkeit)",sensorNone:"—",gridLayoutTitle:"Rasteraufbau",styleLabel:"Regalart",styleGrid:"Klassisches Raster",shelfCountLabel:"Böden",shelfFrontLabel:"Vorne",shelfBackLabel:"Hinten",shelfLevelsLabel:"Reihen pro Boden",shelfAlternateHint:"Die Anzahl vorne/hinten wechselt mit jeder Reihe eines Bodens (die unterste Reihe beginnt mit mehr Flaschen vorne).",shelfNamePlaceholder:"Boden {n}",bulkCapacityLabel:"Flaschen",boxCountLabel:"Kisten",secondaryStyleLabel:"Zusätzliche Ablage",secondaryNone:"Keine",secondaryHint:"Eine zweite Ablagezone anderer (oder gleicher) Art, über oder unter der ersten.",secondaryPositionLabel:"Position der zweiten Zone",secondaryAbove:"Darüber",secondaryBelow:"Darunter",secondaryGridHint:"Verwendet dieselben Spalten und dieselbe Tiefe wie das Hauptraster.",steppedCountLabel:"Versetzte Stapel",steppedFirstRowLabel:"Flaschen in der untersten Reihe",steppedRowCountLabel:"Anzahl Reihen",steppedNamePlaceholder:"Versetzter Stapel {n}",rowsLabel:"Reihen",columnsLabel:"Spalten",depthLabel:"Tiefe",slotsOption:"Plätze",zoneNamePlaceholder:"Zonenname",newRackName:"Neues Regal",boxSizeOption:"{s}er",colsCount:"{n} {plural?Spalten:Spalte}",warningBeforeOne:"Dadurch hat 1 Flasche keinen Platz mehr. Sie wird verschoben nach",warningBeforeMany:"Dadurch haben {n} Flaschen keinen Platz mehr. Sie werden verschoben nach",warningAfterOne:"— nichts wird gelöscht, und du kannst sie überall wieder einordnen.",warningAfterMany:"— nichts wird gelöscht, und du kannst sie überall wieder einordnen.",unnamedWine:"Unbenannter Wein",andNMore:"…und {n} weitere",deletingBtn:"Wird gelöscht...",deleteBtn:"Löschen",deleteConfirmQuestion:"Möchtest du „{name}“ wirklich löschen?",deleteWinesUnassignedOne:"1 Wein wird nicht mehr zugeordnet sein.",deleteWinesUnassignedMany:"{count} Weine werden nicht mehr zugeordnet sein.",dialogTitleManage:"Regale verwalten",dialogTitleAdd:"Regal hinzufügen",dialogTitleEdit:"Regal bearbeiten",dialogTitleDeleteConfirm:"Regal löschen?",sensorManual:"Manuelle Eingabe",manualLastEntry:"Zuletzt eingegeben: {date}",manualReadingTitle:"Manueller Messwert, eingegeben am {date} — zum Aktualisieren tippen",quickEditTitle:"Messwert aktualisieren",quickEditSave:"Speichern",positionLabel:"Position auf der Karte",positionAuto:"Automatisch: neben dem vorherigen Regal, wenn Platz ist",positionNewLine:"In neuer Zeile beginnen",positionFullWidth:"Volle Breite: eine eigene Zeile"},vivinoAiSettings:{title:"Einstellungen",alwaysTryAi:"Immer KI versuchen, wenn Vivino keinen Treffer findet",keepMyPhoto:"Immer mein Foto behalten, wenn Vivino ein anderes anbietet",enableWhisky:"Whisky und andere Spirituosen erfassen („Whisky“ und „Spirituose“ als Typ anbieten)",enableCider:"Cidre-Flaschen erfassen („Cidre“ als Typ anbieten)",showVintage:"Jahrgang auf den Flaschen in der Regalansicht anzeigen",quickAdd:"Schnell hinzufügen: Etikett fotografieren, prüfen, mit einem Tipp ablegen (Schaltfläche „Wein hinzufügen“)",showVivinoAwards:"Wettbewerbsmedaillen im Vivino-Profil anzeigen",defaultWineTypeLabel:"Standard-Weinart",dispositionDisplayLabel:"Anzeige der Trinkreife auf den Flaschen in der Regalansicht",dispositionDisplayLetter:"Buchstabe",dispositionDisplayLabelText:"Text",dispositionDisplayDot:"Farbiger Kreis",dispositionDisplayOff:"Ausgeblendet",languageLabel:"Vivino/KI-Sprache",currencyLabel:"Währung",followHa:"Wie Home Assistant: {value}",infoTitle:"Vivino oder KI — was liefert wer",vivinoProvidesTitle:"Vivino liefert:",vivinoBottlePhoto:"Flaschenfoto",vivinoCommunityRating:"Community-Bewertung (★) und Anzahl der Bewertungen, die des Jahrgangs selbst, wenn Vivino sie hat",vivinoMarketPrice:"Marktpreis (selten verfügbar)",vivinoDescription:"Weinbeschreibung (wenn Vivino eine hat)",vivinoDrinkingWindow:"Das Trinkfenster des Jahrgangs",vivinoProfile:"Vivino-Profil: Weinstil, Struktur (Körper, Süße, Tannin, Säure, Perlage), Hauptaromen, Kritiken und, wenn die Option aktiviert ist, Wettbewerbsmedaillen",vivinoFoodPairings:"Speiseempfehlungen",vivinoAlcohol:"Alkohol %",vivinoGrapeInfo:"Rebsorte, Region, Land, Typ (falls gefunden)",aiProvidesTitle:"KI liefert:",aiEstimatedPrice:"Geschätzter Preis (nur wenn Vivino keinen hat)",aiTastingDescription:"Verkostungsbeschreibung",aiFoodPairings:"Speiseempfehlungen (wenn der Wein noch keine hat)",aiCriticScores:"Kritikerwertungen (Wine Spectator, Robert Parker, Jeb Dunnuck, Antonio Galloni)",aiDispositionInfo:"{drinkNow} / {hold} / {pastPeak} + {window}",drinkingWindow:"Höhepunkt (und Trinkfenster, wenn Vivino keines liefert)",aiGrapeInfo:"Rebsorte, Region, Land, Typ — nur beim Scannen eines Etikettfotos, nicht beim Aktualisieren",infoNote:"Die KI liefert nie ein Foto, eine Vivino-Community-Bewertung oder ein Vivino-Profil — findet Vivino keinen sicheren Treffer, ergänzt die KI, was sie kann (vor allem Preis, Beschreibung, Speiseempfehlungen und Kritikerwertungen), nicht alles, was Vivino geliefert hätte.",cardBackgroundLabel:"Kartenhintergrund",cardBackgroundTheme:"Standard des Themes",cardBackgroundUpload:"Foto hochladen",cardBackgroundChange:"Ändern",cardBackgroundRemove:"Entfernen"},camera:{blockedInsecure:"Die Live-Kamera braucht eine sichere Verbindung. Home Assistant wird über http:// bereitgestellt, und Browser erlauben den Kamerazugriff nur über https:// (oder auf localhost).",notOffered:"Dieser Browser bietet keinen Live-Kamerazugriff.",accessDenied:"Der Kamerazugriff wurde verweigert. Erlaube ihn für diese Seite in deinen Browsereinstellungen.",notFound:"Keine Kamera auf diesem Gerät gefunden.",busy:"Die Kamera ist belegt oder nicht verfügbar — vielleicht nutzt sie gerade eine andere App.",genericError:"Auf die Kamera konnte nicht zugegriffen werden{detail}.",fallbackHint:"„Foto aufnehmen“ öffnet die Kamera deines Geräts, das funktioniert in jedem Fall; oder wähle ein vorhandenes Foto aus deiner Mediathek.",pointAtLabel:"Richte die Kamera auf das Weinetikett",takePhotoBtn:"📷 Foto aufnehmen",uploadGalleryBtn:"📁 Aus Galerie hochladen",chooseFromLibraryBtn:"📁 Aus Mediathek wählen",takePhotoTitle:"Foto aufnehmen"},wineList:{scanTitle:"🍽️ Liste scannen",scannedListTitle:"🍽️ Gescannte Liste",alreadyScannedHintOne:"{n} Wein bereits gescannt. Mach ein weiteres Foto, um mehr hinzuzufügen.",alreadyScannedHintMany:"{n} Weine bereits gescannt. Mach ein weiteres Foto, um mehr hinzuzufügen.",captureSubtitle:"Fotografiere eine Weinkarte oder einen Kassenbon, um Bewertungen, Punkte und Preis-Leistung zu sehen.",backToResults:"Zurück zu den Ergebnissen ({n})",pointAtList:"Richte die Kamera auf die Weinkarte oder den Kassenbon",analyzingList:"Liste wird analysiert...",geminiReading:"Gemini liest die Weine und bewertet sie",longListsHint:"Lange Listen können bis zu 3 Minuten dauern",winesFoundOne:"{n} Wein gefunden",winesFoundMany:"{n} Weine gefunden",pricesInCurrency:" • Preise in {currency}",getVivinoScoresBtn:"🍇 Vivino-Bewertungen abrufen",scanAnotherPageBtn:"📷 Weitere Seite scannen",inCellarBadge:"IM KELLER",drinkWindowLabel:"Trinkfenster:",byTheGlassLabel:"Glasweise:",sizeLabel:"Größe:",vivinoLabel:"Vivino:",greatValue:"Top-Preis",fairPrice:"Fairer Preis",typical:"Üblich",premium:"Premium",addBtn:"+ Hinzufügen",buyBtn:"🛒 Kaufen",noWinesFoundImage:"Keine Weine im Bild gefunden. Versuch es mit einem schärferen Foto.",extractionFailed:"Auslesen fehlgeschlagen: {error}"},suggest:{bottleOne:"{n} Flasche",bottleMany:"{n} Flaschen",exactWine:"{bottles} genau dieses Weins bereits hier",wineYears:"{bottles} dieses Weins hier ({years})",wineAlready:"{bottles} dieses Weins bereits hier",thisWinery:"diesem Weingut",fromWinery:"{bottles} von {winery} hier",ofKind:"{bottles} hier: {kind}",freePlace:"Noch keine ähnliche Flasche im Keller: Hier ist ein freier Platz.",freeElsewhere:"Kein Platz mehr bei den ähnlichen Flaschen: Hier ist ein freier Platz.",matchesRules:"Dieser Platz entspricht deinen Vorgaben.",againstRules:"Außerhalb deiner Vorgaben: Kein anderer freier Platz passt."},bottleSizes:{enable:"Flaschengrößen verwalten (halbe Flasche, Magnum…)",unitLabel:"Volumeneinheit",unitAuto:"Nach Land ({unit})",listLabel:"Angebotene Größen",nameLabel:"Name",quantityLabel:"Menge ({unit})",add:"Größe hinzufügen",edit:"Diese Größe bearbeiten",remove:"Diese Größe löschen",save:"Speichern",invalid:"Bitte einen Namen und eine Menge zwischen {min} und {max} angeben.",inUse:"Diese Größe wird noch von einer Flasche oder einem Regal verwendet: schalten Sie sie stattdessen aus",changeFailed:"Flaschengrößen konnten nicht geändert werden",fieldLabel:"Flaschengröße",acceptedLabel:"Akzeptierte Flaschengrößen",acceptedAll:"Alle",acceptedWarnOne:"1 Flasche, die schon dort liegt, hat eine andere Größe. Sie bleibt an ihrem Platz.",acceptedWarnMany:"{n} Flaschen, die schon dort liegen, haben eine andere Größe. Sie bleiben an ihrem Platz.",refused:"{size} passt dort nicht: dieser Platz nimmt nur {accepted}",noPlace:"Dieser Platz nimmt diese Flaschengröße nicht",labelVolumeUnknown:"Auf dem Etikett steht {volume}, das zu keiner deiner Größen passt. Prüfe die Größe."},rules:{typesLabel:"Gewünschte Weine hier",any:"Alle",stageAny:"Trinken oder lagern",stageSoon:"Bald trinken",stageKeep:"Lagern",notePlaceholder:"Hinweis für die KI (optional), z. B. vor allem Bordeaux",hint:"Diese Vorgaben bestimmen die vorgeschlagenen Plätze. Du kannst jede Flasche trotzdem woanders ablegen."},plan:{button:"KI-Einräumplan",header:"✨ Einräumplan",thinking:"Die KI erstellt den Plan…",intro:"Entferne das Häkchen bei allem, was du nicht möchtest. Ohne deine Zustimmung wird nichts verschoben.",noRules:"Es sind keine Vorgaben festgelegt. Du kannst sie in den Einstellungen jedes Regals hinzufügen.",limited:"Plan für die ersten {n} von {total} Flaschen.",noPlace:"Kein freier Platz für diese Flasche",byCard:"{reason} (von der Karte gewählt, die KI nannte keinen brauchbaren Platz)",apply:"Einräumen ({n})",applying:"Wird eingeräumt…",done:"Eingeräumte Flaschen: {n}.",skipped:"Ausgelassen, Platz inzwischen belegt: {n}.",undo:"Einräumen rückgängig machen",undoHint:"Rückgängig machen geht, solange dieses Fenster offen ist.",undone:"Rückgängig gemacht. Wieder nicht zugeordnete Flaschen: {n}.",undoPartial:"Nicht zurückgesetzt, da inzwischen bewegt: {n}.",failed:"Der Plan ist fehlgeschlagen: {detail}",applyFailed:"Das Einräumen wurde abgebrochen: {detail}"}},toast:{zoneFull:"„{zone}“ ist voll — hier kann nicht eingefügt werden.",zoneFullMove:"„{zone}“ ist voll — hierher kann nicht verschoben werden.",zoneResizeFailed:"Größe der Zone konnte nicht geändert werden",slotDeletedUnassigned:"Platz gelöscht, Wein nicht mehr zugeordnet",slotDeleted:"Platz gelöscht",deleteSlotFailed:"Platz konnte nicht gelöscht werden",wineReordered:"Wein umsortiert",reorderFailed:"Wein konnte nicht umsortiert werden",newestFirstToast:"Neueste Flaschen zuerst",oldestFirstToast:"Älteste Flaschen zuerst",sortFailed:"Sortieren fehlgeschlagen",wineUnassigned:"Dieser Wein ist nicht zugeordnet",inLocation:"In {location}",rackResizeFailed:"Größe des Regals konnte nicht geändert werden",rackTooSmall:"Das Regal kann nicht kleiner werden",deleteSlotConfirmNamed:"Platz {n} löschen? „{name}“ wird nach „Nicht zugeordnet“ verschoben.",deleteSlotConfirm:"Platz {n} löschen?",deleteThisSlotConfirmNamed:"Diesen Platz löschen? „{name}“ wird nach „Nicht zugeordnet“ verschoben.",deleteThisSlotConfirm:"Diesen Platz löschen?",wineMoved:"„{name}“ verschoben",moveFailed:"Wein konnte nicht verschoben werden",wineSwapped:"Weine getauscht",wineMovedShort:"Wein verschoben",moveUndoFailed:"Verschieben fehlgeschlagen und konnte nicht rückgängig gemacht werden — prüfe beide Plätze",wineCopied:"„{name}“ kopiert — tippe auf leere Plätze, Fächer oder Kisten zum Einfügen",winePasted:"Wein eingefügt! Tippe auf weitere leere Plätze oder klicke auf ✕ zum Beenden.",pasteFailed:"Wein konnte nicht eingefügt werden.",aiBatchRunning:"Vollständige KI-Analyse aller Weine läuft...",aiBatchFailedError:"KI-Sammelscan fehlgeschlagen: {error}",aiBatchComplete:"KI-Sammelscan abgeschlossen! {updated}/{total} aktualisiert",errorsCount:"({n} Fehler)",aiBatchFailed:"KI-Sammelanalyse fehlgeschlagen.",dismissSuggestionFailed:"Vorschlag konnte nicht verworfen werden",changeLanguageFailed:"Sprache konnte nicht geändert werden",changeCurrencyFailed:"Währung konnte nicht geändert werden",changeAiFallbackFailed:"KI-Ausweichoption konnte nicht geändert werden",changeEnableWhiskyFailed:"Whisky-Einstellung konnte nicht geändert werden",changeEnableCiderFailed:"Cidre-Einstellung konnte nicht geändert werden",changeShowVintageFailed:"Jahrgangsanzeige konnte nicht geändert werden",changeQuickAddFailed:"Einstellung für schnelles Hinzufügen konnte nicht geändert werden",changeShowVivinoAwardsFailed:"Medaillen-Einstellung konnte nicht geändert werden",changeDispositionDisplayFailed:"Anzeige der Trinkreife konnte nicht geändert werden",changeDefaultWineTypeFailed:"Standard-Weinart konnte nicht geändert werden",vivinoRefreshing:"Alle Weine werden von Vivino aktualisiert...",vivinoBatchFailedError:"Vivino-Sammelscan fehlgeschlagen: {error}",vivinoBatchComplete:"Vivino-Sammelscan abgeschlossen! {updated}/{total} aktualisiert",vivinoPhotosUpdated:"{n} Fotos aktualisiert",vivinoPhotosKept:"{n} behalten",vivinoAiFallbackUsed:"{n} stattdessen per KI",vivinoNoMatch:"{n} ganz ohne Treffer",vivinoBatchRefreshFailed:"Vivino-Sammelaktualisierung fehlgeschlagen.",vivinoSyncing:"Dein Vivino-Keller und deine Wunschliste werden synchronisiert...",vivinoSyncFailedError:"Vivino-Sync fehlgeschlagen: {error}",vivinoSyncCompleteOne:"Vivino-Sync abgeschlossen! {n} Flasche importiert",vivinoSyncCompleteMany:"Vivino-Sync abgeschlossen! {n} Flaschen importiert",vivinoWishlistAdded:"+ {n} auf die Einkaufsliste",vivinoPushedCount:"({n} an Vivino übertragen)",vivinoRemovedCountOne:"· {n} Flasche entfernt",vivinoRemovedCountMany:"· {n} Flaschen entfernt",vivinoSyncFailed:"Vivino-Sync fehlgeschlagen.",vivinoImporting:"Dein Vivino-Keller und deine Wunschliste werden importiert...",vivinoImportFailedError:"Vivino-Import fehlgeschlagen: {error}",vivinoImportCompleteOne:"Vivino-Import abgeschlossen! {n} Flasche importiert",vivinoImportCompleteMany:"Vivino-Import abgeschlossen! {n} Flaschen importiert",vivinoImportFailed:"Vivino-Import fehlgeschlagen.",vivinoRemovalChoicesOne:"— {n} Entfernung wartet auf deine Auswahl",vivinoRemovalChoicesMany:"— {n} Entfernungen warten auf deine Auswahl",bottleRemovedMoreToChoose:"Flasche entfernt — noch {n} auszuwählen",bottleRemovedAllResolved:"Flasche entfernt — alle Vivino-Entfernungen erledigt",removeBottleFailed:"Flasche konnte nicht entfernt werden.",vivinoConflictsOne:"— {n} Konflikt wartet auf deine Entscheidung",vivinoConflictsMany:"— {n} Konflikte warten auf deine Entscheidung",vivinoConflictUpdatedOne:"Vivino auf {n} Flasche aktualisiert.",vivinoConflictUpdatedMany:"Vivino auf {n} Flaschen aktualisiert.",vivinoConflictUpdateFailed:"Vivino konnte nicht aktualisiert werden.",removedFromBuyList:"Von der Einkaufsliste entfernt",removeFromBuyListFailed:"Entfernen von der Einkaufsliste fehlgeschlagen",tapToPlace:"Tippe auf einen Platz, um „{name}“ abzulegen",movedToCellar:"„{name}“ in den Keller verschoben",moveToCellarFailed:"Verschieben in den Keller fehlgeschlagen",tapToMove:"Tippe auf einen Platz, um „{name}“ zu verschieben",wineDrunk:"Zum Wohl! {name} ist jetzt im Verlauf",removeWineFailed:"Wein konnte nicht entfernt werden",changeCardBackgroundFailed:"Kartenhintergrund konnte nicht geändert werden",wineDeleted:"{name} gelöscht"}},nl:{wineType:{red:"Rood",white:"Wit","rosé":"Rosé",sparkling:"Mousserend",dessert:"Dessert",whisky:"Whisky",spirit:"Gedistilleerd",cider:"Cider"},bottleFields:{winery:"Wijnhuis",distillery:"Distilleerderij",ciderHouse:"Ciderhuis",cask:"Vat",apples:"Appels",style:"Stijl",grape:"Druif",grapeVariety:"Druivenras"},storageRowType:{bulk:"Bulkbak",box:"Wijnkist",shelf:"Legplank (voor/achter)",stepped:"Verspringende legplank"},removalReason:{drank:"Gedronken",gifted:"Weggegeven",sold:"Verkocht",broken:"Gebroken",spoiled:"Bedorven",other:"Anders"},wineLocation:{unassigned:"Niet toegewezen",storage:"Opslag",slot:"vak"},bottleSize:{quarter:"Kwartfles",chopine:"Chopine",half:"Halve fles",half_litre:"Halveliterfles",clavelin:"Clavelin",spirits:"Sterkedrankfles",standard:"Fles",litre:"Literfles",magnum:"Magnum",jeroboam:"Jeroboam",rehoboam:"Rehoboam",methuselah:"Methusalem",salmanazar:"Salmanazar",balthazar:"Balthazar",nebuchadnezzar:"Nebukadnezar"},foodCategory:{aperitif:"Aperitief & hapjes",charcuterie:"Charcuterie",foie_gras:"Foie gras",cheese:"Kaas",seafood:"Schaal- en schelpdieren",fish:"Vis",duck:"Eend",poultry:"Gevogelte",lamb:"Lam",game:"Wild",beef:"Rund & rood vlees",pork:"Varken & kalf",stew:"Stoofschotels",grill:"Grill & barbecue",spicy:"Pittig & wereldkeuken",pasta:"Pasta & pizza",mediterranean:"Mediterrane keuken",salad:"Salades",vegetarian:"Vegetarische gerechten",dessert:"Desserts",other:"Andere combinaties"},ui:{sectionCard:{loading:"Laden…",unavailable:"Cork Dork is niet beschikbaar.",noSectionNamed:"Geen sectie met de naam {name}.",chooseSection:"Kies een sectie voor deze kaart.",sectionsList:"Secties: {names}",bottlesOne:"{n} fles",bottlesMany:"{n} flessen",free:"{n} vrij",slotTitle:"rij {row}, vak {col}",addHere:"+ Hier een fles toevoegen",fullCardOnly:"Flessen verplaatsen en kopiëren doe je in de volledige Cork Dork-kaart.",editor:{section:"Sectie",title:"Titel (optioneel)",showHeader:"Aantal flessen (en titel) tonen",language:"Taal (standaard die van je Home Assistant)"}},common:{nonVintage:"NV",cancel:"Annuleren",empty:"Leeg",edit:"Bewerken",notRated:"Geen score",start:"Starten",close:"Sluiten",any:"Alle",replace:"vervangt",new:"{plural?nieuwe:nieuwe}",colonSep:": ",clearSearch:"Zoekopdracht wissen",save:"Opslaan"},disposition:{drink:"Drinken",drinkNow:"Nu drinken",thisYear:"Dit jaar drinken",atPeak:"Op hoogtepunt",hold:"Bewaren",pastPeak:"Over hoogtepunt",past:"Voorbij"},arrangement:{header:"🧹 Indeling",intro:"Afgeleid van waar je flessen nu al liggen — er zijn geen regels om in te stellen. Vink een verplaatsing aan zodra je die echt hebt uitgevoerd; daarvoor wordt niets vastgelegd.",emptyState:"Niets dat verplaatst hoeft te worden. Je kelder is het met zichzelf eens.",sectionScatteredTitle:"Verspreid",sectionScatteredBlurb:"Flessen van één wijn die op meerdere plekken liggen.",sectionOutlierTitle:"Buitenbeentjes",sectionOutlierBlurb:"Bakken met bijna alleen één soort wijn, op een verdwaalde fles of twee na.",sectionBuriedTitle:"Moeilijk bereikbaar",sectionBuriedBlurb:"Flessen die binnenkort op moeten, verstopt achter flessen die je wilde bewaren.",bottleFallback:"Fles",recordingBtn:"Vastleggen...",movedOneBtn:"Verplaatst",movedAllBtn:"Alle {n} verplaatst",leaveAsIsBtn:"Laat zo",notedBtn:"Genoteerd",moveFailedFull:"{label} raakte vol voordat de verplaatsing kon worden vastgelegd.",moveRecordError:"Kon de verplaatsing niet vastleggen: {detail}",findings:{consolidateFallbackName:"Deze wijn",consolidateTitle:"{name} — {n} {plural?flessen:fles} op {m} {placesPlural?plekken:plek}",consolidateDetailPartial:"{targetLabel} bevat er {held} en heeft ruimte voor nog {movable}, niet voor alle {strays}. Samenbrengen wat past halveert het zoeken toch al.",consolidateDetailFull:"{targetLabel} bevat er al {held} en heeft ruimte voor de andere {movable}.",outlierTitle:"{label} is voor {pct}% {type}",outlierDetailOne:"Eén fles hoort niet bij die groep. Nergens staat dat deze bak alleen voor {type} is — maar dat is hij bijna.",outlierDetailMany:"{n} flessen horen niet bij die groep. Nergens staat dat deze bak alleen voor {type} is — maar dat is hij bijna.",buriedFallbackName:"Een fles",buriedTitleNoYear:"{name} is moeilijk bereikbaar",buriedTitleWithYear:"{name} moet vóór {year} op maar is moeilijk bereikbaar",buriedDetailOne:"Hij ligt op plek {slot} van {label}, achter een fles die bewaard moet worden. Wissel ze met de hand om als de deur weer openstaat.",buriedDetailMany:"Hij ligt op plek {slot} van {label}, achter {n} flessen die bewaard moeten worden. Wissel ze met de hand om als de deur weer openstaat.",wrongLevelDetailOne:"Hij ligt in {label} op een lagere plank dan een fles die bewaard moet worden — de hogere plank is makkelijker bereikbaar. Wissel ze om als de deur weer openstaat.",wrongLevelDetailMany:"Hij ligt in {label} op een lagere plank dan {n} flessen die bewaard moeten worden — de hogere plank is makkelijker bereikbaar. Wissel ze om als de deur weer openstaat."}},barcode:{notSupported:"Barcodes scannen wordt niet ondersteund in deze browser. Voer de barcode hieronder handmatig in.",enterManually:"Voer de barcode hieronder handmatig in.",pointAtBarcode:"Richt de camera op de barcode van de fles"},card:{loading:"Wijnkelder laden...",noSearchResults:"Geen wijnen gevonden voor je zoekopdracht",vivinoBatchScanTitle:"Vivino-batchscan",somePhotosQuestion:"Sommige wijnen hebben al een foto. Wat moet er met die foto's gebeuren?",tryAiNoMatch:"AI proberen voor wijnen zonder betrouwbare Vivino-match",keepExistingPhotos:"Mijn foto's behouden",replaceWithVivinoPhotos:"Vervangen door Vivino-foto's",runAiBatchTitle:"AI-batchscan uitvoeren?",runAiBatchBody:"Dit start een volledige AI-analyse van alle {n} flessen. Identieke flessen (zelfde naam, producent en jaargang) worden maar één keer geanalyseerd, dus er zijn {m} API-aanroepen nodig. Dit kan even duren en veel AI-tegoed verbruiken.",runOnNWines:"Uitvoeren op {n} wijnen",priceLockNote:"De actuele prijzen worden opnieuw geschat, behalve voor {n} fles(sen) met een vergrendelde prijs; die blijven ongewijzigd.",aiBatchScanBtn:"🤖 AI-batchscan",aiScanning:"AI-scan bezig...",batchScanBtn:"🔎 Batchanalyse",vivinoBatchScanBtn:"🍇 Vivino-batchscan",vivinoScanning:"Vivino-scan bezig...",vivinoSyncBtn:"🔄 Vivino-sync",vivinoSyncing:"Vivino synchroniseren...",inventoryBtn:"📦 Inventaris",pairingsBtn:"🍽️ Wijn & spijs",pairingsTitle:"Vind een wijn bij wat je eet",addWineBtn:"+ Wijn toevoegen",fullAiAnalysisTitle:"Volledige AI-analyse van alle wijnen (advies, scores, prijs, beschrijving)",refreshVivinoTitle:"Alle wijnen vernieuwen vanuit Vivino (scores, beschrijving, drinkvenster, profiel)",importVivinoTitle:"Importeer je Vivino-kelder en verlanglijst in Cork Dork (schrijft nooit naar Vivino)",syncVivinoTitle:"Tweerichtingssynchronisatie: importeer uit Vivino en stuur je Cork Dork-wijzigingen terug",vivinoImporting:"Vivino importeren...",vivinoImportBtn:"⬇️ Vivino-import",removeThisBottleTitle:"Deze fles verwijderen?",removeThisBottleHint:"verwijderd op Vivino, hier gearchiveerd in de geschiedenis",removeThisBottleBtn:"Deze fles verwijderen",bottlePositionZone:"zone {zone}",bottlePositionRowSlot:"rij {row}, vak {col}",unknownWine:"Onbekende wijn",removalPanelTitle:"🍷 Vivino heeft flessen verwijderd — kies hier welke je wilt verwijderen",removalChooseCount:"kies {n}",removalHint:"Kandidaten zijn hieronder oranje omcirkeld — klik op de fles die echt weg is.",conflictPanelTitle:"⚠️ Synchronisatieconflicten — beide kanten zijn gewijzigd; jij beslist wat klopt",conflictCounts:"Vivino: {vivino} · hier: {here}",conflictHint:"Je flessen zijn hieronder omcirkeld. Corrigeer ze indien nodig (open een fles om haar te verwijderen, plak om toe te voegen) en bevestig dan:",conflictConfirmBtn:"Cork Dork klopt — zet Vivino op {n}",conflictSyncing:"Synchroniseren met Vivino...",vivinoWineFallback:"Vivino-wijn {vid}",syncCountConfirmTitle:"Dit aantal naar Vivino synchroniseren?",syncCountConfirmBodyOne:"Vivino wordt ingesteld op {n} fles — het aantal dat nu in Cork Dork staat. De aanpassing verschijnt in je Vivino-kelderhistorie en kan daar ongedaan worden gemaakt.",syncCountConfirmBodyMany:"Vivino wordt ingesteld op {n} flessen — het aantal dat nu in Cork Dork staat. De aanpassing verschijnt in je Vivino-kelderhistorie en kan daar ongedaan worden gemaakt.",syncCountConfirmBtn:"Ja — Vivino bijwerken",inventoryTitle:"Bekijk de volledige kelderinventaris",unplacedTitle:"Niet-toegewezen flessen, nog niet in een rek geplaatst",suggestionsTitle:"Suggesties op basis van waar je flessen nu al liggen",statBottles:"flessen",statCapacity:"capaciteit",statUnplaced:"niet geplaatst",gainTitle:"Winst op de flessen met een aankoopprijs: huidige waarde min wat ze kostten",statValue:"waarde",statTotalValue:"Totale waarde",tidyUp:"opruimtip",tidyUps:"opruimtips",allSections:"Alle secties",unassignedTab:"Niet toegewezen ({n})",unassignedSectionHeader:"📦 Niet toegewezen ({n})",buyListTab:"Kooplijst ({n})",manageRacks:"Rekken beheren",vivinoAiSettings:"⚙️ Instellingen",buyListEmpty:"Je kooplijst is leeg",buyListEmptyHint:"Gebruik 🛒 Kooplijst bij Wijn toevoegen, of 🛒 Kopen in de lijstscanner",moveToCellar:"Naar kelder verplaatsen",addToCellarBtn:"+ Kelder",removeFromBuyList:"Van kooplijst verwijderen",unassignedHint:"Deze wijnen zijn aan geen enkel rek toegewezen. Houd een wijn ingedrukt (of sleep hem met de muis) en tik dan op een vak om hem te plaatsen. Kort tikken opent de details.",cellarEmpty:"Je kelder is leeg",cellarEmptyHint:"Tik op 'Wijn toevoegen' om je collectie op te bouwen",slot:"Vak {n}",sortByDate:"↕ Sorteren op datum",sorting:"Sorteren…",renumberTitle:"Vakken hernummeren op volgorde van toevoegen",reorderByDateTitle:"Herordenen op datum van toevoegen?",reorderByDateBody:"Elke fles in {zone} gaat naar een vak dat past bij wanneer hij is toegevoegd. Een volgorde die je zelf hebt aangebracht gaat verloren. Vak 1 is de best bereikbare plek.",oldestFirst:"Oudste eerst",newestFirst:"Nieuwste eerst",oldestFirstTitle:"Vak 1 bevat de fles die het langst in deze bak ligt — voor een bak die je op een rij vult",newestFirstTitle:"Vak 1 bevat de fles die je het laatst hebt toegevoegd — voor een bak die je stapelt, met de nieuwste bovenop",deleteThisSlot:"Dit vak verwijderen",addBox:"Kist toevoegen",addSlot:"Vak toevoegen",panelStored:"opgeslagen",titleCredit:"oorspronkelijk gemaakt door @ionflarelabs",copyBannerText:"'{name}' kopiëren — tik op lege vakken, bakken of kisten om kopieën te plaatsen",moveBannerText:"'{name}' verplaatsen — tik op een vak om de wijn te plaatsen",buyListMoveBannerText:"'{name}' plaatsen — tik op een vak in je kelder",doneBtn:"Klaar",depthPanelRowCol:"Rij {row}, kol. {col}",depthPanelDeepCount:"{n}/{max} diep",rackPanelBottlesCount:"{n}/{max} flessen",boxHeader:"Kist {n} ({size} flessen)",shelfGroupHeader:"Plank {n} · {lane}",steppedGroupHeader:"Rij {n}",shelfFront:"Voor",shelfBack:"Achter",deepSuffix:"{n} diep",emptyCellTitle:"Leeg - rij {row}, kol. {col}",reorderRackTitle:"Tik om dit rek te bekijken en te herordenen"},inventory:{reviewBtn:"🔎 Inventarisanalyse",selectedOne:"{n} fles geselecteerd",selectedMany:"{n} flessen geselecteerd",selectAllShown:"Alles selecteren ({n})",unselectShown:"Alles deselecteren",unselectAll:"Selectie wissen",bulkEditBtn:"✏️ Gegevens bewerken",bulkEditTitleOne:"{n} fles bewerken",bulkEditTitleMany:"{n} flessen bewerken",bulkEditIntro:"Alleen de aangevinkte velden veranderen; de rest blijft zoals het is.",bulkGiftYes:"Ja",bulkGiftNo:"Nee",bulkGiftClearsPrice:"Een cadeau heeft geen aankoopprijs: de prijs van de geselecteerde flessen wordt gewist.",bulkDateLabel:"Datum van aankoop / ontvangst",bulkApplyOne:"Toepassen op {n} fles",bulkApplyMany:"Toepassen op {n} flessen",bulkDoneOne:"{n} fles bijgewerkt",bulkDoneMany:"{n} flessen bijgewerkt",bulkFailed:"Bewerken mislukt: {error}",reviewTitle:"Inventarisanalyse",reviewIntro:"Controleer alle flessen in de kelder opnieuw. Kies een bron:",title:"📦 Inventaris",tabInventory:"Inventaris",tabHistory:"Geschiedenis",loadingHistory:"Geschiedenis laden...",noHistory:"Nog geen geschiedenis — flessen die je drinkt of verwijdert verschijnen hier",winesRemoved:"{n} wijnen verwijderd",restoreBtn:"Herstellen",clearHistoryBtn:"Geschiedenis wissen",historyCleared:"Geschiedenis gewist",wineRestoredUnassigned:"Wijn hersteld naar Niet toegewezen",restoreWineFailed:"Wijn herstellen mislukt",enrichMissingVivino:"zonder spijscombinaties of beschrijving, nooit bij Vivino gecontroleerd",enrichMissingAI:"zonder drinkvenster of drinkadvies, nooit door AI geanalyseerd",enrichRetryVivino:"bij Vivino gecontroleerd, nog steeds niets — Vivino voegt met de tijd wel flessen toe",enrichRetryAI:"door AI geanalyseerd, nog steeds zonder drinkadvies",fillFromVivino:"Aanvullen uit Vivino",analyzeWithAi:"Analyseren met AI",retryVivino:"Vivino opnieuw",retryAI:"AI opnieuw",working:"Bezig…",retryVivinoQ:"🍇 Vivino opnieuw proberen?",fillFromVivinoQ:"🍇 Aanvullen uit Vivino?",retryAiQ:"🤖 AI-analyse opnieuw proberen?",analyzeWithAiQ:"🤖 Analyseren met AI?",enrichConfirmBodyOne:"{count} wijn wordt opgezocht. Dit is een trage netwerkaanroep met een snelheidslimiet — reken erop dat het even duurt, en laat het venster open tot het klaar is.",enrichConfirmBodyMany:"{count} wijnen worden één voor één opgezocht. Dit is een trage netwerkaanroep met een snelheidslimiet — reken erop dat het even duurt, en laat het venster open tot het klaar is.",retryExplain:"Deze zijn al gecontroleerd en leverden niets op. De controledatum wordt hoe dan ook bijgewerkt, zodat je altijd ziet wanneer de laatste poging was.",newExplain:"Sommige leveren niets nieuws op — niet elke fles is te vinden via {source}. Die gaan naar de regel 'opnieuw proberen' hieronder in plaats van hier te blijven.",vivinoCatalogue:"de catalogus van Vivino",whatAiInfer:"AI",vivinoFillsExplain:"Vult spijscombinaties, beschrijving, score en de etiketfoto aan waar Vivino die heeft. Bestaande waarden blijven behouden.",aiFillsExplain:"Vult het drinkadvies, het drinkvenster en de critici-scores aan waar de AI die kan afleiden. Bestaande waarden blijven behouden.",dbSize:"Database {total} · geschiedenis {history} ({share}%) · {wines} wijnen, {archived} gearchiveerd",heavyHistoryHint:"Home Assistant herschrijft dit hele bestand bij elke wijziging — oude geschiedenis wissen maakt elke bewerking sneller.",refreshingWines:"{n} wijnen vernieuwen via {source}…",refreshFailed:"Vernieuwen mislukt: {error}",enrichUpdated:"{n} bijgewerkt",enrichUnchanged:"{n} zonder nieuws van {source}",enrichErrors:"{n} kon niet worden bereikt",enrichRetryNote:"Hun controledatum is bijgewerkt — probeer het later opnieuw.",enrichMoveToRetryNote:"Hun controledatum is bijgewerkt; ze gaan naar de regel 'opnieuw proberen'.",backupSaved:"Back-up opgeslagen — {wines} wijnen, {cabinets} rekken, {buyList} op de kooplijst",backupFailed:"Back-up mislukt: {error}",importFailed:"Importeren mislukt: {error}",importUpdated:"{updated} wijnen bijgewerkt{addedPart}.",importAddedPart:", {n} nieuw toegevoegd",importSuccess:"{n} wijnen geïmporteerd!",importSkippedNoteOne:"{skipped} rij behield de vorige plek — de opgegeven locatie was onbekend, buiten bereik of al bezet.",importSkippedNoteMany:"{skipped} rijen behielden hun vorige plek — de opgegeven locatie was onbekend, buiten bereik of al bezet.",invalidBackupWines:"Ongeldig back-upbestand: lijst met wijnen ontbreekt.",invalidBackupCabinets:"Ongeldig back-upbestand: lijst met kasten ontbreekt.",invalidJsonFile:"Ongeldig JSON-bestand: {error}",restoreFailed:"Herstellen mislukt: {error}",restoredCount:"{wines} wijnen, {cabinets} rekken en {buyList} kooplijstitems hersteld!",savingEllipsis:"Opslaan…",serverBackupFailed:"Serverback-up mislukt: {error}",savedToServer:"{wines} wijnen, {cabinets} rekken op de server opgeslagen",savedCheckmark:"✅ Opgeslagen!",listBackupsFailed:"Back-ups ophalen mislukt: {error}",keepEveryBackup:"Alle serverback-ups worden bewaard.",keepNBackups:"De {n} meest recente serverback-ups worden bewaard.",retentionSaveFailed:"Bewaarinstelling opslaan mislukt: {error}",deleteFailed:"Verwijderen mislukt: {error}",deletedFile:"{filename} verwijderd",restoredFromServer:"{wines} wijnen, {cabinets} rekken hersteld uit {filename}",readyToDrink:"Klaar om te drinken",filterDrinkNow:"Nu drinken",filterHold:"Bewaren",filterPastPeak:"Over hoogtepunt",filterNotAnalyzed:"Niet geanalyseerd",pairsWith:"Past bij",anyFood:"Elk gerecht",pairingTitle:"Wat eet je?",pairingIntro:"Kies een gerecht om de bijpassende wijnen te zien.",pairingEmpty:"Nog geen enkele wijn heeft spijscombinaties. Een Vivino-opzoeking vult ze aan.",pairingBanner:"Past bij {food}",pairingChange:"Wijzigen",missingPairingsHintOne:"{n} wijn heeft geen spijscombinaties. Vivino of een AI-analyse kan ze aanvullen.",missingPairingsHintMany:"{n} wijnen hebben geen spijscombinaties. Vivino of een AI-analyse kan ze aanvullen.",country:"Land",grape:"Druif",cabinet:"Kast",minRating:"Min. score",maxPrice:"Max. prijs",pricedOnly:"Alleen wijnen met een prijs.",vintage:"Jaargang",fromPlaceholder:"Van",toPlaceholder:"Tot",byYear:"vóór {year}",ofNBottles:"van {n} flessen",estValue:"geschatte waarde",searchPlaceholder:"Wijnen zoeken...",ascending:"Oplopend",descending:"Aflopend",filtersBtn:"⚙︎ Filters",moreFiltersTitle:"Meer filters",sort:{name:"Naam",winery:"Wijnhuis",vintage:"Jaargang",type:"Type",rating:"Score",myRating:"Mijn score",price:"Prijs",drinkBy:"Drinken vóór",urgency:"Urgentie",purchaseDate:"Aankoopdatum",dateAdded:"Datum toegevoegd",cabinet:"Kast"},preset:{allLabel:"Alle",allHint:"Elke wijn in de kelder",drinkThisYearLabel:"Dit jaar drinken",drinkThisYearHint:"Drinken vóór {year} of eerder, of zonder jaar gemarkeerd als 'Nu drinken'. Zonder wijnen over hun hoogtepunt.",pastPeakLabel:"Over hoogtepunt",pastPeakHint:"Door de AI-analyse gemarkeerd als 'Over hoogtepunt'",unratedLabel:"Geen score",unratedHint:"Je hebt deze nog geen persoonlijke sterrenscore gegeven",incompleteLabel:"Gegevens ontbreken",incompleteHint:"Mist minstens één van: spijscombinaties, beschrijving, drinkvenster, etiketfoto",recentLabel:"Recent toegevoegd",recentHint:"In de afgelopen 30 dagen aan de kelder toegevoegd",noPriceLabel:"Geen aankoopprijs",noPriceHint:"Geen aankoopprijs en niet als cadeau gemarkeerd"},winesShown:"{shown} van {total} wijnen getoond",filtersActive:" · {n} {plural?filters:filter} actief",clearAll:"Alles wissen",footerCountAll:"{n} wijnen",footerCountFiltered:"{shown} van {total} wijnen",saveServerBackupTitle:"Back-up met tijdstempel opslaan op de HA-server",serverBackupBtn:"Serverback-up",restoreServerBackupTitle:"Herstellen vanaf een serverback-up",restoringEllipsis:"Herstellen…",serverRestoreBtn:"Serverherstel",downloadBackupTitle:"Volledige kelderback-up downloaden als JSON",downloadBtn:"Downloaden",restoreFromFileTitle:"Kelder herstellen vanuit een JSON-back-upbestand",uploadBtn:"Uploaden",importCsvTitle:"Wijnen importeren uit een CSV- of TSV-bestand: een Cork Dork-export, een CellarTracker-export of een spreadsheet met een kolom Name",importingEllipsis:"Importeren…",importCsvBtn:"CSV importeren",exportCsvTitle:"Wijnen exporteren als CSV",exportCsvBtn:"CSV exporteren",serverBackupsTitle:"Serverback-ups",keepTheLast:"Bewaar de laatste",allNeverDelete:"Alle (nooit verwijderen)",nBackups:"{n} back-ups",noServerBackups:"Geen serverback-ups gevonden. Maak er een met 'Serverback-up'.",selectBackupToRestore1:"Kies een back-up om te herstellen — dit",selectBackupToRestore2:"alle huidige gegevens. {n} opgeslagen, {size} op schijf.",unreadableFile:"onleesbaar bestand",backupMeta:"{wines} wijnen, {cabinets} rekken · {size}",deleteThisBackup:"Deze back-up verwijderen",updateExistingQ:"📄 Bestaande wijnen bijwerken?",csvEditedExportNote:"Deze CSV lijkt een bewerkte export — sommige rijen bevatten de ID van een wijn die al in je kelder staat.",rowsMatchExisting:"{plural?rijen komen:rij komt} overeen met bestaande wijnen",updateOnlyTouchesNote:"Bijwerken raakt alleen de kolommen die in het bestand staan; lege cellen laten de opgeslagen waarde ongemoeid.",addAllAsNew:"Alles als nieuw toevoegen",updateNWines:"{n} {plural?wijnen:wijn} bijwerken",restoreBackupQ:"🔄 Back-up herstellen?",restoreWillReplaceNote:"Dit vervangt al je huidige keldergegevens door de back-up en kan niet ongedaan worden gemaakt.",backupContains:"Back-up bevat:",backupStats:"{wines} wijnen · {cabinets} rekken · {buyList} op de kooplijst",winesWord:"wijnen",racksWord:"rekken",buyListItemsWord:"items op de kooplijst",createdLabel:"Gemaakt: {date}",restoreNowBtn:"Nu herstellen",buyAgainOnly:"🛒 Alleen 'Opnieuw kopen'",noBuyAgain:"Nog geen wijnen gemarkeerd als 'Opnieuw kopen'",buyAgainTitle:"Opnieuw kopen — op je kooplijst",addNotesBtn:"📝 Notities toevoegen",editNotesBtn:"📝 Notities",myRatingLabel:"Mijn score",drinkNotesPlaceholder:"Hoe was hij? Wat at je erbij?",buyAgainLabel:"Opnieuw kopen?",buyAgainHint:"Zet hem op je kooplijst",historySaved:"Opgeslagen",historySaveFailed:"Opslaan mislukt",deleteBtn:"Verwijderen",deleteConfirmBtn:"Tik om te bevestigen",historyEntryDeleted:"Item verwijderd",deleteHistoryEntryFailed:"Item verwijderen mislukt",csvNoRows:"Het bestand heeft een kopregel en minstens één rij met wijnen nodig.",csvNoNameColumn:'Geen kolom met de wijnnaam gevonden. Noem die "Name", "Wine Name" of "Wine".',csvAllConsumed:"Elke rij is gemarkeerd als gedronken of heeft geen flessen meer, dus er valt niets te importeren.",csvNoWines:"Geen wijnen gevonden in het bestand.",importDrunkOne:"{n} rij overgeslagen omdat die al gedronken is of geen flessen meer heeft.",importDrunkMany:"{n} rijen overgeslagen omdat ze al gedronken zijn of geen flessen meer hebben.",importCappedOne:"{n} rij vermeldde meer dan {max} flessen; daarvan zijn er {max} geïmporteerd.",importCappedMany:"{n} rijen vermeldden meer dan {max} flessen; per rij zijn er {max} geïmporteerd.",importNoteStore:"Gekocht bij",importNoteLocation:"Locatie",importNoteBin:"vak",importNoteSize:"Flesformaat"},addWine:{title:"Wijn toevoegen",titleBuyList:"Aan kooplijst toevoegen",lookingUpBarcode:"Barcode opzoeken...",cancelScan:"Scan annuleren",analyzingLabel:"Etiket analyseren met AI...",frontLabelCaptured:"Voorkant van etiket vastgelegd",addBackPhotoQuestion:"Ook een foto van het achteretiket toevoegen? Daarop staat vaak de jaargang (en soms een barcode).",addBackPhotoBtn:"📷 Achterkant fotograferen",skipUseFrontOnly:"Overslaan, alleen voorkant",photographBackLabel:"Fotografeer nu het achteretiket",scanBarcodeTitle:"Barcode scannen",scanBarcodeDesc:"Richt de camera op de barcode van de fles",recognizeLabelTitle:"Etiket herkennen",configureGeminiTitle:"Stel de Gemini API-sleutel in bij de integratie-instellingen",takePhotoOfLabel:"Maak een foto van het wijnetiket",requiresGeminiKey:"Vereist een Gemini API-sleutel in de instellingen",recognizingLabelVivino:"Etiket herkennen met Vivino...",configureLabelScanTitle:"Meld je aan bij Vivino of stel een AI-provider in bij de integratie-instellingen",requiresLabelScan:"Vereist een Vivino-aanmelding of een AI-provider in de instellingen",scanListTitle:"Wijnkaart scannen",scanListDesc:"Foto van een wijnkaart of bon — scores en prijs-kwaliteit",orEnterManually:"of voer handmatig in",barcodePlaceholder:"Voer barcode in...",lookUpBtn:"Opzoeken",orSearchByName:"of zoek op naam",searchNamePlaceholder:"Zoek op wijnnaam...",searchBtn:"Zoeken",resultsCount:"{n} {plural?resultaten:resultaat} — tik om te kiezen",unknownName:"Onbekend",skipManualEntry:"Overslaan → handmatig invoeren",back:"← Terug",next:"Volgende →",wineNameLabel:"Wijnnaam *",wineryLabel:"Wijnhuis",vintageLabel:"Jaargang",typeLabel:"Type",purchasePriceLabel:"Aankoopprijs",currentValueLabel:"Huidige waarde",regionLabel:"Regio",countryLabel:"Land",grapeVarietyLabel:"Druivenras",purchaseDateLabel:"Aankoopdatum",drinkByLabel:"Drinken vóór",drinkByPlaceholder:"bijv. 2030",notesLabel:"Notities",myRatingLabel:"Mijn score",buyListBtnTitle:"Op de kooplijst zetten in plaats van in de kelder",buyListBtn:"🛒 Kooplijst",suggestedTitle:"Voorgesteld — waar verwante flessen liggen",fullUsage:"Vol · {used}/{capacity}",room:"Ruimte",oneFree:"1 vrij",nFree:"{n} vrij",noRoomSplit:"Daar is geen plek meer — verdeel de flessen over",suggestedTitleByType:"Voorgesteld — waar dit type wordt bewaard",noRoomPutIn:"Daar is geen plek meer — leg hem in",orFreeSlotFirst:", of maak eerst een vak vrij.",chooseLocation:"Kies locatie",selectCabinetHint:"Kies een kast en positie voor deze fles",slotsCount:"{rows}×{cols} vakken",boxShort:"Kist",shelfShort:"Plank",fullTitle:"Vol — maak een vak vrij of verhoog de capaciteit",zoneSlot:"vak {n}",slotSelected:"Rij {row}, kolom {col}",slotFree:"Rij {row}, kolom {col} — vrij",slotUsed:"Rij {row}, kolom {col} — {used}/{depth}: {names}",slotGridLabel:"Vakken van {cabinet}",nextOpenSlotHint:"Tik op een vak, of ga verder om het volgende vrije te gebruiken (rij {row}, kolom {col}).",gridFull:"Alle rastervakken in dit rek zijn vol — kies een zone of een ander rek.",pickZoneOrSlot:"Kies een vak in het raster of een zone.",slotOutside:"Dat vak ligt buiten {cabinet} ({rows} rijen × {cols} kolommen).",slotsTotal:"{n} vakken",slotOutsideRow:"Dat vak ligt buiten {cabinet}: rij {row} heeft {n} vakken.",rowIsBinOrBox:"Die rij is een bak of kist, geen rastervakken — kies hem uit de zonelijst hierboven.",slotFull:"Rij {row}, kolom {col} is vol ({used}/{depth} diep).",bottlesLabel:"Flessen",identicalUnassigned:"Identieke flessen, toegevoegd als niet toegewezen.",destinationFull:"Die plek is vol.",slotsFreeHere:"{n} {plural?vakken:vak} vrij hier.",consecutiveSlots:"De {n} flessen nemen opeenvolgende vrije vakken in.",confirmAndAdd:"Bevestigen en toevoegen",nameLabel:"Naam",cabinetLabel:"Kast",positionLabel:"Positie",notSpecified:"Niet opgegeven",addNBottles:"{n} flessen toevoegen",noBarcodeMatch:"Geen resultaat voor deze barcode.",barcodeLookupFailed:"Barcode opzoeken mislukt.",takePhotoInstead:"{reason} Maak in plaats daarvan een foto van het etiket.",enterManually:"{reason} Je kunt de gegevens handmatig invoeren.",noResultsFound:"Geen resultaten gevonden. Je kunt de gegevens handmatig invoeren.",searchFailed:"Zoeken mislukt. Je kunt de gegevens handmatig invoeren.",labelRecognitionFailed:"Etiketherkenning mislukt: {error}",unknownError:"Onbekende fout",labelRecognitionError:"Fout bij etiketherkenning: {msg}",zoneFull:"{label} is vol ({used}/{capacity}). Maak een vak vrij of verhoog de capaciteit bij Rekken beheren.",containerFull:"{label} is vol. Maak een vak vrij of verhoog de capaciteit bij Rekken beheren.",noFreeSlot:"Geen vrij vak meer op die plek.",quickPutIn:"In {label} leggen",quickInstead:"{label} is vol: dit is de dichtstbijzijnde vrije plaats.",quickTooMany:"Er is maar plaats voor {n} van de {count} flessen. Kies een andere plaats.",quickNoSuggestion:"Geen vrije plaats in de kelder voor deze fles.",quickAllDetails:"Alle gegevens",quickOtherPlace:"Andere plaats",addToBuyListFailed:"Toevoegen aan kooplijst mislukt.",addWineFailed:"Wijn toevoegen mislukt.",thisBox:"Deze kist",thisBin:"Deze bak",thisShelf:"Deze plank",thisStepped:"Deze verspringende zone",posRowCol:"Rij {row}, kol. {col}",vivinoPriceLoading:"Prijs opzoeken op Vivino...",vivinoPrice:"Huidige prijs op Vivino: {price}.",vivinoPriceOfVintage:"Huidige prijs op Vivino: {price} voor de {vintage}.",vivinoPriceOtherVintage:"Vivino verkoopt alleen een andere jaargang: {price} voor de {vintage}.",vivinoPriceUnknownVintage:"Vivino-prijs, jaargang niet vermeld: {price}.",vivinoPriceUse:"Deze prijs gebruiken"},wineDetail:{vivinoProfile:{title:"Vivino-profiel",light:"Licht",bold:"Krachtig",smooth:"Soepel",tannic:"Stroef",dry:"Droog",sweet:"Zoet",soft:"Zacht",acidic:"Fris zuur",gentle:"Fijn",fizzy:"Bruisend",critic:"Criticus",medals:{gold:"Goud",double_gold:"Dubbel goud",silver:"Zilver",bronze:"Brons",commended:"Eervolle vermelding",excellent:"Uitstekend",remarkable:"Opmerkelijk",exceptional:"Uitzonderlijk",coup_de_coeur:"Coup de cœur"}},backLabelSuffix:" (achteretiket)",backLabelBadge:"Achteretiket",frontLabelTitle:"Voorkant etiket",enlargePhotoTitle:"Foto vergroten",replacePhotoTitle:"Foto vervangen",replaceBackPhotoTitle:"Foto van achteretiket vervangen",deletePhotoTitle:"Foto verwijderen",deleteBackPhotoTitle:"Foto van achteretiket verwijderen",deletePhotoConfirm:"De foto van deze fles verwijderen?",deleteBackPhotoConfirm:"De foto van het achteretiket van deze fles verwijderen?",tapToLocate:"Tik om te lokaliseren",ratingsCountSuffix:" ({count} beoordelingen)",myRating:"Mijn score",aiScanBtn:"AI-scan",priceLockLabel:"Prijs vergrendelen",priceLockTitle:"Vergrendeld: AI- en Vivino-scans (afzonderlijk of in batch) wijzigen deze prijs nooit.",scanLabelBtn:"Etiket",lookupBtn:"Vivino / AI",lookupTitle:"De gegevens van deze fles bijwerken via Vivino of AI",lookupChooserTitle:"Gegevens bijwerken",lookupChooserIntro:"Kies een bron:",lookupVivinoDesc:"Scores, beschrijving, druiven en spijscombinaties van Vivino",lookupAiDesc:"Volledige AI-analyse: advies, scores, prijs, beschrijving",scanLabelTitle:"Maak een nieuwe foto van het etiket om de foto en gegevens van deze fles bij te werken",resetAiContentBtn:"Tekst wissen",resetAiContentTitle:"Wis de beschrijving en spijscombinaties zodat de volgende Vivino-/AI-opzoeking ze opnieuw aanmaakt (lost tekst in de verkeerde taal op)",resetAiContentConfirm:"De beschrijving en spijscombinaties van deze wijn wissen? De volgende Vivino-vernieuwing of AI-analyse maakt ze opnieuw aan.",copyBtn:"Kopiëren",moveBtn:"Verplaatsen",unassignBtn:"Toewijzing opheffen",removeBtn:"Verwijderen",nothingFoundChecked:"niets gevonden · gecontroleerd {date}",recheckedNothingNew:"{date1} · opnieuw gecontroleerd {date2}, niets nieuws",wineNameLabel:"Wijnnaam",wineryLabel:"Wijnhuis",vintageLabel:"Jaargang",typeLabel:"Type",purchasePriceLabel:"Aankoopprijs",currentValueLabel:"Huidige waarde",regionLabel:"Regio",countryLabel:"Land",grapeVarietyLabel:"Druivenras",alcoholLabel:"Alcohol",alcoholPlaceholder:"bijv. 13,5%",servingTempLabel:"Serveertemp.",servingTempPlaceholder:"bijv. 16-18°C",servingTempPlaceholderF:"bijv. 61-64°F",purchaseDateLabel:"Aankoopdatum",drinkFromLabel:"Drinken vanaf",drinkFromPlaceholder:"bijv. 2025",drinkByLabel:"Drinken vóór",drinkByPlaceholder:"bijv. 2030",peakWindowLabel:"Hoogtepunt (optioneel)",peakWindowPlaceholder:"bijv. 2028-2029 of 2028",peakEstimateNote:"Het hoogtepunt is een AI-schatting op basis van het type wijn, niet specifiek voor deze jaargang. Het drinkvenster komt van Vivino als de wijn gekoppeld is.",notesLabel:"Notities",saving:"Opslaan...",save:"Opslaan",priceLabel:"Prijs",purchasedLabel:"Gekocht",receivedLabel:"Ontvangen",receivedDateLabel:"Datum ontvangen",giftLabel:"🎁 Cadeau",giftTitle:"Cadeau gekregen: geen aankoopprijs",barcodeLabel:"Barcode",grapeLabel:"Druif",drinkWindowPrefix:"Drinkvenster: {window}",tastingNotesTitle:"Proefnotities",aromaLabel:"Aroma",aromaPlaceholder:"Bessen, eikenhout, vanille...",tasteLabel:"Smaak",tastePlaceholder:"Vol, tanninerijk...",finishLabel:"Afdronk",finishPlaceholder:"Lang, zacht...",overallLabel:"Algemeen",overallPlaceholder:"Algemene indruk...",noTastingNotes:"Nog geen proefnotities. Tik op Bewerken om je indrukken toe te voegen.",removeWineTitle:"Wijn verwijderen",removeWineQuestion:"Waarom verwijder je deze fles?",vivinoPhotoAvailableTitle:"Vivino-foto beschikbaar",vivinoPhotoAvailableBody:"Vivino heeft een andere flesfoto gevonden. Je huidige foto behouden of die van Vivino gebruiken?",currentPhotoLabel:"Huidig",keepMyPhotoBtn:"Mijn foto behouden",useVivinoPhotoBtn:"Die van Vivino gebruiken",linkVivinoBtn:"Vivino-pagina koppelen",linkVivinoChange:"Vivino-koppeling wijzigen",linkTitle:"Vivino-pagina koppelen",linkBody:"Zoek de wijn op vivino.com en plak het adres van de pagina hier. Dat wordt de referentie van deze wijn voor toekomstige updates.",linkPlaceholder:"https://www.vivino.com/…/w/12345678",linkSubmit:"Koppelen",linkInvalid:"Dit is geen link naar een Vivino-wijnpagina (die hoort /w/ gevolgd door een nummer te bevatten).",linkNotFound:"Vivino heeft geen wijn met deze ID.",linkFailed:"De koppeling kon niet worden toegepast. Probeer het opnieuw.",wrongWineBtn:"Niet de juiste wijn",wrongWineFailed:"De Vivino-match kon niet ongedaan worden gemaakt. Probeer het opnieuw.",keepPhotoForWine:"Geen andere foto meer voorstellen voor deze wijn",offerPhotoAgainBtn:"Vivino-foto weer voorstellen",linkedLabel:"Gekoppelde Vivino-pagina",matchedLabel:"Vivino-pagina (automatisch gevonden)",linkCurrent:"Huidige koppeling",linkCurrentManual:"handmatig gekoppeld",linkCurrentAuto:"automatisch gevonden",linkRemoveBtn:"Koppeling verwijderen",linkRemoveConfirm:"De koppeling met deze Vivino-pagina verwijderen? Gegevens die al zijn opgehaald blijven behouden.",linkRemoveFailed:"De koppeling kon niet worden verwijderd. Probeer het opnieuw.",noVivinoMatchTitle:"Geen Vivino-match",noPriceFoundTitle:"Geen prijs gevonden",vivinoNoMatchBody:"Vivino kon geen betrouwbare match voor deze wijn vinden. In plaats daarvan AI proberen?",vivinoNoPriceBody:"Vivino heeft geen prijs voor deze wijn in de gekozen valuta. Schatten met AI?",useAiOnceBtn:"Eenmalig AI gebruiken",alwaysUseAiBtn:"Altijd automatisch AI gebruiken",couldNotIdentifyLabel:"Het etiket kon niet worden herkend. Probeer een scherpere foto.",labelScanFailed:"Etiket scannen mislukt. Probeer het opnieuw.",applyNoteConfirm:"Deze notitie ook toepassen op je {count} andere {plural?flessen:fles} {name}?",drinkNowWithWindow:"Nu drinken • {window}",drinkNowWithPeak:"Nu drinken • {window} (hoogtepunt: {peak})",drinkNowPlain:"Nu drinken",holdWithWindow:"Bewaren • drinken {window}",holdWithPeak:"Bewaren • drinken {window} (hoogtepunt: {peak})",holdUntil:"Bewaren tot {date}",holdPlain:"Bewaren",pastPeakWithWindow:"Over hoogtepunt • was {window}",pastPeakWithPeak:"Over hoogtepunt • was {window} (hoogtepunt was: {peak})",pastPeakPlain:"Over hoogtepunt",chamberingReady:"🌡️ Klaar om te serveren",chamberingWarmUp:"🌡️ {duration} voor het serveren eruit halen",chamberingChill:"🧊 ~15–20 min koelen voor het serveren",aiLabel:"AI",drinkBtn:"Drinken",drinkTitle:"🍷 Proost!",drinkIntro:"Leg vast hoe hij was — of sla over en voeg later notities toe via Geschiedenis.",drinkNotesPlaceholder:"Hoe was hij? Wat at je erbij?",buyAgainLabel:"Opnieuw kopen?",buyAgainHint:"Zet hem op je kooplijst",drinkConfirmBtn:"Drinken",deleteBtn:"Definitief verwijderen",deleteConfirmBtn:"Tik nogmaals om te verwijderen",deleteHint:"Voor vergissingen of testitems — wordt niet in Geschiedenis bewaard."},rack:{failedToAddRack:"Rek toevoegen mislukt.",failedToUpdateRack:"Rek bijwerken mislukt.",failedToDeleteRack:"Rek verwijderen mislukt.",failedToReorderRacks:"Rekken herordenen mislukt.",gridDimensions:"{rows} × {cols} raster",gridDeepSuffix:" × {depth} diep",staggeredRows:"{rows} verspringende rijen ({pattern})",staggeredBtn:"Verspringende rijen (bijv. 3/2/3/2)",staggeredReset:"Verspringend ✓ — terug naar volle rijen",staggeredHint:"Rijen wisselen af tussen volle breedte en één vak minder, een half vak verschoven (honingraatrek)",bottlesCountSuffix:" · {n} {plural?flessen:fles}",shelfCountSuffixOne:" · {n} plank",shelfCountSuffixMany:" · {n} planken",boxCountSuffixOne:" · {n} kist",boxCountSuffixMany:" · {n} kisten",moveUpTitle:"Omhoog",moveDownTitle:"Omlaag",delBtn:"Wis",addRackBtn:"+ Rek toevoegen",rackNameLabel:"Naam van rek",cabinetSensorsLabel:"Sensoren (temperatuur / luchtvochtigheid)",sensorNone:"—",gridLayoutTitle:"Rasterindeling",styleLabel:"Soort rek",styleGrid:"Klassiek raster",shelfCountLabel:"Planken",shelfFrontLabel:"Voor",shelfBackLabel:"Achter",shelfLevelsLabel:"Rijen per plank",shelfAlternateHint:"De aantallen voor/achter wisselen om de andere rij van een plank (de onderste rij begint met meer flessen vooraan).",shelfNamePlaceholder:"Plank {n}",bulkCapacityLabel:"Flessen",boxCountLabel:"Kisten",secondaryStyleLabel:"Tweede opslag",secondaryNone:"Geen",secondaryHint:"Een tweede opslagzone van een andere (of dezelfde) soort, boven of onder de eerste.",secondaryPositionLabel:"Positie van de tweede zone",secondaryAbove:"Erboven",secondaryBelow:"Eronder",secondaryGridHint:"Gebruikt dezelfde kolommen en diepte als het hoofdraster.",steppedCountLabel:"Verspringende stapels",steppedFirstRowLabel:"Flessen op de onderste rij",steppedRowCountLabel:"Aantal rijen",steppedNamePlaceholder:"Verspringende stapel {n}",rowsLabel:"Rijen",columnsLabel:"Kolommen",depthLabel:"Diepte",slotsOption:"Vakken",zoneNamePlaceholder:"Zonenaam",newRackName:"Nieuw rek",boxSizeOption:"{s} fl.",colsCount:"{n} {plural?kolommen:kolom}",warningBeforeOne:"Hierdoor blijft 1 fles zonder vak. Die wordt verplaatst naar",warningBeforeMany:"Hierdoor blijven {n} flessen zonder vak. Ze worden verplaatst naar",warningAfterOne:"— er wordt niets verwijderd, en je kunt hem overal terugleggen.",warningAfterMany:"— er wordt niets verwijderd, en je kunt ze overal terugleggen.",unnamedWine:"Naamloze wijn",andNMore:"…en nog {n}",deletingBtn:"Verwijderen...",deleteBtn:"Verwijderen",deleteConfirmQuestion:"Weet je zeker dat je '{name}' wilt verwijderen?",deleteWinesUnassignedOne:"1 wijn wordt niet meer toegewezen.",deleteWinesUnassignedMany:"{count} wijnen worden niet meer toegewezen.",dialogTitleManage:"Rekken beheren",dialogTitleAdd:"Rek toevoegen",dialogTitleEdit:"Rek bewerken",dialogTitleDeleteConfirm:"Rek verwijderen?",sensorManual:"Handmatige invoer",manualLastEntry:"Laatst ingevoerd: {date}",manualReadingTitle:"Handmatige meting, ingevoerd op {date} — tik om bij te werken",quickEditTitle:"Meting bijwerken",quickEditSave:"Opslaan",positionLabel:"Positie op de kaart",positionAuto:"Automatisch: naast het vorige rek als er ruimte is",positionNewLine:"Op een nieuwe regel beginnen",positionFullWidth:"Volle breedte: een eigen regel"},vivinoAiSettings:{title:"Instellingen",alwaysTryAi:"Altijd AI proberen als Vivino geen match vindt",keepMyPhoto:"Altijd mijn foto behouden als Vivino een andere aanbiedt",enableWhisky:"Whisky en andere sterkedrank bijhouden ('Whisky' en 'Gedistilleerd' als type aanbieden)",enableCider:"Ciderflessen bijhouden ('Cider' als type aanbieden)",showVintage:"Oogstjaar op de flessen in de rekweergave tonen",quickAdd:"Snel toevoegen: etiket fotograferen, controleren, met één tik wegleggen (knop Wijn toevoegen)",showVivinoAwards:"Wedstrijdmedailles in het Vivino-profiel tonen",defaultWineTypeLabel:"Standaardwijntype",dispositionDisplayLabel:"Drinkrijpheid op de flessen in de rekweergave",dispositionDisplayLetter:"Letter",dispositionDisplayLabelText:"Tekst",dispositionDisplayDot:"Gekleurde cirkel",dispositionDisplayOff:"Verborgen",languageLabel:"Taal voor Vivino/AI",currencyLabel:"Valuta",followHa:"Zelfde als Home Assistant: {value}",infoTitle:"Vivino of AI — wat levert wat",vivinoProvidesTitle:"Vivino levert:",vivinoBottlePhoto:"Flesfoto",vivinoCommunityRating:"Communityscore (★) en aantal beoordelingen, die van de jaargang zelf als Vivino die heeft",vivinoMarketPrice:"Marktprijs (zelden beschikbaar)",vivinoDescription:"Wijnbeschrijving (als Vivino er een heeft)",vivinoDrinkingWindow:"Het drinkvenster van de jaargang",vivinoProfile:"Vivino-profiel: wijnstijl, structuur (body, zoetheid, tannine, zuur, bubbels), hoofdaroma's, recensies van critici en, als de optie is aangevinkt, wedstrijdmedailles",vivinoFoodPairings:"Spijscombinaties",vivinoAlcohol:"Alcohol %",vivinoGrapeInfo:"Druivenras, regio, land, type (indien gevonden)",aiProvidesTitle:"AI levert:",aiEstimatedPrice:"Geschatte prijs (alleen als Vivino er geen heeft)",aiTastingDescription:"Proefbeschrijving",aiFoodPairings:"Spijscombinaties (als de wijn er nog geen heeft)",aiCriticScores:"Critici-scores (Wine Spectator, Robert Parker, Jeb Dunnuck, Antonio Galloni)",aiDispositionInfo:"{drinkNow} / {hold} / {pastPeak} + {window}",drinkingWindow:"hoogtepunt (en drinkvenster als Vivino er geen geeft)",aiGrapeInfo:"Druivenras, regio, land, type — alleen bij het scannen van een etiketfoto, niet bij vernieuwen",infoNote:"AI levert nooit een foto, een Vivino-communityscore of een Vivino-profiel — als Vivino geen betrouwbare match vindt, vult AI aan wat het kan (vooral prijs, beschrijving, spijscombinaties en critici-scores), niet alles wat Vivino zou hebben geleverd.",cardBackgroundLabel:"Kaartachtergrond",cardBackgroundTheme:"Standaard van het thema",cardBackgroundUpload:"Foto uploaden",cardBackgroundChange:"Wijzigen",cardBackgroundRemove:"Verwijderen"},camera:{blockedInsecure:"De live camera heeft een beveiligde verbinding nodig. Home Assistant wordt via http:// geladen, en browsers staan cameratoegang alleen toe via https:// (of op localhost).",notOffered:"Deze browser biedt geen live cameratoegang.",accessDenied:"Cameratoegang is geweigerd. Sta deze toe voor deze site in je browserinstellingen.",notFound:"Geen camera gevonden op dit apparaat.",busy:"De camera is bezet of niet beschikbaar — mogelijk gebruikt een andere app hem.",genericError:"Geen toegang tot de camera{detail}.",fallbackHint:"'Foto maken' opent de camera van je apparaat zelf, dat werkt altijd; of kies een bestaande foto uit je bibliotheek.",pointAtLabel:"Richt de camera op het wijnetiket",takePhotoBtn:"📷 Foto maken",uploadGalleryBtn:"📁 Uploaden uit galerij",chooseFromLibraryBtn:"📁 Kiezen uit bibliotheek",takePhotoTitle:"Foto maken"},wineList:{scanTitle:"🍽️ Lijst scannen",scannedListTitle:"🍽️ Gescande lijst",alreadyScannedHintOne:"{n} wijn al gescand. Maak nog een foto om meer toe te voegen.",alreadyScannedHintMany:"{n} wijnen al gescand. Maak nog een foto om meer toe te voegen.",captureSubtitle:"Maak een foto van een wijnkaart of bon om scores, beoordelingen en prijs-kwaliteit te zien.",backToResults:"Terug naar resultaten ({n})",pointAtList:"Richt de camera op de wijnkaart of bon",analyzingList:"Lijst analyseren...",geminiReading:"Gemini leest de wijnen en beoordeelt ze",longListsHint:"Lange lijsten kunnen tot 3 minuten duren",winesFoundOne:"{n} wijn gevonden",winesFoundMany:"{n} wijnen gevonden",pricesInCurrency:" • Prijzen in {currency}",getVivinoScoresBtn:"🍇 Vivino-scores ophalen",scanAnotherPageBtn:"📷 Nog een pagina scannen",inCellarBadge:"IN KELDER",drinkWindowLabel:"Drinkvenster:",byTheGlassLabel:"Per glas:",sizeLabel:"Inhoud:",vivinoLabel:"Vivino:",greatValue:"Topkoop",fairPrice:"Eerlijke prijs",typical:"Gemiddeld",premium:"Premium",addBtn:"+ Toevoegen",buyBtn:"🛒 Kopen",noWinesFoundImage:"Geen wijnen gevonden in de afbeelding. Probeer een scherpere foto.",extractionFailed:"Uitlezen mislukt: {error}"},suggest:{bottleOne:"{n} fles",bottleMany:"{n} flessen",exactWine:"al {bottles} van precies deze wijn hier",wineYears:"{bottles} van deze wijn hier ({years})",wineAlready:"al {bottles} van deze wijn hier",thisWinery:"dit wijnhuis",fromWinery:"{bottles} van {winery} hier",ofKind:"{bottles} hier: {kind}",freePlace:"Nog geen vergelijkbare fles in de kelder: hier is een vrije plaats.",freeElsewhere:"Geen plaats meer bij de vergelijkbare flessen: hier is een vrije plaats.",matchesRules:"Deze plaats past bij je voorkeuren.",againstRules:"Buiten je voorkeuren: geen andere vrije plaats is geschikt."},bottleSizes:{enable:"Flesformaten beheren (halve fles, magnum…)",unitLabel:"Volume-eenheid",unitAuto:"Volgens land ({unit})",listLabel:"Aangeboden formaten",nameLabel:"Naam",quantityLabel:"Inhoud ({unit})",add:"Formaat toevoegen",edit:"Dit formaat bewerken",remove:"Dit formaat verwijderen",save:"Opslaan",invalid:"Vul een naam en een inhoud tussen {min} en {max} in.",inUse:"Dit formaat wordt nog gebruikt door een fles of rek: zet het in plaats daarvan uit",changeFailed:"Flesformaten wijzigen mislukt",fieldLabel:"Flesformaat",acceptedLabel:"Toegestane flesformaten",acceptedAll:"Alle",acceptedWarnOne:"1 fles die er al ligt, heeft een ander formaat. Die blijft op zijn plaats.",acceptedWarnMany:"{n} flessen die er al liggen, hebben een ander formaat. Die blijven op hun plaats.",refused:"{size} past daar niet: deze plek neemt alleen {accepted}",noPlace:"Deze plek neemt dit flesformaat niet",labelVolumeUnknown:"Op het etiket staat {volume}, dat bij geen van je formaten past. Controleer het formaat."},rules:{typesLabel:"Gewenste wijnen hier",any:"Alle",stageAny:"Drinken of bewaren",stageSoon:"Binnenkort drinken",stageKeep:"Bewaren",notePlaceholder:"Aanwijzing voor de AI (optioneel), bijv. vooral bordeaux",hint:"Deze voorkeuren sturen de voorgestelde plaatsen. Je kunt een fles altijd ergens anders leggen."},plan:{button:"AI-opbergplan",header:"✨ Opbergplan",thinking:"De AI maakt het plan…",intro:"Vink uit wat je niet wilt. Er wordt niets verplaatst zonder je akkoord.",noRules:"Er zijn geen voorkeuren ingesteld. Je kunt ze toevoegen in de instellingen van elk rek.",limited:"Plan voor de eerste {n} van {total} flessen.",noPlace:"Geen vrije plaats voor deze fles",byCard:"{reason} (gekozen door de kaart, de AI gaf geen bruikbare plaats)",apply:"Opbergen ({n})",applying:"Bezig met opbergen…",done:"Opgeborgen flessen: {n}.",skipped:"Overgeslagen, plaats intussen ingenomen: {n}.",undo:"Opbergen ongedaan maken",undoHint:"Ongedaan maken kan zolang dit venster open blijft.",undone:"Ongedaan gemaakt. Flessen weer niet toegewezen: {n}.",undoPartial:"Niet teruggezet, intussen verplaatst: {n}.",failed:"Het plan is mislukt: {detail}",applyFailed:"Het opbergen is gestopt: {detail}"}},toast:{zoneFull:"'{zone}' is vol — plakken kan hier niet.",zoneFullMove:"'{zone}' is vol — verplaatsen kan hier niet.",zoneResizeFailed:"Formaat van zone wijzigen mislukt",slotDeletedUnassigned:"Vak verwijderd, wijn niet meer toegewezen",slotDeleted:"Vak verwijderd",deleteSlotFailed:"Vak verwijderen mislukt",wineReordered:"Wijn verplaatst in volgorde",reorderFailed:"Wijn herordenen mislukt",newestFirstToast:"Nieuwste flessen eerst",oldestFirstToast:"Oudste flessen eerst",sortFailed:"Sorteren mislukt",wineUnassigned:"Deze wijn is niet toegewezen",inLocation:"In {location}",rackResizeFailed:"Formaat van rek wijzigen mislukt",rackTooSmall:"Het rek kan niet kleiner",deleteSlotConfirmNamed:"Vak {n} verwijderen? '{name}' gaat naar Niet toegewezen.",deleteSlotConfirm:"Vak {n} verwijderen?",deleteThisSlotConfirmNamed:"Dit vak verwijderen? '{name}' gaat naar Niet toegewezen.",deleteThisSlotConfirm:"Dit vak verwijderen?",wineMoved:"'{name}' verplaatst",moveFailed:"Wijn verplaatsen mislukt",wineSwapped:"Wijnen omgewisseld",wineMovedShort:"Wijn verplaatst",moveUndoFailed:"Verplaatsen mislukt en kon niet ongedaan worden gemaakt — controleer beide vakken",wineCopied:"'{name}' gekopieerd — tik op lege vakken, bakken of kisten om te plakken",winePasted:"Wijn geplakt! Tik op meer lege vakken of klik op ✕ om te stoppen.",pasteFailed:"Wijn plakken mislukt.",aiBatchRunning:"Volledige AI-analyse van alle wijnen bezig...",aiBatchFailedError:"AI-batch mislukt: {error}",aiBatchComplete:"AI-batch voltooid! {updated}/{total} bijgewerkt",errorsCount:"({n} fouten)",aiBatchFailed:"AI-batchanalyse mislukt.",dismissSuggestionFailed:"Suggestie negeren mislukt",changeLanguageFailed:"Taal wijzigen mislukt",changeCurrencyFailed:"Valuta wijzigen mislukt",changeAiFallbackFailed:"AI-terugvalinstelling wijzigen mislukt",changeEnableWhiskyFailed:"Whisky-instelling wijzigen mislukt",changeEnableCiderFailed:"Cider-instelling wijzigen mislukt",changeShowVintageFailed:"Weergave van het oogstjaar wijzigen mislukt",changeQuickAddFailed:"Instelling voor snel toevoegen wijzigen mislukt",changeShowVivinoAwardsFailed:"Medaille-instelling wijzigen mislukt",changeDispositionDisplayFailed:"Weergave van drinkrijpheid wijzigen mislukt",changeDefaultWineTypeFailed:"Standaardwijntype wijzigen mislukt",vivinoRefreshing:"Alle wijnen vernieuwen vanuit Vivino...",vivinoBatchFailedError:"Vivino-batch mislukt: {error}",vivinoBatchComplete:"Vivino-batch voltooid! {updated}/{total} bijgewerkt",vivinoPhotosUpdated:"{n} foto's bijgewerkt",vivinoPhotosKept:"{n} behouden",vivinoAiFallbackUsed:"{n} gebruikte AI",vivinoNoMatch:"{n} helemaal geen match",vivinoBatchRefreshFailed:"Vivino-batchvernieuwing mislukt.",vivinoSyncing:"Je Vivino-kelder en verlanglijst synchroniseren...",vivinoSyncFailedError:"Vivino-synchronisatie mislukt: {error}",vivinoSyncCompleteOne:"Vivino-synchronisatie voltooid! {n} fles geïmporteerd",vivinoSyncCompleteMany:"Vivino-synchronisatie voltooid! {n} flessen geïmporteerd",vivinoWishlistAdded:"+ {n} naar kooplijst",vivinoPushedCount:"({n} naar Vivino gestuurd)",vivinoRemovedCountOne:"· {n} fles verwijderd",vivinoRemovedCountMany:"· {n} flessen verwijderd",vivinoSyncFailed:"Vivino-synchronisatie mislukt.",vivinoImporting:"Je Vivino-kelder en verlanglijst importeren...",vivinoImportFailedError:"Vivino-import mislukt: {error}",vivinoImportCompleteOne:"Vivino-import voltooid! {n} fles geïmporteerd",vivinoImportCompleteMany:"Vivino-import voltooid! {n} flessen geïmporteerd",vivinoImportFailed:"Vivino-import mislukt.",vivinoRemovalChoicesOne:"— {n} verwijdering wacht op je keuze",vivinoRemovalChoicesMany:"— {n} verwijderingen wachten op je keuze",bottleRemovedMoreToChoose:"Fles verwijderd — nog {n} te kiezen",bottleRemovedAllResolved:"Fles verwijderd — alle Vivino-verwijderingen afgehandeld",removeBottleFailed:"Fles verwijderen mislukt.",vivinoConflictsOne:"— {n} conflict wacht op je beslissing",vivinoConflictsMany:"— {n} conflicten wachten op je beslissing",vivinoConflictUpdatedOne:"Vivino bijgewerkt naar {n} fles.",vivinoConflictUpdatedMany:"Vivino bijgewerkt naar {n} flessen.",vivinoConflictUpdateFailed:"Vivino bijwerken mislukt.",removedFromBuyList:"Van kooplijst verwijderd",removeFromBuyListFailed:"Van kooplijst verwijderen mislukt",tapToPlace:"Tik op een vak om '{name}' te plaatsen",movedToCellar:"'{name}' naar de kelder verplaatst",moveToCellarFailed:"Naar kelder verplaatsen mislukt",tapToMove:"Tik op een vak om '{name}' te verplaatsen",wineDrunk:"Proost! {name} staat nu in Geschiedenis",removeWineFailed:"Wijn verwijderen mislukt",changeCardBackgroundFailed:"Kaartachtergrond wijzigen mislukt",wineDeleted:"{name} verwijderd"}},da:{wineType:{red:"Rødvin",white:"Hvidvin","rosé":"Rosé",sparkling:"Mousserende",dessert:"Dessertvin",whisky:"Whisky",spirit:"Spiritus",cider:"Cider"},bottleFields:{winery:"Vingård",distillery:"Destilleri",ciderHouse:"Cideri",cask:"Fad",apples:"Æbler",style:"Stil",grape:"Drue",grapeVariety:"Druesort"},storageRowType:{bulk:"Bulkrum",box:"Vinkasse",shelf:"Hylde (for/bag)",stepped:"Forskudt hylde"},removalReason:{drank:"Drukket",gifted:"Givet væk",sold:"Solgt",broken:"Knust",spoiled:"Fordærvet",other:"Andet"},wineLocation:{unassigned:"Uplaceret",storage:"Opbevaring",slot:"plads"},bottleSize:{quarter:"Kvartflaske",chopine:"Chopine",half:"Halvflaske",half_litre:"Halvliterflaske",clavelin:"Clavelin",spirits:"Spiritusflaske",standard:"Flaske",litre:"Literflaske",magnum:"Magnum",jeroboam:"Jeroboam",rehoboam:"Rehoboam",methuselah:"Methusalem",salmanazar:"Salmanazar",balthazar:"Balthazar",nebuchadnezzar:"Nebukadnezar"},foodCategory:{aperitif:"Aperitif & snacks",charcuterie:"Charcuteri",foie_gras:"Foie gras",cheese:"Ost",seafood:"Skaldyr",fish:"Fisk",duck:"And",poultry:"Fjerkræ",lamb:"Lam",game:"Vildt",beef:"Okse & rødt kød",pork:"Svin & kalv",stew:"Gryderetter & braiseret kød",grill:"Grill & barbecue",spicy:"Stærkt & verdenskøkken",pasta:"Pasta & pizza",mediterranean:"Middelhavskøkken",salad:"Salater",vegetarian:"Vegetariske retter",dessert:"Desserter",other:"Andre parringer"},ui:{sectionCard:{loading:"Indlæser…",unavailable:"Cork Dork er ikke tilgængelig.",noSectionNamed:"Ingen sektion med navnet {name}.",chooseSection:"Vælg en sektion til dette kort.",sectionsList:"Sektioner: {names}",bottlesOne:"{n} flaske",bottlesMany:"{n} flasker",free:"{n} ledig",slotTitle:"række {row}, plads {col}",addHere:"+ Tilføj en flaske her",fullCardOnly:"Flasker flyttes og kopieres i det fulde Cork Dork-kort.",editor:{section:"Sektion",title:"Titel (valgfri)",showHeader:"Vis antal flasker (og titel)",language:"Sprog (som standard det samme som dit Home Assistant)"}},common:{nonVintage:"NV",cancel:"Annuller",empty:"Tom",edit:"Rediger",notRated:"Ikke bedømt",start:"Start",close:"Luk",any:"Alle",replace:"erstatte",new:"{plural?nye:ny}",colonSep:": ",clearSearch:"Ryd søgning",save:"Gem"},disposition:{drink:"Drik",drinkNow:"Drik nu",thisYear:"Drik i år",atPeak:"På højdepunktet",hold:"Gem",pastPeak:"Over toppen",past:"Forbi"},arrangement:{header:"🧹 Oprydning",intro:"Udledt af, hvor dine flasker allerede står — der er ingen regler at sætte op. Sæt flueben ved en flytning, når du faktisk har lavet den; intet registreres før da.",emptyState:"Intet værd at flytte. Din kælder er enig med sig selv.",sectionScatteredTitle:"Spredte",sectionScatteredBlurb:"Flasker af samme vin, der står flere steder.",sectionOutlierTitle:"Skiller sig ud",sectionOutlierBlurb:"Rum med næsten kun én slags vin og en enkelt eller to, der ikke passer ind.",sectionBuriedTitle:"Svære at nå",sectionBuriedBlurb:"Flasker, der snart skal drikkes, men står bag nogle, du ville gemme.",bottleFallback:"Flaske",recordingBtn:"Registrerer...",movedOneBtn:"Jeg har flyttet den",movedAllBtn:"Jeg har flyttet alle {n}",leaveAsIsBtn:"Lad det være",notedBtn:"Noteret",moveFailedFull:"{label} blev fyldt op, før flytningen kunne registreres.",moveRecordError:"Kunne ikke registrere flytningen: {detail}",findings:{consolidateFallbackName:"Denne vin",consolidateTitle:"{name} — {n} {plural?flasker:flaske} {m} {placesPlural?steder:sted}",consolidateDetailPartial:"{targetLabel} har {held} af dem og plads til {movable} mere, ikke alle {strays}. At samle det, der kan være der, halverer stadig søgningen.",consolidateDetailFull:"{targetLabel} har allerede {held} af dem og plads til de øvrige {movable}.",outlierTitle:"{label} er {pct}% {type}",outlierDetailOne:"Én flaske hører ikke til i den gruppe. Intet siger, at rummet kun er til {type} — men det er det næsten.",outlierDetailMany:"{n} flasker hører ikke til i den gruppe. Intet siger, at rummet kun er til {type} — men det er det næsten.",buriedFallbackName:"En flaske",buriedTitleNoYear:"{name} er svær at nå",buriedTitleWithYear:"{name} skal drikkes senest {year}, men er svær at nå",buriedDetailOne:"Den står på plads {slot} i {label}, bag en flaske markeret til at gemme. Byt om på dem, næste gang du alligevel har døren åben.",buriedDetailMany:"Den står på plads {slot} i {label}, bag {n} flasker markeret til at gemme. Byt om på dem, næste gang du alligevel har døren åben.",wrongLevelDetailOne:"Den ligger på en lavere hylde i {label} end en flaske markeret til at gemme — den højere hylde er lettest at nå. Byt om på dem, næste gang du har døren åben.",wrongLevelDetailMany:"Den ligger på en lavere hylde i {label} end {n} flasker markeret til at gemme — den højere hylde er lettest at nå. Byt om på dem, næste gang du har døren åben."}},barcode:{notSupported:"Stregkodescanning understøttes ikke i denne browser. Indtast stregkoden manuelt nedenfor.",enterManually:"Indtast stregkoden manuelt nedenfor.",pointAtBarcode:"Peg kameraet mod stregkoden på flasken"},card:{loading:"Indlæser vinkælder...",noSearchResults:"Ingen vine matcher din søgning",vivinoBatchScanTitle:"Vivino-massescanning",somePhotosQuestion:"Nogle vine har allerede et billede. Hvad skal der ske med de billeder?",tryAiNoMatch:"Prøv AI for vine uden et sikkert Vivino-match",keepExistingPhotos:"Behold mine billeder",replaceWithVivinoPhotos:"Erstat med Vivino-billeder",runAiBatchTitle:"Kør AI-massescanning?",runAiBatchBody:"Dette kører en fuld AI-analyse af alle {n} flasker. Ens flasker (samme navn, producent og årgang) analyseres kun én gang, så der skal bruges {m} API-kald. Det kan tage et stykke tid og bruge en betydelig del af din AI-kvote.",runOnNWines:"Kør på {n} vine",priceLockNote:"De aktuelle priser anslås igen, undtagen for {n} flaske(r) med låst pris, som forbliver uændret.",aiBatchScanBtn:"🤖 AI-massescanning",aiScanning:"AI-scanner...",batchScanBtn:"🔎 Masseanalyse",vivinoBatchScanBtn:"🍇 Vivino-massescanning",vivinoScanning:"Vivino-scanner...",vivinoSyncBtn:"🔄 Vivino-synk",vivinoSyncing:"Synkroniserer Vivino...",inventoryBtn:"📦 Beholdning",pairingsBtn:"🍽️ Vin & mad",pairingsTitle:"Find en vin til det, du spiser",addWineBtn:"+ Tilføj vin",fullAiAnalysisTitle:"Fuld AI-analyse af alle vine (vurdering, bedømmelser, pris, beskrivelse)",refreshVivinoTitle:"Opdater alle vine fra Vivino (bedømmelser, beskrivelse, drikkevindue, profil)",importVivinoTitle:"Importer din Vivino-kælder og ønskeliste til Cork Dork (skriver aldrig til Vivino)",syncVivinoTitle:"Tovejssynkronisering: importer fra Vivino og send dine Cork Dork-ændringer tilbage",vivinoImporting:"Importerer fra Vivino...",vivinoImportBtn:"⬇️ Vivino-import",removeThisBottleTitle:"Fjern denne flaske?",removeThisBottleHint:"fjernet på Vivino, arkiveret i historikken her",removeThisBottleBtn:"Fjern denne flaske",bottlePositionZone:"zone {zone}",bottlePositionRowSlot:"række {row}, plads {col}",unknownWine:"Ukendt vin",removalPanelTitle:"🍷 Vivino har fjernet flasker — vælg her, hvilke der skal fjernes",removalChooseCount:"vælg {n}",removalHint:"Kandidaterne er markeret med orange ring nedenfor — klik på den flaske, der faktisk er væk.",conflictPanelTitle:"⚠️ Synkroniseringskonflikter — begge sider er ændret; du bestemmer, hvad der er rigtigt",conflictCounts:"Vivino: {vivino} · her: {here}",conflictHint:"Dine flasker er markeret med ring nedenfor. Ret dem om nødvendigt (åbn en flaske for at fjerne den, indsæt for at tilføje), og bekræft derefter:",conflictConfirmBtn:"Cork Dork har ret — sæt Vivino til {n}",conflictSyncing:"Synkroniserer til Vivino...",vivinoWineFallback:"Vivino-vin {vid}",syncCountConfirmTitle:"Synkroniser dette antal til Vivino?",syncCountConfirmBodyOne:"Vivino sættes til {n} flaske — det antal, Cork Dork har lige nu. Justeringen vises i historikken for din Vivino-kælder og kan fortrydes der.",syncCountConfirmBodyMany:"Vivino sættes til {n} flasker — det antal, Cork Dork har lige nu. Justeringen vises i historikken for din Vivino-kælder og kan fortrydes der.",syncCountConfirmBtn:"Ja — opdater Vivino",inventoryTitle:"Gennemse hele kælderens beholdning",unplacedTitle:"Uplacerede flasker, endnu ikke sat i en reol",suggestionsTitle:"Forslag ud fra, hvor dine flasker allerede står",statBottles:"flasker",statCapacity:"kapacitet",statUnplaced:"uplaceret",gainTitle:"Gevinst på flasker med købspris: nuværende værdi minus det, de kostede",statValue:"værdi",statTotalValue:"Samlet værdi",tidyUp:"oprydning",tidyUps:"oprydninger",allSections:"Alle sektioner",unassignedTab:"Uplacerede ({n})",unassignedSectionHeader:"📦 Uplacerede ({n})",buyListTab:"Købsliste ({n})",manageRacks:"Administrer reoler",vivinoAiSettings:"⚙️ Indstillinger",buyListEmpty:"Din købsliste er tom",buyListEmptyHint:"Brug 🛒 Købsliste i Tilføj vin eller 🛒 Køb i listescanneren",moveToCellar:"Flyt til kælder",addToCellarBtn:"+ Kælder",removeFromBuyList:"Fjern fra købsliste",unassignedHint:"Disse vine er ikke placeret i nogen reol. Hold fingeren på en vin (eller træk den med musen), og tryk derefter på en plads for at placere den. Et kort tryk åbner detaljerne.",cellarEmpty:"Din kælder er tom",cellarEmptyHint:'Tryk på "Tilføj vin" for at begynde din samling',slot:"Plads {n}",sortByDate:"↕ Sorter efter dato",sorting:"Sorterer…",renumberTitle:"Omnummerer pladserne efter, hvornår flaskerne blev tilføjet",reorderByDateTitle:"Omsorter efter tilføjelsesdato?",reorderByDateBody:"Alle flasker i {zone} flyttes til en plads, der svarer til, hvornår de blev tilføjet. En rækkefølge, du selv har lavet, går tabt. Plads 1 er den mest tilgængelige position.",oldestFirst:"Ældste først",newestFirst:"Nyeste først",oldestFirstTitle:"Plads 1 har den flaske, der har ligget længst i rummet — til et rum, du fylder på række",newestFirstTitle:"Plads 1 har den flaske, du tilføjede sidst — til et rum, du stabler, hvor den nyeste ligger øverst",deleteThisSlot:"Slet denne plads",addBox:"Tilføj kasse",addSlot:"Tilføj plads",panelStored:"opbevaret",titleCredit:"oprindeligt lavet af @ionflarelabs",copyBannerText:'Kopierer "{name}" — tryk på tomme pladser, rum eller kasser for at placere kopier',moveBannerText:'Flytter "{name}" — tryk på en plads for at placere den',buyListMoveBannerText:'Placerer "{name}" — tryk på en plads i din kælder',doneBtn:"Færdig",depthPanelRowCol:"Række {row}, kol. {col}",depthPanelDeepCount:"{n}/{max} i dybden",rackPanelBottlesCount:"{n}/{max} flasker",boxHeader:"Kasse {n} ({size}-pak)",shelfGroupHeader:"Hylde {n} · {lane}",steppedGroupHeader:"Række {n}",shelfFront:"Forrest",shelfBack:"Bagerst",deepSuffix:"{n} i dybden",emptyCellTitle:"Tom - række {row}, kol. {col}",reorderRackTitle:"Tryk for at se og omsortere denne reol"},inventory:{reviewBtn:"🔎 Beholdningsanalyse",selectedOne:"{n} flaske valgt",selectedMany:"{n} flasker valgt",selectAllShown:"Vælg alle ({n})",unselectShown:"Fravælg alle",unselectAll:"Ryd valg",bulkEditBtn:"✏️ Rediger detaljer",bulkEditTitleOne:"Rediger {n} flaske",bulkEditTitleMany:"Rediger {n} flasker",bulkEditIntro:"Kun de afkrydsede felter ændres; alt andet forbliver, som det er.",bulkGiftYes:"Ja",bulkGiftNo:"Nej",bulkGiftClearsPrice:"En gave har ingen købspris: prisen på de valgte flasker bliver slettet.",bulkDateLabel:"Dato for køb / modtagelse",bulkApplyOne:"Anvend på {n} flaske",bulkApplyMany:"Anvend på {n} flasker",bulkDoneOne:"{n} flaske opdateret",bulkDoneMany:"{n} flasker opdateret",bulkFailed:"Redigering mislykkedes: {error}",reviewTitle:"Beholdningsanalyse",reviewIntro:"Tjek alle flasker i kælderen igen. Vælg en kilde:",title:"📦 Beholdning",tabInventory:"Beholdning",tabHistory:"Historik",loadingHistory:"Indlæser historik...",noHistory:"Ingen historik endnu — flasker, du drikker eller fjerner, vises her",winesRemoved:"{n} vine fjernet",restoreBtn:"Gendan",clearHistoryBtn:"Ryd historik",historyCleared:"Historik ryddet",wineRestoredUnassigned:"Vin gendannet til Uplacerede",restoreWineFailed:"Kunne ikke gendanne vinen",enrichMissingVivino:"mangler madparringer eller beskrivelse, aldrig tjekket hos Vivino",enrichMissingAI:"mangler drikkevindue eller vurdering, aldrig analyseret af AI",enrichRetryVivino:"tjekket hos Vivino, stadig intet — men Vivino tilføjer flasker med tiden",enrichRetryAI:"analyseret af AI, stadig uden vurdering",fillFromVivino:"Udfyld fra Vivino",analyzeWithAi:"Analyser med AI",retryVivino:"Prøv Vivino igen",retryAI:"Prøv AI igen",working:"Arbejder…",retryVivinoQ:"🍇 Prøv Vivino igen?",fillFromVivinoQ:"🍇 Udfyld fra Vivino?",retryAiQ:"🤖 Prøv AI-analyse igen?",analyzeWithAiQ:"🤖 Analyser med AI?",enrichConfirmBodyOne:"{count} vin slås op. Det er et langsomt netværkskald med hastighedsbegrænsning — regn med, at det tager et stykke tid, og lad dialogen være åben, til det er færdigt.",enrichConfirmBodyMany:"{count} vine slås op én ad gangen. Det er et langsomt netværkskald med hastighedsbegrænsning — regn med, at det tager et stykke tid, og lad dialogen være åben, til det er færdigt.",retryExplain:"Disse er allerede tjekket og kom tilbage tomme. Tjekdatoen opdateres under alle omstændigheder, så du altid kan se, hvornår det sidste forsøg var.",newExplain:"Nogle vil ikke give noget nyt — ikke alle flasker kan findes via {source}. De flyttes til linjen for nyt forsøg nedenfor i stedet for at blive her.",vivinoCatalogue:"Vivinos katalog",whatAiInfer:"AI",vivinoFillsExplain:"Udfylder madparringer, beskrivelse, bedømmelse og etiketbillede, hvor Vivino har dem. Eksisterende værdier bevares.",aiFillsExplain:"Udfylder vurdering, drikkevindue og kritikerpoint, hvor AI kan udlede dem. Eksisterende værdier bevares.",dbSize:"Database {total} · historik {history} ({share}%) · {wines} vine, {archived} arkiveret",heavyHistoryHint:"Home Assistant genskriver hele denne fil ved hver ændring — ryd gammel historik for at gøre hver redigering hurtigere.",refreshingWines:"Opdaterer {n} vine via {source}…",refreshFailed:"Opdatering mislykkedes: {error}",enrichUpdated:"{n} opdateret",enrichUnchanged:"{n} uden nyt fra {source}",enrichErrors:"{n} kunne ikke nås",enrichRetryNote:"Deres tjekdato er opdateret — prøv igen senere.",enrichMoveToRetryNote:"Deres tjekdato er opdateret; de flyttes til linjen for nyt forsøg.",backupSaved:"Backup gemt — {wines} vine, {cabinets} reoler, {buyList} på købslisten",backupFailed:"Backup mislykkedes: {error}",importFailed:"Import mislykkedes: {error}",importUpdated:"{updated} vine opdateret{addedPart}.",importAddedPart:", {n} nye tilføjet",importSuccess:"{n} vine importeret!",importSkippedNoteOne:"{skipped} række beholdt sin tidligere plads — den angivne placering var ukendt, uden for området eller allerede optaget.",importSkippedNoteMany:"{skipped} rækker beholdt deres tidligere plads — den angivne placering var ukendt, uden for området eller allerede optaget.",invalidBackupWines:"Ugyldig backupfil: wines-listen mangler.",invalidBackupCabinets:"Ugyldig backupfil: cabinets-listen mangler.",invalidJsonFile:"Ugyldig JSON-fil: {error}",restoreFailed:"Gendannelse mislykkedes: {error}",restoredCount:"{wines} vine, {cabinets} reoler og {buyList} punkter på købslisten gendannet!",savingEllipsis:"Gemmer…",serverBackupFailed:"Serverbackup mislykkedes: {error}",savedToServer:"{wines} vine, {cabinets} reoler gemt på serveren",savedCheckmark:"✅ Gemt!",listBackupsFailed:"Kunne ikke vise backups: {error}",keepEveryBackup:"Beholder alle serverbackups.",keepNBackups:"Beholder de {n} seneste serverbackups.",retentionSaveFailed:"Kunne ikke gemme opbevaringsindstilling: {error}",deleteFailed:"Sletning mislykkedes: {error}",deletedFile:"Slettede {filename}",restoredFromServer:"{wines} vine, {cabinets} reoler gendannet fra {filename}",readyToDrink:"Klar til at drikke",filterDrinkNow:"Drik nu",filterHold:"Gem",filterPastPeak:"Over toppen",filterNotAnalyzed:"Ikke analyseret",pairsWith:"Passer til",anyFood:"Alt slags mad",pairingTitle:"Hvad skal du spise?",pairingIntro:"Vælg en ret for at se de vine, der passer til.",pairingEmpty:"Ingen vine har madparringer endnu. Et opslag hos Vivino tilføjer dem.",pairingBanner:"Passer til {food}",pairingChange:"Skift",missingPairingsHintOne:"{n} vin har ingen madparringer. Vivino eller en AI-analyse kan udfylde dem.",missingPairingsHintMany:"{n} vine har ingen madparringer. Vivino eller en AI-analyse kan udfylde dem.",country:"Land",grape:"Drue",cabinet:"Skab",minRating:"Min. bedømmelse",maxPrice:"Maks. pris",pricedOnly:"Kun vine med pris.",vintage:"Årgang",fromPlaceholder:"Fra",toPlaceholder:"Til",byYear:"senest {year}",ofNBottles:"af {n} flasker",estValue:"anslået værdi",searchPlaceholder:"Søg i vine...",ascending:"Stigende",descending:"Faldende",filtersBtn:"⚙︎ Filtre",moreFiltersTitle:"Flere filtre",sort:{name:"Navn",winery:"Vingård",vintage:"Årgang",type:"Type",rating:"Bedømmelse",myRating:"Min bedømmelse",price:"Pris",drinkBy:"Drikkes senest",urgency:"Hast",purchaseDate:"Købsdato",dateAdded:"Tilføjet",cabinet:"Skab"},preset:{allLabel:"Alle",allHint:"Alle vine i kælderen",drinkThisYearLabel:"Drik i år",drinkThisYearHint:'Drikkes senest {year} eller før, eller markeret "Drik nu" uden år. Uden vine, der er over toppen.',pastPeakLabel:"Over toppen",pastPeakHint:'Markeret "Over toppen" af AI-analysen',unratedLabel:"Ikke bedømt",unratedHint:"Du har ikke givet disse en personlig stjernebedømmelse",incompleteLabel:"Manglende data",incompleteHint:"Mangler mindst ét af: madparringer, beskrivelse, drikkevindue, etiketbillede",recentLabel:"Nyligt tilføjet",recentHint:"Tilføjet til kælderen inden for de sidste 30 dage",noPriceLabel:"Ingen købspris",noPriceHint:"Ingen købspris og ikke markeret som gave"},winesShown:"{shown} af {total} vine vist",filtersActive:" · {n} {plural?aktive filtre:aktivt filter}",clearAll:"Ryd alle",footerCountAll:"{n} vine",footerCountFiltered:"{shown} af {total} vine",saveServerBackupTitle:"Gem backup med tidsstempel på HA-serveren",serverBackupBtn:"Serverbackup",restoreServerBackupTitle:"Gendan fra en serverbackup",restoringEllipsis:"Gendanner…",serverRestoreBtn:"Servergendannelse",downloadBackupTitle:"Download fuld backup af kælderen som JSON",downloadBtn:"Download",restoreFromFileTitle:"Gendan kælderen fra en JSON-backupfil",uploadBtn:"Upload",importCsvTitle:"Importer vine fra en CSV- eller TSV-fil: en Cork Dork-eksport, en CellarTracker-eksport eller et regneark med en Name-kolonne",importingEllipsis:"Importerer…",importCsvBtn:"Importer CSV",exportCsvTitle:"Eksporter vine som CSV",exportCsvBtn:"Eksporter CSV",serverBackupsTitle:"Serverbackups",keepTheLast:"Behold de seneste",allNeverDelete:"Alle (slet aldrig)",nBackups:"{n} backups",noServerBackups:'Ingen serverbackups fundet. Brug "Serverbackup" for at lave en.',selectBackupToRestore1:"Vælg en backup at gendanne — det vil",selectBackupToRestore2:"alle nuværende data. {n} gemt, {size} på disken.",unreadableFile:"ulæselig fil",backupMeta:"{wines} vine, {cabinets} reoler · {size}",deleteThisBackup:"Slet denne backup",updateExistingQ:"📄 Opdater eksisterende vine?",csvEditedExportNote:"Denne CSV ligner en redigeret eksport — nogle rækker har ID'et på en vin, der allerede er i din kælder.",rowsMatchExisting:"{plural?rækker:række} svarer til eksisterende vine",updateOnlyTouchesNote:"Opdateringen ændrer kun de kolonner, der findes i filen; tomme celler lader den gemte værdi være.",addAllAsNew:"Tilføj alle som nye",updateNWines:"Opdater {n} {plural?vine:vin}",restoreBackupQ:"🔄 Gendan backup?",restoreWillReplaceNote:"Dette erstatter alle dine nuværende kælderdata med backuppen og kan ikke fortrydes.",backupContains:"Backuppen indeholder:",backupStats:"{wines} vine · {cabinets} reoler · {buyList} på købslisten",winesWord:"vine",racksWord:"reoler",buyListItemsWord:"punkter på købslisten",createdLabel:"Oprettet: {date}",restoreNowBtn:"Gendan nu",buyAgainOnly:'🛒 Kun "Køb igen"',noBuyAgain:'Ingen vine markeret "Køb igen" endnu',buyAgainTitle:"Køb igen — på din købsliste",addNotesBtn:"📝 Tilføj noter",editNotesBtn:"📝 Noter",myRatingLabel:"Min bedømmelse",drinkNotesPlaceholder:"Hvordan var den? Hvad fik du til?",buyAgainLabel:"Køb igen?",buyAgainHint:"Sætter den på din købsliste",historySaved:"Gemt",historySaveFailed:"Kunne ikke gemme",deleteBtn:"Slet",deleteConfirmBtn:"Tryk for at bekræfte",historyEntryDeleted:"Post slettet",deleteHistoryEntryFailed:"Kunne ikke slette posten",csvNoRows:"Filen skal have en overskriftsrække og mindst én række med vine.",csvNoNameColumn:'Ingen kolonne med vinnavn fundet. Kald den "Name", "Wine Name" eller "Wine".',csvAllConsumed:"Alle rækker er markeret som drukket eller har ingen flasker tilbage, så der er intet at importere.",csvNoWines:"Ingen vine fundet i filen.",importDrunkOne:"{n} række sprunget over, fordi den allerede er drukket eller ikke har flere flasker.",importDrunkMany:"{n} rækker sprunget over, fordi de allerede er drukket eller ikke har flere flasker.",importCappedOne:"{n} række angav mere end {max} flasker; der blev importeret {max} for den.",importCappedMany:"{n} rækker angav mere end {max} flasker; der blev importeret {max} for hver.",importNoteStore:"Købt hos",importNoteLocation:"Placering",importNoteBin:"rum",importNoteSize:"Flaskestørrelse"},addWine:{title:"Tilføj vin",titleBuyList:"Tilføj til købsliste",lookingUpBarcode:"Slår stregkode op...",cancelScan:"Annuller scanning",analyzingLabel:"Analyserer etiket med AI...",frontLabelCaptured:"Forside-etiket fotograferet",addBackPhotoQuestion:"Vil du også tilføje et billede af bagetiketten? Den har ofte årgangen (og nogle gange en stregkode).",addBackPhotoBtn:"📷 Tilføj bagside",skipUseFrontOnly:"Spring over, brug kun forside",photographBackLabel:"Fotografer nu bagetiketten",scanBarcodeTitle:"Scan stregkode",scanBarcodeDesc:"Peg kameraet mod stregkoden på vinflasken",recognizeLabelTitle:"Genkend etiket",configureGeminiTitle:"Angiv Gemini API-nøgle i integrationens indstillinger",takePhotoOfLabel:"Tag et billede af vinetiketten",requiresGeminiKey:"Kræver Gemini API-nøgle i indstillingerne",recognizingLabelVivino:"Genkender etiketten med Vivino...",configureLabelScanTitle:"Log ind på Vivino, eller opsæt en AI-udbyder i integrationens indstillinger",requiresLabelScan:"Kræver et Vivino-login eller en AI-udbyder i indstillingerne",scanListTitle:"Scan vinkort",scanListDesc:"Billede af et vinkort eller en kvittering — bedømmelser og værdi",orEnterManually:"eller indtast manuelt",barcodePlaceholder:"Indtast stregkode...",lookUpBtn:"Slå op",orSearchByName:"eller søg efter navn",searchNamePlaceholder:"Søg efter vinnavn...",searchBtn:"Søg",resultsCount:"{n} {plural?resultater:resultat} — tryk for at vælge",unknownName:"Ukendt",skipManualEntry:"Spring over → Manuel indtastning",back:"← Tilbage",next:"Næste →",wineNameLabel:"Vinnavn *",wineryLabel:"Vingård",vintageLabel:"Årgang",typeLabel:"Type",purchasePriceLabel:"Købspris",currentValueLabel:"Nuværende værdi",regionLabel:"Region",countryLabel:"Land",grapeVarietyLabel:"Druesort",purchaseDateLabel:"Købsdato",drinkByLabel:"Drikkes senest",drinkByPlaceholder:"f.eks. 2030",notesLabel:"Noter",myRatingLabel:"Min bedømmelse",buyListBtnTitle:"Gem på købslisten i stedet for i kælderen",buyListBtn:"🛒 Købsliste",suggestedTitle:"Forslag — hvor dens slægtninge står",fullUsage:"Fuld · {used}/{capacity}",room:"Plads",oneFree:"1 ledig",nFree:"{n} ledig",noRoomSplit:"Der er ikke plads tilbage dér — fordel flaskerne til",suggestedTitleByType:"Forslag — hvor denne type opbevares",noRoomPutIn:"Der er ikke plads tilbage dér — læg den i",orFreeSlotFirst:", eller frigør en plads først.",chooseLocation:"Vælg placering",selectCabinetHint:"Vælg et skab og en position til denne flaske",slotsCount:"{rows}×{cols} pladser",boxShort:"Kasse",shelfShort:"Hylde",fullTitle:"Fuld — frigør en plads eller øg kapaciteten",zoneSlot:"plads {n}",slotSelected:"Række {row}, kolonne {col}",slotFree:"Række {row}, kolonne {col} — ledig",slotUsed:"Række {row}, kolonne {col} — {used}/{depth}: {names}",slotGridLabel:"Pladser i {cabinet}",nextOpenSlotHint:"Tryk på en plads, eller fortsæt for at bruge den næste ledige (række {row}, kolonne {col}).",gridFull:"Alle gitterpladser i denne reol er fyldt — vælg en zone eller en anden reol.",pickZoneOrSlot:"Vælg en plads i gitteret eller en zone.",slotOutside:"Den plads ligger uden for {cabinet} ({rows} rækker × {cols} kolonner).",slotsTotal:"{n} pladser",slotOutsideRow:"Den plads ligger uden for {cabinet}: række {row} har {n} pladser.",rowIsBinOrBox:"Den række er et rum eller en kasse, ikke gitterpladser — vælg den på zonelisten ovenfor.",slotFull:"Række {row}, kolonne {col} er fuld ({used}/{depth} i dybden).",bottlesLabel:"Flasker",identicalUnassigned:"Identiske flasker, tilføjet uplaceret.",destinationFull:"Den destination er fuld.",slotsFreeHere:"{n} {plural?ledige pladser:ledig plads} her.",consecutiveSlots:"De {n} flasker får ledige pladser i træk.",confirmAndAdd:"Bekræft og tilføj",nameLabel:"Navn",cabinetLabel:"Skab",positionLabel:"Position",notSpecified:"Ikke angivet",addNBottles:"Tilføj {n} flasker",noBarcodeMatch:"Intet match for denne stregkode.",barcodeLookupFailed:"Opslag af stregkode mislykkedes.",takePhotoInstead:"{reason} Tag et billede af etiketten i stedet.",enterManually:"{reason} Du kan indtaste detaljerne manuelt.",noResultsFound:"Ingen resultater fundet. Du kan indtaste detaljerne manuelt.",searchFailed:"Søgningen mislykkedes. Du kan indtaste detaljerne manuelt.",labelRecognitionFailed:"Etiketgenkendelse mislykkedes: {error}",unknownError:"Ukendt fejl",labelRecognitionError:"Fejl i etiketgenkendelse: {msg}",zoneFull:"{label} er fuld ({used}/{capacity}). Frigør en plads, eller øg kapaciteten under Administrer reoler.",containerFull:"{label} er fuld. Frigør en plads, eller øg kapaciteten under Administrer reoler.",noFreeSlot:"Der er ingen ledige pladser tilbage på den destination.",quickPutIn:"Læg i {label}",quickInstead:"{label} er fuld: dette er den nærmeste ledige plads.",quickTooMany:"Der er kun plads til {n} af de {count} flasker. Vælg en anden plads.",quickNoSuggestion:"Ingen ledig plads i kælderen til denne flaske.",quickAllDetails:"Alle oplysninger",quickOtherPlace:"Anden plads",addToBuyListFailed:"Kunne ikke tilføje til købslisten.",addWineFailed:"Kunne ikke tilføje vinen.",thisBox:"Denne kasse",thisBin:"Dette rum",thisShelf:"Denne hylde",thisStepped:"Denne forskudte zone",posRowCol:"Række {row}, kol. {col}",vivinoPriceLoading:"Slår prisen op på Vivino...",vivinoPrice:"Aktuel pris på Vivino: {price}.",vivinoPriceOfVintage:"Aktuel pris på Vivino: {price} for {vintage}.",vivinoPriceOtherVintage:"Vivino sælger kun en anden årgang: {price} for {vintage}.",vivinoPriceUnknownVintage:"Vivino-pris, årgang ikke oplyst: {price}.",vivinoPriceUse:"Brug denne pris"},wineDetail:{vivinoProfile:{title:"Vivino-profil",light:"Let",bold:"Kraftig",smooth:"Rund",tannic:"Tanninrig",dry:"Tør",sweet:"Sød",soft:"Blød",acidic:"Syrlig",gentle:"Blid",fizzy:"Boblende",critic:"Kritiker",medals:{gold:"Guld",double_gold:"Dobbelt guld",silver:"Sølv",bronze:"Bronze",commended:"Hædrende omtale",excellent:"Fremragende",remarkable:"Bemærkelsesværdig",exceptional:"Enestående",coup_de_coeur:"Coup de cœur"}},backLabelSuffix:" (bagetiket)",backLabelBadge:"Bagetiket",frontLabelTitle:"Forside-etiket",enlargePhotoTitle:"Forstør billede",replacePhotoTitle:"Erstat billede",replaceBackPhotoTitle:"Erstat billede af bagetiket",deletePhotoTitle:"Slet billede",deleteBackPhotoTitle:"Slet billede af bagetiket",deletePhotoConfirm:"Slet denne flaskes billede?",deleteBackPhotoConfirm:"Slet billedet af denne flaskes bagetiket?",tapToLocate:"Tryk for at finde",ratingsCountSuffix:" ({count} bedømmelser)",myRating:"Min bedømmelse",aiScanBtn:"AI-scan",priceLockLabel:"Lås pris",priceLockTitle:"Låst: AI- og Vivino-scanninger (enkeltvis eller samlet) ændrer aldrig denne pris.",scanLabelBtn:"Etiket",lookupBtn:"Vivino / AI",lookupTitle:"Opdater flaskens detaljer fra Vivino eller AI",lookupChooserTitle:"Opdater detaljer",lookupChooserIntro:"Vælg en kilde:",lookupVivinoDesc:"Bedømmelser, beskrivelse, druer og madparringer fra Vivino",lookupAiDesc:"Fuld AI-analyse: vurdering, bedømmelser, pris, beskrivelse",scanLabelTitle:"Tag et nyt billede af etiketten for at opdatere flaskens billede og detaljer",resetAiContentBtn:"Nulstil tekst",resetAiContentTitle:"Ryd beskrivelse og madparringer, så næste Vivino-/AI-opslag laver dem forfra (løser tekst, der sidder fast på det forkerte sprog)",resetAiContentConfirm:"Vil du rydde vinens beskrivelse og madparringer? Næste Vivino-opdatering eller AI-analyse laver dem forfra.",copyBtn:"Kopier",moveBtn:"Flyt",unassignBtn:"Fjern placering",removeBtn:"Fjern",nothingFoundChecked:"intet fundet · tjekket {date}",recheckedNothingNew:"{date1} · tjekket igen {date2}, intet nyt",wineNameLabel:"Vinnavn",wineryLabel:"Vingård",vintageLabel:"Årgang",typeLabel:"Type",purchasePriceLabel:"Købspris",currentValueLabel:"Nuværende værdi",regionLabel:"Region",countryLabel:"Land",grapeVarietyLabel:"Druesort",alcoholLabel:"Alkohol",alcoholPlaceholder:"f.eks. 13,5%",servingTempLabel:"Serveringstemp.",servingTempPlaceholder:"f.eks. 16-18°C",servingTempPlaceholderF:"f.eks. 61-64°F",purchaseDateLabel:"Købsdato",drinkFromLabel:"Drikkes fra",drinkFromPlaceholder:"f.eks. 2025",drinkByLabel:"Drikkes senest",drinkByPlaceholder:"f.eks. 2030",peakWindowLabel:"Toppunkt (valgfrit)",peakWindowPlaceholder:"f.eks. 2028-2029 eller 2028",peakEstimateNote:"Toppunktet er et AI-skøn ud fra vintypen, ikke specifikt for denne årgang. Drikkevinduet kommer fra Vivino, når vinen er tilknyttet.",notesLabel:"Noter",saving:"Gemmer...",save:"Gem",priceLabel:"Pris",purchasedLabel:"Købt",receivedLabel:"Modtaget",receivedDateLabel:"Modtagelsesdato",giftLabel:"🎁 Gave",giftTitle:"Modtaget som gave: ingen købspris",barcodeLabel:"Stregkode",grapeLabel:"Drue",drinkWindowPrefix:"Drikkevindue: {window}",tastingNotesTitle:"Smagsnoter",aromaLabel:"Aroma",aromaPlaceholder:"Bær, eg, vanilje...",tasteLabel:"Smag",tastePlaceholder:"Fyldig, tanninrig...",finishLabel:"Eftersmag",finishPlaceholder:"Lang, blød...",overallLabel:"Samlet",overallPlaceholder:"Samlet indtryk...",noTastingNotes:"Ingen smagsnoter endnu. Tryk på Rediger for at tilføje dine tanker.",removeWineTitle:"Fjern vin",removeWineQuestion:"Hvorfor fjerner du denne flaske?",vivinoPhotoAvailableTitle:"Vivino-billede tilgængeligt",vivinoPhotoAvailableBody:"Vivino fandt et andet billede af flasken. Vil du beholde dit nuværende billede eller bruge Vivinos?",currentPhotoLabel:"Nuværende",keepMyPhotoBtn:"Behold mit billede",useVivinoPhotoBtn:"Brug Vivinos",linkVivinoBtn:"Tilknyt en Vivino-side",linkVivinoChange:"Skift Vivino-tilknytning",linkTitle:"Tilknyt en Vivino-side",linkBody:"Find vinen på vivino.com, og indsæt adressen på dens side her. Den bliver vinens reference ved fremtidige opdateringer.",linkPlaceholder:"https://www.vivino.com/…/w/12345678",linkSubmit:"Tilknyt",linkInvalid:"Dette er ikke et link til en Vivino-vinside (det skal indeholde /w/ efterfulgt af et tal).",linkNotFound:"Vivino har ingen vin med dette ID.",linkFailed:"Tilknytningen kunne ikke anvendes. Prøv igen.",wrongWineBtn:"Ikke den rigtige vin",wrongWineFailed:"Vivino-matchet kunne ikke fortrydes. Prøv igen.",keepPhotoForWine:"Foreslå ikke et andet billede til denne vin",offerPhotoAgainBtn:"Foreslå Vivinos billede igen",linkedLabel:"Tilknyttet Vivino-side",matchedLabel:"Vivino-side (fundet automatisk)",linkCurrent:"Nuværende tilknytning",linkCurrentManual:"tilknyttet manuelt",linkCurrentAuto:"fundet automatisk",linkRemoveBtn:"Fjern tilknytningen",linkRemoveConfirm:"Vil du fjerne tilknytningen til denne Vivino-side? De data, der allerede er hentet, bevares.",linkRemoveFailed:"Tilknytningen kunne ikke fjernes. Prøv igen.",noVivinoMatchTitle:"Intet Vivino-match",noPriceFoundTitle:"Ingen pris fundet",vivinoNoMatchBody:"Vivino kunne ikke finde et sikkert match for denne vin. Vil du prøve AI i stedet?",vivinoNoPriceBody:"Vivino har ingen pris for denne vin i den valgte valuta. Vil du anslå den med AI?",useAiOnceBtn:"Brug AI én gang",alwaysUseAiBtn:"Brug altid AI automatisk",couldNotIdentifyLabel:"Etiketten kunne ikke genkendes. Prøv et skarpere billede.",labelScanFailed:"Etiketscanning mislykkedes. Prøv igen.",applyNoteConfirm:"Vil du også bruge denne note på {plural?dine {count} andre flasker:din {count} anden flaske} {name}?",drinkNowWithWindow:"Drik nu • {window}",drinkNowWithPeak:"Drik nu • {window} (toppunkt: {peak})",drinkNowPlain:"Drik nu",holdWithWindow:"Gem • drik {window}",holdWithPeak:"Gem • drik {window} (toppunkt: {peak})",holdUntil:"Gem til {date}",holdPlain:"Gem",pastPeakWithWindow:"Over toppen • var {window}",pastPeakWithPeak:"Over toppen • var {window} (toppunkt var: {peak})",pastPeakPlain:"Over toppen",chamberingReady:"🌡️ Klar til servering",chamberingWarmUp:"🌡️ Tag ud {duration} før servering",chamberingChill:"🧊 Køl ~15–20 min. før servering",aiLabel:"AI",drinkBtn:"Drik",drinkTitle:"🍷 Skål!",drinkIntro:"Notér, hvordan den var — eller spring over, og tilføj noter senere fra Historik.",drinkNotesPlaceholder:"Hvordan var den? Hvad fik du til?",buyAgainLabel:"Køb igen?",buyAgainHint:"Sætter den på din købsliste",drinkConfirmBtn:"Drik den",deleteBtn:"Slet permanent",deleteConfirmBtn:"Tryk igen for at slette",deleteHint:"Til fejl eller testposter — gemmes ikke i Historik."},rack:{failedToAddRack:"Kunne ikke tilføje reol.",failedToUpdateRack:"Kunne ikke opdatere reol.",failedToDeleteRack:"Kunne ikke slette reol.",failedToReorderRacks:"Kunne ikke ændre rækkefølgen af reoler.",gridDimensions:"{rows} × {cols} gitter",gridDeepSuffix:" × {depth} i dybden",staggeredRows:"{rows} forskudte rækker ({pattern})",staggeredBtn:"Forskudte rækker (f.eks. 3/2/3/2)",staggeredReset:"Forskudt ✓ — nulstil til fulde rækker",staggeredHint:"Rækkerne skifter mellem fuld bredde og én plads færre, forskudt med en halv plads (bikubereol)",bottlesCountSuffix:" · {n} {plural?flasker:flaske}",shelfCountSuffixOne:" · {n} hylde",shelfCountSuffixMany:" · {n} hylder",boxCountSuffixOne:" · {n} kasse",boxCountSuffixMany:" · {n} kasser",moveUpTitle:"Flyt op",moveDownTitle:"Flyt ned",delBtn:"Slet",addRackBtn:"+ Tilføj reol",rackNameLabel:"Reolens navn",cabinetSensorsLabel:"Sensorer (temperatur / luftfugtighed)",sensorNone:"—",gridLayoutTitle:"Gitterlayout",styleLabel:"Reoltype",styleGrid:"Klassisk gitter",shelfCountLabel:"Hylder",shelfFrontLabel:"Forrest",shelfBackLabel:"Bagerst",shelfLevelsLabel:"Rækker pr. hylde",shelfAlternateHint:"Antallet for/bag bytter for hver anden række på en hylde (nederste række starter med flest foran).",shelfNamePlaceholder:"Hylde {n}",bulkCapacityLabel:"Flasker",boxCountLabel:"Kasser",secondaryStyleLabel:"Ekstra opbevaring",secondaryNone:"Ingen",secondaryHint:"En ekstra opbevaringszone af en anden (eller samme) type, over eller under den første.",secondaryPositionLabel:"Den ekstra zones placering",secondaryAbove:"Over",secondaryBelow:"Under",secondaryGridHint:"Bruger samme kolonner og dybde som hovedgitteret.",steppedCountLabel:"Forskudte stakke",steppedFirstRowLabel:"Flasker i nederste række",steppedRowCountLabel:"Antal rækker",steppedNamePlaceholder:"Forskudt stak {n}",rowsLabel:"Rækker",columnsLabel:"Kolonner",depthLabel:"Dybde",slotsOption:"Pladser",zoneNamePlaceholder:"Zonenavn",newRackName:"Ny reol",boxSizeOption:"{s}-pak",colsCount:"{n} {plural?kolonner:kolonne}",warningBeforeOne:"Dette efterlader 1 flaske uden plads. Den flyttes til",warningBeforeMany:"Dette efterlader {n} flasker uden plads. De flyttes til",warningAfterOne:"— intet slettes, og du kan sætte den tilbage hvor som helst.",warningAfterMany:"— intet slettes, og du kan sætte dem tilbage hvor som helst.",unnamedWine:"Unavngivet vin",andNMore:"…og {n} mere",deletingBtn:"Sletter...",deleteBtn:"Slet",deleteConfirmQuestion:'Er du sikker på, at du vil slette "{name}"?',deleteWinesUnassignedOne:"1 vin bliver uplaceret.",deleteWinesUnassignedMany:"{count} vine bliver uplaceret.",dialogTitleManage:"Administrer reoler",dialogTitleAdd:"Tilføj reol",dialogTitleEdit:"Rediger reol",dialogTitleDeleteConfirm:"Slet reol?",sensorManual:"Manuel indtastning",manualLastEntry:"Sidst indtastet: {date}",manualReadingTitle:"Manuel måling, indtastet {date} — tryk for at opdatere",quickEditTitle:"Opdater målingen",quickEditSave:"Gem",positionLabel:"Placering på kortet",positionAuto:"Automatisk: ved siden af den forrige reol, når der er plads",positionNewLine:"Start på en ny linje",positionFullWidth:"Fuld bredde: en linje for sig selv"},vivinoAiSettings:{title:"Indstillinger",alwaysTryAi:"Prøv altid AI, når Vivino ikke finder et match",keepMyPhoto:"Behold altid mit billede, når Vivino tilbyder et andet",enableWhisky:'Registrér whisky og anden spiritus (tilbyd "Whisky" og "Spiritus" som typer)',enableCider:'Registrér ciderflasker (tilbyd "Cider" som type)',showVintage:"Vis årgang på flaskerne i reolvisningen",quickAdd:"Hurtig tilføjelse: fotografér etiketten, tjek, læg på plads med ét tryk (knappen Tilføj vin)",showVivinoAwards:"Vis konkurrencemedaljer i Vivino-profilen",defaultWineTypeLabel:"Standardvintype",dispositionDisplayLabel:"Modenhed vist på flaskerne i reolvisningen",dispositionDisplayLetter:"Bogstav",dispositionDisplayLabelText:"Tekst",dispositionDisplayDot:"Farvet cirkel",dispositionDisplayOff:"Skjult",languageLabel:"Sprog for Vivino/AI",currencyLabel:"Valuta",followHa:"Samme som Home Assistant: {value}",infoTitle:"Vivino eller AI — hvad leverer de hver især",vivinoProvidesTitle:"Vivino leverer:",vivinoBottlePhoto:"Flaskebillede",vivinoCommunityRating:"Fællesskabets bedømmelse (★) og antal bedømmelser, årgangens egen når Vivino har den",vivinoMarketPrice:"Markedspris (sjældent tilgængelig)",vivinoDescription:"Vinbeskrivelse (når Vivino har en)",vivinoDrinkingWindow:"Årgangens drikkevindue",vivinoProfile:"Vivino-profil: vinstil, struktur (fylde, sødme, tannin, syre, brus), hovedaromaer, anmeldelser fra kritikere og, når indstillingen er slået til, konkurrencemedaljer",vivinoFoodPairings:"Madparringer",vivinoAlcohol:"Alkohol %",vivinoGrapeInfo:"Druesort, region, land, type (når de findes)",aiProvidesTitle:"AI leverer:",aiEstimatedPrice:"Anslået pris (udfyldes kun, når Vivino ikke har en)",aiTastingDescription:"Smagsbeskrivelse",aiFoodPairings:"Madparringer (når vinen ikke har nogen endnu)",aiCriticScores:"Kritikerpoint (Wine Spectator, Robert Parker, Jeb Dunnuck, Antonio Galloni)",aiDispositionInfo:"{drinkNow} / {hold} / {pastPeak} + {window}",drinkingWindow:"toppunkt (og drikkevindue, når Vivino ikke giver et)",aiGrapeInfo:"Druesort, region, land, type — kun ved scanning af et etiketbillede, ikke ved opdatering",infoNote:"AI leverer aldrig et billede, en Vivino-bedømmelse fra fællesskabet eller en Vivino-profil — når Vivino ikke finder et sikkert match, udfylder AI det, den kan (mest pris, beskrivelse, madparringer og kritikerpoint), ikke alt det, Vivino ville have leveret.",cardBackgroundLabel:"Kortets baggrund",cardBackgroundTheme:"Temaets standard",cardBackgroundUpload:"Upload billede",cardBackgroundChange:"Skift",cardBackgroundRemove:"Fjern"},camera:{blockedInsecure:"Live-kameraet kræver en sikker forbindelse. Home Assistant serveres over http://, og browsere tillader kun kameraadgang over https:// (eller på localhost).",notOffered:"Denne browser understøtter ikke live-kameraadgang.",accessDenied:"Kameraadgang blev afvist. Tillad den for dette websted i browserens indstillinger.",notFound:"Der blev ikke fundet noget kamera på denne enhed.",busy:"Kameraet er optaget eller utilgængeligt — en anden app bruger det muligvis.",genericError:"Kunne ikke få adgang til kameraet{detail}.",fallbackHint:'"Tag et billede" åbner enhedens eget kamera, som virker under alle omstændigheder; eller vælg et eksisterende billede fra dit bibliotek.',pointAtLabel:"Peg kameraet mod vinetiketten",takePhotoBtn:"📷 Tag et billede",uploadGalleryBtn:"📁 Upload fra galleri",chooseFromLibraryBtn:"📁 Vælg fra bibliotek",takePhotoTitle:"Tag billede"},wineList:{scanTitle:"🍽️ Scan liste",scannedListTitle:"🍽️ Scannet liste",alreadyScannedHintOne:"{n} vin er allerede scannet. Tag et billede mere for at tilføje flere.",alreadyScannedHintMany:"{n} vine er allerede scannet. Tag et billede mere for at tilføje flere.",captureSubtitle:"Tag et billede af et vinkort eller en kvittering for at se bedømmelser, point og værdi.",backToResults:"Tilbage til resultater ({n})",pointAtList:"Peg kameraet mod vinkortet eller kvitteringen",analyzingList:"Analyserer liste...",geminiReading:"Gemini læser vinene og giver dem point",longListsHint:"Lange lister kan tage op til 3 minutter",winesFoundOne:"{n} vin fundet",winesFoundMany:"{n} vine fundet",pricesInCurrency:" • Priser i {currency}",getVivinoScoresBtn:"🍇 Hent Vivino-point",scanAnotherPageBtn:"📷 Scan en side mere",inCellarBadge:"I KÆLDEREN",drinkWindowLabel:"Drikkevindue:",byTheGlassLabel:"Pr. glas:",sizeLabel:"Størrelse:",vivinoLabel:"Vivino:",greatValue:"Godt køb",fairPrice:"Fair pris",typical:"Normal",premium:"Premium",addBtn:"+ Tilføj",buyBtn:"🛒 Køb",noWinesFoundImage:"Ingen vine fundet på billedet. Prøv et skarpere billede.",extractionFailed:"Udtrækning mislykkedes: {error}"},suggest:{bottleOne:"{n} flaske",bottleMany:"{n} flasker",exactWine:"{bottles} af præcis denne vin allerede her",wineYears:"{bottles} af denne vin her ({years})",wineAlready:"{bottles} af denne vin allerede her",thisWinery:"denne vingård",fromWinery:"{bottles} fra {winery} her",ofKind:"{bottles} her: {kind}",freePlace:"Ingen lignende flaske i kælderen endnu: her er en ledig plads.",freeElsewhere:"Ikke plads nok ved de lignende flasker: her er en ledig plads.",matchesRules:"Denne plads passer til dine ønsker.",againstRules:"Uden for dine ønsker: ingen anden ledig plads passer."},bottleSizes:{enable:"Administrér flaskestørrelser (halvflaske, magnum…)",unitLabel:"Volumenenhed",unitAuto:"Efter land ({unit})",listLabel:"Størrelser, der tilbydes",nameLabel:"Navn",quantityLabel:"Mængde ({unit})",add:"Tilføj en størrelse",edit:"Rediger denne størrelse",remove:"Slet denne størrelse",save:"Gem",invalid:"Angiv et navn og en mængde mellem {min} og {max}.",inUse:"Størrelsen bruges stadig af en flaske eller en reol: slå den fra i stedet",changeFailed:"Kunne ikke ændre flaskestørrelserne",fieldLabel:"Flaskestørrelse",acceptedLabel:"Accepterede flaskestørrelser",acceptedAll:"Alle",acceptedWarnOne:"1 flaske, der allerede ligger der, har en anden størrelse. Den bliver liggende.",acceptedWarnMany:"{n} flasker, der allerede ligger der, har en anden størrelse. De bliver liggende.",refused:"{size} passer ikke der: pladsen tager kun {accepted}",noPlace:"Pladsen tager ikke denne flaskestørrelse",labelVolumeUnknown:"Etiketten angiver {volume}, som ikke svarer til nogen af dine størrelser. Kontrollér størrelsen."},rules:{typesLabel:"Ønskede vine her",any:"Alle",stageAny:"Drik eller gem",stageSoon:"Drikkes snart",stageKeep:"Gemmes",notePlaceholder:"Tip til AI'en (valgfrit), f.eks. mest bordeaux",hint:"Disse ønsker styrer de foreslåede pladser. Du kan stadig lægge en flaske et andet sted."},plan:{button:"AI-placeringsplan",header:"✨ Placeringsplan",thinking:"AI'en laver planen…",intro:"Fjern markeringen ved det, du ikke ønsker. Intet flyttes uden din accept.",noRules:"Der er ikke angivet nogen ønsker. Du kan tilføje dem i hver reols indstillinger.",limited:"Plan for de første {n} af {total} flasker.",noPlace:"Ingen ledig plads til denne flaske",byCard:"{reason} (valgt af kortet, AI'en gav ingen brugbar plads)",apply:"Placér ({n})",applying:"Placerer…",done:"Placerede flasker: {n}.",skipped:"Sprunget over, pladsen blev taget i mellemtiden: {n}.",undo:"Fortryd placeringen",undoHint:"Du kan fortryde, så længe dette vindue er åbent.",undone:"Fortrudt. Flasker, der igen ikke er tildelt: {n}.",undoPartial:"Ikke lagt tilbage, flyttet i mellemtiden: {n}.",failed:"Planen mislykkedes: {detail}",applyFailed:"Placeringen stoppede: {detail}"}},toast:{zoneFull:'"{zone}" er fuld — kan ikke indsætte her.',zoneFullMove:'"{zone}" er fuld — kan ikke flytte hertil.',zoneResizeFailed:"Kunne ikke ændre zonens størrelse",slotDeletedUnassigned:"Plads slettet, vinen er nu uplaceret",slotDeleted:"Plads slettet",deleteSlotFailed:"Kunne ikke slette pladsen",wineReordered:"Vin flyttet i rækkefølgen",reorderFailed:"Kunne ikke ændre rækkefølgen",newestFirstToast:"Nyeste flasker først",oldestFirstToast:"Ældste flasker først",sortFailed:"Kunne ikke sortere",wineUnassigned:"Denne vin er ikke placeret",inLocation:"I {location}",rackResizeFailed:"Kunne ikke ændre reolens størrelse",rackTooSmall:"Reolen kan ikke blive mindre",deleteSlotConfirmNamed:'Slet plads {n}? "{name}" flyttes til Uplaceret.',deleteSlotConfirm:"Slet plads {n}?",deleteThisSlotConfirmNamed:'Slet denne plads? "{name}" flyttes til Uplaceret.',deleteThisSlotConfirm:"Slet denne plads?",wineMoved:'"{name}" flyttet',moveFailed:"Kunne ikke flytte vinen",wineSwapped:"Vine byttet om",wineMovedShort:"Vin flyttet",moveUndoFailed:"Flytningen mislykkedes og kunne ikke fortrydes — tjek begge pladser",wineCopied:'"{name}" kopieret — tryk på tomme pladser, rum eller kasser for at indsætte',winePasted:"Vin indsat! Tryk på flere tomme pladser, eller klik på ✕ for at stoppe.",pasteFailed:"Kunne ikke indsætte vinen.",aiBatchRunning:"Kører fuld AI-analyse af alle vine...",aiBatchFailedError:"AI-massescanning mislykkedes: {error}",aiBatchComplete:"AI-massescanning færdig! {updated}/{total} opdateret",errorsCount:"({n} fejl)",aiBatchFailed:"AI-masseanalyse mislykkedes.",dismissSuggestionFailed:"Kunne ikke afvise forslaget",changeLanguageFailed:"Kunne ikke skifte sprog",changeCurrencyFailed:"Kunne ikke skifte valuta",changeAiFallbackFailed:"Kunne ikke ændre indstillingen for AI-reserve",changeEnableWhiskyFailed:"Kunne ikke ændre whisky-indstillingen",changeEnableCiderFailed:"Kunne ikke ændre cider-indstillingen",changeShowVintageFailed:"Kunne ikke ændre visningen af årgang",changeQuickAddFailed:"Kunne ikke ændre indstillingen for hurtig tilføjelse",changeShowVivinoAwardsFailed:"Kunne ikke ændre medalje-indstillingen",changeDispositionDisplayFailed:"Kunne ikke ændre visningen af modenhed",changeDefaultWineTypeFailed:"Kunne ikke ændre standardvintypen",vivinoRefreshing:"Opdaterer alle vine fra Vivino...",vivinoBatchFailedError:"Vivino-massescanning mislykkedes: {error}",vivinoBatchComplete:"Vivino-massescanning færdig! {updated}/{total} opdateret",vivinoPhotosUpdated:"{n} billeder opdateret",vivinoPhotosKept:"{n} beholdt",vivinoAiFallbackUsed:"{n} brugte AI i stedet",vivinoNoMatch:"{n} uden noget match",vivinoBatchRefreshFailed:"Vivino-masseopdatering mislykkedes.",vivinoSyncing:"Synkroniserer din Vivino-kælder og ønskeliste...",vivinoSyncFailedError:"Vivino-synkronisering mislykkedes: {error}",vivinoSyncCompleteOne:"Vivino-synkronisering færdig! {n} flaske importeret",vivinoSyncCompleteMany:"Vivino-synkronisering færdig! {n} flasker importeret",vivinoWishlistAdded:"+ {n} til købslisten",vivinoPushedCount:"({n} sendt til Vivino)",vivinoRemovedCountOne:"· {n} flaske fjernet",vivinoRemovedCountMany:"· {n} flasker fjernet",vivinoSyncFailed:"Vivino-synkronisering mislykkedes.",vivinoImporting:"Importerer din Vivino-kælder og ønskeliste...",vivinoImportFailedError:"Vivino-import mislykkedes: {error}",vivinoImportCompleteOne:"Vivino-import færdig! {n} flaske importeret",vivinoImportCompleteMany:"Vivino-import færdig! {n} flasker importeret",vivinoImportFailed:"Vivino-import mislykkedes.",vivinoRemovalChoicesOne:"— {n} fjernelse kræver dit valg",vivinoRemovalChoicesMany:"— {n} fjernelser kræver dit valg",bottleRemovedMoreToChoose:"Flaske fjernet — {n} mere at vælge",bottleRemovedAllResolved:"Flaske fjernet — alle Vivino-fjernelser er løst",removeBottleFailed:"Kunne ikke fjerne flasken.",vivinoConflictsOne:"— {n} konflikt kræver din afgørelse",vivinoConflictsMany:"— {n} konflikter kræver din afgørelse",vivinoConflictUpdatedOne:"Vivino opdateret til {n} flaske.",vivinoConflictUpdatedMany:"Vivino opdateret til {n} flasker.",vivinoConflictUpdateFailed:"Kunne ikke opdatere Vivino.",removedFromBuyList:"Fjernet fra købslisten",removeFromBuyListFailed:"Kunne ikke fjerne fra købslisten",tapToPlace:'Tryk på en plads for at placere "{name}"',movedToCellar:'"{name}" flyttet til kælderen',moveToCellarFailed:"Kunne ikke flytte til kælderen",tapToMove:'Tryk på en plads for at flytte "{name}"',wineDrunk:"Skål! {name} er nu i Historik",removeWineFailed:"Kunne ikke fjerne vinen",changeCardBackgroundFailed:"Kunne ikke ændre kortets baggrund",wineDeleted:"{name} slettet"}}},fe=Object.keys(_e);function we(e){return(e||"en").toLowerCase().split(/[-_]/)[0]}const ye=new WeakMap;function ke(e,t){if(!e||!t||!_e[we(t)]||e.language===t)return e;const i=ye.get(e);if(i?.language===t)return i;const n={...e,language:t};return ye.set(e,n),n}function xe(e,t,i){const n=we(t),a=Se(_e[n]||_e.en,e),s=void 0!==a?a:Se(_e.en,e),o=void 0!==s?s:e;return i?function(e,t){return e.replace(/\{(\w+)\?([^:{}]*):([^{}]*)\}/g,(e,i,n,a)=>i in t?t[i]?n:a:e).replace(/\{(\w+)\}/g,(e,i)=>i in t?String(t[i]):e)}(o,i):o}function $e(e,t){const i=we(t),n=_e.en[e]||{};if("en"===i)return n;const a=_e[i]?.[e];return a?{...n,...a}:n}function Se(e,t){return t.split(".").reduce((e,t)=>e&&"object"==typeof e?e[t]:void 0,e)}function ze(e){return $e("storageRowType",e)}const Ce=[1,3,6,12,24];function Pe(e,t){const i=Math.max(0,e),n=Math.max(0,i-1),a=Math.max(1,t);return Array.from({length:a},(e,t)=>t%2==0?i:n)}function Fe(e){const t=[];let i=0;for(let n=0;n<(e?.length||0);n++){const a=e[n];a>0&&t.push({level:n,start:i,size:a}),i+=a}return t}function Be(e){const t=[];let i=0;for(let n=0;n<(e?.length||0);n++){const{front:a,back:s}=e[n];a>0&&t.push({level:n,lane:"front",start:i,size:a}),i+=a,s>0&&t.push({level:n,lane:"back",start:i,size:s}),i+=s}return t}function De(e,t,i){const n=e?.size||0,a=t?.size||0,s=(n===a?i%2==0:n>a)?["front","back"]:["back","front"],o=[];for(let e=0;e<Math.max(n,a);e++)for(const t of s)e<("front"===t?n:a)&&o.push({lane:t,index:e});return o}const Te=[{id:"drank",label:"Drank"},{id:"gifted",label:"Gifted"},{id:"sold",label:"Sold"},{id:"broken",label:"Broken"},{id:"spoiled",label:"Spoiled"},{id:"other",label:"Other"}];function Ae(e){const t=$e("removalReason",e);return Te.map(e=>({id:e.id,label:t[e.id]||e.label}))}const Le={red:"#722F37",white:"#F5E6CA","rosé":"#E8A0BF",sparkling:"#D4E09B",dessert:"#DAA520",whisky:"#B5651D",cider:"#8DB600",spirit:"#2E8B9A"},Re={red:"#fff",white:"#4a3a1c","rosé":"#5c1f3b",sparkling:"#3a4614",dessert:"#3d2a00",whisky:"#fff",cider:"#2f3a00",spirit:"#fff"};function We(e){const t=Le[e];return t?`--chip-color:${t};--chip-tint:${t}33;--chip-glow:${t}66;--chip-ink:${Re[e]}`:""}function Ve(e,t){const i=e.cols||0,n=e.row_cols?.[t];return"number"==typeof n&&Number.isInteger(n)&&n>=1&&n<i?n:i}function Ie(e){for(let t=0;t<(e.rows||0);t++)if(Ve(e,t)<(e.cols||0))return!0;return!1}function Ee(e){return $e("wineType",e)}function je(e,t){const i=$e("bottleFields",t);return"whisky"===e||"spirit"===e?i.distillery:"cider"===e?i.ciderHouse:i.winery}function Me(e,t=!1,i){const n=$e("bottleFields",i);return"whisky"===e?n.cask:"spirit"===e?n.style:"cider"===e?n.apples:t?n.grape:n.grapeVariety}function Ne(e,t,i){return Object.entries(Ee(i)).filter(([i])=>("whisky"!==i&&"spirit"!==i||e)&&("cider"!==i||t))}function Oe(e){const t=new Set((e.storage_rows||[]).map(e=>e.row)),i=[];for(let n=0;n<e.rows;n++){if(t.has(n))continue;const a=Ve(e,n);for(let e=0;e<a;e++)i.push({row:n,col:e})}return i}function He(e,t,i){const n=$e("wineLocation",i),a=e.cabinet_id&&t.find(t=>t.id===e.cabinet_id)||null;if(!a)return{text:n.unassigned,cabinet:null,zone:"",storageRow:null};if(null!==e.row&&null!==e.col){const t=Oe(a).findIndex(t=>t.row===e.row&&t.col===e.col),i=t>=0?`${n.slot} ${t+1}`:`R${e.row+1}C${e.col+1}`;return{text:`${a.name} · ${i}`,cabinet:a,zone:"",storageRow:null}}if(e.zone&&"bottom"!==e.zone){const t=parseInt(e.zone.replace("storage-",""),10),i=(a.storage_rows||[]).find(e=>e.row===t)||null,s=i?.name||n.storage;return{text:`${a.name} · ${s} · ${n.slot} ${(e.depth||0)+1}`,cabinet:a,zone:e.zone,storageRow:i}}return"bottom"===e.zone?{text:`${a.name} · ${a.bottom_zone_name||n.storage}`,cabinet:a,zone:"bottom",storageRow:null}:{text:a.name,cabinet:a,zone:"",storageRow:null}}function Ue(e,t=640,i=.78){return new Promise(n=>{const a=new Image;a.onload=()=>{const e=document.createElement("canvas");let s=a.width,o=a.height;s>o?(o=Math.round(o*t/s),s=t):(s=Math.round(s*t/o),o=t),e.width=s,e.height=o;e.getContext("2d").drawImage(a,0,0,s,o);const r=e.toDataURL("image/jpeg",i);n(r)},a.onerror=()=>n(""),a.src=`data:image/jpeg;base64,${e}`})}function qe(e){return null==e?"":String(e).replace(/œ/g,"oe").replace(/Œ/g,"OE").replace(/æ/g,"ae").replace(/Æ/g,"AE").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}const Ge={drink:"D","drink now":"D",hold:"H",past:"P",peak:"P","past peak":"P","past-peak":"P"},Ke=new WeakMap;function Ze(e,t){const i=Ke.get(e);if(i&&i.extra===t)return i.text;const n=function(e,t){const i=e.tasting_notes;return[e.name,e.winery,e.region,e.country,e.grape_variety,e.type,e.vintage,e.notes,e.description,e.food_pairings,e.alcohol,e.barcode,e.drink_by,e.drink_window,e.purchase_date,i?.aroma,i?.taste,i?.finish,i?.overall,t].map(qe).filter(Boolean).join("\n")}(e,t);return Ke.set(e,{extra:t,text:n}),n}function Qe(e,t,i=[]){const n=qe(t).trim();if(!n)return!0;const a=Ge[n];if(a&&e.disposition===a)return!0;const s=Ze(e,qe(function(e,t){return e.cabinet_id&&t.find(t=>t.id===e.cabinet_id)?.name||""}(e,i)));return n.split(/\s+/).filter(Boolean).every(t=>{if(s.includes(t))return!0;const i=Ge[t];return!!i&&e.disposition===i})}function Je(e){const t=String(e.drink_by||"").match(/\d{4}/);if(t)return parseInt(t[0],10);const i=String(e.drink_window||"").match(/\d{4}/g);return i&&i.length?parseInt(i[i.length-1],10):null}function Ye(e,t=(new Date).getFullYear()){if("P"===e.disposition)return!1;const i=Je(e);return null!==i?i<=t:"D"===e.disposition}function Xe(e,t=(new Date).getFullYear()){if(!e?.peak_window||!e.drink_window)return!1;const i=parseInt(e.peak_window.split("-")[0],10),n=parseInt(e.drink_window.split("-").slice(0,2).pop(),10);return t>=i&&t<=n}const et=["D","H","P","year","peak"];function tt(e,t){return"year"===t?Ye(e):"peak"===t?"D"===e.disposition&&Xe(e):e.disposition===t}function it(e,t,i,n){return null===e&&null===t?0:null===e?1:null===t?-1:i*n(e,t)}function nt(e){const t=e||"",i=[];let n="",a=0;for(const e of t)"("===e?a++:")"===e&&(a=Math.max(0,a-1)),","===e&&0===a?(i.push(n),n=""):n+=e;return i.push(n),i.map(e=>e.trim()).filter(Boolean)}function at(e,t){const i=new Map;for(const n of e)for(const e of t(n)){const t=qe(e);t&&!i.has(t)&&i.set(t,e)}return[...i.values()].sort((e,t)=>e.localeCompare(t))}const st="other",ot=[],rt=[{id:"aperitif",keywords:["aperitif","tapas","gougere","amuse-bouche","amuse bouche","appetizer","appetiser","canape","nibbles","snack","finger food"]},{id:"foie_gras",keywords:["foie gras"]},{id:"charcuterie",keywords:["charcuterie","rillette","saucisson","jambon","pate","terrine","salami","chorizo","ham","sausage","prosciutto","cold cuts","cured meat"]},{id:"cheese",keywords:["fromage","roquefort","comte","chevre","brie","camembert","munster","reblochon","morbier","parmesan","cheese","cheddar","gouda","gruyere","manchego"]},{id:"seafood",keywords:["fruits de mer","huitre","crevette","homard","crustace","coquille","moule","langouste","crabe","sushi","sashimi","seafood","shellfish","oyster","shrimp","prawn","lobster","crab","mussel","clam","scallop","calamari"]},{id:"fish",keywords:["poisson","saumon","cabillaud","sole","brochet","truite","papillote","thon","dorade","morue","bar","fish","salmon","cod","trout","tuna","bream","bass","halibut","monkfish"]},{id:"duck",keywords:["canard","magret","duck"]},{id:"poultry",keywords:["volaille","poulet","poularde","dinde","pintade","chapon","poultry","chicken","turkey","capon","quail","guinea fowl"]},{id:"lamb",keywords:["agneau","gigot","lamb","mutton"]},{id:"game",keywords:["gibier","cerf","chevreuil","sanglier","biche","faisan","perdrix","lievre","game","venison","deer","boar","pheasant","partridge","hare","rabbit"]},{id:"pork",keywords:["pork","veal","porc","veau"]},{id:"beef",keywords:["boeuf","entrecote","steak","tournedos","viande rouge","viandes rouges","cote de boeuf","beef","ribeye","sirloin","burger","hamburger","red meat"]},{id:"stew",keywords:["daube","bourguignon","carbonnade","civet","cassoulet","mijote","en sauce","ragout","pot-au-feu","blanquette","estouffade","stew","braised","casserole","goulash","in sauce","pot roast","braise"]},{id:"grill",keywords:["grillade","grille","barbecue","brochette","grill","grilled","bbq","kebab","skewer","roast","roasted"]},{id:"spicy",keywords:["curry","epice","asiatique","wok","tex-mex","mexicain","indien","thai","szechuan","curries","spicy","spiced","asian","mexican","indian","chinese"]},{id:"pasta",keywords:["pasta","pizza","lasagna","lasagne","spaghetti","gnocchi"]},{id:"mediterranean",keywords:["~mediterran","~provenc","ratatouille","tajine","tagine"]},{id:"salad",keywords:["salade","salad"]},{id:"vegetarian",keywords:["risotto","legume","~vegetarien","asperge","champignon","quiche","vegetable","~vegetarian","asparagus","mushroom","vegan"]},{id:"dessert",keywords:["dessert","chocolat","tarte","patisserie","gateau","glace","sorbet","fruit","chocolate","tart","pastry","pastries","cake","cheesecake","berry","berries","strawberry","strawberries","raspberry","raspberries","ice cream","fruity"]}];function lt(e,t){return t.includes(" ")||t.includes("-")?e.includes(t):t.startsWith("~")?new RegExp(`\\b${t.slice(1)}\\w*\\b`).test(e):new RegExp(`\\b${t}(?:e?s?)\\b`).test(e)}for(const e of rt)ot.push(e.id);const dt=["fr","en"];function ct(e){return e===st||ot.includes(e)}const ht={aperitif:"🫒",foie_gras:"🍞",charcuterie:"🥓",cheese:"🧀",seafood:"🦪",fish:"🐟",duck:"🦆",poultry:"🍗",lamb:"🐑",game:"🦌",beef:"🥩",pork:"🐖",pasta:"🍝",stew:"🍲",grill:"🔥",spicy:"🌶️",mediterranean:"🍅",salad:"🥗",vegetarian:"🥦",dessert:"🍰",other:"🍽️"},pt=new WeakMap;function ut(e,t){const i=e.food_pairings||"",n=pt.get(e);if(n&&n.language===t&&n.text===i)return n.ids;const a=[...new Set(nt(i).map(e=>function(e,t){if(!dt.includes(t)){const t=e.trim();return t.charAt(0).toUpperCase()+t.slice(1)}const i=qe(e);if(!i)return st;for(const e of rt)if(e.keywords.some(e=>lt(i,e)))return e.id;return st}(e,t)))];return pt.set(e,{language:t,text:i,ids:a}),a}function gt(e,t,i,n={}){const a=(t||"").trim().toUpperCase();try{return new Intl.NumberFormat(i||void 0,{style:"currency",currency:a,signDisplay:n.signed?"exceptZero":"auto"}).format(e)}catch{const t=n.signed&&e>0?"+":"",s=e.toLocaleString(i||void 0,{minimumFractionDigits:2,maximumFractionDigits:2});return a?`${t}${a} ${s}`:`${t}${s}`}}function vt(e){return"box"===e.type?(e.boxes||[]).reduce((e,t)=>e+t,0)||e.capacity||0:"shelf"===e.type?(e.shelf_levels||[]).reduce((e,t)=>e+t.front+t.back,0)||e.capacity||0:"stepped"===e.type?(e.stepped_levels||[]).reduce((e,t)=>e+t,0)||e.capacity||0:e.capacity||0}function bt(e,t){if(e&&t&&"bottom"!==t)return(e.storage_rows||[]).find(e=>`storage-${e.row}`===t)}function mt(e){return`${e.cabinetId}|${e.zone}|${e.row??""}|${e.col??""}`}function _t(e,t){return mt(e)===mt(t)}function ft(e){return e.cabinet_id?"bottom"===e.zone?{cabinetId:e.cabinet_id,kind:"bottom",zone:"bottom",row:null,col:null}:e.zone?{cabinetId:e.cabinet_id,kind:"zone",zone:e.zone,row:null,col:null}:null!==e.row&&null!==e.col?{cabinetId:e.cabinet_id,kind:"slot",zone:"",row:e.row,col:e.col}:null:null}function wt(e,t){return t.filter(t=>{const i=ft(t);return null!==i&&_t(i,e)})}function yt(e,t){if(!t)return 0;if("bottom"===e.kind)return 0;if("zone"===e.kind){const i=bt(t,e.zone);return i?vt(i):0}return t.depth||1}function kt(e,t,i){const n=yt(e,t),a=new Set(wt(e,i).map(e=>e.depth||0));let s=0;for(;a.has(s);)s++;const o=n<=0;return{used:a.size,capacity:n,nextDepth:s,free:o?1/0:Math.max(0,n-a.size),full:!o&&(a.size>=n||s>=n)}}function xt(e,t,i){const n=$e("wineLocation",i),a=t.find(t=>t.id===e.cabinetId);if(!a)return n.unassigned;if("bottom"===e.kind)return`${a.name} · ${a.bottom_zone_name||n.storage}`;if("zone"===e.kind){const t=bt(a,e.zone),n=ze(i);if(t?.name)return`${a.name} · ${t.name}`;const s=(a.storage_rows||[]).filter(e=>!e.name&&e.type===t?.type).sort((e,t)=>e.row-t.row),o=s.length>1&&t?` ${s.indexOf(t)+1}`:"";return`${a.name} · ${n[t?.type||"bulk"]}${o}`}const s=Oe(a).findIndex(t=>t.row===e.row&&t.col===e.col),o=s>=0?`${n.slot} ${s+1}`:`R${(e.row??0)+1}C${(e.col??0)+1}`;return`${a.name} · ${o}`}function $t(e){const t=[];for(const i of e.storage_rows||[])t.push({cabinetId:e.id,kind:"zone",zone:`storage-${i.row}`,row:null,col:null});e.has_bottom_zone&&t.push({cabinetId:e.id,kind:"bottom",zone:"bottom",row:null,col:null});for(const i of Oe(e))t.push({cabinetId:e.id,kind:"slot",zone:"",row:i.row,col:i.col});return t}function St(e,t,i){const n=kt(e,t,i);return n.full?null:{cabinet_id:e.cabinetId,zone:e.zone,row:e.row,col:e.col,depth:n.nextDepth}}function zt(e,t){if(!e)return null;let i=null;for(const n of Oe(e)){const a=kt({cabinetId:e.id,kind:"slot",zone:"",row:n.row,col:n.col},e,t);if(0===a.used)return n;a.full||i||(i=n)}return i}function Ct(e,t,i,n){const a=t.find(t=>t.id===e.cabinet_id),s={row:null,col:null,zone:"",depth:0};if(!a)return Array.from({length:n},()=>({...s}));const o=[],r=[],l=()=>[...i,...r],d=e=>{for(;o.length<n;){const t=kt(e,a,l());if(t.full)break;o.push({row:e.row,col:e.col,zone:e.zone,depth:t.nextDepth}),r.push({cabinet_id:e.cabinetId,zone:e.zone,row:e.row,col:e.col,depth:t.nextDepth})}};if(e.zone){const t={cabinetId:a.id,kind:"bottom"===e.zone?"bottom":"zone",zone:e.zone,row:null,col:null},i=bt(a,e.zone);if("zone"===t.kind&&!i)return o;if(i&&("shelf"===i.type||"stepped"===i.type)&&null!=e.depth){const n=vt(i),a=new Set(wt(t,l()).map(e=>e.depth||0));e.depth<n&&!a.has(e.depth)&&(o.push({row:null,col:null,zone:t.zone,depth:e.depth}),r.push({cabinet_id:t.cabinetId,zone:t.zone,row:null,col:null,depth:e.depth}))}return d(t),o}const c=Oe(a),h=Math.max(0,c.findIndex(t=>t.row===e.row&&t.col===e.col)),p=[...c.slice(h),...c.slice(0,h)];for(const e of p)if(d({cabinetId:a.id,kind:"slot",zone:"",row:e.row,col:e.col}),o.length>=n)break;return o}const Pt=.75;function Ft(e){const t=new Map;for(const i of e)t.set(i.type,(t.get(i.type)||0)+1);let i=null,n=0;for(const[e,a]of t)a>n&&(i=e,n=a);return null===i?null:{type:i,count:n,share:n/e.length}}const Bt="standard",Dt=["cl","ml","l","fl_oz"],Tt={enabled:!1,sizes:[],unitSetting:"",unit:"cl"},At={ml:1,cl:10,l:1e3,fl_oz:29.5735};function Lt(e){const t=String(e?.config?.country||"").toUpperCase();return["US","CA","AU","NZ","ZA","CL","AR","MX","JP","CN","IN"].includes(t)?"ml":["DE","AT","CH","LI"].includes(t)?"l":t||"gal"!==e?.config?.unit_system?.volume?"cl":"ml"}function Rt(e,t){const i=Dt.includes(e?.volume_unit)?e.volume_unit:"";return{enabled:!0===e?.bottle_sizes_enabled,sizes:Array.isArray(e?.bottle_sizes)?e.bottle_sizes:[],unitSetting:i,unit:i||Lt(t)}}function Wt(e){return"l"===e?"L":"fl_oz"===e?"fl oz":e}function Vt(e,t){return Number((e/At[t]).toFixed("l"===t?3:1))}function It(e,t,i){const n="fl_oz"!==t&&e>=1e3?"l":t;return`${Vt(e,n).toLocaleString(i||void 0,{maximumFractionDigits:3})} ${Wt(n)}`}function Et(e){return e?.bottle_size||Bt}function jt(e,t){return e.sizes.find(e=>e.id===(t||Bt))||e.sizes.find(e=>e.id===Bt)||{id:Bt,name:"",ml:750,enabled:!0,builtin:!0}}function Mt(e,t){return e.name||xe(`bottleSize.${e.id}`,t)}function Nt(e,t,i){return`${Mt(e,i)} ${It(e.ml,t.unit,i)}`}function Ot(e,t,i){if(!e?.enabled)return"";const n=jt(e,t.bottle_size);return n.id===Bt?"":Nt(n,e,i)}function Ht(e,t=[]){return e.sizes.filter(e=>e.enabled||t.includes(e.id))}function Ut(e,t){return(t?(e?.storage_rows||[]).find(e=>`storage-${e.row}`===t)?.accepted_sizes:void 0)??e?.accepted_sizes??[]}function qt(e,t,i,n){if(!e?.enabled||!t)return!0;const a=Ut(t,i);return!a.length||a.includes(jt(e,n.bottle_size).id)}function Gt(e,t,i,n){return Ut(t,i).map(t=>e.sizes.find(e=>e.id===t)).filter(e=>!!e).map(e=>Mt(e,n)).join(", ")}function Kt(e,t){if(!e.enabled&&!t.bottle_size)return"";const i=jt(e,t.bottle_size);return`${Mt(i,"en")} (${i.ml} ml)`}const Zt=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();function Qt(e,t){const i=Zt(t);if(!i)return null;const n=i.replace(/\s*\([^)]*\)\s*$/,""),a=function(e){const t=e.match(/(\d+(?:[.,]\d+)?)\s*(ml|cl|l|liters?|litres?|fl\.?\s*oz|oz)\b/i);if(!t)return null;const i=Number(t[1].replace(",",".")),n=t[2].toLowerCase(),a="ml"===n?1:"cl"===n?10:n.includes("oz")?At.fl_oz:1e3;return Math.round(i*a)}(i),s=e.sizes.find(e=>[e.id,e.name,xe(`bottleSize.${e.id}`,"en")].some(e=>e&&Zt(e)===n));if(s&&(null===a||Math.abs(s.ml-a)<=5))return s.id;if(null===a)return null;const o=e.sizes.filter(e=>Math.abs(e.ml-a)<=5);return(o.find(e=>e.enabled)||o[0])?.id??null}function Jt(e){return!(!e||!e.types?.length&&!e.stage&&!e.note?.trim())}function Yt(e,t){return(t?(e?.storage_rows||[]).find(e=>`storage-${e.row}`===t)?.placement_rules:void 0)??e?.placement_rules??{}}function Xt(e,t,i){const n=Yt(e,t);let a=0;if(n.types?.length&&i.type){if(!n.types.includes(i.type))return-2;a++}const s=function(e,t=(new Date).getFullYear()){const i=(String(e.drink_window||"").match(/(?:19|20)\d{2}/g)||[]).map(Number);return i.length>=2?t<i[0]?"keep":"soon":i.length||/^\s*\d{4}\s*$/.test(String(e.drink_by||""))?"soon":""}(i);if(n.stage&&s){if(n.stage!==s)return-1;a++}return a}const ei=["same-wine","same-winery","same-family"],ti=e=>qe(e).trim();function ii(e){return ti(e).replace(/\((?:[^()]*)\)/g," ").replace(/\b(?:19|20)\d{2}\b/g," ").replace(/[^a-z0-9]+/g," ").trim()}const ni=e=>ti(e).replace(/[^a-z0-9]+/g," ").trim();function ai(e,t){const i=ii(e.name),n=ti(e.winery),a=ii(t.name),s=ti(t.winery);return!i||i!==a||n&&s&&n!==s?n&&n===s?"same-winery":e.type&&e.type===t.type&&function(e,t){const i=ni(e.region),n=ni(t.region);if(!i||!n)return!1;if(i===n)return!0;const[a,s]=i.length<=n.length?[i,n]:[n,i];return!!` ${s} `.includes(` ${a} `)&&a!==ni(e.country)&&a!==ni(t.country)}(e,t)?"same-family":null:"same-wine"}function si(e,t,i,n){const a=i.length,s=xe(1===a?"ui.suggest.bottleOne":"ui.suggest.bottleMany",n,{n:a}),o=e=>{const t=e&&Ee(n)[e]||e||"";return n?.startsWith("fr")?t.toLocaleLowerCase(n):t};if("same-wine"===e){const e=function(e){const t=Array.from(new Set(e.map(e=>e.vintage).filter(e=>"number"==typeof e))).sort((e,t)=>e-t);return t.join(", ")}(i),a=i.every(e=>e.vintage===t.vintage);return a?xe("ui.suggest.exactWine",n,{bottles:s}):e?xe("ui.suggest.wineYears",n,{bottles:s,years:e}):xe("ui.suggest.wineAlready",n,{bottles:s})}if("same-winery"===e){const e=i[0]?.winery||t.winery||xe("ui.suggest.thisWinery",n);return xe("ui.suggest.fromWinery",n,{bottles:s,winery:e})}if("same-type"===e)return xe("ui.suggest.ofKind",n,{bottles:s,kind:o(t.type)});const r=i[0],l=[r?.region||t.region||"",r?o(r.type):""].filter(Boolean).join(" ").replace(/\s+/g," ");return xe("ui.suggest.ofKind",n,{bottles:s,kind:l})}function oi(e,t,i,n,a,s){const o=$t(t),r=o.findIndex(t=>_t(t,e)),l=o.map((e,n)=>({c:e,idx:n,usage:kt(e,t,i)})).filter(t=>!_t(t.c,e)&&!t.usage.full&&a(t.c)).map(e=>({...e,relatives:i.filter(t=>{const i=ft(t);return null!==i&&_t(i,e.c)&&n.has(t.id)}).length}));if(!l.length)return null;l.sort((e,t)=>t.relatives-e.relatives||Math.abs(e.idx-r)-Math.abs(t.idx-r)||t.usage.free-e.usage.free);const d=l[0];return{container:d.c,label:xt(d.c,[t],s),free:d.usage.free}}function ri(e,t,i,n=3,a,s){const o=t=>qt(s,i.find(e=>e.id===t.cabinetId),t.zone,e),r=new Map,l=new Map;for(const n of t){const t=ft(n);if(!t)continue;const a=i.find(e=>e.id===t.cabinetId);if(!a)continue;if("zone"===t.kind&&!bt(a,t.zone))continue;if("bottom"===t.kind&&!a.has_bottom_zone)continue;if(!o(t))continue;const s=mt(t),d=l.get(s);d?d.bottles.push(n):l.set(s,{container:t,bottles:[n]});const c=ai(e,n);if(!c)continue;const h=`${mt(t)}::${c}`,p=r.get(h);p?p.matches.push(n):r.set(h,{container:t,tier:c,matches:[n]})}const d=new Map;for(const e of r.values()){const t=mt(e.container),i=d.get(t);(!i||ei.indexOf(e.tier)<ei.indexOf(i.tier))&&d.set(t,e)}let c=Array.from(d.values()).sort((e,t)=>ei.indexOf(e.tier)-ei.indexOf(t.tier)||t.matches.length-e.matches.length);!c.length&&e.type&&(c=Array.from(l.values()).map(({container:n,bottles:a})=>{const s=Ft(a);if(!s||s.type!==e.type||s.share<Pt)return null;const o=i.find(e=>e.id===n.cabinetId);return{container:n,tier:"same-type",matches:a.filter(t=>t.type===e.type),full:kt(n,o,t).full}}).filter(e=>null!==e).sort((e,t)=>Number(e.full)-Number(t.full)||t.matches.length-e.matches.length));const h=t=>Xt(i.find(e=>e.id===t.cabinetId),t.zone,e);return c.sort((e,t)=>h(t.container)-h(e.container)),c.slice(0,n).map(n=>{const s=i.find(e=>e.id===n.container.cabinetId),r=kt(n.container,s,t),l=new Set(n.matches.map(e=>e.id));return{container:n.container,label:xt(n.container,i,a),usage:r,tier:n.tier,reason:si(n.tier,e,n.matches,a),matches:n.matches,alternative:r.full&&s?oi(n.container,s,t,l,o,a):null}})}function li(e,t,i,n,a,s){let o=null;const r=(a,s,r,l="")=>{const d=i.find(e=>e.id===a.cabinetId),c=St(a,d,t);if(!c)return!1;const h=Ct({...e,...c},i,t,n).length;return!(!h||o&&h<=o.room)&&(o={label:s,reason:r,insteadOf:l,placement:c,room:h},h>=n)},l=ri(e,t,i,1/0,a,s),d=function(e,t,i,n){const a=[];for(const s of i){const i=t.filter(e=>e.cabinet_id===s.id),o=i.filter(t=>t.type===e.type).length,r=zt(s,t),l=[...r?[{cabinetId:s.id,kind:"slot",zone:"",row:r.row,col:r.col}]:[],...$t(s).filter(e=>"slot"!==e.kind)];for(const r of l){if(!qt(n,s,r.zone,e))continue;if(kt(r,s,t).full)continue;const l=Ft(i.filter(e=>(e.zone||"")===r.zone));a.push({container:r,otherType:!!l&&l.type!==e.type&&l.share>=Pt,sameType:o})}}return a.sort((e,t)=>Number(e.otherType)-Number(t.otherType)||t.sameType-e.sameType).map(e=>e.container)}(e,t,i,s),c=t=>Xt(i.find(e=>e.id===t.cabinetId),t.zone,e),h=xe(l.length?"ui.suggest.freeElsewhere":"ui.suggest.freePlace",a);for(const e of[2,1,0,-1,-2]){const t=e<0?xe("ui.suggest.againstRules",a):"";for(const i of l){const n=i.usage.full?i.alternative:i;if(n&&c(n.container)===e&&r(n.container,n.label,t||i.reason,!t&&i.usage.full?i.label:""))return o}const n=t||(e>0?xe("ui.suggest.matchesRules",a):h);for(const t of d)if(c(t)===e&&r(t,xt(t,i,a),n))return o}return o}function di(e,t){return{id:`held-${e.id}`,bottle_size:e.bottle_size,...t}}const ci=e=>`${ii(e.name)}|${qe(e.winery).trim()}`.replace(/^\||\|$/g,""),hi=(e,t)=>""!==ci(e)&&ci(e)===ci(t)&&(e.vintage??null)===(t.vintage??null);function pi(e){const t=(e.disposition||"").toUpperCase();if("D"===t||"P"===t)return!0;const i=Je(e);return null!==i&&i<=(new Date).getFullYear()}function ui(e){return"H"===(e.disposition||"").toUpperCase()&&!pi(e)}function gi(e,t,i,n,a,s){const o=new Map;for(const t of e){const e=ci(t.wine);if(!e)continue;const i=o.get(e);i?i.push(t):o.set(e,[t])}const r=[];for(const[e,l]of o){if(l.length<3)continue;const o=new Map;for(const e of l){const t=mt(e.container),i=o.get(t);i?i.push(e):o.set(t,[e])}if(o.size<2)continue;const d=[...o.entries()].map(([e,i])=>{const a=t.get(e),o=l.filter(t=>mt(t.container)!==e&&qt(s,a.cabinet,a.container.zone,t.wine)&&Xt(a.cabinet,a.container.zone,t.wine)>=0),r=kt(a.container,a.cabinet,n);return{ck:e,held:i,strays:o,free:r.free,container:a.container}}).filter(e=>e.strays.length>0).sort((e,t)=>(t.free>=t.strays.length?1:0)-(e.free>=e.strays.length?1:0)||t.held.length-e.held.length||t.free-e.free),c=d[0];if(!c||c.free<1)continue;const h=c.strays,p=h.slice(0,Number.isFinite(c.free)?c.free:h.length);if(!p.length)continue;const u=xt(c.container,i,a),g=l[0].wine.name||l[0].wine.winery||xe("ui.arrangement.findings.consolidateFallbackName",a),v=p.length<h.length;r.push({id:`consolidate:${e}`,kind:"consolidate",title:xe("ui.arrangement.findings.consolidateTitle",a,{name:g,n:l.length,plural:1===l.length?"":"s",m:o.size,placesPlural:1===o.size?"":"s"}),detail:v?xe("ui.arrangement.findings.consolidateDetailPartial",a,{targetLabel:u,held:c.held.length,movable:p.length,strays:h.length}):xe("ui.arrangement.findings.consolidateDetailFull",a,{targetLabel:u,held:c.held.length,movable:p.length}),wines:l.map(e=>e.wine),moves:p.map(e=>({wine:e.wine,from:e.container,to:c.container,fromLabel:xt(e.container,i,a),toLabel:u}))})}return r}function vi(e,t,i,n,a,s){const o=new Map;for(const t of e){const e=mt(t.container),i=o.get(e);i?i.push(t.wine):o.set(e,[t.wine])}const r=new Map;for(const[e,i]of o){const n=Ft(i);if(!n||n.share<Pt)continue;const a=t.get(e),s=r.get(n.type)||[];s.push({...a,count:i.filter(e=>e.type===n.type).length}),r.set(n.type,s)}const l=[];for(const[e,d]of o){if(d.length<4)continue;const o=Ft(d);if(!o||o.share<Pt)continue;const c=t.get(e),h=d.filter(e=>e.type!==o.type&&Xt(c.cabinet,c.container.zone,e)<=0);if(!h.length||h.length>2)continue;const p=c,u=[];for(const t of h){const o=(r.get(t.type)||[]).filter(i=>mt(i.container)!==e&&qt(s,i.cabinet,i.container.zone,t)&&Xt(i.cabinet,i.container.zone,t)>=0).map(e=>({...e,free:kt(e.container,e.cabinet,n).free})).filter(e=>e.free>0).sort((e,t)=>t.count-e.count||t.free-e.free)[0];o&&u.push({wine:t,from:p.container,to:o.container,fromLabel:xt(p.container,i,a),toLabel:xt(o.container,i,a)})}if(!u.length)continue;const g=xt(p.container,i,a),v=Ee(a)[o.type]||o.type;l.push({id:`outlier:${e}:${o.type}`,kind:"outlier",title:xe("ui.arrangement.findings.outlierTitle",a,{label:g,pct:Math.round(100*o.share),type:v}),detail:xe(1===h.length?"ui.arrangement.findings.outlierDetailOne":"ui.arrangement.findings.outlierDetailMany",a,{n:h.length,type:v}),wines:h,moves:u})}return l}function bi(e,t){if("zone"!==e.kind)return!1;const i=t.find(t=>t.id===e.cabinetId),n=bt(i,e.zone)?.type;return"shelf"===n||"stepped"===n}function mi(e,t,i){if("zone"!==e.kind)return null;const n=t.find(t=>t.id===e.cabinetId),a=n?bt(n,e.zone):void 0;if(!a)return null;if("shelf"===a.type){const e=Be(a.shelf_levels).find(e=>i>=e.start&&i<e.start+e.size);return e?e.level:null}if("stepped"===a.type){const e=Fe(a.stepped_levels).find(e=>i>=e.start&&i<e.start+e.size);return e?e.level:null}return null}function _i(e,t,i){const n=new Map;for(const t of e){const e=mt(t.container),i=n.get(e);i?i.push(t):n.set(e,[t])}const a=[];for(const e of n.values())if(!(e.length<2||bi(e[0].container,t)))for(const n of e){if(!pi(n.wine))continue;const s=n.wine.depth||0;if(e.some(e=>e!==n&&hi(e.wine,n.wine)&&(e.wine.depth||0)<s))continue;const o=e.filter(e=>(e.wine.depth||0)<s&&ui(e.wine));if(!o.length)continue;const r=xt(n.container,t,i),l=Je(n.wine),d=n.wine.name||xe("ui.arrangement.findings.buriedFallbackName",i);a.push({id:`buried:${n.wine.id}`,kind:"buried",title:l?xe("ui.arrangement.findings.buriedTitleWithYear",i,{name:d,year:l}):xe("ui.arrangement.findings.buriedTitleNoYear",i,{name:d}),detail:xe(1===o.length?"ui.arrangement.findings.buriedDetailOne":"ui.arrangement.findings.buriedDetailMany",i,{slot:s+1,label:r,n:o.length}),wines:[n.wine,...o.map(e=>e.wine)],moves:[]})}return a}function fi(e,t,i){const n=new Map;for(const t of e){const e=mt(t.container),i=n.get(e);i?i.push(t):n.set(e,[t])}const a=[];for(const e of n.values()){const n=e[0];if(!bi(n.container,t))continue;const s=t.find(e=>e.id===n.container.cabinetId),o=s?bt(s,n.container.zone):void 0;if(("shelf"===o?.type?(o.shelf_levels||[]).length:"stepped"===o?.type?(o.stepped_levels||[]).length:0)<2)continue;const r=[];for(const n of e){if(!pi(n.wine))continue;const s=mi(n.container,t,n.wine.depth||0);if(null===s)continue;const o=e.some(e=>{if(e===n||!hi(e.wine,n.wine))return!1;const i=mi(e.container,t,e.wine.depth||0);return null!==i&&i>s});if(o||r.some(e=>hi(e,n.wine)))continue;const l=e.filter(e=>{const i=mi(e.container,t,e.wine.depth||0);return null!==i&&i>s&&ui(e.wine)});if(!l.length)continue;r.push(n.wine);const d=xt(n.container,t,i),c=Je(n.wine),h=n.wine.name||xe("ui.arrangement.findings.buriedFallbackName",i);a.push({id:`wrongLevel:${n.wine.id}`,kind:"buried",title:c?xe("ui.arrangement.findings.buriedTitleWithYear",i,{name:h,year:c}):xe("ui.arrangement.findings.buriedTitleNoYear",i,{name:h}),detail:xe(1===l.length?"ui.arrangement.findings.wrongLevelDetailOne":"ui.arrangement.findings.wrongLevelDetailMany",i,{label:d,n:l.length}),wines:[n.wine,...l.map(e=>e.wine)],moves:[]})}}return a}const wi=["consolidate","outlier","buried"];function yi(e,t,i=[],n,a){const s=function(e){const t=new Map;for(const i of e)for(const e of $t(i))t.set(mt(e),{container:e,cabinet:i});return t}(t),o=function(e,t){return e.map(e=>({wine:e,container:ft(e)})).filter(e=>null!==e.container&&t.has(mt(e.container)))}(e,s),r=new Set(i);return[...gi(o,s,t,e,n,a),...vi(o,s,t,e,n,a),..._i(o,t,n),...fi(o,t,n)].filter(e=>!r.has(e.id)).sort((e,t)=>wi.indexOf(e.kind)-wi.indexOf(t.kind))}let ki=class extends oe{constructor(){super(...arguments),this.open=!1,this.wines=[],this.cabinets=[],this.dismissed=[],this.bottleSizes=Tt,this._busy="",this._error=""}_t(e,t){return xe(e,this.hass?.language,t)}get _findings(){return yi(this.wines,this.cabinets,this.dismissed,this.hass?.language,this.bottleSizes)}async _applyMoves(e){this._busy=e.id,this._error="";try{let t=[...this.wines];for(const i of e.moves){const e=this.cabinets.find(e=>e.id===i.to.cabinetId),n=St(i.to,e,t.filter(e=>e.id!==i.wine.id));if(!n){this._error=this._t("ui.arrangement.moveFailedFull",{label:i.toLabel});break}await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:i.wine.id,cabinet_id:n.cabinet_id,row:n.row??void 0,col:n.col??void 0,zone:n.zone,depth:n.depth}),t=t.map(e=>e.id===i.wine.id?{...e,...n}:e)}this.dispatchEvent(new CustomEvent("moves-applied",{bubbles:!0,composed:!0}))}catch(e){this._error=this._t("ui.arrangement.moveRecordError",{detail:e?.message||e})}finally{this._busy=""}}_dismiss(e){this.dispatchEvent(new CustomEvent("dismiss-finding",{detail:{id:e.id},bubbles:!0,composed:!0}))}_renderMove(e){return O`
      <div class="arr-move">
        <span>${e.wine.name||this._t("ui.arrangement.bottleFallback")}${e.wine.vintage?` ${e.wine.vintage}`:""}</span>
        <span class="arr-move-where">${e.fromLabel}</span>
        <span class="arr-move-arrow">→</span>
        <span class="arr-move-where">${e.toLabel}</span>
      </div>
    `}_renderFinding(e){const t=this._busy===e.id;return O`
      <div class="arr-finding">
        <div class="arr-title">${e.title}</div>
        <div class="arr-detail">${e.detail}</div>
        ${e.moves.length?O`<div class="arr-moves">${e.moves.map(e=>this._renderMove(e))}</div>`:U}
        <div class="arr-actions">
          ${e.moves.length?O`
                <button class="btn btn-primary" ?disabled=${t} @click=${()=>this._applyMoves(e)}>
                  ${t?this._t("ui.arrangement.recordingBtn"):1===e.moves.length?this._t("ui.arrangement.movedOneBtn"):this._t("ui.arrangement.movedAllBtn",{n:e.moves.length})}
                </button>
              `:U}
          <button class="btn btn-outline" ?disabled=${t} @click=${()=>this._dismiss(e)}>
            ${e.moves.length?this._t("ui.arrangement.leaveAsIsBtn"):this._t("ui.arrangement.notedBtn")}
          </button>
        </div>
      </div>
    `}render(){if(!this.open)return U;const e=this._findings;return O`
      <div class="dialog-overlay" @click=${()=>this.dispatchEvent(new CustomEvent("close"))}>
        <div class="dialog" style="max-width:620px" @click=${e=>e.stopPropagation()}>
          ${ge(()=>this.dispatchEvent(new CustomEvent("close")),this._t("ui.common.close"))}
          <div class="dialog-header">${this._t("ui.arrangement.header")}</div>

          <div class="dialog-body">
            ${0===e.length?O`
                  <div class="arr-empty">
                    ${this._t("ui.arrangement.emptyState")}
                  </div>
                `:O`
                  <div class="arr-intro">
                    ${this._t("ui.arrangement.intro")}
                  </div>
                  ${(t=this.hass?.language,[{kind:"consolidate",title:xe("ui.arrangement.sectionScatteredTitle",t),blurb:xe("ui.arrangement.sectionScatteredBlurb",t)},{kind:"outlier",title:xe("ui.arrangement.sectionOutlierTitle",t),blurb:xe("ui.arrangement.sectionOutlierBlurb",t)},{kind:"buried",title:xe("ui.arrangement.sectionBuriedTitle",t),blurb:xe("ui.arrangement.sectionBuriedBlurb",t)}]).map(t=>{const i=e.filter(e=>e.kind===t.kind);return i.length?O`
                      <div class="arr-section">
                        <div class="arr-section-title">${t.title}</div>
                        <div class="arr-section-blurb">${t.blurb}</div>
                        ${i.map(e=>this._renderFinding(e))}
                      </div>
                    `:U})}
                `}
            ${this._error?O`<div class="arr-error">${this._error}</div>`:U}
          </div>

          <div class="dialog-footer">
            <button class="btn btn-outline" @click=${()=>this.dispatchEvent(new CustomEvent("close"))}>
              ${this._t("ui.common.close")}
            </button>
          </div>
        </div>
      </div>
    `;var t}};ki.styles=[ve,o`
      .arr-intro {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        margin-bottom: 14px;
      }

      .arr-section {
        margin-bottom: 18px;
      }

      .arr-section-title {
        font-weight: 600;
        font-size: 0.9em;
        margin-bottom: 2px;
      }

      .arr-section-blurb {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin-bottom: 8px;
      }

      .arr-finding {
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        padding: 10px 12px;
        margin-bottom: 8px;
      }

      .arr-title {
        font-weight: 600;
        font-size: 0.88em;
      }

      .arr-detail {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin-top: 3px;
      }

      .arr-moves {
        margin-top: 8px;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .arr-move {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.78em;
        flex-wrap: wrap;
      }

      .arr-move-where {
        color: var(--wc-text-secondary);
      }

      .arr-move-arrow {
        opacity: 0.6;
      }

      .arr-actions {
        margin-top: 10px;
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }

      .arr-empty {
        text-align: center;
        padding: 28px 12px;
        color: var(--wc-text-secondary);
        font-size: 0.9em;
      }

      .arr-error {
        color: #c62828;
        font-size: 0.8em;
        margin-top: 8px;
      }
    `,be],e([he({type:Boolean})],ki.prototype,"open",void 0),e([he({attribute:!1})],ki.prototype,"hass",void 0),e([he({attribute:!1})],ki.prototype,"wines",void 0),e([he({attribute:!1})],ki.prototype,"cabinets",void 0),e([he({attribute:!1})],ki.prototype,"dismissed",void 0),e([he({attribute:!1})],ki.prototype,"bottleSizes",void 0),e([pe()],ki.prototype,"_busy",void 0),e([pe()],ki.prototype,"_error",void 0),ki=e([le("arrangement-dialog")],ki);function xi(e,t){return e.map(e=>{const i=Yt(e.cabinet,e.zone),n=new Map;for(const i of t){if(i.cabinet_id!==e.cabinet.id||(i.zone||"")!==e.zone)continue;const t=[i.winery,i.name,i.vintage,i.region].filter(Boolean).join(", ").slice(0,180);n.set(t,(n.get(t)||0)+1)}return{id:e.id,name:e.label.slice(0,200),free:e.free,types:i.types||[],stage:i.stage||"",note:(i.note||"").trim(),holds:[...n].slice(0,15).map(([e,t])=>t>1?`${t}x ${e}`:e)}})}function $i(e,t,i,n,a,s,o){const r=[...n];return e.map(e=>{const n=t[e.id],l=i.find(e=>e.id===n?.place),d=l&&qt(o,l.cabinet,l.zone,e)?function(e,t){const i=e.zone?null:zt(e.cabinet,t);if(!e.zone&&!i)return null;const n=e.zone?{cabinetId:e.cabinet.id,kind:"bottom"===e.zone?"bottom":"zone",zone:e.zone,row:null,col:null}:{cabinetId:e.cabinet.id,kind:"slot",zone:"",row:i.row,col:i.col},a=St(n,e.cabinet,t);return a&&{container:n,placement:a}}(l,r):null,c=!d||Xt(l.cabinet,l.zone,e)<0?li(e,r,a,1,s,o):null,h=a.find(e=>e.id===c?.placement.cabinet_id),p=!!c&&(!d||Xt(h,c.placement.zone,e)>=0)?{wine:e,label:c.label,reason:c.reason,byCard:!0,placement:c.placement}:d?{wine:e,label:xt(d.container,a,s),reason:n.reason,byCard:!1,placement:d.placement}:{wine:e,label:"",reason:"",byCard:!0,placement:null};return p.placement&&r.push(di(e,p.placement)),p})}const Si=e=>[e.cabinet_id||"",e.zone||"",e.row??"",e.col??"",e.depth||0].join("|");function zi(e,t){return!t.some(t=>t.cabinet_id&&Si(t)===Si(e))}function Ci(e,t){return!!e&&Si(e)===Si(t)}let Pi=class extends oe{constructor(){super(...arguments),this.open=!1,this.wines=[],this.cabinets=[],this.bottleSizes=Tt,this._step="loading",this._entries=[],this._off=new Set,this._total=0,this._busy=!1,this._error="",this._skipped=0,this._notPutBack=0,this._applied=[],this._request=0}_t(e,t){return xe(e,this.hass?.language,t)}updated(e){e.has("open")&&(this.open?this._load():this._request++)}async _load(){const e=++this._request;this._step="loading",this._entries=[],this._applied=[],this._off=new Set,this._error="",this._skipped=0,this._notPutBack=0;const t=new Set(this.cabinets.map(e=>e.id)),i=this.wines.filter(e=>!e.cabinet_id||!t.has(e.cabinet_id)),n=i.slice(0,40);this._total=i.length;const a=this.hass?.language,s=function(e,t,i){const n=[];for(const a of e){let s=0;for(const o of $t(a)){const{free:r}=kt(o,a,t);"slot"===o.kind?s+=r:r>0&&n.push({id:"",cabinet:a,zone:o.zone,label:xt(o,e,i),free:Math.min(r,999)})}s>0&&n.push({id:"",cabinet:a,zone:"",label:a.name,free:s})}return n.slice(0,100).map((e,t)=>({...e,id:`P${t+1}`}))}(this.cabinets,this.wines,a);let o={};try{if(n.length&&s.length){const t=await this.hass.callWS({type:"wine_cellar/plan_placement",wine_ids:n.map(e=>e.id),places:xi(s,this.wines)});if(e!==this._request)return;if(t?.error)throw new Error(t.error);o=t?.placements||{}}const i=n.filter(e=>this.wines.some(i=>i.id===e.id&&!t.has(i.cabinet_id)));this._entries=$i(i,o,s,this.wines,this.cabinets,a,this.bottleSizes)}catch(t){if(e!==this._request)return;this._error=this._t("ui.plan.failed",{detail:t?.message||String(t)})}this._step="plan"}get _chosen(){return this._entries.filter(e=>e.placement&&!this._off.has(e.wine.id))}_toggle(e){const t=new Set(this._off);t.delete(e)||t.add(e),this._off=t}_move(e,t){return this.hass.callWS({type:"wine_cellar/move_wine",wine_id:e,cabinet_id:t.cabinet_id||"",zone:t.zone||"",depth:t.depth||0,...null!=t.row?{row:t.row}:{},...null!=t.col?{col:t.col}:{}})}async _apply(){this._busy=!0,this._error="";const e=[];let t=0;try{for(const i of this._chosen){const n=this.wines.find(e=>e.id===i.wine.id);n&&n.cabinet_id===i.wine.cabinet_id&&zi(i.placement,this.wines)?(await this._move(i.wine.id,i.placement),e.push(i)):t++}}catch(e){this._error=this._t("ui.plan.applyFailed",{detail:e?.message||String(e)})}this._applied=e,this._skipped=t,this._step="done",this._busy=!1,this.dispatchEvent(new CustomEvent("moves-applied",{bubbles:!0,composed:!0}))}async _undo(){this._busy=!0,this._error="";const e=[...this._applied];let t=0,i=0;try{for(;e.length;){const n=e[0],a=this.wines.find(e=>e.id===n.wine.id);!a||this.cabinets.some(e=>e.id===a.cabinet_id)&&!Ci(a,n.placement)?t++:(await this._move(n.wine.id,{}),i++),e.shift()}this._notPutBack=t,this._total=i,this._step="undone"}catch(e){this._error=this._t("ui.plan.applyFailed",{detail:e?.message||String(e)})}this._applied=e,this._busy=!1,this.dispatchEvent(new CustomEvent("moves-applied",{bubbles:!0,composed:!0}))}_close(){this._busy||this.dispatchEvent(new CustomEvent("close"))}_renderEntry(e){return O`
      <label class="plan-row">
        <input
          type="checkbox"
          .checked=${!!e.placement&&!this._off.has(e.wine.id)}
          ?disabled=${!e.placement||this._busy}
          @change=${()=>this._toggle(e.wine.id)}
        />
        <div>
          <div class="plan-name">${e.wine.name}${e.wine.vintage?` ${e.wine.vintage}`:""}</div>
          ${e.placement?O`
                <div class="plan-where">→ ${e.label}</div>
                <div class="plan-why">${e.byCard?this._t("ui.plan.byCard",{reason:e.reason}):e.reason}</div>
              `:O`<div class="plan-why">${this._t("ui.plan.noPlace")}</div>`}
        </div>
      </label>
    `}_renderBody(){if("loading"===this._step)return O`<div class="plan-note"><span class="loading-spinner"></span> ${this._t("ui.plan.thinking")}</div>`;if("done"===this._step)return O`
        <div>${this._t("ui.plan.done",{n:this._applied.length})}</div>
        ${this._skipped?O`<div>${this._t("ui.plan.skipped",{n:this._skipped})}</div>`:U}
        ${this._applied.length?O`<div class="plan-note" style="margin-top:10px">${this._t("ui.plan.undoHint")}</div>`:U}
      `;if("undone"===this._step)return O`
        <div>${this._t("ui.plan.undone",{n:this._total})}</div>
        ${this._notPutBack?O`<div>${this._t("ui.plan.undoPartial",{n:this._notPutBack})}</div>`:U}
      `;if(this._error)return U;const e=this.cabinets.some(e=>Jt(e.placement_rules)||(e.storage_rows||[]).some(e=>Jt(e.placement_rules)));return O`
      <div class="plan-note">
        ${this._t("ui.plan.intro")}
        ${e?U:this._t("ui.plan.noRules")}
        ${this._total>40?this._t("ui.plan.limited",{n:40,total:this._total}):U}
      </div>
      ${this._entries.map(e=>this._renderEntry(e))}
    `}render(){if(!this.open)return U;const e=this._chosen.length;return O`
      <div class="dialog-overlay">
        <div class="dialog" style="max-width:620px">
          ${ge(()=>this._close(),this._t("ui.common.close"))}
          <div class="dialog-header">${this._t("ui.plan.header")}</div>
          <div class="dialog-body">
            ${this._renderBody()}
            ${this._error?O`<div class="plan-error">${this._error}</div>`:U}
          </div>
          <div class="dialog-footer">
            <button class="btn btn-outline" ?disabled=${this._busy} @click=${this._close}>${this._t("ui.common.close")}</button>
            ${"plan"===this._step&&this._entries.length?O`<button class="btn btn-primary" ?disabled=${!e||this._busy} @click=${this._apply}>
                  ${this._busy?this._t("ui.plan.applying"):this._t("ui.plan.apply",{n:e})}
                </button>`:U}
            ${"done"===this._step&&this._applied.length?O`<button class="btn btn-primary" ?disabled=${this._busy} @click=${this._undo}>${this._t("ui.plan.undo")}</button>`:U}
          </div>
        </div>
      </div>
    `}};Pi.styles=[ve,o`
      .plan-note {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        margin-bottom: 10px;
      }

      .plan-row {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 10px 0;
        border-top: 1px solid var(--wc-border);
        cursor: pointer;
      }

      .plan-row input {
        margin-top: 3px;
        flex-shrink: 0;
      }

      .plan-row > div {
        min-width: 0;
      }

      .plan-name {
        font-weight: 600;
        font-size: 0.9em;
      }

      .plan-where {
        font-size: 0.85em;
      }

      .plan-why {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
      }

      .plan-error {
        color: #c62828;
        font-size: 0.85em;
        margin: 8px 0;
      }
    `,be],e([he({type:Boolean})],Pi.prototype,"open",void 0),e([he({attribute:!1})],Pi.prototype,"hass",void 0),e([he({attribute:!1})],Pi.prototype,"wines",void 0),e([he({attribute:!1})],Pi.prototype,"cabinets",void 0),e([he({attribute:!1})],Pi.prototype,"bottleSizes",void 0),e([pe()],Pi.prototype,"_step",void 0),e([pe()],Pi.prototype,"_entries",void 0),e([pe()],Pi.prototype,"_off",void 0),e([pe()],Pi.prototype,"_total",void 0),e([pe()],Pi.prototype,"_busy",void 0),e([pe()],Pi.prototype,"_error",void 0),e([pe()],Pi.prototype,"_skipped",void 0),e([pe()],Pi.prototype,"_notPutBack",void 0),e([pe()],Pi.prototype,"_applied",void 0),Pi=e([le("placement-plan-dialog")],Pi);const Fi="manual";function Bi(e,t){if(!t||!e?.states)return null;const i=e.states[t];if(!i||"unavailable"===i.state||"unknown"===i.state)return null;const n=parseFloat(i.state);return Number.isFinite(n)?n:null}function Di(e){if(!e)return null;const t=(e.match(/\d+(?:[.,]\d+)?/g)||[]).map(e=>parseFloat(e.replace(",",".")));if(0===t.length||t.some(e=>!Number.isFinite(e)))return null;const i=/°\s*F|\dF\b/i.test(e)?Ti:e=>e,[n,a]=1===t.length?[t[0],t[0]]:[t[0],t[1]];return{low:i(Math.min(n,a)),high:i(Math.max(n,a))}}const Ti=e=>5*(e-32)/9;function Ai(e){return"°F"===e?.config?.unit_system?.temperature}function Li(e,t){const i=Di(e);if(!i)return e||"";const n=Ai(t),a=e=>String(Math.round(n?(e=>9*e/5+32)(e):e)),s=n?"°F":"°C",o=a(i.low),r=a(i.high);return o===r?`${o}${s}`:`${o}-${r}${s}`}function Ri(e,t){const i=Bi(e,t);if(null===i)return null;const n=e.states[t]?.attributes?.unit_of_measurement;return"°F"===n?Ti(i):i}function Wi(e,t,i,n,a,s){const o=Di(e.serving_temp);if(!o)return null;const r=function(e,t){if(!t)return null;if(t.temp_sensor_entity_id===Fi){const i=t.temp_manual_value??null;return null!==i&&Ai(e)?Ti(i):i}return Ri(e,t.temp_sensor_entity_id||"")}(i,t);if(null===r)return null;if(e.location_updated_at){const t=new Date(e.location_updated_at).getTime();if(Number.isFinite(t)){if((Date.now()-t)/36e5<s)return null}}if(r>=o.low&&r<=o.high)return{status:"ready"};if(r>o.high)return{status:"chill"};const l=Ri(i,n);if(null===l||!(a>0))return null;const d=[(o.low+o.high)/2,o.low].find(e=>e<=l-.5);if(void 0===d)return null;const c=a*Math.log((l-r)/(l-d));return{status:"warm_up",minutes:Math.max(0,5*Math.round(c/5))}}function Vi(e){const t=Math.floor(e/60),i=e%60;return 0===t?`${i}min`:0===i?`${t}h`:`${t}h${String(i).padStart(2,"0")}`}let Ii=class extends oe{constructor(){super(...arguments),this.wines=[],this.bottleSizes=Tt,this.highlightWineId=null,this.removalHighlightIds=[],this.movingWineId=null,this.matchIds=null,this.dispositionDisplay="letter",this.showVintage=!1,this._dragOverCell=null,this._quickEdit=!1,this._quickTemp="",this._quickHumidity="",this._openQuickEdit=e=>{e.stopPropagation(),this._quickTemp=this.cabinet.temp_manual_value?.toString()??"",this._quickHumidity=this.cabinet.humidity_manual_value?.toString()??"",this._quickEdit=!0},this._longPressTimer=null}_t(e,t){return xe(e,this.hass?.language,t)}_getWinesAt(e,t){return this.wines.filter(i=>i.cabinet_id===this.cabinet.id&&i.row===e&&i.col===t)}_getStorageRowSet(){const e=this.cabinet.storage_rows;return new Set((e||[]).map(e=>e.row))}_getStorageRowConfig(e){return(this.cabinet.storage_rows||[]).find(t=>t.row===e)}_getStorageRowName(e){return this._getStorageRowConfig(e)?.name||this._t("wineLocation.storage")}_getBottomZoneWines(){return this.wines.filter(e=>e.cabinet_id===this.cabinet.id&&"bottom"===e.zone)}_oneDecimal(e){return e.toLocaleString(this.hass?.language||void 0,{minimumFractionDigits:1,maximumFractionDigits:1})}_tempUnit(){return function(e,t){const i=t?.temp_sensor_entity_id||"";return i&&i!==Fi?e?.states?.[i]?.attributes?.unit_of_measurement||"°C":Ai(e)?"°F":"°C"}(this.hass,this.cabinet)}_bottleTitle(e){const t=Ot(this.bottleSizes,e,this.hass?.language);return`${e.name} (${e.vintage||this._t("ui.common.nonVintage")})${t?` · ${t}`:""}`}_renderSensorBadge(){const e=(t=this.hass,(i=this.cabinet)?i.temp_sensor_entity_id===Fi?i.temp_manual_value??null:Bi(t,i.temp_sensor_entity_id||""):null);var t,i;const n=function(e,t){return t?t.humidity_sensor_entity_id===Fi?t.humidity_manual_value??null:Bi(e,t.humidity_sensor_entity_id||""):null}(this.hass,this.cabinet);if(null===e&&null===n)return U;const a=[this.cabinet.temp_sensor_entity_id===Fi?this.cabinet.temp_manual_at:null,this.cabinet.humidity_sensor_entity_id===Fi?this.cabinet.humidity_manual_at:null].filter(e=>!!e),s=a.length?this._t("ui.rack.manualReadingTitle",{date:new Date(a.sort().reverse()[0]).toLocaleString(this.hass?.language,{dateStyle:"medium",timeStyle:"short"})}):"";return O`
      <span
        class="zone-sensor-badge ${a.length?"editable":""}"
        title=${s}
        @click=${a.length?this._openQuickEdit:U}
      >
        ${null!==e?O`🌡️ ${this._oneDecimal(e)}${this._tempUnit()}`:U}${null!==e&&null!==n?" · ":U}${null!==n?O`💧 ${this._oneDecimal(n)}%`:U}${a.length?" ✍️":U}
      </span>
    `}async _saveQuickEdit(){const e=e=>{const t=parseFloat(e.replace(",","."));return Number.isFinite(t)?t:null},t={};this.cabinet.temp_sensor_entity_id===Fi&&(t.temp_manual_value=e(this._quickTemp)),this.cabinet.humidity_sensor_entity_id===Fi&&(t.humidity_manual_value=e(this._quickHumidity));try{await this.hass.callWS({type:"wine_cellar/update_cabinet",cabinet_id:this.cabinet.id,updates:t}),this._quickEdit=!1,this.dispatchEvent(new CustomEvent("cabinet-updated",{bubbles:!0,composed:!0}))}catch(e){console.error("Failed to update manual reading:",e)}}_renderQuickEdit(){if(!this._quickEdit)return U;const e=this.cabinet.temp_sensor_entity_id===Fi,t=this.cabinet.humidity_sensor_entity_id===Fi;return O`
      <div class="quick-edit-backdrop" @click=${()=>this._quickEdit=!1}>
        <div class="quick-edit" @click=${e=>e.stopPropagation()}>
          <div class="quick-edit-title">${this._t("ui.rack.quickEditTitle")} — ${this.cabinet.name}</div>
          ${e?O`<label>🌡️
                <input
                  type="number"
                  step="0.5"
                  .value=${this._quickTemp}
                  @input=${e=>this._quickTemp=e.target.value}
                />${this._tempUnit()}</label>`:U}
          ${t?O`<label>💧
                <input
                  type="number"
                  step="1"
                  .value=${this._quickHumidity}
                  @input=${e=>this._quickHumidity=e.target.value}
                />%</label>`:U}
          <div class="quick-edit-actions">
            <button @click=${()=>this._quickEdit=!1}>${this._t("ui.common.cancel")}</button>
            <button class="primary" @click=${()=>this._saveQuickEdit()}>${this._t("ui.rack.quickEditSave")}</button>
          </div>
        </div>
      </div>
    `}_getStorageRowWines(e){return this.wines.filter(t=>t.cabinet_id===this.cabinet.id&&t.zone===`storage-${e}`).sort((e,t)=>(e.depth||0)-(t.depth||0))}_onCellClick(e,t,i,n=0,a=1,s=[]){this.dispatchEvent(new CustomEvent("cell-click",{detail:{cabinet:this.cabinet,row:e,col:t,wine:i,wines:s,wineCount:n,cabinetDepth:a},bubbles:!0,composed:!0}))}_onZoneClick(e,t="bottom",i){this.dispatchEvent(new CustomEvent("zone-click",{detail:{cabinet:this.cabinet,zone:t,wine:e,depth:i},bubbles:!0,composed:!0}))}_onZoneContainerClick(e,t){this.dispatchEvent(new CustomEvent("zone-container-click",{detail:{cabinet:this.cabinet,zone:e,storageRow:t},bubbles:!0,composed:!0}))}_dimClass(e){const t=this.matchIds;return t&&e.some(Boolean)?e.some(e=>e&&t.has(e.id))?"":"filtered-out":""}_brightenColor(e){return{"#722F37":"#c44d58","#F5E6CA":"#fff8e8","#E8A0BF":"#f5c0d8","#D4E09B":"#e8f0b8","#DAA520":"#f0c040","#B5651D":"#d9843a","#8DB600":"#b4d93a","#2E8B9A":"#4fb6c6"}[e]||e}_isInPeakWindow(e){if(!e?.peak_window)return!1;const t=(new Date).getFullYear(),i=e.peak_window.split("-").map(e=>parseInt(e,10));return 1===i.length?t===i[0]:2===i.length&&(t>=i[0]&&t<=i[1])}_dispositionBadge(e,t,i,n="disposition"){if(!e||"letter"!==this.dispositionDisplay&&"label"!==this.dispositionDisplay)return U;const a="drink"===e&&Xe(i)?"peak":"";return"letter"===this.dispositionDisplay?O`<span class="${n} ${e} ${a}">${t}</span>`:O`<span class="${n} as-label ${e} ${a}"><span class="disp-word">${this._t(`ui.disposition.${e}`)}</span><span class="disp-letter">${t}</span></span>`}_dispositionRingStyle(e,t,i){if("dot"!==this.dispositionDisplay)return"";let n="#4caf50";return n="drink"===e?Xe(i)?"#1b5e20":"#4caf50":"hold"===e?"#2196f3":"past"===e?"#c62828":t,`border: 4px solid ${n};`}_onTouchStart(e){this._longPressTimer=window.setTimeout(()=>{this._longPressTimer=null,this.dispatchEvent(new CustomEvent("wine-longpress",{detail:{wine:e,cabinet:this.cabinet},bubbles:!0,composed:!0}))},500)}_onTouchEnd(e){null!==this._longPressTimer&&(clearTimeout(this._longPressTimer),this._longPressTimer=null),e?.currentTarget?.classList.remove("drag-source")}_onTouchMove(e){null!==this._longPressTimer&&(clearTimeout(this._longPressTimer),this._longPressTimer=null),e?.currentTarget?.classList.remove("drag-source")}_onDragStart(e,t,i,n,a){e.dataTransfer&&(e.dataTransfer.setData("text/plain",JSON.stringify({wineId:t.id,cabinetId:this.cabinet.id,row:i??null,col:n??null,zone:a||"",depth:t.depth??null})),e.dataTransfer.effectAllowed="move",e.currentTarget.classList.add("drag-source"))}_onDragEnd(e){e.currentTarget.classList.remove("drag-source"),this._dragOverCell=null}_onDragOver(e,t){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),this._dragOverCell=t}_onDragLeave(e){this._dragOverCell=null}_onDrop(e,t,i,n,a,s){if(e.preventDefault(),this._dragOverCell=null,e.dataTransfer)try{const o=JSON.parse(e.dataTransfer.getData("text/plain"));if(void 0!==s)return void this.dispatchEvent(new CustomEvent("wine-drop",{detail:{wineId:o.wineId,sourceCabinetId:o.cabinetId,sourceRow:o.row,sourceCol:o.col,sourceZone:o.zone,sourceDepth:o.depth??null,targetCabinetId:this.cabinet.id,targetRow:null,targetCol:null,targetZone:n||"",targetWineId:a?.id??null,targetDepth:s,explicitDepth:!0},bubbles:!0,composed:!0}));let r=a,l=!0;if(r){const t=e.currentTarget.getBoundingClientRect();l=e.clientX<t.left+t.width/2}else if(n){const t=e.currentTarget,i=Array.from(t.querySelectorAll(".zone-bottle"));let n=null,a=1/0;for(const t of i){if(t.dataset.wineId===o.wineId)continue;const i=t.getBoundingClientRect(),s=i.left+i.width/2,r=Math.abs(e.clientX-s);r<a&&(a=r,n=t)}if(n){const t=n.getBoundingClientRect();l=e.clientX<t.left+t.width/2,r=this.wines.find(e=>e.id===n.dataset.wineId)}}this.dispatchEvent(new CustomEvent("wine-drop",{detail:{wineId:o.wineId,sourceCabinetId:o.cabinetId,sourceRow:o.row,sourceCol:o.col,sourceZone:o.zone,targetCabinetId:this.cabinet.id,targetRow:t??null,targetCol:i??null,targetZone:n||"",targetWineId:r?.id??null,targetDepth:r?r.depth??0:null,insertBefore:l},bubbles:!0,composed:!0}))}catch{}}_renderStorageZone(e){const t=this._getStorageRowConfig(e),i=t?.name||"",n=t?.type||"bulk",a=t?.capacity||20,s=`storage-${e}`,o=this._getStorageRowWines(e),r=`zone-${s}`,l=this._dragOverCell===r;return"box"===n?this._renderBoxZone(s,r,i,a,o,l,t):"shelf"===n?this._renderShelfZone(s,r,i,a,o,l,t):"stepped"===n?this._renderSteppedZone(s,r,i,o,t):this._renderBulkZone(s,r,i,a,o,l,t)}_zoneBottleFace(e){return O`${e.image_url?O`<img class="wine-thumb" src="${e.image_url}" alt="" draggable="false" />`:U}${this._vintageMark(e)}`}_vintageMark(e){return this.showVintage?O`<span class="zone-vintage">${e.vintage||this._t("ui.common.nonVintage")}</span>`:U}_boxVintage(e){if(!this.showVintage||!e.length)return"";const t=e.map(e=>Number(e.vintage)).filter(e=>e>0);if(!t.length)return this._t("ui.common.nonVintage");const i=Math.min(...t),n=Math.max(...t);return i===n?`${i}`:`${i}-${n}`}_renderBulkZone(e,t,i,n,a,s,o){return O`
      <div class="bottom-zone ${s?"drag-over":""}"
        @click=${()=>o?this._onZoneContainerClick(e,o):this._onZoneClick(void 0,e)}
        @dragover=${e=>this._onDragOver(e,t)}
        @dragleave=${e=>this._onDragLeave(e)}
        @drop=${t=>this._onDrop(t,void 0,void 0,e)}>
        ${i?O`<div class="bottom-zone-label">${i}</div>`:U}
        ${a.map(i=>{const n=i.disposition||"",a="D"===n?"drink":"H"===n?"hold":"P"===n?"past":"",s=`${t}-${i.id}`,o=Le[i.type]||Le.red;return O`
            <div
              class="zone-bottle ${this._dragOverCell===s?"drag-over":""} ${i.id===this.highlightWineId?"locate-highlight":""} ${this.removalHighlightIds.includes(i.id)?"removal-highlight":""} ${i.id===this.movingWineId?"move-source":""} ${this._dimClass([i])}"
              style="background: ${o};${this._dispositionRingStyle(a,this._brightenColor(o),i)}"
              data-wine-id="${i.id}"
              draggable="true"
              @click=${t=>{t.stopPropagation(),this._onZoneClick(i,e)}}
              @dragstart=${t=>{t.stopPropagation(),this._onDragStart(t,i,void 0,void 0,e)}}
              @dragend=${e=>this._onDragEnd(e)}
              @dragover=${e=>{e.stopPropagation(),this._onDragOver(e,s)}}
              @dragleave=${e=>{e.stopPropagation(),this._onDragLeave(e)}}
              @drop=${t=>{t.stopPropagation(),this._onDrop(t,void 0,void 0,e,i)}}
              @touchstart=${e=>{e.stopPropagation(),this._onTouchStart(i)}}
              @touchend=${e=>this._onTouchEnd(e)}
              @touchmove=${e=>this._onTouchMove(e)}
              title="${this._bottleTitle(i)}"
            >
              ${this._zoneBottleFace(i)}
              ${this._dispositionBadge(a,n,i)}
            </div>
          `})}
      </div>
    `}_renderBoxZone(e,t,i,n,a,s,o){const r=o.boxes||[n];let l=0;const d=r.map(e=>{const t=l;l+=e;const i=a.filter(i=>{const n=i.depth||0;return n>=t&&n<t+e});return{size:e,start:t,wineCount:i.length,dimClass:this._dimClass(i),vintage:this._boxVintage(i),hasHighlight:!!this.highlightWineId&&i.some(e=>e.id===this.highlightWineId),hasRemoval:this.removalHighlightIds.length>0&&i.some(e=>this.removalHighlightIds.includes(e.id))}});return O`
      <div class="bottom-zone zone-box-row ${s?"drag-over":""}"
        @click=${()=>this._onZoneContainerClick(e,o)}
        @dragover=${e=>this._onDragOver(e,t)}
        @dragleave=${e=>this._onDragLeave(e)}
        @drop=${t=>this._onDrop(t,void 0,void 0,e)}>
        ${i?O`<div class="bottom-zone-label">${i}</div>`:U}
        <div class="zone-box-grid">
          ${d.map(e=>O`
            <div class="zone-box-item ${e.wineCount>0?"has-wine":""} ${e.hasHighlight?"locate-highlight":""} ${e.hasRemoval?"removal-highlight":""} ${e.dimClass}">
              <div class="zone-box-shape">
                <div class="box-lid"></div>
                <div class="box-body">
                  <span class="box-count">${e.wineCount}/${e.size}</span>
                  ${e.vintage?O`<span class="box-vintage">${e.vintage}</span>`:U}
                </div>
              </div>
            </div>
          `)}
        </div>
      </div>
    `}_renderShelfZone(e,t,i,n,a,s,o){const r=o.shelf_levels||[],l=Be(r),d=new Map;for(const e of l){const t=d.get(e.level)||{};t[e.lane]=e,d.set(e.level,t)}const c=Array.from(d.entries()).sort((e,t)=>t[0]-e[0]);let h=1,p=1;for(const e of r){const t=e.front+e.back*Math.SQRT1_2;t>h&&(h=t,p=e.front+e.back)}const u=`calc((100% - ${2*(p-1)+8}px) / ${h})`,g=Math.SQRT1_2,v=(i,n,s)=>{const o=i.start+n,r=`${t}-${o}`,l=a.find(e=>(e.depth||0)===o),d=l?Le[l.type]||Le.red:"",c=l?this._brightenColor(d):"",h=l?.disposition||"",p="D"===h?"drink":"H"===h?"hold":"P"===h?"past":"",g=1===s?u:`calc(${u} * ${s})`;return O`<span
        class="zone-shelf-dot ${l?"filled":""} ${this._dragOverCell===r?"drag-over":""} ${l&&l.id===this.highlightWineId?"locate-highlight":""} ${l&&this.removalHighlightIds.includes(l.id)?"removal-highlight":""} ${l&&l.id===this.movingWineId?"move-source":""} ${this._dimClass([l])}"
        style="flex-basis:${g};max-width:${g}${l?`;background:${d};--bottle-type-color:${c};${this._dispositionRingStyle(p,c,l)}`:""}"
        title="${l?this._bottleTitle(l):""}"
        draggable=${l?"true":"false"}
        @click=${t=>{t.stopPropagation(),this._onZoneClick(l,e,o)}}
        @dragstart=${l?t=>{t.stopPropagation(),this._onDragStart(t,l,void 0,void 0,e)}:U}
        @dragend=${e=>this._onDragEnd(e)}
        @dragover=${e=>{e.stopPropagation(),this._onDragOver(e,r)}}
        @dragleave=${e=>{e.stopPropagation(),this._onDragLeave(e)}}
        @drop=${t=>{t.stopPropagation(),this._onDrop(t,void 0,void 0,e,l,o)}}
        @touchstart=${l?e=>{e.stopPropagation(),this._onTouchStart(l)}:U}
        @touchend=${e=>this._onTouchEnd(e)}
        @touchmove=${e=>this._onTouchMove(e)}
      >${l?.image_url?O`<img class="wine-thumb" src="${l.image_url}" alt="" />`:U}${l?this._vintageMark(l):U}${this._dispositionBadge(p,h,l)}</span>`};return O`
      <div class="bottom-zone zone-shelf">
        ${i?O`<div class="bottom-zone-label">${i}</div>`:U}
        <div class="zone-shelf-levels">
          ${c.map(([e,t],i)=>O`
            <div class="zone-shelf-level ${i===c.length-1?"last":""}">
              ${((e,t,i)=>{const n=De(e,t,i).map(({lane:i,index:n})=>"front"===i?v(e,n,1):v(t,n,g));return O`<div class="zone-shelf-lane">${n}</div>`})(t.front,t.back,e)}
            </div>
          `)}
        </div>
      </div>
    `}_renderSteppedZone(e,t,i,n,a){const s=a.stepped_levels||[],o=Fe(s),r=Math.max(1,...s),l=`calc((100% - ${2*(r-1)+8}px) / ${r})`,d=i=>O`
      <div class="zone-shelf-lane">
        ${Array.from({length:i.size},(a,s)=>{const o=i.start+s,r=`${t}-${o}`,d=n.find(e=>(e.depth||0)===o),c=d?Le[d.type]||Le.red:"",h=d?this._brightenColor(c):"",p=d?.disposition||"",u="D"===p?"drink":"H"===p?"hold":"P"===p?"past":"";return O`<span
            class="zone-shelf-dot ${d?"filled":""} ${this._dragOverCell===r?"drag-over":""} ${d&&d.id===this.highlightWineId?"locate-highlight":""} ${d&&this.removalHighlightIds.includes(d.id)?"removal-highlight":""} ${d&&d.id===this.movingWineId?"move-source":""} ${this._dimClass([d])}"
            style="flex-basis:${l};max-width:${l}${d?`;background:${c};--bottle-type-color:${h};${this._dispositionRingStyle(u,h,d)}`:""}"
            title="${d?this._bottleTitle(d):""}"
            draggable=${d?"true":"false"}
            @click=${t=>{t.stopPropagation(),this._onZoneClick(d,e,o)}}
            @dragstart=${d?t=>{t.stopPropagation(),this._onDragStart(t,d,void 0,void 0,e)}:U}
            @dragend=${e=>this._onDragEnd(e)}
            @dragover=${e=>{e.stopPropagation(),this._onDragOver(e,r)}}
            @dragleave=${e=>{e.stopPropagation(),this._onDragLeave(e)}}
            @drop=${t=>{t.stopPropagation(),this._onDrop(t,void 0,void 0,e,d,o)}}
            @touchstart=${d?e=>{e.stopPropagation(),this._onTouchStart(d)}:U}
            @touchend=${e=>this._onTouchEnd(e)}
            @touchmove=${e=>this._onTouchMove(e)}
          >${d?.image_url?O`<img class="wine-thumb" src="${d.image_url}" alt="" />`:U}${d?this._vintageMark(d):U}${this._dispositionBadge(u,p,d)}</span>`})}
      </div>
    `,c=[...o].sort((e,t)=>t.level-e.level);return O`
      <div class="bottom-zone zone-shelf">
        ${i?O`<div class="bottom-zone-label">${i}</div>`:U}
        <div class="zone-shelf-levels">
          ${c.map((e,t)=>O`
            <div class="zone-shelf-level ${t===c.length-1?"last":""}">
              ${d(e)}
            </div>
          `)}
        </div>
      </div>
    `}_renderGridRow(e,t){const i=this.cabinet.depth||1,n=Ve(this.cabinet,e);return O`
      <div class="row ${n<t?"short":""}" style="--rack-cols: ${t}">
        ${Array.from({length:n},(t,n)=>{const a=this._getWinesAt(e,n),s=a.length,o=a.length>0?a.sort((e,t)=>(e.depth||0)-(t.depth||0))[0]:void 0,r=o?Le[o.type]||Le.red:"transparent",l=o?.disposition||"",d="D"===l?"drink":"H"===l?"hold":"P"===l?"past":"",c=o?.rating?o.rating.toFixed(1):"",h=o?this._brightenColor(r):"",p=`${e}-${n}`,u=this._dragOverCell===p,g=!!this.highlightWineId&&a.some(e=>e.id===this.highlightWineId),v=this.removalHighlightIds.length>0&&a.some(e=>this.removalHighlightIds.includes(e.id)),b=!!this.matchIds&&!!o&&!this.matchIds.has(o.id)&&a.some(e=>this.matchIds.has(e.id)),m=!!this.movingWineId&&a.some(e=>e.id===this.movingWineId);return O`
            <div
              class="cell ${i>=2?"deep":""} ${o?"filled":"empty"} ${u?"drag-over":""} ${g?"locate-highlight":""} ${v?"removal-highlight":""} ${m?"move-source":""} ${this._dimClass(a)} ${b?"match-behind":""}"
              style=${o?`background: ${r}; --bottle-type-color: ${h};${this._dispositionRingStyle(d,h,o)}`:""}
              draggable=${o?"true":"false"}
              @click=${()=>this._onCellClick(e,n,o,s,i,a)}
              @touchstart=${o?()=>this._onTouchStart(o):U}
              @touchend=${o?e=>this._onTouchEnd(e):U}
              @touchmove=${o?e=>this._onTouchMove(e):U}
              @dragstart=${o?t=>this._onDragStart(t,o,e,n):U}
              @dragend=${o?e=>this._onDragEnd(e):U}
              @dragover=${e=>this._onDragOver(e,p)}
              @dragleave=${e=>this._onDragLeave(e)}
              @drop=${t=>this._onDrop(t,e,n)}
              title=${o?`${this._bottleTitle(o)}${o.rating?` ★${o.rating}`:""}${s>1?` [${this._t("ui.card.depthPanelDeepCount",{n:s,max:i})}]`:""}`:this._t("ui.card.emptyCellTitle",{row:e+1,col:n+1})}
            >
              ${o?O`
                    ${o.image_url?O`<img class="wine-thumb" src="${o.image_url}" alt="" />`:U}
                    ${this._vintageMark(o)}
                    ${this._dispositionBadge(d,l,o)}
                    ${c?O`<span class="rating-badge">★${c}</span>`:U}
                    ${s>1?O`<span class="depth-badge">${s}</span>`:U}
                    ${i>=2?O`
                          <span class="depth-dots">
                            ${Array.from({length:i},(e,t)=>{const i=a.find(e=>(e.depth||0)===t),n=i?Le[i.type]||Le.red:"";return O`<span
                                class="depth-dot ${i?"":"empty"} ${this._dimClass([i])}"
                                style=${i?`background: ${n}`:""}
                              ></span>`})}
                          </span>
                        `:U}
                  `:i>=2&&0===s?O`
                      <span class="depth-dots">
                        ${Array.from({length:i},()=>O`<span class="depth-dot empty"></span>`)}
                      </span>
                    `:U}
            </div>
          `})}
      </div>
    `}_onRackClick(){this.dispatchEvent(new CustomEvent("rack-click",{detail:{cabinet:this.cabinet},bubbles:!0,composed:!0}))}render(){const{rows:e,cols:t}=this.cabinet,i=this._getStorageRowSet(),n=Array.from({length:e},(e,t)=>t).some(e=>!i.has(e)),a=(this.cabinet.storage_rows||[]).some(e=>"shelf"===e.type),s=n||a;return O`
      ${this._renderQuickEdit()}
      <div class="cabinet">
        <div
          class="cabinet-name ${s?"clickable":""}"
          @click=${s?()=>this._onRackClick():U}
          title=${s?this._t("ui.card.reorderRackTitle"):""}
        ><span>${this.cabinet.name}</span>${this._renderSensorBadge()}</div>
        <div class="grid-inner">
          ${Array.from({length:e},(e,n)=>i.has(n)?this._renderStorageZone(n):this._renderGridRow(n,t))}
        </div>
        ${this.cabinet.has_bottom_zone?O`
              <div class="bottom-zone ${"zone-bottom"===this._dragOverCell?"drag-over":""}"
                @click=${()=>this._onZoneClick()}
                @dragover=${e=>this._onDragOver(e,"zone-bottom")}
                @dragleave=${e=>this._onDragLeave(e)}
                @drop=${e=>this._onDrop(e,void 0,void 0,"bottom")}>
                <div class="bottom-zone-label">
                  ${this.cabinet.bottom_zone_name}
                </div>
                ${this._getBottomZoneWines().map(e=>O`
                    <div
                      class="zone-bottle ${this._dimClass([e])}"
                      style="background: ${Le[e.type]||Le.red}"
                      draggable="true"
                      @click=${t=>{t.stopPropagation(),this._onZoneClick(e)}}
                      @dragstart=${t=>{t.stopPropagation(),this._onDragStart(t,e,void 0,void 0,"bottom")}}
                      @dragend=${e=>this._onDragEnd(e)}
                      title="${e.name}"
                    >
                      ${this._zoneBottleFace(e)}
                    </div>
                  `)}
              </div>
            `:U}
      </div>
    `}};Ii.styles=[ve,o`
      :host {
        display: block;
      }

      /* Normally the whole rack is gold, like it always was. Over an uploaded
         card background the interior is translucent: the gold is then only a
         frame (::before, masked to the padding ring) plus the title strip,
         so the picture shows through instead of gold (--wc-rack-fill: none,
         set by the card), and the interior's corners go square so no page
         shows between the frame's square inner edge and a rounded interior. */
      .cabinet {
        --wc-rack-gold: linear-gradient(135deg, #8b6914 0%, #c4973b 50%, #8b6914 100%);
        background: var(--wc-rack-fill, var(--wc-rack-gold));
        position: relative;
        border-radius: 12px;
        padding: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      }

      .cabinet::before {
        content: "";
        position: absolute;
        inset: 0;
        padding: inherit;
        border-radius: inherit;
        background: var(--wc-rack-gold);
        -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
        -webkit-mask-composite: xor;
        mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
        pointer-events: none;
      }

      .cabinet-name {
        background: var(--wc-rack-gold);
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 8px;
        text-align: left;
        color: #f5e6ca;
        font-size: 0.8em;
        font-weight: 600;
        padding: 4px 6px;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
      }

      .cabinet-name.clickable {
        cursor: pointer;
      }

      .cabinet-name.clickable:hover {
        background: linear-gradient(rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.08)),
          var(--wc-rack-gold);
      }

      .grid-inner {
        background: var(--wc-rack-interior, linear-gradient(180deg, #1a1a3a 0%, #0d0d2b 100%));
        border-radius: var(--wc-rack-inner-radius, 8px);
        padding: 6px;
        position: relative;
        /* Wide racks scroll sideways rather than shrinking bottles to dots. */
        overflow-x: auto;
        overflow-y: hidden;
      }

      /* Blue LED glow effect */
      .grid-inner::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: radial-gradient(
          ellipse at center,
          rgba(50, 100, 255, var(--wc-rack-glow, 0.15)) 0%,
          transparent 70%
        );
        pointer-events: none;
      }

      .row {
        --row-gap: 2px;
        display: flex;
        gap: var(--row-gap);
        margin-bottom: 2px;
        padding: 0 4px;
        box-sizing: border-box;
        position: relative;
        /* At least 18px per slot (plus the gap), for every row of the rack
           alike so that shorter rows stay centred. */
        min-width: calc(var(--rack-cols, 1) * 20px + 8px);
      }

      /* Bins, crates and shelves of a wide rack stay in view while its slots
         scroll. */
      .grid-inner > .bottom-zone {
        position: sticky;
        left: 0;
      }

      /* Staggered rack: a shorter row keeps full-size cells, centred. */
      .row.short {
        justify-content: center;
      }
      .row.short .cell {
        flex: 0 0 calc((100% - (var(--rack-cols) - 1) * var(--row-gap)) / var(--rack-cols));
      }

      /* Scalloped shelf appearance */
      .row::after {
        content: "";
        position: absolute;
        bottom: -1px;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(90deg, #6b5010 0%, #a07828 50%, #6b5010 100%);
        border-radius: 0 0 2px 2px;
      }

      .cell {
        flex: 1;
        aspect-ratio: 1;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
        position: relative;
        min-width: 0;
        z-index: 1;
        container-type: inline-size;
        box-sizing: border-box;
      }

      .cell.empty {
        background: rgba(255, 255, 255, 0.05);
        /* Same 2px width as .filled below — see the longer note on
           .zone-shelf-dot's empty state for why this has to match. */
        border: 2px dashed rgba(255, 255, 255, 0.15);
      }

      .cell.empty:hover {
        background: rgba(255, 255, 255, 0.12);
        border-color: rgba(255, 255, 255, 0.3);
      }

      .cell.filled {
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4),
          inset 0 -2px 4px rgba(0, 0, 0, 0.3),
          0 0 8px rgba(50, 100, 255, 0.15);
        border: 2px solid var(--bottle-type-color, rgba(255, 255, 255, 0.1));
        overflow: hidden;
      }

      .cell .wine-thumb,
      .zone-shelf-dot .wine-thumb {
        position: absolute;
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
      }

      .cell.filled:hover {
        transform: scale(1.15);
        z-index: 10;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5),
          0 0 16px rgba(50, 100, 255, 0.3);
      }

      /* The vintage, always shown, in a strip across the bottom of the bottle.
         Everything else (maturity badge, depth dots) sits above it. */
      .cell,
      .zone-shelf-dot {
        --vintage-height: 30cqi;
        --badge-size: 56cqi;
      }

      .cell .zone-vintage,
      .zone-shelf-dot .zone-vintage {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: var(--vintage-height);
        line-height: 1.1;
        padding-top: 2cqi;
        box-sizing: border-box;
        text-align: center;
        font-size: clamp(6px, 21cqi, 16px);
        font-weight: 700;
        color: #fff;
        white-space: nowrap;
        background: rgba(0, 0, 0, 0.7);
        z-index: 1;
        pointer-events: none;
      }

      /* "Locate" marker: a pulsing ring drawn outside the element so it
         reads on a filled bottle, an empty slot and a box alike. */
      .locate-highlight {
        position: relative;
        z-index: 3;
        outline: 2px solid rgba(255, 193, 7, 0.9);
        outline-offset: 1px;
        animation: locatePulse 1.2s ease-in-out 3;
        border-radius: inherit;
      }

      @keyframes locatePulse {
        0%,
        100% {
          box-shadow: 0 0 0 0 rgba(255, 193, 7, 0);
          outline: 2px solid rgba(255, 193, 7, 0.9);
          outline-offset: 1px;
        }
        50% {
          box-shadow: 0 0 10px 4px rgba(255, 193, 7, 0.65);
          outline: 2px solid rgba(255, 193, 7, 1);
          outline-offset: 2px;
        }
      }

      /* Pending-Vivino-removal candidate: a steady orange ring that pulses
         for as long as the choice is active (unlike the 3-cycle locate). */
      .removal-highlight {
        position: relative;
        z-index: 3;
        outline: 2px solid rgba(255, 109, 0, 0.95);
        outline-offset: 1px;
        animation: removalPulse 1.2s ease-in-out infinite;
        border-radius: inherit;
      }

      @keyframes removalPulse {
        0%,
        100% {
          box-shadow: 0 0 0 0 rgba(255, 109, 0, 0);
        }
        50% {
          box-shadow: 0 0 10px 4px rgba(255, 109, 0, 0.65);
        }
      }

      .cell .disposition,
      .zone-shelf-dot .disposition {
        position: absolute;
        /* Centred in what the vintage strip leaves free. */
        top: calc((100% - var(--vintage-height)) / 2 + 3cqi);
        left: 50%;
        transform: translate(-50%, -50%);
        box-sizing: border-box;
        width: var(--badge-size);
        height: var(--badge-size);
        border-radius: 50%;
        font-size: clamp(7px, 28cqi, 14px);
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        z-index: 2;
        pointer-events: none;
        line-height: 1;
        border: 2px solid rgba(255, 255, 255, 0.5);
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
      }

      .cell .disposition.drink,
      .zone-bottle .disposition.drink,
      .zone-shelf-dot .disposition.drink {
        background: #2e7d32;
      }

      .cell .disposition.drink.peak,
      .zone-bottle .disposition.drink.peak,
      .zone-shelf-dot .disposition.drink.peak {
        background: #1b5e20;
        font-weight: 600;
      }

      .cell .disposition.hold,
      .zone-bottle .disposition.hold,
      .zone-shelf-dot .disposition.hold {
        background: #1565c0;
      }

      .cell .disposition.past,
      .zone-bottle .disposition.past,
      .zone-shelf-dot .disposition.past {
        background: #c62828;
      }

      .cell .rating-badge {
        position: absolute;
        bottom: -2px;
        right: -2px;
        font-size: 6px;
        font-weight: 700;
        color: #fff;
        background: rgba(0,0,0,0.6);
        border-radius: 4px;
        padding: 1px 3px;
        z-index: 2;
        pointer-events: none;
        line-height: 1;
        display: none;
      }

      .cell.filled:hover .rating-badge {
        display: block;
      }

      .cell .depth-badge {
        position: absolute;
        top: -2px;
        left: -2px;
        font-size: 7px;
        font-weight: 700;
        color: #fff;
        background: rgba(30, 136, 229, 0.85);
        border-radius: 50%;
        width: 14px;
        height: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3;
        pointer-events: none;
        border: 1px solid rgba(255, 255, 255, 0.5);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
      }

      .filtered-out {
        opacity: 0.2;
      }

      /* The front bottle doesn't match but one behind it does: the front is
         veiled, and the frame says to open the slot. */
      .cell.match-behind {
        outline: 2px dashed #ffd45c;
        outline-offset: 1px;
      }

      .cell.match-behind::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: rgba(13, 13, 43, 0.6);
        /* Over the status badge, under the depth dots. */
        z-index: 2;
        pointer-events: none;
      }

      .depth-dots {
        position: absolute;
        bottom: calc(var(--vintage-height) + 2cqi);
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: min(3px, 6cqi);
        z-index: 3;
        pointer-events: none;
      }

      .depth-dot {
        box-sizing: border-box;
        width: min(9px, 18cqi);
        height: min(9px, 18cqi);
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.6);
        box-shadow: 0 0 3px rgba(0, 0, 0, 0.6);
      }

      .depth-dot.empty {
        background: rgba(255, 255, 255, 0.12);
        border-color: rgba(255, 255, 255, 0.25);
      }

      .bottom-zone {
        margin-top: 8px;
        background: linear-gradient(135deg, #6b5010 0%, #8b6914 100%);
        border-radius: 6px;
        padding: 8px;
        min-height: 40px;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
        cursor: pointer;
        position: relative;
        z-index: 1;
      }

      .bottom-zone-label {
        font-size: 0.65em;
        color: rgba(255, 255, 255, 0.6);
        width: 100%;
        text-align: center;
      }

      /* Same size, weight and shadow as the zone name it sits beside. */
      .zone-sensor-badge {
        flex-shrink: 0;
        white-space: nowrap;
      }

      .zone-sensor-badge.editable {
        cursor: pointer;
      }

      .quick-edit-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
      }

      .quick-edit {
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #222);
        border-radius: 12px;
        padding: 16px;
        min-width: 240px;
        max-width: 90vw;
        display: flex;
        flex-direction: column;
        gap: 12px;
        text-shadow: none;
        font-weight: normal;
      }

      .quick-edit-title {
        font-weight: 600;
      }

      .quick-edit label {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .quick-edit input {
        width: 80px;
        padding: 6px;
        font-size: 1em;
        border: 1px solid var(--divider-color, #ccc);
        border-radius: 6px;
        background: transparent;
        color: inherit;
      }

      .quick-edit-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }

      .quick-edit-actions button {
        padding: 6px 14px;
        border-radius: 6px;
        border: 1px solid var(--divider-color, #ccc);
        background: transparent;
        color: inherit;
        cursor: pointer;
      }

      .quick-edit-actions button.primary {
        background: var(--primary-color, #03a9f4);
        color: #fff;
        border-color: transparent;
      }

      .zone-bottle {
        position: relative;
        /* Upright like a label photo, with the vintage in a strip below. The
           border is inside, so the coloured ring does not change the size. */
        box-sizing: border-box;
        width: 42px;
        height: 54px;
        --vintage-height: 13px;
        overflow: hidden;
        /* Sizes its Drink/Hold/Past pill (cqi) like a rack cell's. */
        container-type: inline-size;
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        color: #fff;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        transition: transform 0.2s;
      }

      .zone-bottle .wine-thumb {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: calc(100% - var(--vintage-height));
        object-fit: cover;
      }

      .zone-bottle .zone-vintage {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: var(--vintage-height);
        line-height: var(--vintage-height);
        text-align: center;
        background: rgba(0, 0, 0, 0.7);
        pointer-events: none;
      }

      .zone-bottle .disposition {
        position: absolute;
        top: calc((100% - var(--vintage-height)) / 2);
        left: 50%;
        transform: translate(-50%, -50%);
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        font-size: 9px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        z-index: 2;
        pointer-events: none;
        line-height: 1;
        border: 1.5px solid rgba(255, 255, 255, 0.5);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
      }

      /* "label" mode: a short text pill ("Drink"/"Hold"/"Past") along the
         bottom edge instead of a letter covering the middle of the label.
         Same colors as the badge; only the shape and position change. */
      .cell .disposition.as-label,
      .zone-bottle .disposition.as-label,
      .zone-shelf-dot .disposition.as-label {
        top: auto;
        bottom: calc(var(--vintage-height) + 1px);
        left: 50%;
        transform: translateX(-50%);
        width: auto;
        height: auto;
        max-width: 92%;
        padding: 2px 6px;
        border-radius: 999px;
        border-width: 1px;
        font-size: clamp(7px, 16cqi, 11px);
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .zone-bottle .disposition.as-label {
        padding: 2px 4px;
      }

      .disposition.as-label .disp-letter {
        display: none;
      }

      /* Too small for a word: back to the round letter badge. */
      @container (max-width: 32px) {
        .disposition.as-label .disp-word {
          display: none;
        }
        .disposition.as-label .disp-letter {
          display: inline;
        }
        .cell .disposition.as-label,
        .zone-bottle .disposition.as-label,
        .zone-shelf-dot .disposition.as-label {
          bottom: auto;
          top: calc((100% - var(--vintage-height)) / 2 + 3cqi);
          transform: translate(-50%, -50%);
          width: var(--badge-size);
          height: var(--badge-size);
          max-width: none;
          padding: 0;
          border-radius: 50%;
          font-size: 8px;
          font-weight: 700;
        }
      }

      /* A small bottle gives its vintage more of the room. */
      @container (max-width: 30px) {
        .cell .zone-vintage,
        .zone-shelf-dot .zone-vintage {
          height: 42cqi;
          font-size: clamp(6px, 32cqi, 9px);
        }
        :host([show-vintage]) .cell .disposition,
        :host([show-vintage]) .zone-shelf-dot .disposition {
          --vintage-height: 42cqi;
          --badge-size: 50cqi;
        }
        :host([show-vintage]) .cell .depth-dots {
          --vintage-height: 42cqi;
        }
      }

      /* Too small for four digits (a very wide rack): the tooltip has them,
         and the maturity badge takes the room back. */
      @container (max-width: 18px) {
        .cell .zone-vintage,
        .zone-shelf-dot .zone-vintage {
          display: none;
        }
        :host([show-vintage]) .cell .disposition,
        :host([show-vintage]) .zone-shelf-dot .disposition {
          --vintage-height: 6cqi;
          --badge-size: 68cqi;
        }
        :host([show-vintage]) .cell .depth-dots {
          --vintage-height: 10cqi;
        }
      }

      /* Room for the depth dots between the badge and the vintage. */
      :host([show-vintage]) .cell.deep .disposition:not(.as-label) {
        top: 28cqi;
        --badge-size: 44cqi;
      }
      :host([disposition-display="label"]) .cell .depth-dots {
        bottom: calc(var(--vintage-height) + clamp(7px, 16cqi, 11px) + 8px);
      }

      /* No vintage: the badge and dots go back to the whole bottle. */
      :host(:not([show-vintage])) .cell,
      :host(:not([show-vintage])) .zone-shelf-dot {
        --vintage-height: 6cqi;
        --badge-size: 72cqi;
      }
      :host(:not([show-vintage])) .cell .depth-dots {
        --vintage-height: 10cqi;
      }
      :host(:not([show-vintage])) .zone-bottle {
        --vintage-height: 0px;
      }
      :host(:not([show-vintage])) .zone-box-shape {
        height: 36px;
      }

      .zone-bottle:hover {
        transform: scale(1.1);
      }

      /* Fridge-style shelf: front/back lanes per board. Every dot in the
         shelf shares one size (set inline from the longest lane anywhere
         in it), so a shorter lane is centered with wider gaps instead of
         rendering smaller dots — deliberately not the receding-stagger
         look of a real photographed shelf. Background is dark like the
         classic grid's interior, with each board getting its own
         golden ledge (matching .row::after) instead of the whole zone
         being solid gold. */
      .zone-shelf {
        background: var(--wc-rack-interior, linear-gradient(180deg, #1a1a3a 0%, #0d0d2b 100%));
      }

      .zone-shelf-levels {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 100%;
        padding: 2px 0;
      }

      .zone-shelf-level {
        display: flex;
        flex-direction: column;
        gap: 2px;
        position: relative;
        padding-bottom: 5px;
      }

      /* Only the bottom-most board of the étagère gets a ledge, marking the
         end of the whole étagère before the next one. Boards stacked within
         the same étagère have no seam between them: on a translucent rack it
         read as a separate shelf. */
      .zone-shelf-level.last::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(90deg, #6b5010 0%, #a07828 50%, #6b5010 100%);
        border-radius: 0 0 2px 2px;
      }

      .zone-shelf-lane {
        display: flex;
        justify-content: center;
        /* Without this, flex's default align-items: stretch forces every
           dot in the row to the tallest one's height regardless of its own
           width — harmless when every dot in a lane is the same size, but
           the interleaved half-size back dots (see _renderShelfZone) got
           stretched into tall ovals instead of staying circular. */
        align-items: center;
        gap: 2px;
        width: 100%;
      }

      .zone-shelf-lane-label {
        font-size: 0.8em;
        font-weight: 600;
        line-height: 1.2;
        color: #fff;
        text-align: center;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
      }

      /* Same empty/filled treatment as a classic grid cell — a faint,
         dashed outline when empty, a solid ring in the wine's colour
         when filled — rather than the paler, always-visible dot this
         used to be. Hover/drag-over states below deliberately mirror
         .cell's exactly, so a shelf dot enlarges on hover/drag-over the
         same way a grid cell does. */
      .zone-shelf-dot {
        position: relative;
        flex-shrink: 0;
        aspect-ratio: 1;
        min-width: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.05);
        /* Same border width as .filled below (2px) — only the dash pattern,
           color and opacity change between empty/filled. A thinner empty
           border would shrink the box itself under content-box sizing, and
           even with box-sizing: border-box (below) a visibly thinner ring
           still reads as a smaller circle next to a bold filled one. */
        border: 2px dashed rgba(255, 255, 255, 0.15);
        box-sizing: border-box;
        cursor: pointer;
        overflow: hidden;
        container-type: inline-size;
        z-index: 1;
        transition: all 0.2s;
      }

      .zone-shelf-dot:not(.filled):hover {
        background: rgba(255, 255, 255, 0.12);
        border-color: rgba(255, 255, 255, 0.3);
      }

      .zone-shelf-dot.filled {
        border: 2px solid var(--bottle-type-color, rgba(255, 255, 255, 0.1));
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4),
          inset 0 -2px 4px rgba(0, 0, 0, 0.3),
          0 0 8px rgba(50, 100, 255, 0.15);
      }

      .zone-shelf-dot.filled:hover {
        transform: scale(1.15);
        z-index: 10;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5),
          0 0 16px rgba(50, 100, 255, 0.3);
      }

      .zone-shelf-dot[draggable="true"] {
        cursor: grab;
      }

      .zone-shelf-dot[draggable="true"]:active {
        cursor: grabbing;
      }

      .zone-shelf-dot.drag-source {
        opacity: 0.35;
        transform: scale(0.9);
      }

      .zone-shelf-dot.drag-over {
        box-shadow: 0 0 0 3px rgba(66, 165, 245, 0.8);
        transform: scale(1.1);
        background: rgba(66, 165, 245, 0.15) !important;
        z-index: 10;
      }

      /* Drag and drop */
      .cell.drag-source {
        opacity: 0.35;
        transform: scale(0.9);
      }

      /* The one bottle picked up by a long-press, waiting for a target tap
         (see movingWineId) — deliberately lighter than .drag-source and no
         scale change, so it doesn't look like it's about to disappear: this
         state can sit there indefinitely until the user taps a target or
         cancels, unlike an actual drag in progress. */
      .cell.move-source,
      .zone-bottle.move-source,
      .zone-shelf-dot.move-source {
        opacity: 0.5;
      }

      .cell.drag-over {
        box-shadow: 0 0 0 3px rgba(66, 165, 245, 0.8);
        transform: scale(1.1);
        background: rgba(66, 165, 245, 0.15) !important;
        z-index: 10;
      }

      .cell[draggable="true"] {
        cursor: grab;
      }

      .cell[draggable="true"]:active {
        cursor: grabbing;
      }

      .zone-bottle.drag-over {
        box-shadow: 0 0 0 2px rgba(66, 165, 245, 0.8);
        transform: scale(1.15);
      }

      .bottom-zone.drag-over {
        box-shadow: inset 0 0 0 2px rgba(66, 165, 245, 0.8);
        background: rgba(66, 165, 245, 0.1);
      }

      .zone-count {
        font-weight: 400;
        opacity: 0.7;
        margin-left: 4px;
      }

      .zone-fill-dots {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        align-items: center;
      }

      .zone-fill-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.4);
        box-shadow: 0 0 2px rgba(0, 0, 0, 0.4);
      }

      .zone-fill-dot.empty {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.2);
      }

      .zone-box-row {
        cursor: pointer;
        padding: 4px 8px;
        min-height: 0;
        flex-direction: column;
        align-items: center;
      }

      .zone-box-row:hover {
        background: linear-gradient(135deg, #7a5a12 0%, #9a7820 100%);
      }

      .zone-box-grid {
        display: flex;
        gap: 8px;
        align-items: flex-end;
        justify-content: center;
        padding: 2px 0;
        width: 100%;
      }

      .zone-box-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1px;
      }

      .zone-box-shape {
        width: 60px;
        height: 42px;
        position: relative;
      }

      .zone-box-shape .box-lid {
        position: absolute;
        top: 0;
        left: -2px;
        right: -2px;
        height: 10px;
        background: linear-gradient(180deg, #a08040 0%, #7a6020 100%);
        border-radius: 2px 2px 0 0;
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-bottom: none;
      }

      .zone-box-shape .box-body {
        position: absolute;
        top: 10px;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(180deg, #8b6914 0%, #6b5010 100%);
        border-radius: 0 0 2px 2px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-top: 1px solid rgba(0, 0, 0, 0.3);
        display: flex;
        flex-direction: column;
        gap: 2px;
        align-items: center;
        justify-content: center;
      }

      .zone-box-shape .box-vintage {
        font-size: 10px;
        font-weight: 700;
        color: #fff;
        line-height: 1;
        white-space: nowrap;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
      }

      .zone-box-shape .box-count {
        font-size: 0.7em;
        font-weight: 700;
        color: rgba(255, 255, 255, 0.5);
        line-height: 1;
      }

      .zone-box-item.has-wine .box-count {
        color: #fff;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
      }

      /* Phone: tighter spacing, smaller elements */
      @media (max-width: 599px) {
        .cabinet {
          padding: 6px;
          border-radius: 10px;
        }
        .cabinet-name {
          font-size: 0.75em;
          padding: 3px 4px;
        }
        .grid-inner {
          padding: 4px;
        }
        .row {
          --row-gap: 1px;
          margin-bottom: 1px;
        }
        .row::after {
          height: 2px;
        }
        .bottom-zone {
          margin-top: 6px;
          padding: 6px;
          gap: 4px;
          min-height: 32px;
        }
        .bottom-zone-label {
          font-size: 0.6em;
        }
        .zone-bottle {
          width: 36px;
          height: 46px;
          --vintage-height: 12px;
          font-size: 9px;
        }
      }

      /* Tablet: moderate sizing */
      @media (min-width: 600px) and (max-width: 1023px) {
        .cabinet {
          padding: 6px;
        }
        .grid-inner {
          padding: 5px;
        }
        .row {
          --row-gap: 2px;
          margin-bottom: 1px;
        }
      }

    `],e([he({attribute:!1})],Ii.prototype,"hass",void 0),e([he({attribute:!1})],Ii.prototype,"cabinet",void 0),e([he({attribute:!1})],Ii.prototype,"wines",void 0),e([he({attribute:!1})],Ii.prototype,"bottleSizes",void 0),e([he({attribute:!1})],Ii.prototype,"highlightWineId",void 0),e([he({attribute:!1})],Ii.prototype,"removalHighlightIds",void 0),e([he({attribute:!1})],Ii.prototype,"movingWineId",void 0),e([he({attribute:!1})],Ii.prototype,"matchIds",void 0),e([he({type:String,reflect:!0,attribute:"disposition-display"})],Ii.prototype,"dispositionDisplay",void 0),e([he({type:Boolean,reflect:!0,attribute:"show-vintage"})],Ii.prototype,"showVintage",void 0),e([pe()],Ii.prototype,"_dragOverCell",void 0),e([pe()],Ii.prototype,"_quickEdit",void 0),e([pe()],Ii.prototype,"_quickTemp",void 0),e([pe()],Ii.prototype,"_quickHumidity",void 0),Ii=e([le("cabinet-grid")],Ii);let Ei=class extends oe{constructor(){super(...arguments),this.value=0,this.readonly=!1,this.size=24}_onClick(e,t){if(this.readonly)return;const i=t.currentTarget.getBoundingClientRect(),n=t.clientX-i.left<i.width/2?e+.5:e+1,a=n===this.value?0:n;this.dispatchEvent(new CustomEvent("rating-change",{detail:{value:a},bubbles:!0,composed:!0}))}_renderStar(e){const t=this.value-e,i=this.size;let n;return n=t>=1?O`
        <svg width=${i} height=${i} viewBox="0 0 24 24">
          <path fill="#f5a623" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      `:t>=.5?O`
        <svg width=${i} height=${i} viewBox="0 0 24 24">
          <defs>
            <linearGradient id="half-${e}">
              <stop offset="50%" stop-color="#f5a623"/>
              <stop offset="50%" stop-color="transparent"/>
            </linearGradient>
          </defs>
          <path fill="url(#half-${e})" stroke="#f5a623" stroke-width="1" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      `:O`
        <svg width=${i} height=${i} viewBox="0 0 24 24">
          <path fill="none" stroke="#ccc" stroke-width="1.5" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      `,O`
      <span
        class="star ${this.readonly?"readonly":""}"
        @click=${t=>this._onClick(e,t)}
      >
        ${n}
      </span>
    `}render(){return O`
      ${[0,1,2,3,4].map(e=>this._renderStar(e))}
      ${this.value>0?O`<span class="rating-text">${this.value.toFixed(1)}</span>`:""}
    `}};function ji(e){return"undefined"==typeof window||window.isSecureContext?navigator.mediaDevices?.getUserMedia?"":xe("ui.camera.notOffered",e):xe("ui.camera.blockedInsecure",e)}function Mi(e,t){switch(e?.name){case"NotAllowedError":case"SecurityError":return xe("ui.camera.accessDenied",t);case"NotFoundError":case"OverconstrainedError":return xe("ui.camera.notFound",t);case"NotReadableError":case"AbortError":return xe("ui.camera.busy",t);default:return xe("ui.camera.genericError",t,{detail:e?.name?` (${e.name})`:""})}}Ei.styles=o`
    :host {
      display: inline-flex;
      align-items: center;
      gap: 2px;
    }

    .star {
      cursor: pointer;
      position: relative;
      user-select: none;
      transition: transform 0.15s;
    }

    .star:hover {
      transform: scale(1.2);
    }

    .star.readonly {
      cursor: default;
    }

    .star.readonly:hover {
      transform: none;
    }

    .star svg {
      display: block;
    }

    /* Touch: tapping the left or right half of a star picks a half or a
       whole point, so each half needs to be finger-sized. _onClick measures
       the padded box, so the halves stay correct. */
    @media (pointer: coarse) {
      .star:not(.readonly) {
        padding: 10px 6px;
      }
      :host {
        gap: 0;
      }
    }

    .rating-text {
      margin-left: 6px;
      font-size: 0.9em;
      font-weight: 600;
      color: var(--wc-text, #212121);
    }
  `,e([he({type:Number})],Ei.prototype,"value",void 0),e([he({type:Boolean})],Ei.prototype,"readonly",void 0),e([he({type:Number})],Ei.prototype,"size",void 0),Ei=e([le("star-rating")],Ei);let Ni=class extends oe{constructor(){super(...arguments),this.active=!1,this.hint="",this._stream=null,this._error="",this._captured=!1,this._capturedImage=""}_t(e,t){return xe(e,this.hass?.language,t)}updated(e){e.has("active")&&(this.active&&!this._captured?this._startCamera():this.active||(this._stopCamera(),this._captured=!1,this._capturedImage=""))}disconnectedCallback(){super.disconnectedCallback(),this._stopCamera()}async _startCamera(){this._error="";const e=ji(this.hass?.language);if(e)this._error=e;else try{this._stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:960},height:{ideal:1280},aspectRatio:{ideal:3/4}},audio:!1}),await this.updateComplete;const e=this.renderRoot.querySelector("video");e&&this._stream&&(e.srcObject=this._stream)}catch(e){this._error=Mi(e,this.hass?.language)}}_stopCamera(){this._stream&&(this._stream.getTracks().forEach(e=>e.stop()),this._stream=null)}async _capture(){const e=this.renderRoot.querySelector("video");if(!e)return;const t=document.createElement("canvas"),i=1024;let n=e.videoWidth,a=e.videoHeight;if(n>i||a>i){const e=i/Math.max(n,a);n=Math.round(n*e),a=Math.round(a*e)}t.width=n,t.height=a;t.getContext("2d").drawImage(e,0,0,n,a);const s=t.toDataURL("image/jpeg",.8),o=s.split(",")[1];this._stopCamera(),this._captured=!0,this._capturedImage=s,this.dispatchEvent(new CustomEvent("photo-captured",{detail:{image:o},bubbles:!0,composed:!0}))}_onFileSelected(e){const t=e.target,i=t.files?.[0];if(!i)return;const n=new FileReader;n.onload=()=>{const e=n.result,t=new Image;t.onload=()=>{const e=document.createElement("canvas"),i=1024;let n=t.width,a=t.height;if(n>i||a>i){const e=i/Math.max(n,a);n=Math.round(n*e),a=Math.round(a*e)}e.width=n,e.height=a,e.getContext("2d").drawImage(t,0,0,n,a);const s=e.toDataURL("image/jpeg",.8),o=s.split(",")[1];this._stopCamera(),this._captured=!0,this._capturedImage=s,this.dispatchEvent(new CustomEvent("photo-captured",{detail:{image:o},bubbles:!0,composed:!0}))},t.src=e},n.readAsDataURL(i)}retake(){this._captured=!1,this._capturedImage="",this._startCamera()}render(){return this.active?this._captured?O`
        <img class="captured-preview" src=${this._capturedImage} alt="Captured label" />
      `:O`
      ${this._error?O`
            <div class="error-message">${this._error}</div>
            <div class="hint">
              ${this._t("ui.camera.fallbackHint")}
            </div>
          `:O`
            <div class="camera-container">
              <video autoplay playsinline muted></video>
            </div>
            <div class="capture-btn-area">
              <button class="capture-btn" @click=${this._capture} title="${this._t("ui.camera.takePhotoTitle")}"></button>
            </div>
            <div class="hint">${this.hint||this._t("ui.camera.pointAtLabel")}</div>
          `}

      <div class="fallback-area">
        ${this._error?O`
              <!-- No live camera (e.g. plain http): capture="environment"
                   opens the device's own camera without a secure context. -->
              <label class="file-input-label">
                ${this._t("ui.camera.takePhotoBtn")}
                <input type="file" accept="image/*" capture="environment" @change=${this._onFileSelected} />
              </label>
            `:U}
        <!-- Never capture= here: on iOS it skips the photo library and
             opens the camera, so "gallery" could not pick an existing photo. -->
        <label class="file-input-label">
          ${this._error?this._t("ui.camera.chooseFromLibraryBtn"):this._t("ui.camera.uploadGalleryBtn")}
          <input type="file" accept="image/*" @change=${this._onFileSelected} />
        </label>
      </div>
    `:U}};Ni.styles=[ve,o`
      :host {
        display: block;
      }

      .camera-container {
        position: relative;
        width: 100%;
        max-width: 300px;
        margin: 0 auto;
        aspect-ratio: 3 / 4;
        border-radius: 12px;
        overflow: hidden;
        background: #000;
      }

      video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .captured-preview {
        width: 100%;
        max-width: 300px;
        margin: 0 auto;
        display: block;
        border-radius: 12px;
        object-fit: contain;
        max-height: 300px;
      }

      .capture-btn-area {
        display: flex;
        justify-content: center;
        padding: 12px 0;
      }

      .capture-btn {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        border: 4px solid var(--wc-primary, #722f37);
        background: transparent;
        cursor: pointer;
        position: relative;
        transition: all 0.2s;
      }

      .capture-btn::after {
        content: "";
        position: absolute;
        top: 4px;
        left: 4px;
        right: 4px;
        bottom: 4px;
        border-radius: 50%;
        background: var(--wc-primary, #722f37);
        transition: all 0.15s;
      }

      .capture-btn:hover::after {
        top: 2px;
        left: 2px;
        right: 2px;
        bottom: 2px;
      }

      .capture-btn:active::after {
        top: 8px;
        left: 8px;
        right: 8px;
        bottom: 8px;
      }

      .fallback-area {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
        padding: 8px 0;
      }

      .file-input-label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 16px;
        border-radius: 8px;
        border: 1px solid var(--wc-border);
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.85em;
        transition: all 0.2s;
      }

      .file-input-label:hover {
        background: rgba(114, 47, 55, 0.08);
      }

      input[type="file"] {
        display: none;
      }

      .error-message {
        padding: 16px;
        text-align: center;
        color: #ef5350;
        font-size: 0.9em;
      }

      .actions-row {
        display: flex;
        gap: 8px;
        justify-content: center;
        padding: 8px 0;
      }

      .hint {
        text-align: center;
        padding: 4px 0 8px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }
    `,be],e([he({attribute:!1})],Ni.prototype,"hass",void 0),e([he({type:Boolean})],Ni.prototype,"active",void 0),e([he({type:String})],Ni.prototype,"hint",void 0),e([pe()],Ni.prototype,"_stream",void 0),e([pe()],Ni.prototype,"_error",void 0),e([pe()],Ni.prototype,"_captured",void 0),e([pe()],Ni.prototype,"_capturedImage",void 0),Ni=e([le("label-camera")],Ni);let Oi=class extends oe{constructor(){super(...arguments),this.wine=null,this.wines=[],this.cabinets=[],this.open=!1,this.mode="cellar",this._editing=!1,this._editingFields=!1,this._editData={},this._editDrinkFrom="",this._userRating=0,this._tastingNotes={aroma:"",taste:"",finish:"",overall:""},this._saving=!1,this._refreshing=!1,this._analyzing=!1,this._showLookupChooser=!1,this._resettingAiContent=!1,this._scanningLabel=!1,this._showLabelCamera=!1,this._showRemoveConfirm=!1,this._deleteArmed=!1,this._showDrinkDialog=!1,this._drinkRating=0,this._drinkNotes="",this._drinkBuyAgain=!1,this._pendingVivinoImage=null,this._showPhotoCamera=!1,this._photoBusy=!1,this._photoSide="front",this._photoZoomed=!1,this._photoSwipeStartX=null,this._photoSwiped=!1,this._aiFallbackReason=null,this._linkOpen=!1,this._vivinoUndo=null,this._keepPhotoForWine=!1,this._unlinking=!1,this._linkUrl="",this._linkError="",this._linking=!1,this.hasGemini=!1,this.aiFallbackAlways=!1,this.enableWhisky=!1,this.enableCider=!1,this.bottleSizes=Tt,this._saveError="",this.showVivinoAwards=!1,this.currency="USD",this.chamberingRoomSensor="",this.chamberingTimeConstantMinutes=75,this.chamberingEquilibrationHours=24}_renderLocation(e){const t=He(e,this.cabinets,this.hass?.language),i=t.cabinet?t.cabinet.name:t.text,n=`${i} · `,a=t.cabinet&&t.text.startsWith(n)?t.text.slice(n.length):"";return O`
      <div class="wine-location" title="${this._t("ui.wineDetail.tapToLocate")}" @click=${this._onLocate}>
        <span class="wine-location-rack">📍 ${i}</span>
        ${a?O`<span class="wine-location-detail">${a}</span>`:U}
      </div>
    `}_t(e,t){return xe(e,this.hass?.language,t)}updated(e){const t=e.has("open")&&this.open;if(!this.wine||!e.has("wine")&&!t)return;const i=e.has("wine")?e.get("wine"):this.wine;!t&&i?.id===this.wine.id?this._editingFields&&this._refreshUntouchedFields(i,this.wine):(this._editing=!1,this._editingFields=!1,this._photoSide="front",this._photoZoomed=!1),this._editing||(this._userRating=this.wine.user_rating??0,this._tastingNotes=this.wine.tasting_notes?{...this.wine.tasting_notes}:{aroma:"",taste:"",finish:"",overall:""})}_close(){this.open=!1,this._editing=!1,this._editingFields=!1,this.dispatchEvent(new CustomEvent("close"))}_startEditingFields(){this.wine&&(this._editData=this._editDataFor(this.wine),this._editDrinkFrom=this._drinkFromYear(this.wine),this._saveError="",this._editingFields=!0)}_editDataFor(e){return{name:e.name||"",winery:e.winery||"",vintage:e.vintage,type:e.type||"red",region:e.region||"",country:e.country||"",grape_variety:e.grape_variety||"",price:e.price,retail_price:e.retail_price,purchase_date:e.purchase_date||"",gift:!!e.gift,bottle_size:e.bottle_size||"",drink_by:e.drink_by||"",drink_window:e.drink_window||"",peak_window:e.peak_window||"",notes:e.notes||"",alcohol:e.alcohol||"",serving_temp:Li(e.serving_temp,this.hass)}}_drinkFromYear(e){const t=(e.drink_window||"").match(/\b(?:19|20)\d{2}\b/);return t?t[0]:""}_refreshUntouchedFields(e,t){const i=this._editDataFor(e),n=this._editDataFor(t),a=this._editData.drink_by===i.drink_by&&this._editData.drink_window===i.drink_window,s={...this._editData};for(const e of Object.keys(n))"drink_by"===e||"drink_window"===e?a&&(s[e]=n[e]):s[e]===i[e]&&(s[e]=n[e]);a&&(this._editDrinkFrom=this._drinkFromYear(t)),this._editData=s}_cancelEditingFields(){this._editingFields=!1,this._editData={},this._editDrinkFrom=""}_updateEditField(e,t){this._editData={...this._editData,[e]:t}}_updateDrinkWindowPart(e,t){"from"===e&&(this._editDrinkFrom=t);const i=("from"===e?t:this._editDrinkFrom).trim(),n=("by"===e?t:this._editData.drink_by||"").trim();this._editData={...this._editData,..."by"===e?{drink_by:t}:{},drink_window:i&&n?`${i}-${n}`:i||n||""}}_applyIfStillShowing(e,t){return!(!this.wine||this.wine.id!==e)&&(this.wine={...this.wine,...t},!0)}async _saveFields(){const e=this.wine?.id??"";if(this.wine&&this.hass){this._saving=!0,this._saveError="";try{const t={...this._editData};if(""===t.vintage||null===t.vintage?t.vintage=null:t.vintage=parseInt(t.vintage)||null,""===t.price||null===t.price||t.gift?t.price=null:t.price=parseFloat(t.price)||null,"cellar"!==this.mode&&delete t.gift,""===t.retail_price||null===t.retail_price?t.retail_price=null:t.retail_price=parseFloat(t.retail_price)||null,t.serving_temp===Li(this.wine.serving_temp,this.hass)&&(t.serving_temp=this.wine.serving_temp||""),"buylist"===this.mode){if(await this.hass.callWS({type:"wine_cellar/update_buy_list_item",item_id:this.wine.id,updates:t}),!this._applyIfStillShowing(e,t))return;this._editingFields=!1,this._editData={},this.dispatchEvent(new CustomEvent("buy-list-updated",{bubbles:!0,composed:!0}))}else{let i=!1;if("notes"in t&&t.notes!==(this.wine.notes||"")){const e=this.wines.filter(e=>e.id!==this.wine.id&&e.name===this.wine.name&&e.winery===this.wine.winery&&e.vintage===this.wine.vintage);e.length>0&&(i=window.confirm(this._t("ui.wineDetail.applyNoteConfirm",{count:e.length,plural:e.length>1?"s":"",name:this.wine.name})))}const n=await this.hass.callWS({type:"wine_cellar/update_wine",wine_id:this.wine.id,updates:t,propagate_notes:i});if(!this._applyIfStillShowing(e,n?.wine||t))return;this._editingFields=!1,this._editData={},this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}}catch(e){console.error("Failed to save wine fields",e),"size_not_accepted"===e?.code&&(this._saveError=this._t("ui.bottleSizes.noPlace"))}this._saving=!1}}_onRemove(){this.wine&&("buylist"===this.mode?(this.dispatchEvent(new CustomEvent("remove-buy-list-item",{detail:{item_id:this.wine.id},bubbles:!0,composed:!0})),this._close()):(this._deleteArmed=!1,this._showRemoveConfirm=!0))}_onDrink(){this.wine&&(this._drinkRating=this.wine.user_rating??0,this._drinkNotes="",this._drinkBuyAgain=!1,this._showDrinkDialog=!0)}_confirmDrink(){this.wine&&(this.dispatchEvent(new CustomEvent("remove-wine",{detail:{wine_id:this.wine.id,reason:"drank",name:this.wine.name,personal_rating:this._drinkRating||null,drink_notes:this._drinkNotes.trim(),buy_again:this._drinkBuyAgain},bubbles:!0,composed:!0})),this._showDrinkDialog=!1,this._close())}_confirmRemove(e){this.wine&&(this.dispatchEvent(new CustomEvent("remove-wine",{detail:{wine_id:this.wine.id,reason:e},bubbles:!0,composed:!0})),this._showRemoveConfirm=!1,this._close())}_confirmDelete(){this.wine&&(this._deleteArmed?(this.dispatchEvent(new CustomEvent("remove-wine",{detail:{wine_id:this.wine.id,reason:"other",archive:!1,name:this.wine.name},bubbles:!0,composed:!0})),this._showRemoveConfirm=!1,this._close()):this._deleteArmed=!0)}_onLocate(){this.wine&&(this.dispatchEvent(new CustomEvent("locate-wine",{detail:{wine:this.wine},bubbles:!0,composed:!0})),this._close())}_onMove(){this.wine&&(this.dispatchEvent(new CustomEvent("move-wine",{detail:{wine:this.wine},bubbles:!0,composed:!0})),this._close())}_onCopy(){this.wine&&(this.dispatchEvent(new CustomEvent("copy-wine",{detail:{wine:this.wine},bubbles:!0,composed:!0})),this._close())}async _moveToUnassigned(){const e=this.wine?.id??"";if(this.wine&&this.hass)try{await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:this.wine.id,cabinet_id:""});const t={cabinet_id:"",row:null,col:null,zone:"",depth:0};if(!this._applyIfStillShowing(e,t))return;this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0})),this._close()}catch(e){console.error("Failed to move wine to Unassigned",e)}}_isInPeakWindow(e){if(!e.peak_window)return!1;const t=(new Date).getFullYear(),i=e.peak_window.split("-").map(e=>parseInt(e,10));return 1===i.length?t===i[0]:2===i.length&&(t>=i[0]&&t<=i[1])}_renderChamberingBanner(e){const t=this.cabinets.find(t=>t.id===e.cabinet_id),i=Wi(e,t,this.hass,this.chamberingRoomSensor,this.chamberingTimeConstantMinutes,this.chamberingEquilibrationHours);return i?O`
      <div class="drink-by-banner chambering-${i.status}">
        ${"ready"===i.status?this._t("ui.wineDetail.chamberingReady"):"chill"===i.status?this._t("ui.wineDetail.chamberingChill"):this._t("ui.wineDetail.chamberingWarmUp",{duration:Vi(i.minutes||0)})}
      </div>
    `:U}_onRatingChange(e){this._userRating=e.detail.value}_onTastingChange(e,t){const i=t.target.value;this._tastingNotes={...this._tastingNotes,[e]:i}}async _saveRating(){const e=this.wine?.id??"";if(this.wine&&this.hass){this._saving=!0;try{const t={user_rating:this._userRating||null,tasting_notes:this._hasTastingNotes()?this._tastingNotes:null};if("buylist"===this.mode?await this.hass.callWS({type:"wine_cellar/update_buy_list_item",item_id:this.wine.id,updates:t}):await this.hass.callWS({type:"wine_cellar/update_wine",wine_id:this.wine.id,updates:t}),!this._applyIfStillShowing(e,t))return;this._editing=!1,this.dispatchEvent(new CustomEvent("buylist"===this.mode?"buy-list-updated":"wine-updated",{bubbles:!0,composed:!0}))}catch(e){console.error("Failed to save rating/notes",e)}this._saving=!1}}async _refreshFromVivino(){const e=this.wine?.id??"";if(this.wine&&this.hass){this._refreshing=!0,this._vivinoUndo=null;try{const t=await this.hass.callWS({type:"wine_cellar/refresh_wine",wine_id:this.wine.id});if(t.no_vivino_match)return this._refreshing=!1,t.ai_available?void(this.aiFallbackAlways?await this._analyzeWithAI():this._aiFallbackReason="no_match"):void alert(t.error);if(t.error)alert(t.error);else if(t.wine){if(!this._applyIfStillShowing(e,t.wine))return;this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0})),t.previous&&Object.keys(t.previous).length&&(this._vivinoUndo={wineId:e,previous:t.previous}),t.vivino_image_url&&(this._pendingVivinoImage=t.vivino_image_url,this._keepPhotoForWine=!1),t.price_needs_ai&&(this._aiFallbackReason="no_price")}}catch(e){console.error("Vivino refresh failed",e)}this._refreshing=!1}}_openVivinoLink(){this._aiFallbackReason=null,this._linkUrl="",this._linkError="",this._linkOpen=!0}async _submitVivinoLink(){const e=this.wine?.id??"";if(this.wine&&this.hass&&this._linkUrl.trim()){this._linking=!0,this._linkError="";try{const t=await this.hass.callWS({type:"wine_cellar/refresh_wine",wine_id:this.wine.id,vivino_url:this._linkUrl.trim()});"invalid_url"===t.link_error?this._linkError=this._t("ui.wineDetail.linkInvalid"):"not_found"===t.link_error?this._linkError=this._t("ui.wineDetail.linkNotFound"):t.error||!t.wine?this._linkError=this._t("ui.wineDetail.linkFailed"):(this._linkOpen=!1,this._vivinoUndo=null,this._applyIfStillShowing(e,t.wine)&&(this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0})),t.vivino_image_url&&(this._pendingVivinoImage=t.vivino_image_url)))}catch(e){console.error("Vivino link failed",e),this._linkError=this._t("ui.wineDetail.linkFailed")}this._linking=!1}}async _rejectVivinoMatch(){const e=this._vivinoUndo,t=this.wine?.id??"";if(this.wine&&this.hass){this._pendingVivinoImage=null,this._photoBusy=!0;try{const i=await this.hass.callWS({type:"wine_cellar/revert_vivino_match",wine_id:t,previous:e&&e.wineId===t?e.previous:{}});this._vivinoUndo=null,i.wine&&this._applyIfStillShowing(t,i.wine)&&this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}catch(e){console.error("Vivino revert failed",e),alert(this._t("ui.wineDetail.wrongWineFailed"))}this._photoBusy=!1}}async _unlinkVivino(){const e=this.wine?.id??"";if(this.wine&&this.hass&&window.confirm(this._t("ui.wineDetail.linkRemoveConfirm"))){this._unlinking=!0;try{const t=await this.hass.callWS({type:"wine_cellar/unlink_vivino",wine_id:e});this._linkOpen=!1,t.wine&&this._applyIfStillShowing(e,t.wine)&&this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}catch(e){console.error("Vivino unlink failed",e),alert(this._t("ui.wineDetail.linkRemoveFailed"))}this._unlinking=!1}}_onLookup(){this.hasGemini?this._showLookupChooser=!0:this._refreshFromVivino()}_pickLookup(e){this._showLookupChooser=!1,"vivino"===e?this._refreshFromVivino():"ai"===e?this._analyzeWithAI():this._resetAiContent()}async _confirmAiFallback(e){this._aiFallbackReason=null,e&&this.dispatchEvent(new CustomEvent("set-ai-fallback-always",{detail:{value:!0},bubbles:!0,composed:!0})),await this._analyzeWithAI()}_dismissAiFallback(){this._aiFallbackReason=null}async _updatePhoto(e,t="image_url"){const i=this.wine?.id??"";if(this.wine&&this.hass){this._photoBusy=!0;try{const n={[t]:e};if("buylist"===this.mode?await this.hass.callWS({type:"wine_cellar/update_buy_list_item",item_id:this.wine.id,updates:n}):await this.hass.callWS({type:"wine_cellar/update_wine",wine_id:this.wine.id,updates:n}),!this._applyIfStillShowing(i,{[t]:e}))return;this.dispatchEvent(new CustomEvent("buylist"===this.mode?"buy-list-updated":"wine-updated",{bubbles:!0,composed:!0}))}catch(e){console.error("Failed to update photo",e)}this._photoBusy=!1}}_onImageSwipeStart(e){this._photoSwipeStartX=e.clientX,this._photoSwiped=!1}_onImageSwipeEnd(e){if(null===this._photoSwipeStartX)return;const t=e.clientX-this._photoSwipeStartX;this._photoSwipeStartX=null;this._photoSwiped=Math.abs(t)>=30,t<=-30?this._photoSide="back":t>=30&&(this._photoSide="front")}_zoomPhoto(){this._photoSwiped||(this._photoZoomed=!0)}_applyVivinoPhoto(){if(!this._pendingVivinoImage)return;const e=this._pendingVivinoImage;this._pendingVivinoImage=null,this._updatePhoto(e)}_dismissVivinoPhoto(){this._pendingVivinoImage=null,this._keepPhotoForWine&&(this._keepPhotoForWine=!1,this._setKeepPhoto(!0))}async _setKeepPhoto(e){const t=this.wine?.id??"";if(this.wine&&this.hass)try{await this.hass.callWS({type:"wine_cellar/update_wine",wine_id:t,updates:{keep_photo:e}}),this._applyIfStillShowing(t,{keep_photo:e}),this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}catch(e){console.error("Photo preference update failed",e)}}_onDeletePhoto(){const e="back"===this._photoSide?"back_image_url":"image_url";this.wine?.[e]&&window.confirm("back"===this._photoSide?this._t("ui.wineDetail.deleteBackPhotoConfirm"):this._t("ui.wineDetail.deletePhotoConfirm"))&&this._updatePhoto("",e)}async _onPhotoReplaced(e){this._showPhotoCamera=!1;const t=await Ue(e.detail.image);t&&this._updatePhoto(t,"back"===this._photoSide?"back_image_url":"image_url")}async _togglePriceLock(e){const t=this.wine?.id??"";if(!this.wine||!this.hass)return;const i=e.target.checked;try{await this.hass.callWS({type:"wine_cellar/update_wine",wine_id:t,updates:{price_locked:i}}),this._applyIfStillShowing(t,{price_locked:i}),this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}catch(t){console.error("Price lock update failed",t),e.target.checked=!i}}async _analyzeWithAI(){const e=this.wine?.id??"";if(this.wine&&this.hass){this._analyzing=!0;try{const t=await this.hass.callWS({type:"wine_cellar/analyze_single_wine",wine_id:this.wine.id});if(t.error)alert(t.error);else if(t.wine){if(!this._applyIfStillShowing(e,t.wine))return;this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}}catch(e){console.error("AI analysis failed",e)}this._analyzing=!1}}async _resetAiContent(){const e=this.wine?.id??"";if(this.wine&&this.hass&&window.confirm(this._t("ui.wineDetail.resetAiContentConfirm"))){this._resettingAiContent=!0;try{const t=await this.hass.callWS({type:"wine_cellar/reset_ai_content",wine_id:this.wine.id});if(t.error)alert(t.error);else if(t.wine){if(!this._applyIfStillShowing(e,t.wine))return;this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}}catch(e){console.error("Reset AI content failed",e)}this._resettingAiContent=!1}}async _onLabelPhotoScanned(e){this._showLabelCamera=!1;const t=this.wine?.id??"";if(this.wine&&this.hass){this._scanningLabel=!0;try{const i=e.detail.image,n=await this.hass.callWS({type:"wine_cellar/recognize_label",image:i});if(n.error)return void alert(n.error);const a=n.result;if(!a)return void alert(this._t("ui.wineDetail.couldNotIdentifyLabel"));const s=await Ue(i),o={};if(s&&(o.image_url=s),a.name&&(o.name=a.name),a.winery&&(o.winery=a.winery),a.vintage&&(o.vintage=a.vintage),a.type&&(o.type=a.type),a.region&&(o.region=a.region),a.country&&(o.country=a.country),a.grape_variety&&(o.grape_variety=a.grape_variety),a.description&&(o.description=a.description),a.estimated_price&&Et(a)===Et(this.wine)&&(o.retail_price=a.estimated_price),await this.hass.callWS({type:"wine_cellar/update_wine",wine_id:this.wine.id,updates:o}),!this._applyIfStillShowing(t,o))return;this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}catch(e){console.error("Label scan failed",e),alert(this._t("ui.wineDetail.labelScanFailed"))}this._scanningLabel=!1}}_splitPairings(e){const t=[];let i=0,n="";for(const a of e)"("===a?i++:")"===a&&i--,","===a&&0===i?(n.trim()&&t.push(n.trim()),n=""):n+=a;return n.trim()&&t.push(n.trim()),t}_formatDate(e){if(!e)return"";const t=new Date(`${e}T00:00:00`);return isNaN(t.getTime())?e:t.toLocaleDateString(this.hass?.language,{day:"2-digit",month:"2-digit",year:"numeric"})}_hasTastingNotes(){const e=this._tastingNotes;return!!(e.aroma||e.taste||e.finish||e.overall)}_renderSourceDates(e,t){return e?t&&t>e?O`${this._t("ui.wineDetail.recheckedNothingNew",{date1:this._formatUpdatedAt(e),date2:this._formatUpdatedAt(t)})}`:O`${this._formatUpdatedAt(e)}`:O`${this._t("ui.wineDetail.nothingFoundChecked",{date:this._formatUpdatedAt(t)})}`}_formatUpdatedAt(e){if(!e)return"";const t=new Date(e);return isNaN(t.getTime())?"":t.toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})}_renderEditForm(){const e=this._editData;return O`
      <div class="edit-form">
        <div class="form-group">
          <label>${this._t("ui.wineDetail.wineNameLabel")}</label>
          <input type="text" .value=${e.name}
            @input=${e=>this._updateEditField("name",e.target.value)} />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${je(e.type,this.hass?.language)}</label>
            <input type="text" .value=${e.winery}
              @input=${e=>this._updateEditField("winery",e.target.value)} />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.vintageLabel")}</label>
            <input type="number" .value=${e.vintage?.toString()||""}
              @input=${e=>this._updateEditField("vintage",e.target.value)} />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${this._t("ui.wineDetail.typeLabel")}</label>
            <select .value=${e.type}
              @change=${e=>this._updateEditField("type",e.target.value)}>
              ${Ne(this.enableWhisky||"whisky"===e.type||"spirit"===e.type,this.enableCider||"cider"===e.type,this.hass?.language).map(([t,i])=>O`<option value=${t} ?selected=${e.type===t}>${i}</option>`)}
            </select>
          </div>
          ${this.bottleSizes.enabled?O`<div class="form-group">
                <label>${this._t("ui.bottleSizes.fieldLabel")}</label>
                <select @change=${e=>this._updateEditField("bottle_size",e.target.value)}>
                  ${Ht(this.bottleSizes,[e.bottle_size,this.wine?.bottle_size]).map(t=>O`<option value=${t.id} ?selected=${t.id===Et(e)}>
                      ${Nt(t,this.bottleSizes,this.hass?.language)}
                    </option>`)}
                </select>
              </div>`:U}
          <div class="form-group">
            ${"cellar"===this.mode?O`<div class="label-row">
                  <label>${this._t("ui.wineDetail.purchasePriceLabel")}</label>
                  <label class="inline-check" title="${this._t("ui.wineDetail.giftTitle")}">
                    <input type="checkbox" .checked=${!!e.gift}
                      @change=${e=>this._updateEditField("gift",e.target.checked)} />
                    ${this._t("ui.wineDetail.giftLabel")}
                  </label>
                </div>`:O`<label>${this._t("ui.wineDetail.purchasePriceLabel")}</label>`}
            <input type="number" step="0.01" .value=${e.gift?"":e.price?.toString()||""} ?disabled=${!!e.gift}
              placeholder=${e.gift?"—":""}
              @input=${e=>this._updateEditField("price",e.target.value)} />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${this._t("ui.wineDetail.currentValueLabel")}</label>
            <input type="number" step="0.01" .value=${e.retail_price?.toString()||""}
              @input=${e=>this._updateEditField("retail_price",e.target.value)} />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.regionLabel")}</label>
            <input type="text" .value=${e.region}
              @input=${e=>this._updateEditField("region",e.target.value)} />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${this._t("ui.wineDetail.countryLabel")}</label>
            <input type="text" .value=${e.country}
              @input=${e=>this._updateEditField("country",e.target.value)} />
          </div>
          <div class="form-group">
            <label>${Me(e.type,!1,this.hass?.language)}</label>
            <input type="text" .value=${e.grape_variety}
              @input=${e=>this._updateEditField("grape_variety",e.target.value)} />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.alcoholLabel")}</label>
            <input type="text" .value=${e.alcohol} placeholder="${this._t("ui.wineDetail.alcoholPlaceholder")}"
              @input=${e=>this._updateEditField("alcohol",e.target.value)} />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.servingTempLabel")}</label>
            <input type="text" .value=${e.serving_temp} placeholder="${this._t(Ai(this.hass)?"ui.wineDetail.servingTempPlaceholderF":"ui.wineDetail.servingTempPlaceholder")}"
              @input=${e=>this._updateEditField("serving_temp",e.target.value)} />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${this._t(e.gift?"ui.wineDetail.receivedDateLabel":"ui.wineDetail.purchaseDateLabel")}</label>
            <input type="date" .value=${e.purchase_date}
              @input=${e=>this._updateEditField("purchase_date",e.target.value)} />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.drinkFromLabel")}</label>
            <input type="text" placeholder="${this._t("ui.wineDetail.drinkFromPlaceholder")}" .value=${this._editDrinkFrom}
              @input=${e=>this._updateDrinkWindowPart("from",e.target.value)} />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.drinkByLabel")}</label>
            <input type="text" placeholder="${this._t("ui.wineDetail.drinkByPlaceholder")}" .value=${e.drink_by}
              @input=${e=>this._updateDrinkWindowPart("by",e.target.value)} />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.peakWindowLabel")}</label>
            <input type="text" placeholder="${this._t("ui.wineDetail.peakWindowPlaceholder")}" .value=${e.peak_window||""}
              @input=${e=>this._updateEditField("peak_window",e.target.value)} />
            <div style="font-size:11px;opacity:0.7;margin-top:2px">${this._t("ui.wineDetail.peakEstimateNote")}</div>
          </div>
        </div>

        <div class="form-group">
          <label>${this._t("ui.wineDetail.notesLabel")}</label>
          <textarea .value=${e.notes}
            @input=${e=>this._updateEditField("notes",e.target.value)}></textarea>
        </div>
      </div>

      ${this._saveError?O`<div role="alert" style="color:#ef5350;font-size:0.85em;margin-top:8px">${this._saveError}</div>`:U}
      <div class="edit-actions">
        <button class="btn btn-outline" @click=${this._cancelEditingFields}>${this._t("ui.common.cancel")}</button>
        <button class="btn btn-primary" ?disabled=${this._saving} @click=${this._saveFields}>
          ${this._saving?this._t("ui.wineDetail.saving"):this._t("ui.wineDetail.save")}
        </button>
      </div>
    `}_awardLabel(e){if(!e)return"";const t=`ui.wineDetail.vivinoProfile.medals.${e.toLowerCase().replace(/œ/g,"oe").replace(/ /g,"_")}`,i=this._t(t);return i===t?e:i}_renderVivinoProfile(e){const t=e.vivino_taste||{},i=[["intensity","light","bold"],["tannin","smooth","tannic"],["sweetness","dry","sweet"],["acidity","soft","acidic"],["fizziness","gentle","fizzy"]].filter(([e])=>"number"==typeof t[e]),n=e.vivino_flavors||[],a=this.showVivinoAwards&&e.vivino_awards||[],s=e.vivino_critics||[];return e.vivino_style||i.length||n.length||a.length||s.length?O`
      <div class="vivino-profile">
        <div class="detail-label" style="margin-bottom: 6px">${this._t("ui.wineDetail.vivinoProfile.title")}</div>
        ${e.vivino_style?O`<div class="vp-style">${e.vivino_style}</div>`:U}
        ${i.map(([e,i,n])=>O`
            <div class="vp-scale">
              <span class="vp-low">${this._t(`ui.wineDetail.vivinoProfile.${i}`)}</span>
              <span class="vp-track"><span class="vp-fill" style="left: ${(Math.min(5,Math.max(1,t[e]))-1)/4*78}%"></span></span>
              <span class="vp-high">${this._t(`ui.wineDetail.vivinoProfile.${n}`)}</span>
            </div>
          `)}
        ${n.length?O`<div class="vp-chips">${n.map(e=>O`<span class="vp-chip">${e}</span>`)}</div>`:U}
        ${a.length?O`<div class="vp-list">${a.map(e=>O`<div>🏅 ${[this._awardLabel(e.medal),this._awardLabel(e.trophy),e.score,e.competition,e.year].filter(Boolean).join(" · ")}</div>`)}</div>`:U}
        ${s.length?O`<div class="vp-list">${s.map(e=>O`<div>✒️ ${e.critic||this._t("ui.wineDetail.vivinoProfile.critic")}: <b>${e.score}</b>${e.score_max?`/${e.score_max}`:""}</div>`)}</div>`:U}
      </div>
    `:U}render(){if(!this.open||!this.wine)return U;const e=this.wine,t=Le[e.type]||Le.red,i=Ee(this.hass?.language)[e.type]||e.type,n="back"===this._photoSide,a=n?e.back_image_url:e.image_url;return O`
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" style="position:relative" @click=${e=>e.stopPropagation()}>
          ${ge(this._close,this._t("ui.common.close"))}
          <div class="dialog-top-bar"></div>
          <div class="wine-header">
            <div class="wine-image-col">
              <div
                class="wine-image-wrap"
                @pointerdown=${this._onImageSwipeStart}
                @pointerup=${this._onImageSwipeEnd}
              >
                ${a?O`<img class="wine-image" src="${a}" alt="${e.name}${n?this._t("ui.wineDetail.backLabelSuffix"):""}"
                      title="${this._t("ui.wineDetail.enlargePhotoTitle")}" @click=${this._zoomPhoto} />`:O`
                      <div class="wine-image-placeholder" style="background: ${t}">
                        🍷
                      </div>
                    `}
                ${n?O`<div class="photo-side-badge">${this._t("ui.wineDetail.backLabelBadge")}</div>`:U}
                <div class="photo-dots">
                  <span
                    class="photo-dot ${"front"===this._photoSide?"active":""}"
                    title="${this._t("ui.wineDetail.frontLabelTitle")}"
                    @click=${()=>this._photoSide="front"}
                  ></span>
                  <span
                    class="photo-dot ${n?"active":""}"
                    title="${this._t("ui.wineDetail.backLabelBadge")}"
                    @click=${()=>this._photoSide="back"}
                  ></span>
                </div>
                ${"winelist"!==this.mode?O`
                      <div class="photo-actions">
                        <button
                          class="photo-action-btn"
                          title="${n?this._t("ui.wineDetail.replaceBackPhotoTitle"):this._t("ui.wineDetail.replacePhotoTitle")}"
                          ?disabled=${this._photoBusy}
                          @click=${()=>this._showPhotoCamera=!0}
                        >📷</button>
                        ${a?O`<button
                              class="photo-action-btn"
                              title="${n?this._t("ui.wineDetail.deleteBackPhotoTitle"):this._t("ui.wineDetail.deletePhotoTitle")}"
                              ?disabled=${this._photoBusy}
                              @click=${this._onDeletePhoto}
                            >🗑️</button>`:U}
                      </div>
                    `:U}
              </div>
              ${"cellar"===this.mode?O`
                    ${this._renderLocation(e)}
                  `:U}
            </div>
            <div class="wine-title">
              <div class="wine-name">${e.name}</div>
              <div class="wine-winery">${e.winery}</div>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                <span class="wine-type-badge" style="background: ${t}">
                  ${i}
                </span>
                ${e.disposition?O`<span class="wine-type-badge" style="background: ${"D"===e.disposition?"#2e7d32":"H"===e.disposition?"#1565c0":"P"===e.disposition?"#c62828":"#666"}">${"D"===e.disposition?this._t("ui.disposition.drinkNow"):"H"===e.disposition?this._t("ui.disposition.hold"):"P"===e.disposition?this._t("ui.disposition.pastPeak"):e.disposition}</span>`:U}
              </div>
              ${e.rating?O`
                    <div class="wine-rating">
                      <span class="rating-star">★</span>
                      ${e.rating.toFixed(1)}
                      <span style="font-size:0.8em;color:var(--wc-text-secondary)">
                        Vivino${e.ratings_count?this._t("ui.wineDetail.ratingsCountSuffix",{count:e.ratings_count.toLocaleString()}):""}
                      </span>
                    </div>
                  `:U}
              ${"winelist"!==this.mode?O`
                    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:2px 6px;margin-top:4px;font-size:0.9em">
                      <span style="font-size:0.8em;color:var(--wc-text-secondary)">${this._t("ui.wineDetail.myRating")}</span>
                      <star-rating
                        .value=${this._userRating}
                        .readonly=${!this._editing}
                        .size=${20}
                        @rating-change=${this._onRatingChange}
                      ></star-rating>
                      ${this._editing||0!==this._userRating?U:O`<span class="no-rating" style="font-size:0.8em">${this._t("ui.common.notRated")}</span>`}
                      <button class="edit-toggle" style="font-size:0.75em;padding:2px 6px" @click=${()=>this._editing=!this._editing}>
                        ${this._editing?this._t("ui.common.cancel"):this._t("ui.common.edit")}
                      </button>
                    </div>
                  `:U}
            </div>
          </div>

          ${this._editingFields||"cellar"!==this.mode&&"buylist"!==this.mode?U:O`
                <div class="actions grouped">
                  <div class="action-cards">
                    <div class="action-card">
                      <button class="btn btn-primary" style="background:#8e24aa"
                        ?disabled=${this._refreshing||this._analyzing} @click=${this._onLookup}
                        title="${this._t("ui.wineDetail.lookupTitle")}">
                        ${this._refreshing||this._analyzing?"...":`🔎 ${this._t("ui.wineDetail.lookupBtn")}`}
                      </button>
                      ${this.hasGemini?O`<button class="btn btn-primary" style="background:#2e7d32"
                            ?disabled=${this._scanningLabel} @click=${()=>this._showLabelCamera=!0}
                            title="${this._t("ui.wineDetail.scanLabelTitle")}">
                            ${this._scanningLabel?"...":`📷 ${this._t("ui.wineDetail.scanLabelBtn")}`}
                          </button>`:U}
                      <button class="btn btn-primary" style="background:#455a64"
                        @click=${this._startEditingFields}>✏️ ${this._t("ui.common.edit")}</button>
                    </div>
                    <div class="action-card">
                      ${"cellar"===this.mode?O`
                            <button class="btn btn-primary" style="background:#546e7a" @click=${this._onCopy}>📋 ${this._t("ui.wineDetail.copyBtn")}</button>
                            <button class="btn btn-primary" style="background:#6d4c41" @click=${this._onMove}>↔ ${this._t("ui.wineDetail.moveBtn")}</button>
                            ${e.cabinet_id?O`<button class="btn btn-primary" style="background:#ef6c00" @click=${this._moveToUnassigned}>📦 ${this._t("ui.wineDetail.unassignBtn")}</button>`:U}
                          `:U}
                      <button class="btn btn-primary" style="background:#c62828"
                        @click=${this._onRemove}>✕ ${this._t("ui.wineDetail.removeBtn")}</button>
                    </div>
                  </div>
                  ${"cellar"===this.mode?O`<div class="action-card">
                        <button class="btn btn-primary drink-btn" style="background:#722F37"
                          @click=${this._onDrink}>🍷 ${this._t("ui.wineDetail.drinkBtn")}</button>
                      </div>`:U}
                </div>
                ${"cellar"===this.mode?O`<div style="text-align:center;font-size:0.78em;margin:-4px 0 8px;display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;align-items:center">
                      ${e.vivino_id?O`<span style="color:var(--wc-text)">${e.vivino_linked?"🔗":"🍇"}
                            ${e.vivino_linked?this._t("ui.wineDetail.linkedLabel"):this._t("ui.wineDetail.matchedLabel")}${this._t("ui.common.colonSep")}<a
                              href="https://www.vivino.com/w/${e.vivino_id}" target="_blank" rel="noopener noreferrer"
                              style="color:#8e24aa;text-decoration:underline"
                              @click=${e=>e.stopPropagation()}
                            >vivino.com/w/${e.vivino_id}</a></span>`:U}
                      <a href="#" style="color:#8e24aa;text-decoration:underline"
                        @click=${e=>{e.preventDefault(),e.stopPropagation(),this._openVivinoLink()}}
                      >${e.vivino_id?this._t("ui.wineDetail.linkVivinoChange"):`🔗 ${this._t("ui.wineDetail.linkVivinoBtn")}`}</a>
                      ${e.vivino_id&&e.vivino_linked?O`<a href="#" style="color:#c62828;text-decoration:underline"
                            @click=${e=>{e.preventDefault(),e.stopPropagation(),this._unlinkVivino()}}
                          >✕ ${this._t("ui.wineDetail.linkRemoveBtn")}</a>`:U}
                      ${e.vivino_id&&!e.vivino_linked||this._vivinoUndo&&this._vivinoUndo.wineId===e.id?O`<a href="#" style="color:#c62828;text-decoration:underline"
                            @click=${e=>{e.preventDefault(),e.stopPropagation(),this._rejectVivinoMatch()}}
                          >✕ ${this._t("ui.wineDetail.wrongWineBtn")}</a>`:U}
                      ${e.keep_photo?O`<a href="#" style="color:#8e24aa;text-decoration:underline"
                            @click=${e=>{e.preventDefault(),e.stopPropagation(),this._setKeepPhoto(!1)}}
                          >📷 ${this._t("ui.wineDetail.offerPhotoAgainBtn")}</a>`:U}
                    </div>`:U}
                ${e.vivino_checked_at||e.ai_checked_at||e.vivino_updated_at||e.ai_updated_at?O`
                      <div style="text-align:center;font-size:0.68em;color:var(--wc-text-secondary);margin-top:-6px;padding-bottom:10px">
                        ${e.vivino_checked_at||e.vivino_updated_at?O`${e.vivino_id?O`<a
                                  href="https://www.vivino.com/w/${e.vivino_id}"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style="color:inherit;text-decoration:underline"
                                  @click=${e=>e.stopPropagation()}
                                >Vivino</a>`:O`Vivino`}${this._t("ui.common.colonSep")}${this._renderSourceDates(e.vivino_updated_at,e.vivino_checked_at)}`:U}
                        ${(e.vivino_checked_at||e.vivino_updated_at)&&(e.ai_checked_at||e.ai_updated_at)?" · ":U}
                        ${e.ai_checked_at||e.ai_updated_at?O`${this._t("ui.wineDetail.aiLabel")}${this._t("ui.common.colonSep")}${this._renderSourceDates(e.ai_updated_at,e.ai_checked_at)}`:U}
                      </div>
                    `:U}
              `}

          ${this._editingFields?this._renderEditForm():O`
                <!-- Drink by banner for disposition wines -->
                ${e.disposition?O`
                      <div class="drink-by-banner ${"D"===e.disposition?"drink":"H"===e.disposition?"hold":"P"===e.disposition?"past":""} ${"D"===e.disposition&&Xe(e)?"peak":""}" title="${e.peak_window?this._t("ui.wineDetail.peakEstimateNote"):""}">
                        ${"D"===e.disposition?e.drink_window?e.peak_window?this._t("ui.wineDetail.drinkNowWithPeak",{window:e.drink_window,peak:e.peak_window}):this._t("ui.wineDetail.drinkNowWithWindow",{window:e.drink_window}):this._t("ui.wineDetail.drinkNowPlain"):"H"===e.disposition?e.drink_window?e.peak_window?this._t("ui.wineDetail.holdWithPeak",{window:e.drink_window,peak:e.peak_window}):this._t("ui.wineDetail.holdWithWindow",{window:e.drink_window}):e.drink_by?this._t("ui.wineDetail.holdUntil",{date:e.drink_by}):this._t("ui.wineDetail.holdPlain"):e.drink_window?e.peak_window?this._t("ui.wineDetail.pastPeakWithPeak",{window:e.drink_window,peak:e.peak_window}):this._t("ui.wineDetail.pastPeakWithWindow",{window:e.drink_window}):this._t("ui.wineDetail.pastPeakPlain")}
                      </div>
                    `:U}

                ${this._renderChamberingBanner(e)}

                <!-- Description -->
                ${e.description?O`<div class="wine-description">${e.description}</div>`:U}

                <!-- Info chips (grape, food, alcohol, serving temp, etc.) -->
                ${e.food_pairings||e.alcohol||e.serving_temp||e.grape_variety?O`
                      <div class="info-chips">
                        ${e.grape_variety?O`<span class="info-chip"><span class="info-chip-icon">🍇</span> ${e.grape_variety}</span>`:U}
                        ${e.alcohol?O`<span class="info-chip"><span class="info-chip-icon">%</span> ${e.alcohol}</span>`:U}
                        ${e.serving_temp?O`<span class="info-chip"><span class="info-chip-icon">🌡️</span> ${Li(e.serving_temp,this.hass)}</span>`:U}
                        ${e.food_pairings?this._splitPairings(e.food_pairings).map(e=>O`<span class="info-chip">${e}</span>`):U}
                      </div>
                    `:U}

                <!-- AI Ratings -->
                ${e.ai_ratings&&Object.keys(e.ai_ratings).length>0?O`
                      <div class="ai-ratings">
                        ${e.ai_ratings.rating_ws?O`<span class="ai-rating-chip">${e.ai_ratings.rating_ws} <span class="source">WS</span></span>`:U}
                        ${e.ai_ratings.rating_rp?O`<span class="ai-rating-chip">${e.ai_ratings.rating_rp} <span class="source">RP</span></span>`:U}
                        ${e.ai_ratings.rating_jd?O`<span class="ai-rating-chip">${e.ai_ratings.rating_jd} <span class="source">JD</span></span>`:U}
                        ${e.ai_ratings.rating_ag?O`<span class="ai-rating-chip">${e.ai_ratings.rating_ag} <span class="source">AG</span></span>`:U}
                      </div>
                    `:U}

                <!-- Drink window (shown when no disposition banner) -->
                ${!e.disposition&&e.drink_window?O`<div class="drink-window">${this._t("ui.wineDetail.drinkWindowPrefix",{window:e.drink_window})}</div>`:U}

                <div class="details-grid">
                  ${e.vintage?O`<div class="detail-item"><span class="detail-label">${this._t("ui.wineDetail.vintageLabel")}</span><span class="detail-value">${e.vintage}</span></div>`:U}
                  ${this.bottleSizes.enabled&&"winelist"!==this.mode?O`<div class="detail-item"><span class="detail-label">${this._t("ui.bottleSizes.fieldLabel")}</span><span class="detail-value">${Nt(jt(this.bottleSizes,e.bottle_size),this.bottleSizes,this.hass?.language)}</span></div>`:U}
                  ${e.region?O`<div class="detail-item"><span class="detail-label">${this._t("ui.wineDetail.regionLabel")}</span><span class="detail-value">${e.region}</span></div>`:U}
                  ${e.country?O`<div class="detail-item"><span class="detail-label">${this._t("ui.wineDetail.countryLabel")}</span><span class="detail-value">${e.country}</span></div>`:U}
                  ${e.price?O`<div class="detail-item"><span class="detail-label">${"winelist"===this.mode?this._t("ui.wineDetail.priceLabel"):this._t("ui.wineDetail.purchasePriceLabel")}</span><span class="detail-value">${gt(e.price,this.currency,this.hass?.language)}</span></div>`:U}
                  ${e.retail_price?O`<div class="detail-item"><span class="detail-label">${this._t("ui.wineDetail.currentValueLabel")}${Ot(this.bottleSizes,e,this.hass?.language)?` · ${Ot(this.bottleSizes,e,this.hass?.language)}`:""}</span><span class="detail-value">${gt(e.retail_price,e.retail_price_currency||this.currency,this.hass?.language)}
                        <label style="display:inline-flex;align-items:center;gap:4px;margin-left:8px;font-size:0.8em;font-weight:normal;cursor:pointer" title="${this._t("ui.wineDetail.priceLockTitle")}">
                          <input type="checkbox" .checked=${!!e.price_locked} @change=${this._togglePriceLock} />
                          🔒 ${this._t("ui.wineDetail.priceLockLabel")}
                        </label></span></div>`:U}
                  ${e.gift&&"cellar"===this.mode&&!e.purchase_date?O`<div class="detail-item"><span class="detail-label">${this._t("ui.wineDetail.giftLabel")}</span><span class="detail-value">✓</span></div>`:U}
                  ${e.purchase_date&&"cellar"===this.mode?O`<div class="detail-item"><span class="detail-label">${e.gift?`${this._t("ui.wineDetail.giftLabel")} · ${this._t("ui.wineDetail.receivedLabel")}`:this._t("ui.wineDetail.purchasedLabel")}</span><span class="detail-value">${this._formatDate(e.purchase_date)}</span></div>`:U}
                  ${e.drink_by&&!e.disposition?O`<div class="detail-item"><span class="detail-label">${this._t("ui.wineDetail.drinkByLabel")}</span><span class="detail-value">${e.drink_by}</span></div>`:U}
                  ${e.barcode&&"cellar"===this.mode?O`<div class="detail-item"><span class="detail-label">${this._t("ui.wineDetail.barcodeLabel")}</span><span class="detail-value">${e.barcode}</span></div>`:U}
                </div>

                ${this._renderVivinoProfile(e)}

                ${e.notes?O`
                      <div class="wine-notes">
                        <div class="detail-label" style="margin-bottom: 4px">${this._t("ui.wineDetail.notesLabel")}</div>
                        <div class="wine-notes-text">${e.notes}</div>
                      </div>
                    `:U}

                ${"winelist"!==this.mode?O`
                <div class="divider"></div>

                <!-- Tasting Notes section -->
                <div class="section">
                  <div class="section-header">
                    <span class="section-title">${this._t("ui.wineDetail.tastingNotesTitle")}</span>
                  </div>
                  ${this._editing?O`
                        <div class="tasting-grid">
                          <div class="tasting-field">
                            <label>${this._t("ui.wineDetail.aromaLabel")}</label>
                            <textarea
                              .value=${this._tastingNotes.aroma}
                              placeholder="${this._t("ui.wineDetail.aromaPlaceholder")}"
                              @input=${e=>this._onTastingChange("aroma",e)}
                            ></textarea>
                          </div>
                          <div class="tasting-field">
                            <label>${this._t("ui.wineDetail.tasteLabel")}</label>
                            <textarea
                              .value=${this._tastingNotes.taste}
                              placeholder="${this._t("ui.wineDetail.tastePlaceholder")}"
                              @input=${e=>this._onTastingChange("taste",e)}
                            ></textarea>
                          </div>
                          <div class="tasting-field">
                            <label>${this._t("ui.wineDetail.finishLabel")}</label>
                            <textarea
                              .value=${this._tastingNotes.finish}
                              placeholder="${this._t("ui.wineDetail.finishPlaceholder")}"
                              @input=${e=>this._onTastingChange("finish",e)}
                            ></textarea>
                          </div>
                          <div class="tasting-field">
                            <label>${this._t("ui.wineDetail.overallLabel")}</label>
                            <textarea
                              .value=${this._tastingNotes.overall}
                              placeholder="${this._t("ui.wineDetail.overallPlaceholder")}"
                              @input=${e=>this._onTastingChange("overall",e)}
                            ></textarea>
                          </div>
                        </div>
                        <div style="margin-top: 12px; text-align: right">
                          <button
                            class="btn btn-primary"
                            ?disabled=${this._saving}
                            @click=${this._saveRating}
                          >
                            ${this._saving?this._t("ui.wineDetail.saving"):this._t("ui.wineDetail.save")}
                          </button>
                        </div>
                      `:this._hasTastingNotes()?O`
                          <div class="tasting-grid">
                            ${this._tastingNotes.aroma?O`<div class="tasting-field"><label>${this._t("ui.wineDetail.aromaLabel")}</label><div class="tasting-value">${this._tastingNotes.aroma}</div></div>`:U}
                            ${this._tastingNotes.taste?O`<div class="tasting-field"><label>${this._t("ui.wineDetail.tasteLabel")}</label><div class="tasting-value">${this._tastingNotes.taste}</div></div>`:U}
                            ${this._tastingNotes.finish?O`<div class="tasting-field"><label>${this._t("ui.wineDetail.finishLabel")}</label><div class="tasting-value">${this._tastingNotes.finish}</div></div>`:U}
                            ${this._tastingNotes.overall?O`<div class="tasting-field full-width"><label>${this._t("ui.wineDetail.overallLabel")}</label><div class="tasting-value">${this._tastingNotes.overall}</div></div>`:U}
                          </div>
                        `:O`<div class="no-rating">${this._t("ui.wineDetail.noTastingNotes")}</div>`}
                </div>
                `:U}

              `}
          ${this._showRemoveConfirm?O`
            <div style="position:absolute;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px">
              <div style="background:var(--wc-bg);border-radius:12px;padding:24px;max-width:320px;width:90%;text-align:center" @click=${e=>e.stopPropagation()}>
                <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${this._t("ui.wineDetail.removeWineTitle")}</h3>
                <p style="margin:0 0 16px;font-size:0.85em;color:var(--wc-text-secondary)">${this._t("ui.wineDetail.removeWineQuestion")}</p>
                <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
                  ${Ae(this.hass?.language).filter(e=>"drank"!==e.id||"cellar"!==this.mode).map(e=>O`
                    <button
                      style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em;transition:all 0.15s"
                      @click=${()=>this._confirmRemove(e.id)}
                    >${e.label}</button>
                  `)}
                </div>
                <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--wc-border)">
                  <button
                    style="padding:8px 16px;border-radius:20px;border:1px solid #c62828;background:${this._deleteArmed?"#c62828":"transparent"};color:${this._deleteArmed?"#fff":"#c62828"};cursor:pointer;font-size:0.85em"
                    @click=${this._confirmDelete}
                  >🗑 ${this._deleteArmed?this._t("ui.wineDetail.deleteConfirmBtn"):this._t("ui.wineDetail.deleteBtn")}</button>
                  <p style="margin:6px 0 0;font-size:0.75em;color:var(--wc-text-secondary)">${this._t("ui.wineDetail.deleteHint")}</p>
                </div>
                <button
                  style="margin-top:12px;padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.8em"
                  @click=${()=>this._showRemoveConfirm=!1}
                >${this._t("ui.common.cancel")}</button>
              </div>
            </div>
          `:U}
          ${this._showDrinkDialog?O`
            <div style="position:absolute;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px">
              <div style="background:var(--wc-bg);border-radius:12px;padding:24px;max-width:340px;width:90%;text-align:center" @click=${e=>e.stopPropagation()}>
                <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${this._t("ui.wineDetail.drinkTitle")}</h3>
                <p style="margin:0 0 12px;font-size:0.85em;color:var(--wc-text-secondary)">${this._t("ui.wineDetail.drinkIntro")}</p>
                <div style="margin-bottom:10px">
                  <star-rating
                    .value=${this._drinkRating}
                    @rating-change=${e=>this._drinkRating=e.detail.value}
                  ></star-rating>
                </div>
                <textarea
                  rows="3"
                  style="width:100%;box-sizing:border-box;padding:8px;border-radius:8px;border:1px solid var(--wc-border);background:var(--wc-field-bg);color:var(--wc-text);font:inherit;font-size:0.85em;resize:vertical"
                  placeholder="${this._t("ui.wineDetail.drinkNotesPlaceholder")}"
                  .value=${this._drinkNotes}
                  @input=${e=>this._drinkNotes=e.target.value}
                ></textarea>
                <label style="display:flex;align-items:center;gap:8px;margin:10px 0 16px;font-size:0.9em;color:var(--wc-text);cursor:pointer;text-align:left">
                  <input type="checkbox" .checked=${this._drinkBuyAgain}
                    @change=${e=>this._drinkBuyAgain=e.target.checked} />
                  <span>🛒 ${this._t("ui.wineDetail.buyAgainLabel")}
                    <small style="display:block;color:var(--wc-text-secondary)">${this._t("ui.wineDetail.buyAgainHint")}</small></span>
                </label>
                <div style="display:flex;gap:8px;justify-content:center">
                  <button class="btn btn-primary" style="background:#722F37" @click=${this._confirmDrink}>🍷 ${this._t("ui.wineDetail.drinkConfirmBtn")}</button>
                  <button
                    style="padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.8em"
                    @click=${()=>this._showDrinkDialog=!1}
                  >${this._t("ui.common.cancel")}</button>
                </div>
              </div>
            </div>
          `:U}
          ${this._pendingVivinoImage?O`
            <div style="position:absolute;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px">
              <div style="background:var(--wc-bg);border-radius:12px;padding:24px;max-width:320px;width:90%;text-align:center" @click=${e=>e.stopPropagation()}>
                <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${this._t("ui.wineDetail.vivinoPhotoAvailableTitle")}</h3>
                <p style="margin:0 0 12px;font-size:0.85em;color:var(--wc-text-secondary)">${this._t("ui.wineDetail.vivinoPhotoAvailableBody")}</p>
                <div style="display:flex;gap:12px;justify-content:center;margin-bottom:16px">
                  <div style="text-align:center">
                    <img src="${e.image_url}" style="width:70px;height:100px;object-fit:cover;border-radius:6px;box-shadow:0 2px 8px rgba(0,0,0,0.2)" />
                    <div style="font-size:0.7em;color:var(--wc-text-secondary);margin-top:4px">${this._t("ui.wineDetail.currentPhotoLabel")}</div>
                  </div>
                  <div style="text-align:center">
                    <img src="${this._pendingVivinoImage}" style="width:70px;height:100px;object-fit:cover;border-radius:6px;box-shadow:0 2px 8px rgba(0,0,0,0.2)" />
                    <div style="font-size:0.7em;color:var(--wc-text-secondary);margin-top:4px">Vivino</div>
                  </div>
                </div>
                <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
                  <button
                    style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em"
                    @click=${this._dismissVivinoPhoto}
                  >${this._t("ui.wineDetail.keepMyPhotoBtn")}</button>
                  <button class="btn btn-primary" style="background:#8e24aa" @click=${this._applyVivinoPhoto}>${this._t("ui.wineDetail.useVivinoPhotoBtn")}</button>
                </div>
                <label style="display:flex;align-items:center;justify-content:center;gap:6px;margin-top:12px;font-size:0.78em;color:var(--wc-text-secondary);cursor:pointer">
                  <input type="checkbox" .checked=${this._keepPhotoForWine}
                    @change=${e=>this._keepPhotoForWine=e.target.checked} />
                  ${this._t("ui.wineDetail.keepPhotoForWine")}
                </label>
                ${this._vivinoUndo&&this._vivinoUndo.wineId===e.id?O`<button
                      style="margin-top:12px;padding:6px 14px;border-radius:16px;border:1px solid #c62828;background:transparent;color:#c62828;cursor:pointer;font-size:0.8em"
                      ?disabled=${this._photoBusy}
                      @click=${this._rejectVivinoMatch}
                    >✕ ${this._t("ui.wineDetail.wrongWineBtn")}</button>`:U}
              </div>
            </div>
          `:U}
          ${this._showPhotoCamera?O`
            <div
              style="position:absolute;inset:0;background:rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px;padding:16px"
              @click=${()=>this._showPhotoCamera=!1}
            >
              <div style="width:100%" @click=${e=>e.stopPropagation()}>
                <label-camera .hass=${this.hass} .active=${this._showPhotoCamera} @photo-captured=${this._onPhotoReplaced}></label-camera>
                <div style="text-align:center;margin-top:12px">
                  <button
                    style="padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.85em"
                    @click=${()=>this._showPhotoCamera=!1}
                  >${this._t("ui.common.cancel")}</button>
                </div>
              </div>
            </div>
          `:U}
          ${this._showLabelCamera?O`
            <div
              style="position:absolute;inset:0;background:rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px;padding:16px"
              @click=${()=>this._showLabelCamera=!1}
            >
              <div style="width:100%" @click=${e=>e.stopPropagation()}>
                <label-camera .hass=${this.hass} .active=${this._showLabelCamera} @photo-captured=${this._onLabelPhotoScanned}></label-camera>
                <div style="text-align:center;margin-top:12px">
                  <button
                    style="padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.85em"
                    @click=${()=>this._showLabelCamera=!1}
                  >${this._t("ui.common.cancel")}</button>
                </div>
              </div>
            </div>
          `:U}
          ${this._linkOpen?O`
            <div style="position:absolute;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px">
              <div style="background:var(--wc-bg);border-radius:12px;padding:24px;max-width:340px;width:90%" @click=${e=>e.stopPropagation()}>
                <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${this._t("ui.wineDetail.linkTitle")}</h3>
                <p style="margin:0 0 12px;font-size:0.85em;color:var(--wc-text-secondary)">${this._t("ui.wineDetail.linkBody")}</p>
                ${e.vivino_id?O`<p style="margin:0 0 12px;font-size:0.82em;color:var(--wc-text)">${this._t("ui.wineDetail.linkCurrent")}${this._t("ui.common.colonSep")}<a
                      href="https://www.vivino.com/w/${e.vivino_id}" target="_blank" rel="noopener noreferrer"
                      style="color:#8e24aa;text-decoration:underline"
                    >vivino.com/w/${e.vivino_id}</a> (${e.vivino_linked?this._t("ui.wineDetail.linkCurrentManual"):this._t("ui.wineDetail.linkCurrentAuto")})</p>`:U}
                <input
                  type="url"
                  style="width:100%;box-sizing:border-box;padding:8px;border:1px solid var(--wc-border);border-radius:8px;background:transparent;color:var(--wc-text);font-size:0.9em"
                  placeholder=${this._t("ui.wineDetail.linkPlaceholder")}
                  .value=${this._linkUrl}
                  @input=${e=>{this._linkUrl=e.target.value,this._linkError=""}}
                  @keydown=${e=>{"Enter"===e.key&&this._submitVivinoLink()}}
                />
                ${this._linkError?O`<div style="margin-top:8px;font-size:0.8em;color:#c62828">${this._linkError}</div>`:U}
                <div style="display:flex;justify-content:flex-end;align-items:center;gap:8px;margin-top:16px;flex-wrap:wrap">
                  ${e.vivino_id&&e.vivino_linked?O`<button
                        style="margin-right:auto;padding:6px 12px;border-radius:16px;border:1px solid #c62828;background:transparent;color:#c62828;cursor:pointer;font-size:0.8em"
                        ?disabled=${this._unlinking}
                        @click=${()=>this._unlinkVivino()}
                      >✕ ${this._t("ui.wineDetail.linkRemoveBtn")}</button>`:U}
                  <button
                    style="padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.85em"
                    @click=${()=>this._linkOpen=!1}
                  >${this._t("ui.common.cancel")}</button>
                  <button class="btn btn-primary" style="background:#7b1fa2"
                    ?disabled=${this._linking||!this._linkUrl.trim()}
                    @click=${()=>this._submitVivinoLink()}
                  >${this._linking?"...":this._t("ui.wineDetail.linkSubmit")}</button>
                </div>
              </div>
            </div>
          `:U}
          ${this._showLookupChooser?O`
            <div style="position:absolute;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px"
              @click=${()=>this._showLookupChooser=!1}>
              <div style="background:var(--wc-bg);border-radius:12px;padding:20px;max-width:320px;width:90%" @click=${e=>e.stopPropagation()}>
                <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${this._t("ui.wineDetail.lookupChooserTitle")}</h3>
                <p style="margin:0 0 12px;font-size:0.85em;color:var(--wc-text-secondary)">${this._t("ui.wineDetail.lookupChooserIntro")}</p>
                <div class="lookup-options">
                  <button class="lookup-option" style="background:#8e24aa" @click=${()=>this._pickLookup("vivino")}>
                    <span>🍇 Vivino</span>
                    <small>${this._t("ui.wineDetail.lookupVivinoDesc")}</small>
                  </button>
                  <button class="lookup-option" style="background:#1565c0" @click=${()=>this._pickLookup("ai")}>
                    <span>🤖 ${this._t("ui.wineDetail.aiScanBtn")}</span>
                    <small>${this._t("ui.wineDetail.lookupAiDesc")}</small>
                  </button>
                  <button class="lookup-option" style="background:#78909c"
                    ?disabled=${this._resettingAiContent} @click=${()=>this._pickLookup("reset")}>
                    <span>♻️ ${this._t("ui.wineDetail.resetAiContentBtn")}</span>
                    <small>${this._t("ui.wineDetail.resetAiContentTitle")}</small>
                  </button>
                </div>
                <div style="text-align:center">
                  <button
                    style="padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.8em"
                    @click=${()=>this._showLookupChooser=!1}
                  >${this._t("ui.common.cancel")}</button>
                </div>
              </div>
            </div>
          `:U}
          ${this._aiFallbackReason?O`
            <div style="position:absolute;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:10;border-radius:16px">
              <div style="background:var(--wc-bg);border-radius:12px;padding:24px;max-width:320px;width:90%;text-align:center" @click=${e=>e.stopPropagation()}>
                <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${"no_match"===this._aiFallbackReason?this._t("ui.wineDetail.noVivinoMatchTitle"):this._t("ui.wineDetail.noPriceFoundTitle")}</h3>
                <p style="margin:0 0 16px;font-size:0.85em;color:var(--wc-text-secondary)">${"no_match"===this._aiFallbackReason?this._t("ui.wineDetail.vivinoNoMatchBody"):this._t("ui.wineDetail.vivinoNoPriceBody")}</p>
                <div style="display:flex;flex-direction:column;gap:8px">
                  ${"no_match"===this._aiFallbackReason?O`<button class="btn btn-primary" style="background:#7b1fa2" @click=${()=>this._openVivinoLink()}>🔗 ${this._t("ui.wineDetail.linkVivinoBtn")}</button>`:U}
                  <button class="btn btn-primary" style="background:#1565c0" @click=${()=>this._confirmAiFallback(!1)}>${this._t("ui.wineDetail.useAiOnceBtn")}</button>
                  <button
                    style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em"
                    @click=${()=>this._confirmAiFallback(!0)}
                  >${this._t("ui.wineDetail.alwaysUseAiBtn")}</button>
                  <button
                    style="margin-top:4px;padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.8em"
                    @click=${this._dismissAiFallback}
                  >${this._t("ui.common.cancel")}</button>
                </div>
              </div>
            </div>
          `:U}
        </div>
        ${this._photoZoomed&&a?O`<div class="photo-zoom" @click=${e=>{e.stopPropagation(),this._photoZoomed=!1}}>
              <img src="${a}" alt="${e.name}${n?this._t("ui.wineDetail.backLabelSuffix"):""}" />
              <button class="dialog-close" title="${this._t("ui.common.close")}" aria-label="${this._t("ui.common.close")}">✕</button>
            </div>`:U}
      </div>
    `}};function Hi(){const e=new Date,t=e=>String(e).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}Oi.styles=[ve,o`
      .dialog-top-bar {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 4px;
        /* Right padding leaves the corner to the shared ✕ (dialogClose),
           which lines up with this bar: 12px down, 36px tall. */
        min-height: 36px;
        padding: 12px 56px 0 12px;
      }

      .wine-header {
        display: flex;
        gap: 16px;
        padding: 4px 20px 20px;
      }

      .wine-image {
        width: 135px;
        height: 195px;
        border-radius: 8px;
        object-fit: cover;
        background: #f0f0f0;
        flex-shrink: 0;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      }

      img.wine-image {
        cursor: zoom-in;
      }

      .photo-zoom {
        position: fixed;
        inset: 0;
        z-index: 20;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        box-sizing: border-box;
        background: rgba(0, 0, 0, 0.88);
        cursor: zoom-out;
      }

      /* Stored photos are at most 640px and Vivino's about 500px tall:
         fill a phone, but don't blow them up to a whole desktop screen. */
      .photo-zoom img {
        height: min(100%, 800px);
        max-width: 100%;
        object-fit: contain;
      }

      .photo-zoom .dialog-close {
        position: absolute;
        top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
        right: 0;
      }

      .wine-image-wrap {
        position: relative;
        flex-shrink: 0;
        touch-action: pan-y;
      }

      .photo-dots {
        position: absolute;
        top: 6px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 4px;
      }

      .photo-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        border: 1px solid rgba(0, 0, 0, 0.25);
        cursor: pointer;
      }

      .photo-dot.active {
        background: #fff;
      }

      .photo-side-badge {
        position: absolute;
        bottom: 6px;
        left: 6px;
        background: rgba(0, 0, 0, 0.6);
        color: #fff;
        font-size: 0.6em;
        padding: 2px 6px;
        border-radius: 10px;
        pointer-events: none;
      }

      .photo-actions {
        position: absolute;
        bottom: 6px;
        right: 6px;
        display: flex;
        gap: 6px;
      }

      .photo-action-btn {
        border: 1px solid rgba(0, 0, 0, 0.15);
        border-radius: 50%;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.95);
        color: #333;
        cursor: pointer;
        font-size: 1em;
        line-height: 1;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
        transition: background 0.15s, transform 0.15s;
      }

      .photo-action-btn:hover {
        background: #fff;
        transform: scale(1.06);
      }

      .photo-action-btn:disabled {
        opacity: 0.5;
        cursor: default;
        transform: none;
      }

      .wine-image-placeholder {
        width: 135px;
        height: 195px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2em;
        flex-shrink: 0;
        color: #fff;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
      }

      .wine-image-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }

      .wine-location {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
        width: 100%;
        box-sizing: border-box;
        padding: 5px 6px;
        border-radius: 8px;
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
        line-height: 1.25;
        text-align: center;
        color: var(--wc-text-secondary, #888);
        cursor: pointer;
        overflow-wrap: anywhere;
      }

      .wine-location-rack {
        font-size: 0.95em;
        font-weight: 600;
        color: var(--primary-text-color);
      }

      .wine-location-detail {
        font-size: 0.8em;
      }

      .wine-location:hover .wine-location-rack {
        color: var(--wc-primary-text);
        text-decoration: underline;
      }

      .wine-title {
        min-width: 0;
        flex: 1;
        min-width: 0;
      }

      .wine-name {
        font-size: 1.2em;
        font-weight: 600;
        color: var(--wc-text);
        margin-bottom: 4px;
      }

      .wine-winery {
        font-size: 0.9em;
        color: var(--wc-text-secondary);
        margin-bottom: 8px;
      }

      .wine-type-badge {
        display: inline-block;
        padding: 2px 10px;
        border-radius: 12px;
        font-size: 0.75em;
        font-weight: 600;
        color: #fff;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .wine-rating {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-top: 8px;
        font-size: 0.9em;
      }

      .rating-star {
        color: #f5a623;
      }

      .drink-by-banner {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 20px;
        font-size: 0.9em;
        font-weight: 500;
      }

      .drink-by-banner.drink {
        background: rgba(46, 125, 50, 0.12);
        color: #2e7d32;
      }

      .drink-by-banner.drink.peak {
        background: rgba(27, 94, 32, 0.2);
        color: #1b5e20;
        font-weight: 600;
      }

      .drink-by-banner.hold {
        background: rgba(21, 101, 192, 0.12);
        color: #1565c0;
      }

      .drink-by-banner.past {
        background: rgba(198, 40, 40, 0.12);
        color: #c62828;
      }

      .drink-by-banner.chambering-ready {
        background: rgba(46, 125, 50, 0.12);
        color: #2e7d32;
      }

      .drink-by-banner.chambering-warm_up {
        background: rgba(230, 81, 0, 0.12);
        color: #e65100;
      }

      .drink-by-banner.chambering-chill {
        background: rgba(2, 119, 189, 0.12);
        color: #0277bd;
      }

      .wine-description {
        padding: 0 20px 12px;
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        line-height: 1.4;
        font-style: italic;
      }

      .info-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding: 0 20px 12px;
      }

      .info-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: 16px;
        font-size: 0.75em;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid var(--wc-border);
        color: var(--wc-text-secondary);
      }

      .info-chip-icon {
        font-size: 1.1em;
      }

      .details-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        padding: 0 20px 16px;
      }

      .detail-item {
        display: flex;
        flex-direction: column;
      }

      .detail-label {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 2px;
      }

      .detail-value {
        font-size: 0.95em;
        color: var(--wc-text);
        font-weight: 500;
      }

      .wine-notes {
        padding: 0 20px 16px;
      }

      .wine-notes-text {
        font-size: 0.9em;
        color: var(--wc-text-secondary);
        font-style: italic;
        background: rgba(128, 128, 128, 0.08);
        padding: 10px;
        border-radius: 8px;
      }

      /* Rating & Tasting Notes section */
      .section {
        padding: 0 20px 16px;
      }

      .section-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
      }

      .section-title {
        font-size: 0.85em;
        font-weight: 600;
        color: var(--wc-text);
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .edit-toggle {
        background: none;
        border: none;
        color: var(--wc-primary-text);
        cursor: pointer;
        font-size: 0.85em;
        font-weight: 500;
        padding: 4px 8px;
        border-radius: 6px;
        transition: background 0.2s;
      }

      .edit-toggle:hover {
        background: rgba(109, 76, 65, 0.1);
      }

      .rating-row {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 6px;
      }

      .rating-label {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        min-width: 70px;
      }

      .no-rating {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        font-style: italic;
      }

      .tasting-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }

      .tasting-field {
        display: flex;
        flex-direction: column;
      }

      .tasting-field.full-width {
        grid-column: 1 / -1;
      }

      .tasting-field label {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 4px;
      }

      .tasting-field textarea {
        font-family: inherit;
        font-size: 0.85em;
        padding: 8px;
        border: 1px solid var(--wc-border, #e0e0e0);
        border-radius: 8px;
        resize: vertical;
        min-height: 50px;
        background: var(--wc-field-bg);
        color: var(--wc-text);
      }

      .tasting-field textarea:focus {
        outline: none;
        border-color: var(--wc-primary-text);
      }

      .tasting-value {
        font-size: 0.85em;
        color: var(--wc-text);
        background: rgba(128, 128, 128, 0.08);
        padding: 8px;
        border-radius: 8px;
        min-height: 20px;
      }

      .ai-ratings {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 0 20px 12px;
      }

      .ai-rating-chip {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: 16px;
        font-size: 0.75em;
        background: rgba(245, 166, 35, 0.12);
        border: 1px solid rgba(245, 166, 35, 0.3);
        color: #f5a623;
        font-weight: 600;
      }

      .ai-rating-chip .source {
        font-weight: 400;
        opacity: 0.8;
      }

      .drink-window {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        padding: 0 20px 8px;
      }

      .divider {
        height: 1px;
        background: var(--wc-border, #e0e0e0);
        margin: 0 20px 16px;
      }

      .actions {
        display: flex;
        gap: 6px;
        padding: 0 16px 16px;
        justify-content: center;
        flex-wrap: wrap;
      }

      .actions .btn {
        font-size: 0.8em;
        padding: 6px 10px;
        white-space: nowrap;
      }

      /* Bottle actions: two cards — look-up (Vivino/AI, label photo, edit)
         and manage (copy/move/unassign/remove) — then a big Drink button in
         its own card below them, so the everyday action isn't lost among
         the rest. */
      .actions.grouped {
        flex-direction: column;
        align-items: stretch;
        gap: 10px;
      }

      .action-cards {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }

      .action-card {
        flex: 1 1 auto;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 6px;
        padding: 8px;
        border: 1px solid var(--wc-border);
        border-radius: 12px;
        background: var(--wc-hover);
      }

      /* Same size as the other action buttons, a little wider so it still
         reads as the main action. */
      .actions .btn.drink-btn {
        justify-content: center;
        font-weight: 600;
        padding-left: 24px;
        padding-right: 24px;
      }

      .lookup-options {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 12px;
      }

      .lookup-option {
        display: flex;
        flex-direction: column;
        gap: 2px;
        border: none;
        border-radius: 10px;
        padding: 10px 14px;
        color: #fff;
        cursor: pointer;
        text-align: left;
        font-size: 0.9em;
        font-weight: 500;
      }

      .lookup-option small {
        font-size: 0.8em;
        font-weight: 400;
        opacity: 0.85;
      }

      .lookup-option:disabled {
        opacity: 0.6;
        cursor: default;
      }

      /* Edit form styles */
      .edit-form {
        padding: 0 20px 16px;
      }

      .edit-form .form-group {
        margin-bottom: 12px;
      }

      .edit-form .form-group label {
        display: block;
        font-size: 0.75em;
        font-weight: 500;
        color: var(--wc-text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 4px;
      }

      .edit-form .form-group input,
      .edit-form .form-group select,
      .edit-form .form-group textarea {
        width: 100%;
        padding: 8px 12px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        font-size: 0.9em;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        box-sizing: border-box;
        font-family: inherit;
      }

      .edit-form .form-group textarea {
        min-height: 60px;
        resize: vertical;
      }

      .edit-form .form-group input:focus,
      .edit-form .form-group select:focus,
      .edit-form .form-group textarea:focus {
        outline: none;
        border-color: var(--wc-primary);
      }

      .edit-form .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }

      .edit-actions {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
        padding: 12px 20px 20px;
        border-top: 1px solid var(--wc-border);
      }

      @media (max-width: 599px) {
        .tasting-grid {
          grid-template-columns: 1fr;
        }
        .tasting-field.full-width {
          grid-column: 1;
        }
        .edit-form .form-row {
          grid-template-columns: 1fr;
        }
        /* Photo column capped at the photo's own width (a photo that fails
           to load would otherwise widen it to its alt text), and the header
           padding trimmed, so the name/rating column keeps enough room for
           the 5 stars on a 360px phone. */
        .wine-header {
          padding: 4px 16px 16px;
          gap: 12px;
        }
        .wine-image-col {
          max-width: 135px;
        }
      }

      @media (max-width: 400px) {
        .wine-image,
        .wine-image-placeholder {
          width: 100px;
          height: 145px;
        }
        .wine-image-col {
          max-width: 100px;
        }
      }
      .vivino-profile {
        padding: 0 20px 16px;
      }
      .vp-style {
        font-weight: 600;
        margin-bottom: 8px;
      }
      .vp-scale {
        display: grid;
        grid-template-columns: 5em minmax(0, 1fr) 5em;
        align-items: center;
        gap: 8px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        margin: 4px 0;
      }
      .vp-high {
        text-align: right;
      }
      .vp-track {
        position: relative;
        height: 6px;
        border-radius: 3px;
        background: var(--wc-border);
      }
      .vp-fill {
        position: absolute;
        top: -2px;
        width: 22%;
        height: 10px;
        border-radius: 5px;
        background: var(--wc-primary);
      }
      .vp-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin: 10px 0 4px;
      }
      .vp-chip {
        font-size: 0.8em;
        padding: 2px 8px;
        border-radius: 10px;
        background: rgba(114, 47, 55, 0.12);
        color: var(--wc-text);
      }
      .vp-list {
        font-size: 0.85em;
        margin-top: 8px;
        display: grid;
        gap: 4px;
      }

      /* Touch: the photo dots stay small visually but get a finger-sized
         invisible hit area; the location link gets a full-height row. */
      @media (pointer: coarse) {
        .photo-dots {
          gap: 16px;
        }
        .photo-dot {
          position: relative;
          width: 10px;
          height: 10px;
        }
        .photo-dot::after {
          content: "";
          position: absolute;
          inset: -14px;
        }
        .wine-location {
          min-height: 44px;
        }
      }
    `,be],e([he({attribute:!1})],Oi.prototype,"wine",void 0),e([he({attribute:!1})],Oi.prototype,"wines",void 0),e([he({attribute:!1})],Oi.prototype,"hass",void 0),e([he({attribute:!1})],Oi.prototype,"cabinets",void 0),e([he({type:Boolean})],Oi.prototype,"open",void 0),e([he({type:String})],Oi.prototype,"mode",void 0),e([pe()],Oi.prototype,"_editing",void 0),e([pe()],Oi.prototype,"_editingFields",void 0),e([pe()],Oi.prototype,"_editData",void 0),e([pe()],Oi.prototype,"_editDrinkFrom",void 0),e([pe()],Oi.prototype,"_userRating",void 0),e([pe()],Oi.prototype,"_tastingNotes",void 0),e([pe()],Oi.prototype,"_saving",void 0),e([pe()],Oi.prototype,"_refreshing",void 0),e([pe()],Oi.prototype,"_analyzing",void 0),e([pe()],Oi.prototype,"_showLookupChooser",void 0),e([pe()],Oi.prototype,"_resettingAiContent",void 0),e([pe()],Oi.prototype,"_scanningLabel",void 0),e([pe()],Oi.prototype,"_showLabelCamera",void 0),e([pe()],Oi.prototype,"_showRemoveConfirm",void 0),e([pe()],Oi.prototype,"_deleteArmed",void 0),e([pe()],Oi.prototype,"_showDrinkDialog",void 0),e([pe()],Oi.prototype,"_drinkRating",void 0),e([pe()],Oi.prototype,"_drinkNotes",void 0),e([pe()],Oi.prototype,"_drinkBuyAgain",void 0),e([pe()],Oi.prototype,"_pendingVivinoImage",void 0),e([pe()],Oi.prototype,"_showPhotoCamera",void 0),e([pe()],Oi.prototype,"_photoBusy",void 0),e([pe()],Oi.prototype,"_photoSide",void 0),e([pe()],Oi.prototype,"_photoZoomed",void 0),e([pe()],Oi.prototype,"_aiFallbackReason",void 0),e([pe()],Oi.prototype,"_linkOpen",void 0),e([pe()],Oi.prototype,"_vivinoUndo",void 0),e([pe()],Oi.prototype,"_keepPhotoForWine",void 0),e([pe()],Oi.prototype,"_unlinking",void 0),e([pe()],Oi.prototype,"_linkUrl",void 0),e([pe()],Oi.prototype,"_linkError",void 0),e([pe()],Oi.prototype,"_linking",void 0),e([he({type:Boolean})],Oi.prototype,"hasGemini",void 0),e([he({type:Boolean})],Oi.prototype,"aiFallbackAlways",void 0),e([he({type:Boolean})],Oi.prototype,"enableWhisky",void 0),e([he({type:Boolean})],Oi.prototype,"enableCider",void 0),e([he({attribute:!1})],Oi.prototype,"bottleSizes",void 0),e([pe()],Oi.prototype,"_saveError",void 0),e([he({type:Boolean})],Oi.prototype,"showVivinoAwards",void 0),e([he({type:String})],Oi.prototype,"currency",void 0),e([he({type:String})],Oi.prototype,"chamberingRoomSensor",void 0),e([he({type:Number})],Oi.prototype,"chamberingTimeConstantMinutes",void 0),e([he({type:Number})],Oi.prototype,"chamberingEquilibrationHours",void 0),Oi=e([le("wine-detail-dialog")],Oi);var Ui=[["All","*","*","     ",0,"All"],["AllReadable","*","r","     ",0,"All Readable"],["AllCreatable","*","w","     ",0,"All Creatable"],["AllLinear","*","l","     ",0,"All Linear"],["AllMatrix","*","m","     ",0,"All Matrix"],["AllGS1","*","G","     ",0,"All GS1"],["AllRetail","*","R","     ",0,"All Retail"],["AllIndustrial","*","I","     ",0,"All Industrial"],["Codabar","F"," ","lrw  ",18,"Codabar"],["Code39","A"," ","lrw I",8,"Code 39"],["Code39Std","A","s","lrw I",8,"Code 39 Standard"],["Code39Ext","A","e","lr  I",9,"Code 39 Extended"],["Code32","A","2","lr  I",129,"Code 32"],["PZN","A","p","lr  I",52,"Pharmazentralnummer"],["Code93","G"," ","lrw I",25,"Code 93"],["Code128","C"," ","lrwGI",20,"Code 128"],["ITF","I"," ","lrw I",3,"ITF"],["ITF14","I","4","lr  I",89,"ITF-14"],["DataBar","e"," ","lr GR",29,"DataBar"],["DataBarOmni","e","o","lr GR",29,"DataBar Omni"],["DataBarStk","e","s","lr GR",79,"DataBar Stacked"],["DataBarStkOmni","e","O","lr GR",80,"DataBar Stacked Omni"],["DataBarLtd","e","l","lr GR",30,"DataBar Limited"],["DataBarExp","e","e","lr GR",31,"DataBar Expanded"],["DataBarExpStk","e","E","lr GR",81,"DataBar Expanded Stacked"],["EANUPC","E"," ","lr  R",15,"EAN/UPC"],["EAN13","E","1","lrw R",15,"EAN-13"],["EAN8","E","8","lrw R",10,"EAN-8"],["EAN5","E","5","l   R",12,"EAN-5"],["EAN2","E","2","l   R",11,"EAN-2"],["ISBN","E","i","lr  R",69,"ISBN"],["UPCA","E","a","lrw R",34,"UPC-A"],["UPCE","E","e","lrw R",37,"UPC-E"],["Telepen","B"," ","lr  I",32,"Telepen"],["TelepenAlpha","B","0","lr  I",32,"Telepen Alpha"],["TelepenNumeric","B","1","lr  I",87,"Telepen Numeric"],["OtherBarcode","X"," "," r   ",0,"Other barcode"],["DXFilmEdge","X","x","lr   ",147,"DX Film Edge"],["PDF417","L"," ","mrw  ",55,"PDF417"],["CompactPDF417","L","c","mr   ",56,"Compact PDF417"],["MicroPDF417","L","m","mr   ",84,"MicroPDF417"],["Aztec","z"," ","mr G ",92,"Aztec"],["AztecCode","z","c","mrwG ",92,"Aztec Code"],["AztecRune","z","r","mr   ",128,"Aztec Rune"],["QRCode","Q"," ","mrwG ",58,"QR Code"],["QRCodeModel1","Q","1","mr   ",0,"QR Code Model 1"],["QRCodeModel2","Q","2","mr   ",58,"QR Code Model 2"],["MicroQRCode","Q","m","mr   ",97,"Micro QR Code"],["RMQRCode","Q","r","mr G ",145,"rMQR Code"],["DataMatrix","d"," ","mrwG ",71,"Data Matrix"],["MaxiCode","U"," ","mr   ",57,"MaxiCode"]],qi={DataBarExpanded:"DataBarExp",DataBarLimited:"DataBarLtd","Linear-Codes":"AllLinear","Matrix-Codes":"AllMatrix",Any:"All",rMQRCode:"RMQRCode"};function Gi(e){var t;return null==(t=qi[e])?e:t}function Ki(e){return e.map(Gi).join(",")}Ui.map(e=>e[5]),Ui.filter(e=>"*"===e[1]).map(e=>e[0]),Ui.filter(e=>"*"!==e[1]).map(e=>e[0]),Ui.filter(e=>" "===e[2]).map(e=>e[0]),Ui.filter(e=>"l"===e[3][0]).map(e=>e[0]),Ui.filter(e=>"m"===e[3][0]).map(e=>e[0]),Ui.filter(e=>"r"===e[3][1]).map(e=>e[0]),Ui.filter(e=>"w"===e[3][2]||0!==e[4]).map(e=>e[0]),Ui.filter(e=>"G"===e[3][3]).map(e=>e[0]),Ui.filter(e=>"R"===e[3][4]).map(e=>e[0]),Ui.filter(e=>"I"===e[3][4]).map(e=>e[0]);var Zi=["LocalAverage","GlobalHistogram","FixedThreshold","BoolCast"];function Qi(e){return Zi.indexOf(e)}var Ji="Unknown.ASCII.ISO8859_1.ISO8859_2.ISO8859_3.ISO8859_4.ISO8859_5.ISO8859_6.ISO8859_7.ISO8859_8.ISO8859_9.ISO8859_10.ISO8859_11.ISO8859_13.ISO8859_14.ISO8859_15.ISO8859_16.Cp437.Cp1250.Cp1251.Cp1252.Cp1256.Shift_JIS.Big5.GB2312.GB18030.EUC_JP.EUC_KR.UTF16BE.UTF8.UTF16LE.UTF32BE.UTF32LE.BINARY".split(".");function Yi(e){return"UnicodeBig"===e?Ji.indexOf("UTF16BE"):Ji.indexOf(e)}var Xi=["Text","Binary","Mixed","GS1","ISO15434","UnknownECI"];function en(e){return Xi[e]}var tn=["Ignore","Read","Require"];function nn(e){return tn.indexOf(e)}var an=["Plain","ECI","HRI","Escaped","Hex","HexECI"];function sn(e){return an.indexOf(e)}var on={formats:[],tryHarder:!0,tryRotate:!0,tryInvert:!0,tryDownscale:!0,tryDenoise:!1,binarizer:"LocalAverage",isPure:!1,downscaleFactor:3,downscaleThreshold:500,minLineCount:2,maxNumberOfSymbols:255,validateOptionalChecksum:!1,returnErrors:!1,eanAddOnSymbol:"Ignore",textMode:"HRI",characterSet:"Unknown",tryCode39ExtendedMode:!0};function rn(e){var t;return{...e,formats:Ki(e.formats),binarizer:Qi(e.binarizer),eanAddOnSymbol:nn(e.eanAddOnSymbol),textMode:sn(e.textMode),characterSet:Yi(e.characterSet),tryCode39ExtendedMode:null==(t=e.tryCode39ExtendedMode)||t}}function ln(e){return{...e,format:e.format,symbology:e.symbology,contentType:en(e.contentType)}}var dn={locateFile:(e,t)=>{let i=e.match(/_(.+?)\.wasm$/);return i?`https://fastly.jsdelivr.net/npm/zxing-wasm@3.1.3/dist/${i[1]}/${e}`:t+e}},cn=new WeakMap;function hn(e,t){return Object.is(e,t)||Object.keys(e).length===Object.keys(t).length&&Object.keys(e).every(i=>Object.hasOwn(t,i)&&e[i]===t[i])}function pn(e,{overrides:t,equalityFn:i=hn,fireImmediately:n=!1}={}){var a,s;let o,[r,l]=null==(a=cn.get(e))?[dn]:a,d=null==t?r:t;if(n){if(l&&(o=i(r,d)))return l;let t=e({...d});return cn.set(e,[d,t]),t}(null==(s=o)?i(r,d):s)||cn.set(e,[d])}async function un(e,t,i=on){let n,a,s={...on,...i},o=await pn(e,{fireImmediately:!0});if("width"in t&&"height"in t&&"data"in t){let{data:e,width:i,height:r}=t,l=function(e){let t=e.byteLength>>2,i=new Uint8Array(t);for(let n=0;n<t;n++){let t=n<<2;i[n]=306*e[t]+601*e[t+1]+117*e[t+2]+512>>10}return i}(e),d=l.byteLength;if(a=o._malloc(d),!a)throw Error(`Failed to allocate ${d} bytes in WASM memory`);try{o.HEAPU8.set(l,a),n=o.readBarcodesFromPixmap(a,i,r,rn(s))}finally{o._free(a)}}else{let e,i;if("buffer"in t)[e,i]=[t.byteLength,t];else if("byteLength"in t)[e,i]=[t.byteLength,new Uint8Array(t)];else{if(!("size"in t))throw TypeError("Invalid input type");[e,i]=[t.size,new Uint8Array(await t.arrayBuffer())]}if(a=o._malloc(e),!a)throw Error(`Failed to allocate ${e} bytes in WASM memory`);try{o.HEAPU8.set(i,a),n=o.readBarcodesFromImage(a,e,rn(s))}finally{o._free(a)}}let r=[];for(let e=0;e<n.size();++e)r.push(ln(n.get(e)));return r}async function gn(e={}){var t,i,n,a=e,s=!!globalThis.window,o=typeof Bun<"u",r=!!globalThis.WorkerGlobalScope;null!=(i=globalThis.process)&&null!=(i=i.versions)&&i.node&&(null==(n=globalThis.process)||n.type);var l,d,c="./this.program",h="";if(s||r||o){try{h=new URL(".",void 0).href}catch{}r&&(d=e=>{var t=new XMLHttpRequest;return t.open("GET",e,!1),t.responseType="arraybuffer",t.send(null),new Uint8Array(t.response)}),l=async e=>{var t=await fetch(e,{credentials:"same-origin"});if(t.ok)return t.arrayBuffer();throw Error(t.status+" : "+t.url)}}console.log.bind(console);var p,u,g,v,b=console.error.bind(console),m=!1,_=!1;function f(){var e=Ye.buffer;z=new Int8Array(e),$=new Int16Array(e),a.HEAPU8=D=new Uint8Array(e),F=new Uint16Array(e),S=new Int32Array(e),B=new Uint32Array(e),C=new Float32Array(e),P=new Float64Array(e)}function w(e){var t,i;null==(t=a.onAbort)||t.call(a,e),b(e="Aborted("+e+")"),m=!0,e+=". Build with -sASSERTIONS for more info.";var n=new WebAssembly.RuntimeError(e);throw null==(i=g)||i(n),n}function y(){return function(e){return a.locateFile?a.locateFile(e,h):h+e}("zxing_reader.wasm")}async function k(e){if(!p)try{var t=await l(e);return new Uint8Array(t)}catch{}return function(e){if(e==v&&p)return new Uint8Array(p);if(d)return d(e);throw"both async and sync fetching of the wasm failed"}(e)}async function x(e,t,i){if(!e&&WebAssembly.instantiateStreaming)try{var n=fetch(t,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(n,i)}catch(e){b(`wasm streaming compile failed: ${e}`),b("falling back to ArrayBuffer instantiation")}return async function(e,t){try{var i=await k(e);return await WebAssembly.instantiate(i,t)}catch(e){b(`failed to asynchronously prepare wasm: ${e}`),w(e)}}(t,i)}var $,S,z,C,P,F,B,D,T=e=>{for(;e.length>0;)e.shift()(a)},A=[],L=e=>A.push(e),R=[],W=e=>R.push(e),V=e=>He(e),I=()=>Ue(),E=[],j=0,M=0;class N{constructor(e){this.excPtr=e,this.ptr=e-24}set_type(e){B[this.ptr+4>>2]=e}get_type(){return B[this.ptr+4>>2]}set_destructor(e){B[this.ptr+8>>2]=e}get_destructor(){return B[this.ptr+8>>2]}set_caught(e){e=+!!e,z[this.ptr+12]=e}get_caught(){return 0!=z[this.ptr+12]}set_rethrown(e){e=+!!e,z[this.ptr+13]=e}get_rethrown(){return 0!=z[this.ptr+13]}init(e,t){this.set_adjusted_ptr(0),this.set_type(e),this.set_destructor(t)}set_adjusted_ptr(e){B[this.ptr+16>>2]=e}get_adjusted_ptr(){return B[this.ptr+16>>2]}}var O=e=>Oe(e),H=e=>{var t=M;if(!t)return O(0),0;var i=new N(t);i.set_adjusted_ptr(t);var n=i.get_type();if(!n)return O(0),t;for(var a of e){if(0===a||a===n)break;var s=i.ptr+16;if(Ke(a,n,s))return O(a),t}return O(n),t},U={},q=e=>{for(;e.length;){var t=e.pop();e.pop()(t)}};function G(e){return this.fromWireType(B[e>>2])}var K={},Z={},Q={},J=class extends Error{constructor(e){super(e),this.name="InternalError"}},Y=e=>{throw new J(e)},X=(e,t,i)=>{function n(t){var n=i(t);n.length!==e.length&&Y("Mismatched type converter count");for(var a=0;a<e.length;++a)ne(e[a],n[a])}e.forEach(e=>Q[e]=t);var a=Array(t.length),s=[],o=0;{let e=t;for(let t=0;t<e.length;++t){let i=e[t];Z.hasOwnProperty(i)?a[t]=Z[i]:(s.push(i),K.hasOwnProperty(i)||(K[i]=[]),K[i].push(()=>{a[t]=Z[i],++o===s.length&&n(a)}))}}0===s.length&&n(a)},ee=e=>{for(var t="";;){var i=D[e++];if(!i)return t;t+=String.fromCharCode(i)}},te=class extends Error{constructor(e){super(e),this.name="BindingError"}},ie=e=>{throw new te(e)};function ne(e,t){return function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};var n=t.name;if(e||ie(`type "${n}" must have a positive integer typeid pointer`),Z.hasOwnProperty(e)){if(i.ignoreDuplicateRegistrations)return;ie(`Cannot register type '${n}' twice`)}if(Z[e]=t,delete Q[e],K.hasOwnProperty(e)){var a=K[e];delete K[e],a.forEach(e=>e())}}(e,t,arguments.length>2&&void 0!==arguments[2]?arguments[2]:{})}var ae=e=>({count:e.count,deleteScheduled:e.deleteScheduled,preservePointerOnDelete:e.preservePointerOnDelete,ptr:e.ptr,ptrType:e.ptrType,smartPtr:e.smartPtr,smartPtrType:e.smartPtrType}),se=e=>{ie(function(e){return e.$$.ptrType.registeredClass.name}(e)+" instance already deleted")},oe=!1,re=e=>{},le=e=>{--e.count.value,0===e.count.value&&(e=>{e.smartPtr?e.smartPtrType.rawDestructor(e.smartPtr):e.ptrType.registeredClass.rawDestructor(e.ptr)})(e)},de=e=>globalThis.FinalizationRegistry?(oe=new FinalizationRegistry(e=>{le(e.$$)}),de=e=>{var t=e.$$;if(t.smartPtr){var i={$$:t};oe.register(e,i,e)}return e},re=e=>oe.unregister(e),de(e)):(de=e=>e,e);function ce(){}var he=(e,t)=>Object.defineProperty(t,"name",{value:e}),pe={},ue=(e,t,i)=>{if(void 0===e[t].overloadTable){var n=e[t];e[t]=function(){var n=[...arguments];return e[t].overloadTable.hasOwnProperty(n.length)||ie(`Function '${i}' called with an invalid number of arguments (${n.length}) - expects one of (${e[t].overloadTable})!`),e[t].overloadTable[n.length].apply(this,n)},e[t].overloadTable=[],e[t].overloadTable[n.argCount]=n}},ge=(e,t,i)=>{a.hasOwnProperty(e)?((void 0===i||void 0!==a[e].overloadTable&&void 0!==a[e].overloadTable[i])&&ie(`Cannot register public name '${e}' twice`),ue(a,e,e),a[e].overloadTable.hasOwnProperty(i)&&ie(`Cannot register multiple overloads of a function with the same number of arguments (${i})!`),a[e].overloadTable[i]=t):(a[e]=t,a[e].argCount=i)};function ve(e,t,i,n,a,s,o,r){this.name=e,this.constructor=t,this.instancePrototype=i,this.rawDestructor=n,this.baseClass=a,this.getActualType=s,this.upcast=o,this.downcast=r,this.pureVirtualFunctions=[]}var be=(e,t,i)=>{for(;t!==i;)t.upcast||ie(`Expected null or instance of ${i.name}, got an instance of ${t.name}`),e=t.upcast(e),t=t.baseClass;return e},me=e=>{if(null===e)return"null";var t=typeof e;return"object"===t||"array"===t||"function"===t?e.toString():""+e};function _e(e,t){if(null===t)return this.isReference&&ie(`null is not a valid ${this.name}`),0;t.$$||ie(`Cannot pass "${me(t)}" as a ${this.name}`),t.$$.ptr||ie(`Cannot pass deleted object as a pointer of type ${this.name}`);var i=t.$$.ptrType.registeredClass;return be(t.$$.ptr,i,this.registeredClass)}function fe(e,t){var i;if(null===t)return this.isReference&&ie(`null is not a valid ${this.name}`),this.isSmartPointer?(i=this.rawConstructor(),null!==e&&e.push(this.rawDestructor,i),i):0;(!t||!t.$$)&&ie(`Cannot pass "${me(t)}" as a ${this.name}`),t.$$.ptr||ie(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&t.$$.ptrType.isConst&&ie(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);var n=t.$$.ptrType.registeredClass;if(i=be(t.$$.ptr,n,this.registeredClass),this.isSmartPointer)switch(void 0===t.$$.smartPtr&&ie("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:t.$$.smartPtrType===this?i=t.$$.smartPtr:ie(`Cannot convert argument of type ${t.$$.smartPtrType?t.$$.smartPtrType.name:t.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:i=t.$$.smartPtr;break;case 2:if(t.$$.smartPtrType===this)i=t.$$.smartPtr;else{var a=t.clone();i=this.rawShare(i,at.toHandle(()=>a.delete())),null!==e&&e.push(this.rawDestructor,i)}break;default:ie("Unsupported sharing policy")}return i}function we(e,t){if(null===t)return this.isReference&&ie(`null is not a valid ${this.name}`),0;t.$$||ie(`Cannot pass "${me(t)}" as a ${this.name}`),t.$$.ptr||ie(`Cannot pass deleted object as a pointer of type ${this.name}`),t.$$.ptrType.isConst&&ie(`Cannot convert argument of type ${t.$$.ptrType.name} to parameter type ${this.name}`);var i=t.$$.ptrType.registeredClass;return be(t.$$.ptr,i,this.registeredClass)}var ye=(e,t,i)=>{if(t===i)return e;if(void 0===i.baseClass)return null;var n=ye(e,t,i.baseClass);return null===n?null:i.downcast(n)},ke={},xe=(e,t)=>(t=((e,t)=>{for(void 0===t&&ie("ptr should not be undefined");e.baseClass;)t=e.upcast(t),e=e.baseClass;return t})(e,t),ke[t]),$e=(e,t)=>((!t.ptrType||!t.ptr)&&Y("makeClassHandle requires ptr and ptrType"),!!t.smartPtrType!=!!t.smartPtr&&Y("Both smartPtrType and smartPtr must be specified"),t.count={value:1},de(Object.create(e,{$$:{value:t,writable:!0}})));function Se(e){var t=this.getPointee(e);if(!t)return this.destructor(e),null;var i=xe(this.registeredClass,t);if(void 0!==i){if(0===i.$$.count.value)return i.$$.ptr=t,i.$$.smartPtr=e,i.clone();var n=i.clone();return this.destructor(e),n}function a(){return this.isSmartPointer?$e(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:t,smartPtrType:this,smartPtr:e}):$e(this.registeredClass.instancePrototype,{ptrType:this,ptr:e})}var s=pe[this.registeredClass.getActualType(t)];if(!s)return a.call(this);var o=this.isConst?s.constPointerType:s.pointerType,r=ye(t,this.registeredClass,o.registeredClass);return null===r?a.call(this):this.isSmartPointer?$e(o.registeredClass.instancePrototype,{ptrType:o,ptr:r,smartPtrType:this,smartPtr:e}):$e(o.registeredClass.instancePrototype,{ptrType:o,ptr:r})}function ze(e,t,i,n,a,s,o,r,l,d,c){this.name=e,this.registeredClass=t,this.isReference=i,this.isConst=n,this.isSmartPointer=a,this.pointeeType=s,this.sharingPolicy=o,this.rawGetPointee=r,this.rawConstructor=l,this.rawShare=d,this.rawDestructor=c,a||void 0!==t.baseClass?this.toWireType=fe:n?(this.toWireType=_e,this.destructorFunction=null):(this.toWireType=we,this.destructorFunction=null)}var Ce=(e,t,i)=>{a.hasOwnProperty(e)||Y("Replacing nonexistent public symbol"),void 0!==a[e].overloadTable&&void 0!==i?a[e].overloadTable[i]=t:(a[e]=t,a[e].argCount=i)},Pe={},Fe=[],Be=e=>{var t=Fe[e];return t||(Fe[e]=t=Xe.get(e)),t},De=function(e,t){let i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];if(e.includes("j"))return((e,t,i)=>(e=e.replace(/p/g,"i"),(0,Pe[e])(t,...i)))(e,t,i);return Be(t)(...i)},Te=function(e,t){var i=(e=ee(e)).includes("j")?function(e,t){let i=arguments.length>2&&void 0!==arguments[2]&&arguments[2];return function(){return De(e,t,[...arguments],i)}}(e,t):Be(t);return"function"!=typeof i&&ie(`unknown function pointer with signature ${e}: ${t}`),i};class Ae extends Error{}var Le=e=>{var t=Ie(e),i=ee(t);return Ee(t),i},Re=(e,t)=>{var i=[],n={};throw t.forEach(function e(t){if(!n[t]&&!Z[t]){if(Q[t])return void Q[t].forEach(e);i.push(t),n[t]=!0}}),new Ae(`${e}: `+i.map(Le).join([", "]))},We=(e,t)=>{for(var i=[],n=0;n<e;n++)i.push(B[t+4*n>>2]);return i};function Ve(e,t,i,n,a,s){var o=t.length;o<2&&ie("argTypes array size mismatch! Must at least get return value and 'this' types!");var r=null!==t[1]&&null!==i,l=function(e){for(var t=1;t<e.length;++t)if(null!==e[t]&&void 0===e[t].destructorFunction)return!0;return!1}(t),d=!t[0].isVoid,c=o-2,h=Array(c),p=[],u=[];return he(e,function(){var e;u.length=0,p.length=r?2:1,p[0]=a,r&&(e=t[1].toWireType(u,this),p[1]=e);for(var i=0;i<c;++i)h[i]=t[i+2].toWireType(u,i<0||arguments.length<=i?void 0:arguments[i]),p.push(h[i]);return function(i){if(l)q(u);else for(var n=r?1:2;n<t.length;n++){var a=1===n?e:h[n-2];null!==t[n].destructorFunction&&t[n].destructorFunction(a)}if(d)return t[0].fromWireType(i)}(n(...p))})}var Ie,Ee,je,Me,Ne,Oe,He,Ue,qe,Ge,Ke,Ze,Qe,Je,Ye,Xe,et=e=>{let t=(e=e.trim()).indexOf("(");return-1===t?e:e.slice(0,t)},tt=[],it=[0,1,,1,null,1,!0,1,!1,1],nt=e=>{e>9&&0===--it[e+1]&&(it[e]=void 0,tt.push(e))},at={toValue:e=>(e||ie(`Cannot use deleted val. handle = ${e}`),it[e]),toHandle:e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let t=tt.pop()||it.length;return it[t]=e,it[t+1]=1,t}}}},st={name:"emscripten::val",fromWireType:e=>{var t=at.toValue(e);return nt(e),t},toWireType:(e,t)=>at.toHandle(t),readValueFromPointer:G,destructorFunction:null},ot=(e,t)=>{switch(t){case 4:return function(e){return this.fromWireType(C[e>>2])};case 8:return function(e){return this.fromWireType(P[e>>3])};default:throw TypeError(`invalid float width (${t}): ${e}`)}},rt=(e,t,i)=>{switch(t){case 1:return i?e=>z[e]:e=>D[e];case 2:return i?e=>$[e>>1]:e=>F[e>>1];case 4:return i?e=>S[e>>2]:e=>B[e>>2];default:throw TypeError(`invalid integer width (${t}): ${e}`)}},lt=(e,t,i)=>{let n=(e,t)=>{let i=0;return{next(){if(i>=e)return{done:!0};let n=i;return i++,{value:t(n),done:!1}},[Symbol.iterator](){return this}}};e[Symbol.iterator]||(e[Symbol.iterator]=function(){let e=this[t]();return n(e,e=>this[i](e))})},dt=Object.assign({optional:!0},st),ct=(e,t,i)=>((e,t,i,n)=>{if(!(n>0))return 0;for(var a=i,s=i+n-1,o=0;o<e.length;++o){var r=e.codePointAt(o);if(r<=127){if(i>=s)break;t[i++]=r}else if(r<=2047){if(i+1>=s)break;t[i++]=192|r>>6,t[i++]=128|63&r}else if(r<=65535){if(i+2>=s)break;t[i++]=224|r>>12,t[i++]=128|r>>6&63,t[i++]=128|63&r}else{if(i+3>=s)break;t[i++]=240|r>>18,t[i++]=128|r>>12&63,t[i++]=128|r>>6&63,t[i++]=128|63&r,o++}}return t[i]=0,i-a})(e,D,t,i),ht=e=>{for(var t=0,i=0;i<e.length;++i){var n=e.charCodeAt(i);n<=127?t++:n<=2047?t+=2:n>=55296&&n<=57343?(t+=4,++i):t+=3}return t},pt=globalThis.TextDecoder&&new TextDecoder,ut=(e,t,i,n)=>{var a=t+i;if(n)return a;for(;e[t]&&!(t>=a);)++t;return t},gt=(e,t,i)=>e?function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;var i=ut(e,t,arguments.length>2?arguments[2]:void 0,arguments.length>3?arguments[3]:void 0);if(i-t>16&&e.buffer&&pt)return pt.decode(e.subarray(t,i));for(var n="";t<i;){var a=e[t++];if(128&a){var s=63&e[t++];if(192!=(224&a)){var o=63&e[t++];if((a=224==(240&a)?(15&a)<<12|s<<6|o:(7&a)<<18|s<<12|o<<6|63&e[t++])<65536)n+=String.fromCharCode(a);else{var r=a-65536;n+=String.fromCharCode(55296|r>>10,56320|1023&r)}}else n+=String.fromCharCode((31&a)<<6|s)}else n+=String.fromCharCode(a)}return n}(D,e,t,i):"",vt=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,bt=(e,t,i)=>{var n=e>>1,a=ut(F,n,t/2,i);if(a-n>16&&vt)return vt.decode(F.subarray(n,a));for(var s="",o=n;o<a;++o){var r=F[o];s+=String.fromCharCode(r)}return s},mt=(e,t,i)=>{if(null!=i||(i=2147483647),i<2)return 0;for(var n=t,a=(i-=2)<2*e.length?i/2:e.length,s=0;s<a;++s){var o=e.charCodeAt(s);$[t>>1]=o,t+=2}return $[t>>1]=0,t-n},_t=e=>2*e.length,ft=(e,t,i)=>{for(var n="",a=e>>2,s=0;!(s>=t/4);s++){var o=B[a+s];if(!o&&!i)break;n+=String.fromCodePoint(o)}return n},wt=(e,t,i)=>{if(null!=i||(i=2147483647),i<4)return 0;for(var n=t,a=n+i-4,s=0;s<e.length;++s){var o=e.codePointAt(s);if(o>65535&&s++,S[t>>2]=o,(t+=4)+4>a)break}return S[t>>2]=0,t-n},yt=e=>{for(var t=0,i=0;i<e.length;++i)e.codePointAt(i)>65535&&i++,t+=4;return t},kt=[],xt=(e,t)=>{var i=Z[e];return void 0===i&&ie(`${t} has unknown type ${Le(e)}`),i},$t={},St=e=>{var t=$t[e];return void 0===t?ee(e):t},zt=(e,t)=>Math.ceil(e/t)*t,Ct=e=>{var t=(e-Ye.buffer.byteLength+65535)/65536|0;try{return Ye.grow(t),f(),1}catch{}},Pt={},Ft=()=>{if(!Ft.strings){var e,t,i={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(null==(e=null==(t=globalThis.navigator)?void 0:t.language)?"C":e).replace("-","_")+".UTF-8",_:c||"./this.program"};for(var n in Pt)void 0===Pt[n]?delete i[n]:i[n]=Pt[n];var a=[];for(var n in i)a.push(`${n}=${i[n]}`);Ft.strings=a}return Ft.strings};if((()=>{let e=ce.prototype;Object.assign(e,{isAliasOf(e){if(!(this instanceof ce&&e instanceof ce))return!1;var t=this.$$.ptrType.registeredClass,i=this.$$.ptr;e.$$=e.$$;for(var n=e.$$.ptrType.registeredClass,a=e.$$.ptr;t.baseClass;)i=t.upcast(i),t=t.baseClass;for(;n.baseClass;)a=n.upcast(a),n=n.baseClass;return t===n&&i===a},clone(){if(this.$$.ptr||se(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var e=de(Object.create(Object.getPrototypeOf(this),{$$:{value:ae(this.$$)}}));return e.$$.count.value+=1,e.$$.deleteScheduled=!1,e},delete(){this.$$.ptr||se(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&ie("Object already scheduled for deletion"),re(this),le(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||se(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&ie("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});let t=Symbol.dispose;t&&(e[t]=e.delete)})(),Object.assign(ze.prototype,{getPointee(e){return this.rawGetPointee&&(e=this.rawGetPointee(e)),e},destructor(e){var t;null==(t=this.rawDestructor)||t.call(this,e)},readValueFromPointer:G,fromWireType:Se}),a.noExitRuntime&&a.noExitRuntime,a.print&&a.print,a.printErr&&(b=a.printErr),a.wasmBinary&&(p=a.wasmBinary),a.arguments&&a.arguments,a.thisProgram&&(c=a.thisProgram),a.preInit)for("function"==typeof a.preInit&&(a.preInit=[a.preInit]);a.preInit.length>0;)a.preInit.shift()();var Bt={q:e=>{var t=new N(e);return t.get_caught()||(t.set_caught(!0),j--),t.set_rethrown(!1),E.push(t),Me(e)},x:()=>{Ne(0,0);var e=E.pop();qe(e.excPtr),M=0},a:()=>H([]),i:e=>H([e]),m:(e,t)=>H([e,t]),S:()=>{var e=E.pop();e||w("no exception to throw");var t=e.excPtr;throw e.get_rethrown()||(E.push(e),e.set_rethrown(!0),e.set_caught(!1),j++),Ge(t),M=t},p:(e,t,i)=>{throw new N(e).init(t,i),Ge(e),j++,M=e},fa:()=>j,d:e=>{throw M||(M=e),M},ba:()=>w(""),va:e=>{var t=U[e];delete U[e];var i=t.rawConstructor,n=t.rawDestructor,a=t.fields,s=a.map(e=>e.getterReturnType).concat(a.map(e=>e.setterArgumentType));X([e],s,e=>{var s={};{let t=a;for(let i=0;i<t.length;++i){let n=t[i],o=e[i],r=n.getter,l=n.getterContext,d=e[i+a.length],c=n.setter,h=n.setterContext;s[n.fieldName]={read:e=>o.fromWireType(r(l,e)),write:(e,t)=>{var i=[];c(h,e,d.toWireType(i,t)),q(i)},optional:o.optional}}}return[{name:t.name,fromWireType:e=>{var t={};for(var i in s)t[i]=s[i].read(e);return n(e),t},toWireType:(e,t)=>{for(var a in s)if(!(a in t)&&!s[a].optional)throw TypeError(`Missing field: "${a}"`);var o=i();for(a in s)s[a].write(o,t[a]);return null!==e&&e.push(n,o),o},readValueFromPointer:G,destructorFunction:n}]})},aa:(e,t,i,n,a)=>{},pa:(e,t,i,n)=>{ne(e,{name:t=ee(t),fromWireType:function(e){return!!e},toWireType:function(e,t){return t?i:n},readValueFromPointer:function(e){return this.fromWireType(D[e])},destructorFunction:null})},ta:(e,t,i,n,a,s,o,r,l,d,c,h,p)=>{c=ee(c),s=Te(a,s),r&&(r=Te(o,r)),d&&(d=Te(l,d)),p=Te(h,p);var u=(e=>{var t=(e=e.replace(/[^a-zA-Z0-9_]/g,"$")).charCodeAt(0);return t>=48&&t<=57?`_${e}`:e})(c);ge(u,function(){Re(`Cannot construct ${c} due to unbound types`,[n])}),X([e,t,i],n?[n]:[],t=>{var i,a;t=t[0],n?a=(i=t.registeredClass).instancePrototype:a=ce.prototype;var o=he(c,function(){if(Object.getPrototypeOf(this)!==l)throw new te(`Use 'new' to construct ${c}`);if(void 0===g.constructor_body)throw new te(`${c} has no accessible constructor`);var e=[...arguments],t=g.constructor_body[e.length];if(void 0===t)throw new te(`Tried to invoke ctor of ${c} with invalid number of parameters (${e.length}) - expected (${Object.keys(g.constructor_body).toString()}) parameters instead!`);return t.apply(this,e)}),l=Object.create(a,{constructor:{value:o}});o.prototype=l;var h,g=new ve(c,o,l,p,i,s,r,d);g.baseClass&&(null!=(h=g.baseClass).__derivedClasses||(h.__derivedClasses=[]),g.baseClass.__derivedClasses.push(g));var v=new ze(c,g,!0,!1,!1),b=new ze(c+"*",g,!1,!1,!1),m=new ze(c+" const*",g,!1,!0,!1);return pe[e]={pointerType:b,constPointerType:m},Ce(u,o),[v,b,m]})},sa:(e,t,i,n,a,s)=>{var o=We(t,i);a=Te(n,a),X([],[e],e=>{var i=`constructor ${(e=e[0]).name}`;if(void 0===e.registeredClass.constructor_body&&(e.registeredClass.constructor_body=[]),void 0!==e.registeredClass.constructor_body[t-1])throw new te(`Cannot register multiple constructors with identical number of parameters (${t-1}) for class '${e.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return e.registeredClass.constructor_body[t-1]=()=>{Re(`Cannot construct ${e.name} due to unbound types`,o)},X([],o,n=>(n.splice(1,0,null),e.registeredClass.constructor_body[t-1]=Ve(i,n,null,a,s),[])),[]})},H:(e,t,i,n,a,s,o,r,l,d)=>{var c=We(i,n);t=ee(t),t=et(t),s=Te(a,s),X([],[e],e=>{var n=`${(e=e[0]).name}.${t}`;function a(){Re(`Cannot call ${n} due to unbound types`,c)}t.startsWith("@@")&&(t=Symbol[t.substring(2)]),r&&e.registeredClass.pureVirtualFunctions.push(t);var l=e.registeredClass.instancePrototype,d=l[t];return void 0===d||void 0===d.overloadTable&&d.className!==e.name&&d.argCount===i-2?(a.argCount=i-2,a.className=e.name,l[t]=a):(ue(l,t,n),l[t].overloadTable[i-2]=a),X([],c,a=>{var r=Ve(n,a,e,s,o);return void 0===l[t].overloadTable?(r.argCount=i-2,l[t]=r):l[t].overloadTable[i-2]=r,[]}),[]})},na:e=>ne(e,st),X:(e,t,i)=>{ne(e,{name:t=ee(t),fromWireType:e=>e,toWireType:(e,t)=>t,readValueFromPointer:ot(t,i),destructorFunction:null})},Y:(e,t,i,n,a,s,o,r)=>{var l=We(t,i);e=ee(e),e=et(e),a=Te(n,a),ge(e,function(){Re(`Cannot call ${e} due to unbound types`,l)},t-1),X([],l,i=>{var n=[i[0],null].concat(i.slice(1));return Ce(e,Ve(e,n,null,a,s),t-1),[]})},A:(e,t,i,n,a)=>{t=ee(t);let s=e=>e;if(0===n){var o=32-8*i;s=e=>e<<o>>>o,a=s(a)}ne(e,{name:t,fromWireType:s,toWireType:(e,t)=>t,readValueFromPointer:rt(t,i,0!==n),destructorFunction:null})},ra:(e,t,i,n)=>{i=ee(i),n=ee(n),X([],[e,t],e=>{let t=e[0];return lt(t.registeredClass.instancePrototype,i,n),[]})},u:(e,t,i)=>{var n=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array][t];function a(e){var t=B[e>>2],i=B[e+4>>2];return new n(z.buffer,i,t)}ne(e,{name:i=ee(i),fromWireType:a,readValueFromPointer:a},{ignoreDuplicateRegistrations:!0})},ua:(e,t)=>{ne(e,dt)},oa:(e,t)=>{ne(e,{name:t=ee(t),fromWireType(e){var t,i=B[e>>2];return t=gt(e+4,i,!0),Ee(e),t},toWireType(e,t){t instanceof ArrayBuffer&&(t=new Uint8Array(t));var i,n="string"==typeof t;n||ArrayBuffer.isView(t)&&1==t.BYTES_PER_ELEMENT||ie("Cannot pass non-string to std::string"),i=n?ht(t):t.length;var a=je(4+i+1),s=a+4;return B[a>>2]=i,n?ct(t,s,i+1):D.set(t,s),null!==e&&e.push(Ee,a),a},readValueFromPointer:G,destructorFunction(e){Ee(e)}})},T:(e,t,i)=>{var n,a,s;i=ee(i),2===t?(n=bt,a=mt,s=_t):(n=ft,a=wt,s=yt),ne(e,{name:i,fromWireType:e=>{var i=B[e>>2],a=n(e+4,i*t,!0);return Ee(e),a},toWireType:(e,n)=>{"string"!=typeof n&&ie(`Cannot pass non-string to C++ string type ${i}`);var o=s(n),r=je(4+o+t);return B[r>>2]=o/t,a(n,r+4,o+t),null!==e&&e.push(Ee,r),r},readValueFromPointer:G,destructorFunction(e){Ee(e)}})},I:(e,t,i,n,a,s)=>{U[e]={name:ee(t),rawConstructor:Te(i,n),rawDestructor:Te(a,s),fields:[]}},wa:(e,t,i,n,a,s,o,r,l,d)=>{U[e].fields.push({fieldName:ee(t),getterReturnType:i,getter:Te(n,a),getterContext:s,setterArgumentType:o,setter:Te(r,l),setterContext:d})},qa:(e,t)=>{ne(e,{isVoid:!0,name:t=ee(t),fromWireType:()=>{},toWireType:(e,t)=>{}})},O:(e,t,i)=>{var[n,...a]=((e,t)=>{for(var i=Array(e),n=0;n<e;++n)i[n]=xt(B[t+4*n>>2],`parameter ${n}`);return i})(e,t),s=n.toWireType.bind(n),o=a.map(e=>e.readValueFromPointer.bind(e));e--;var r=Array(e);return(e=>{var t=kt.length;return kt.push(e),t})(he(`methodCaller<(${a.map(e=>e.name)}) => ${n.name}>`,(t,n,a,l)=>{for(var d=0,c=0;c<e;++c)r[c]=o[c](l+d),d+=8;var h;switch(i){case 0:h=at.toValue(t).apply(null,r);break;case 2:h=Reflect.construct(at.toValue(t),r);break;case 3:h=r[0];break;case 1:h=at.toValue(t)[St(n)](...r)}return((e,t,i)=>{var n=[],a=e(n,i);return n.length&&(B[t>>2]=at.toHandle(n)),a})(s,a,h)}))},xa:nt,F:e=>e?(e=St(e),at.toHandle(globalThis[e])):at.toHandle(globalThis),U:e=>{e>9&&(it[e+1]+=1)},N:(e,t,i,n,a)=>kt[e](t,i,n,a),ia:e=>{q(at.toValue(e)),nt(e)},ca:(e,t,i,n)=>{var a=(new Date).getFullYear(),s=new Date(a,0,1),o=new Date(a,6,1),r=s.getTimezoneOffset(),l=o.getTimezoneOffset(),d=Math.max(r,l);B[e>>2]=60*d,S[t>>2]=Number(r!=l);var c=e=>{var t=e>=0?"-":"+",i=Math.abs(e);return`UTC${t}${String(Math.floor(i/60)).padStart(2,"0")}${String(i%60).padStart(2,"0")}`},h=c(r),p=c(l);l<r?(ct(h,i,17),ct(p,n,17)):(ct(h,n,17),ct(p,i,17))},ga:e=>{var t=D.length,i=2147483648;if((e>>>=0)>i)return!1;for(var n=1;n<=4;n*=2){var a=t*(1+.2/n);if(a=Math.min(a,e+100663296),Ct(Math.min(i,zt(Math.max(e,a),65536))))return!0}return!1},da:(e,t)=>{var i=0,n=0;for(var a of Ft()){var s=t+i;B[e+n>>2]=s,i+=ct(a,s,1/0)+1,n+=4}return 0},ea:(e,t)=>{var i=Ft();B[e>>2]=i.length;var n=0;for(var a of i)n+=ht(a)+1;return B[t>>2]=n,0},la:function(e,t,i){var n=I();try{return Be(e)(t,i)}catch(e){if(V(n),e!==e+0)throw e;Ne(1,0)}},M:function(e,t,i,n){var a=I();try{return Be(e)(t,i,n)}catch(e){if(V(a),e!==e+0)throw e;Ne(1,0)}},B:function(e,t,i,n,a,s){var o=I();try{return Be(e)(t,i,n,a,s)}catch(e){if(V(o),e!==e+0)throw e;Ne(1,0)}},P:function(e,t,i,n,a,s){var o=I();try{return Be(e)(t,i,n,a,s)}catch(e){if(V(o),e!==e+0)throw e;Ne(1,0)}},V:function(e,t,i,n){var a=I();try{return Be(e)(t,i,n)}catch(e){if(V(a),e!==e+0)throw e;Ne(1,0)}},s:function(e){var t=I();try{return Be(e)()}catch(e){if(V(t),e!==e+0)throw e;Ne(1,0)}},b:function(e,t){var i=I();try{return Be(e)(t)}catch(e){if(V(i),e!==e+0)throw e;Ne(1,0)}},C:function(e,t,i,n){var a=I();try{return Be(e)(t,i,n)}catch(e){if(V(a),e!==e+0)throw e;Ne(1,0)}},ja:function(e,t,i){var n=I();try{return Be(e)(t,i)}catch(e){if(V(n),e!==e+0)throw e;Ne(1,0)}},c:function(e,t,i){var n=I();try{return Be(e)(t,i)}catch(e){if(V(n),e!==e+0)throw e;Ne(1,0)}},Q:function(e,t,i,n,a){var s=I();try{return Be(e)(t,i,n,a)}catch(e){if(V(s),e!==e+0)throw e;Ne(1,0)}},h:function(e,t,i,n){var a=I();try{return Be(e)(t,i,n)}catch(e){if(V(a),e!==e+0)throw e;Ne(1,0)}},j:function(e,t,i,n,a){var s=I();try{return Be(e)(t,i,n,a)}catch(e){if(V(s),e!==e+0)throw e;Ne(1,0)}},r:function(e,t,i,n,a,s){var o=I();try{return Be(e)(t,i,n,a,s)}catch(e){if(V(o),e!==e+0)throw e;Ne(1,0)}},R:function(e,t,i,n,a,s,o){var r=I();try{return Be(e)(t,i,n,a,s,o)}catch(e){if(V(r),e!==e+0)throw e;Ne(1,0)}},t:function(e,t,i,n,a,s,o){var r=I();try{return Be(e)(t,i,n,a,s,o)}catch(e){if(V(r),e!==e+0)throw e;Ne(1,0)}},G:function(e,t,i,n,a,s,o,r){var l=I();try{return Be(e)(t,i,n,a,s,o,r)}catch(e){if(V(l),e!==e+0)throw e;Ne(1,0)}},D:function(e,t,i,n,a,s,o,r,l){var d=I();try{return Be(e)(t,i,n,a,s,o,r,l)}catch(e){if(V(d),e!==e+0)throw e;Ne(1,0)}},K:function(e,t,i,n,a,s,o,r,l,d,c,h){var p=I();try{return Be(e)(t,i,n,a,s,o,r,l,d,c,h)}catch(e){if(V(p),e!==e+0)throw e;Ne(1,0)}},_:function(e,t,i,n,a,s,o){var r=I();try{return Qe(e,t,i,n,a,s,o)}catch(e){if(V(r),e!==e+0)throw e;Ne(1,0)}},Z:function(e,t,i,n,a){var s=I();try{return Je(e,t,i,n,a)}catch(e){if(V(s),e!==e+0)throw e;Ne(1,0)}},f:function(e){var t=I();try{Be(e)()}catch(e){if(V(t),e!==e+0)throw e;Ne(1,0)}},l:function(e,t){var i=I();try{Be(e)(t)}catch(e){if(V(i),e!==e+0)throw e;Ne(1,0)}},ha:function(e,t,i){var n=I();try{Be(e)(t,i)}catch(e){if(V(n),e!==e+0)throw e;Ne(1,0)}},e:function(e,t,i){var n=I();try{Be(e)(t,i)}catch(e){if(V(n),e!==e+0)throw e;Ne(1,0)}},W:function(e,t,i,n,a,s,o,r,l){var d=I();try{Be(e)(t,i,n,a,s,o,r,l)}catch(e){if(V(d),e!==e+0)throw e;Ne(1,0)}},g:function(e,t,i,n){var a=I();try{Be(e)(t,i,n)}catch(e){if(V(a),e!==e+0)throw e;Ne(1,0)}},L:function(e,t,i,n,a,s,o){var r=I();try{Be(e)(t,i,n,a,s,o)}catch(e){if(V(r),e!==e+0)throw e;Ne(1,0)}},k:function(e,t,i,n,a){var s=I();try{Be(e)(t,i,n,a)}catch(e){if(V(s),e!==e+0)throw e;Ne(1,0)}},ka:function(e,t,i,n,a,s,o,r){var l=I();try{Be(e)(t,i,n,a,s,o,r)}catch(e){if(V(l),e!==e+0)throw e;Ne(1,0)}},o:function(e,t,i,n,a,s){var o=I();try{Be(e)(t,i,n,a,s)}catch(e){if(V(o),e!==e+0)throw e;Ne(1,0)}},y:function(e,t,i,n,a,s,o){var r=I();try{Be(e)(t,i,n,a,s,o)}catch(e){if(V(r),e!==e+0)throw e;Ne(1,0)}},v:function(e,t,i,n,a,s,o,r){var l=I();try{Be(e)(t,i,n,a,s,o,r)}catch(e){if(V(l),e!==e+0)throw e;Ne(1,0)}},E:function(e,t,i,n,a,s,o,r,l){var d=I();try{Be(e)(t,i,n,a,s,o,r,l)}catch(e){if(V(d),e!==e+0)throw e;Ne(1,0)}},w:function(e,t,i,n,a,s,o,r,l,d){var c=I();try{Be(e)(t,i,n,a,s,o,r,l,d)}catch(e){if(V(c),e!==e+0)throw e;Ne(1,0)}},n:function(e,t,i,n,a,s,o,r,l,d,c){var h=I();try{Be(e)(t,i,n,a,s,o,r,l,d,c)}catch(e){if(V(h),e!==e+0)throw e;Ne(1,0)}},J:function(e,t,i,n,a,s,o,r,l,d,c,h,p,u,g,v){var b=I();try{Be(e)(t,i,n,a,s,o,r,l,d,c,h,p,u,g,v)}catch(e){if(V(b),e!==e+0)throw e;Ne(1,0)}},ma:function(e,t,i,n,a,s,o,r,l,d,c,h,p,u,g,v,b){var m=I();try{Be(e)(t,i,n,a,s,o,r,l,d,c,h,p,u,g,v,b)}catch(e){if(V(m),e!==e+0)throw e;Ne(1,0)}},$:function(e,t,i,n,a,s,o,r,l,d,c,h,p,u,g,v,b,m,_,f){var w=I();try{Ze(e,t,i,n,a,s,o,r,l,d,c,h,p,u,g,v,b,m,_,f)}catch(e){if(V(w),e!==e+0)throw e;Ne(1,0)}},z:e=>e};var Dt=await async function(){function e(e,t){return function(e){Ie=e.Aa,Ee=a._free=e.Ba,je=a._malloc=e.Da,Me=e.Ea,Ne=e.Fa,Oe=e.Ga,He=e.Ha,Ue=e.Ia,qe=e.Ja,Ge=e.Ka,Ke=e.La,Pe.viijii=e.Ma,Ze=Pe.viijjijjjjjj=e.Na,Qe=Pe.iiijj=e.Oa,Je=Pe.jiiii=e.Pa,Pe.iiiiij=e.Qa,Pe.iiiiijj=e.Ra,Pe.iiiiiijj=e.Sa,Ye=e.ya,Xe=e.Ca}(Dt=e.exports),f(),Dt}var t={a:Bt};return a.instantiateWasm?new Promise((i,n)=>{a.instantiateWasm(t,(t,n)=>{i(e(t))})}):(null!=v||(v=y()),function(t){return e(t.instance)}(await x(p,v,t)))}();return function(){function e(){var e,t;a.calledRun=!0,!m&&(_=!0,Dt.za(),null==(e=u)||e(a),null==(t=a.onRuntimeInitialized)||t.call(a),function(){if(a.postRun)for("function"==typeof a.postRun&&(a.postRun=[a.postRun]);a.postRun.length;)L(a.postRun.shift());T(A)}())}!function(){if(a.preRun)for("function"==typeof a.preRun&&(a.preRun=[a.preRun]);a.preRun.length;)W(a.preRun.shift());T(R)}(),a.setStatus?(a.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>a.setStatus(""),1),e()},1)):e()}(),t=_?a:new Promise((e,t)=>{u=e,g=t}),t}function vn(e){return pn(gn,e)}var bn=[["aztec","Aztec"],["aztec_code","AztecCode"],["aztec_rune","AztecRune"],["code_128","Code128"],["code_39","Code39"],["code_39_standard","Code39Std"],["code_39_extended","Code39Ext"],["code_32","Code32"],["pzn","PZN"],["code_93","Code93"],["codabar","Codabar"],["databar","DataBar"],["databar_omni","DataBarOmni"],["databar_stacked","DataBarStk"],["databar_stacked_omni","DataBarStkOmni"],["databar_expanded","DataBarExp"],["databar_expanded_stacked","DataBarExpStk"],["databar_limited","DataBarLtd"],["data_matrix","DataMatrix"],["dx_film_edge","DXFilmEdge"],["ean_13","EAN13"],["ean_upc","EANUPC"],["isbn","ISBN"],["ean_8","EAN8"],["itf","ITF"],["itf_14","ITF14"],["maxi_code","MaxiCode"],["micro_qr_code","MicroQRCode"],["pdf417","PDF417"],["compact_pdf417","CompactPDF417"],["micro_pdf417","MicroPDF417"],["qr_code","QRCode"],["qr_code_model_1","QRCodeModel1"],["qr_code_model_2","QRCodeModel2"],["rm_qr_code","RMQRCode"],["upc_a","UPCA"],["upc_e","UPCE"],["telepen","Telepen"],["telepen_alpha","TelepenAlpha"],["telepen_numeric","TelepenNumeric"],["other_barcode","OtherBarcode"],["linear_codes","AllLinear"],["matrix_codes","AllMatrix"],["gs1_codes","AllGS1"],["retail_codes","AllRetail"],["industrial_codes","AllIndustrial"],["any","All"]],mn=[...bn,["unknown"]].map(e=>e[0]),_n=new Map(bn);function fn(e){for(let[t,i]of _n)if(e===i)return t;return"unknown"}function wn(e){try{var t;return e instanceof(null==e||null==(t=e.ownerDocument)||null==(t=t.defaultView)?void 0:t.HTMLImageElement)}catch{return!1}}function yn(e){try{var t;return e instanceof(null==e||null==(t=e.ownerDocument)||null==(t=t.defaultView)?void 0:t.SVGImageElement)}catch{return!1}}function kn(e){try{var t;return e instanceof(null==e||null==(t=e.ownerDocument)||null==(t=t.defaultView)?void 0:t.HTMLVideoElement)}catch{return!1}}function xn(e){try{var t;return e instanceof(null==e||null==(t=e.ownerDocument)||null==(t=t.defaultView)?void 0:t.HTMLCanvasElement)}catch{return!1}}function $n(e){try{return e instanceof ImageBitmap||"[object ImageBitmap]"===Object.prototype.toString.call(e)}catch{return!1}}function Sn(e){try{return e instanceof OffscreenCanvas||"[object OffscreenCanvas]"===Object.prototype.toString.call(e)}catch{return!1}}function zn(e){try{return e instanceof VideoFrame||"[object VideoFrame]"===Object.prototype.toString.call(e)}catch{return!1}}async function Cn(e){if(wn(e)&&!await async function(e){try{return await e.decode(),!0}catch{return!1}}(e))throw new DOMException("Failed to load or decode HTMLImageElement.","InvalidStateError");if(yn(e)&&!await async function(e){try{var t;return await(null==(t=e.decode)?void 0:t.call(e)),!0}catch{return!1}}(e))throw new DOMException("Failed to load or decode SVGImageElement.","InvalidStateError");if(zn(e)&&function(e){return null===e.format}(e))throw new DOMException("VideoFrame is closed.","InvalidStateError");if(kn(e)&&(0===e.readyState||1===e.readyState))throw new DOMException("Invalid element or state.","InvalidStateError");if($n(e)&&function(e){return 0===e.width&&0===e.height}(e))throw new DOMException("The image source is detached.","InvalidStateError");let{width:t,height:i}=function(e){if(wn(e))return{width:e.naturalWidth,height:e.naturalHeight};if(yn(e))return{width:e.width.baseVal.value,height:e.height.baseVal.value};if(kn(e))return{width:e.videoWidth,height:e.videoHeight};if($n(e))return{width:e.width,height:e.height};if(zn(e))return{width:e.displayWidth,height:e.displayHeight};if(xn(e)||Sn(e))return{width:e.width,height:e.height};throw TypeError("The provided value is not of type '(Blob or HTMLCanvasElement or HTMLImageElement or HTMLVideoElement or ImageBitmap or ImageData or OffscreenCanvas or SVGImageElement or VideoFrame)'.")}(e);if(0===t||0===i)return null;let n=function(e,t){try{let i=new OffscreenCanvas(e,t);if(i.getContext("2d")instanceof OffscreenCanvasRenderingContext2D)return i;throw void 0}catch{let i=document.createElement("canvas");return i.width=e,i.height=t,i}}(t,i).getContext("2d");n.drawImage(e,0,0);try{return n.getImageData(0,0,t,i)}catch{throw new DOMException("Source would taint origin.","SecurityError")}}async function Pn(e){if(function(e){try{return e instanceof Blob||"[object Blob]"===Object.prototype.toString.call(e)}catch{return!1}}(e))return await async function(e){let t;try{t=await createImageBitmap(e)}catch{try{if(!globalThis.Image)return e;{t=new Image;let i="";try{i=URL.createObjectURL(e),t.src=i,await t.decode()}finally{URL.revokeObjectURL(i)}}}catch{throw new DOMException("Failed to load or decode Blob.","InvalidStateError")}}return await Cn(t)}(e);if(function(e){try{return e instanceof ImageData||"[object ImageData]"===Object.prototype.toString.call(e)}catch{return!1}}(e)){if(function(e){return 0===e.data.buffer.byteLength}(e))throw new DOMException("The image data has been detached.","InvalidStateError");return e}return xn(e)||Sn(e)?function(e){let{width:t,height:i}=e;if(0===t||0===i)return null;let n=e.getContext("2d");try{return n.getImageData(0,0,t,i)}catch{throw new DOMException("Source would taint origin.","SecurityError")}}(e):await Cn(e)}function Fn(e,t){return function(e){return e instanceof DOMException||"[object DOMException]"===Object.prototype.toString.call(e)}(e)?new DOMException(`${t}: ${e.message}`,e.name):function(e){return e instanceof Error||"[object Error]"===Object.prototype.toString.call(e)}(e)?new e.constructor(`${t}: ${e.message}`):Error(`${t}: ${e}`)}function Bn(e,t,i){(function(e,t){if(t.has(e))throw TypeError("Cannot initialize the same private elements twice on an object")})(e,t),t.set(e,i)}function Dn(e,t,i){if("function"==typeof e?e===t:e.has(t))return arguments.length<3?t:i;throw TypeError("Private element is not present on this object")}function Tn(e,t){return e.get(Dn(e,t))}var An=new WeakMap,Ln=class{constructor(e={}){Bn(this,An,void 0);try{var t;let i=null==e||null==(t=e.formats)?void 0:t.filter(e=>"unknown"!==e);if(0===(null==i?void 0:i.length))throw TypeError("Hint option provided, but is empty.");for(let e of null==i?[]:i)if(!_n.has(e))throw TypeError(`Failed to read the 'formats' property from 'BarcodeDetectorOptions': The provided value '${e}' is not a valid enum value of type BarcodeFormat.`);(function(e,t,i){e.set(Dn(e,t),i)})(An,this,null==i?[]:i),vn({fireImmediately:!0}).catch(()=>{})}catch(e){throw Fn(e,"Failed to construct 'BarcodeDetector'")}}static async getSupportedFormats(){return mn.filter(e=>"unknown"!==e)}async detect(e){try{let t=await Pn(e);if(null===t)return[];let i,n={textMode:"Plain",formats:Tn(An,this).map(e=>_n.get(e))};try{i=await async function(e,t){return un(gn,e,t)}(t,n)}catch(e){throw console.error(e),new DOMException("Barcode detection service unavailable.","NotSupportedError")}return i.map(e=>{let{topLeft:{x:t,y:i},topRight:{x:n,y:a},bottomLeft:{x:s,y:o},bottomRight:{x:r,y:l}}=e.position,d=Math.min(t,n,s,r),c=Math.min(i,a,o,l),h=Math.max(t,n,s,r),p=Math.max(i,a,o,l);return{boundingBox:new DOMRectReadOnly(d,c,h-d,p-c),rawValue:e.text,format:fn(e.format),cornerPoints:[{x:t,y:i},{x:n,y:a},{x:r,y:l},{x:s,y:o}]}})}catch(e){throw Fn(e,"Failed to execute 'detect' on 'BarcodeDetector'")}}};const Rn=["ean_13","ean_8","upc_a","upc_e","code_128"];let Wn=class extends oe{constructor(){super(...arguments),this.active=!1,this._error="",this._scanning=!1,this._stream=null,this._detector=null,this._rafId=0}_t(e,t){return xe(e,this.hass?.language,t)}updated(e){e.has("active")&&(this.active?this._startScanning():this._stopScanning())}disconnectedCallback(){super.disconnectedCallback(),this._stopScanning()}async _startScanning(){if(this._scanning)return;this._error="";const e=ji(this.hass?.language);if(e)return this._error=`${e} ${this._t("ui.barcode.enterManually")}`,void this.dispatchEvent(new CustomEvent("scanner-error",{detail:{error:this._error},bubbles:!0,composed:!0}));try{this._detector=await async function(){return"BarcodeDetector"in window?new window.BarcodeDetector({formats:Rn}):(await vn({overrides:{locateFile:(e,t)=>e.endsWith(".wasm")?"/wine_cellar/zxing_reader.wasm":t+e},fireImmediately:!0}),new Ln({formats:[...Rn]}))}()}catch(e){return console.error("Barcode decoder failed to load",e),this._error=this._t("ui.barcode.notSupported"),void this.dispatchEvent(new CustomEvent("scanner-error",{detail:{error:this._error},bubbles:!0,composed:!0}))}if(this.active)try{this._stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:1280},height:{ideal:720}},audio:!1}),await this.updateComplete;const e=this.renderRoot.querySelector("video");e&&this._stream&&(e.srcObject=this._stream,await e.play()),this._scanning=!0,this._scanFrame()}catch(e){this._error=`${Mi(e,this.hass?.language)} ${this._t("ui.barcode.enterManually")}`,this.dispatchEvent(new CustomEvent("scanner-error",{detail:{error:this._error},bubbles:!0,composed:!0}))}else this._detector=null}async _scanFrame(){if(!this._scanning||!this._detector)return;const e=this.renderRoot.querySelector("video");if(!e||e.readyState<2)this._rafId=requestAnimationFrame(()=>this._scanFrame());else{try{const t=await this._detector.detect(e);if(t.length>0)return void this._onDetected(t[0].rawValue)}catch{}this._rafId=requestAnimationFrame(()=>this._scanFrame())}}_stopScanning(){this._scanning=!1,this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=0),this._stream&&(this._stream.getTracks().forEach(e=>e.stop()),this._stream=null),this._detector=null}_onDetected(e){this._stopScanning(),this.dispatchEvent(new CustomEvent("barcode-detected",{detail:{barcode:e},bubbles:!0,composed:!0}))}render(){return this.active?O`
      ${this._error?O`<div class="error-message">${this._error}</div>`:O`
            <div class="scanner-container">
              <video autoplay playsinline muted></video>
              <div class="scan-overlay">
                <div class="scan-corners"></div>
                <div class="scan-line"></div>
              </div>
            </div>
            <div class="hint">${this._t("ui.barcode.pointAtBarcode")}</div>
          `}
    `:U}};Wn.styles=[ve,o`
      :host {
        display: block;
      }

      .scanner-container {
        position: relative;
        width: 100%;
        border-radius: 12px;
        overflow: hidden;
        background: #000;
        max-height: 300px;
      }

      video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        max-height: 300px;
      }

      .scan-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        pointer-events: none;
        z-index: 10;
      }

      .scan-line {
        position: absolute;
        left: 10%;
        right: 10%;
        height: 2px;
        background: rgba(255, 50, 50, 0.8);
        box-shadow: 0 0 8px rgba(255, 50, 50, 0.5);
        animation: scanMove 2s ease-in-out infinite;
      }

      @keyframes scanMove {
        0%, 100% { top: 20%; }
        50% { top: 80%; }
      }

      .scan-corners {
        position: absolute;
        top: 15%;
        left: 15%;
        right: 15%;
        bottom: 15%;
        border: 2px solid rgba(255, 255, 255, 0.6);
        border-radius: 8px;
      }

      .error-message {
        padding: 16px;
        text-align: center;
        color: #ef5350;
        font-size: 0.9em;
      }

      .hint {
        text-align: center;
        padding: 8px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .fallback-note {
        text-align: center;
        padding: 12px;
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        font-style: italic;
      }
    `,be],e([he({attribute:!1})],Wn.prototype,"hass",void 0),e([he({type:Boolean})],Wn.prototype,"active",void 0),e([pe()],Wn.prototype,"_error",void 0),e([pe()],Wn.prototype,"_scanning",void 0),Wn=e([le("barcode-scanner")],Wn);let Vn=class extends oe{constructor(){super(...arguments),this.open=!1,this.cabinets=[],this.wines=[],this.preselectedCabinet="",this.preselectedRow=null,this.preselectedCol=null,this.preselectedZone="",this.preselectedDepth=0,this.buyListMode=!1,this.quickAdd=!1,this.enableWhisky=!1,this.enableCider=!1,this.bottleSizes=Tt,this.defaultWineType="red",this._step="scan",this._scanMode="idle",this._barcode="",this._loading=!1,this._quantity=1,this._addProgress=0,this._lookupResult=null,this._wineData={},this._error="",this._hasGemini=!1,this._hasLabelScan=!1,this._vivinoLabelScan=!1,this._labelLoading=!1,this._captureStage="front",this._frontImageRaw="",this._showBackPrompt=!1,this._searchResults=[],this._session=0,this._unknownVolume=0,this._vivinoOffer=null,this._vivinoPriceLoading=!1,this._vivinoPriceKey="",this._vivinoPriceRequest=Promise.resolve(),this._filledPrices={},this._vivinoFilled=!1}get _quick(){return this.quickAdd&&!this.buyListMode}get _steps(){return!this._quick||"scan"!==this._step&&"review"!==this._step?this.buyListMode?["scan","details","confirm"]:["scan","details","location","confirm"]:["scan","review"]}updated(e){if(e.has("open"))if(this.open){this._step="scan",this._scanMode="idle",this._barcode="",this._lookupResult=null,this._error="",this._loading=!1,this._quantity=1,this._addProgress=0,this._session++,this._vivinoOffer=null,this._vivinoPriceLoading=!1,this._vivinoPriceKey="",this._filledPrices={},this._labelLoading=!1,this._searchResults=[],this._captureStage="front",this._frontImageRaw="",this._showBackPrompt=!1,this._unknownVolume=0,this._wineData=this._blankWine();const e=this._session;this._checkCapabilities().then(()=>{this._quick&&this._hasLabelScan&&this.open&&e===this._session&&"scan"===this._step&&"idle"===this._scanMode&&!this._loading&&(this._scanMode="label")})}else this._scanMode="idle"}_blankWine(){return{name:"",winery:"",type:this.defaultWineType,vintage:null,region:"",country:"",grape_variety:"",price:null,retail_price:null,purchase_date:this.buyListMode?"":Hi(),notes:"",user_rating:null,tasting_notes:null,cabinet_id:this.preselectedCabinet||"",row:this.preselectedRow,col:this.preselectedCol,depth:this.preselectedDepth||0,zone:this.preselectedZone||""}}async _checkCapabilities(){try{const e=await this.hass.callWS({type:"wine_cellar/get_capabilities"});this._hasGemini=e?.has_gemini||!1,this._vivinoLabelScan=!!e?.vivino_label_scan,this._hasLabelScan=this._hasGemini||this._vivinoLabelScan}catch{this._hasGemini=!1,this._hasLabelScan=!1,this._vivinoLabelScan=!1}}_close(){this._scanMode="idle",this.open=!1,this.dispatchEvent(new CustomEvent("close"))}_openScanList(){this._close(),this.dispatchEvent(new CustomEvent("scan-list"))}async _lookupBarcode(){if(!this._barcode.trim())return;const e=this._session;this._loading=!0,this._error="";try{const t=await this.hass.callWS({type:"wine_cellar/lookup_barcode",barcode:this._barcode.trim()});if(e!==this._session)return;t.result?(this._lookupResult=t.result,this._wineData={...this._wineData,barcode:this._barcode.trim(),name:t.result.name||"",winery:t.result.winery||"",type:t.result.type||"red",vintage:t.result.vintage,region:t.result.region||"",country:t.result.country||"",grape_variety:t.result.grape_variety||"",rating:t.result.rating,ratings_count:t.result.ratings_count||null,vivino_id:t.result.vivino_id||null,image_url:t.result.image_url||"",description:t.result.description||"",food_pairings:t.result.food_pairings||"",alcohol:t.result.alcohol||"",serving_temp:t.result.serving_temp||"",vivino_updated_at:"vivino"===t.result.source?(new Date).toISOString():this._wineData.vivino_updated_at,vivino_checked_at:"vivino"===t.result.source?(new Date).toISOString():this._wineData.vivino_checked_at},this._step=this._quick?"review":"details",this._requestVivinoPrice()):(this._wineData={...this._wineData,barcode:this._barcode.trim()},this._onBarcodeLookupFailed(this._t("ui.addWine.noBarcodeMatch")))}catch(t){if(e!==this._session)return;this._wineData={...this._wineData,barcode:this._barcode.trim()},this._onBarcodeLookupFailed(this._t("ui.addWine.barcodeLookupFailed"))}this._loading=!1}_onBarcodeLookupFailed(e){this._hasLabelScan?(this._scanMode="label",this._labelLoading=!1,this._showBackPrompt=!1,this._captureStage="front",this._frontImageRaw="",this._error=this._t("ui.addWine.takePhotoInstead",{reason:e})):this._error=this._t("ui.addWine.enterManually",{reason:e})}async _searchWine(){const e=this._session,t=this.shadowRoot?.querySelector(".search-input");if(t?.value.trim()){this._loading=!0,this._error="",this._searchResults=[];try{const i=await this.hass.callWS({type:"wine_cellar/search_wine",query:t.value.trim()});if(e!==this._session)return;i.results&&i.results.length>0?this._searchResults=i.results:this._error=this._t("ui.addWine.noResultsFound")}catch{this._error=this._t("ui.addWine.searchFailed")}this._loading=!1}}_selectSearchResult(e){this._lookupResult=e,this._wineData={...this._wineData,name:e.name||"",winery:e.winery||"",type:e.type||"red",vintage:e.vintage,region:e.region||"",country:e.country||"",grape_variety:e.grape_variety||"",rating:e.rating,ratings_count:e.ratings_count||null,vivino_id:e.vivino_id||null,image_url:e.image_url||"",description:e.description||"",food_pairings:e.food_pairings||"",alcohol:e.alcohol||"",serving_temp:e.serving_temp||"",vivino_updated_at:(new Date).toISOString(),vivino_checked_at:(new Date).toISOString()},this._searchResults=[],this._step=this._quick?"review":"details",this._requestVivinoPrice()}_requestVivinoPrice(){this._vivinoPriceRequest=this._fetchVivinoPrice()}async _fetchVivinoPrice(){const{vintage:e}=this._wineData,t=Et(this._wineData)===Bt?this._wineData.vivino_id:void 0;const i=t?`${t}/${e||""}`:"";if(i===this._vivinoPriceKey)return;if(this._vivinoPriceKey=i,this._vivinoOffer=null,this._vivinoPriceLoading=!1,this._clearFilledPrices(),!t)return;const n=this._session;this._vivinoPriceLoading=!0;let a=null;try{const i=await this.hass.callWS({type:"wine_cellar/get_vivino_price",vivino_id:Number(t),vintage:e||null});a=i?.offer||null}catch(e){console.debug("Wine Cellar: no Vivino price",e)}n===this._session&&i===this._vivinoPriceKey&&(this._vivinoPriceLoading=!1,this._vivinoOffer=a,a?.exact&&this._useVivinoPrice())}_clearFilledPrices(){const e={};this._offerFilled("price")&&(e.price=null),this._offerFilled("retail_price")&&(e.retail_price=null),Object.keys(e).length&&(this._wineData={...this._wineData,...e})}_offerFilled(e){const t=this._filledPrices[e];return this._vivinoFilled&&null!=t&&this._wineData[e]===t}_canFill(e){const t=this._wineData[e];return!t||t===this._filledPrices[e]}_useVivinoPrice(){const e=this._vivinoOffer;if(!e)return;const t={};this.buyListMode||this._wineData.gift||!this._canFill("price")||(t.price=e.price),this._canFill("retail_price")&&(t.retail_price=e.price,t.retail_price_currency=e.currency),this._filledPrices={...this._filledPrices,...t},this._vivinoFilled=!0,this._wineData={...this._wineData,...t}}_renderVivinoPrice(){if(this._vivinoPriceLoading)return O`<div class="price-hint" role="status">${this._t("ui.addWine.vivinoPriceLoading")}</div>`;const e=this._vivinoOffer;if(!e)return U;const t=gt(e.price,e.currency,this.hass?.language),i=!this.buyListMode&&!this._wineData.gift&&this._canFill("price")&&this._wineData.price!==e.price||this._canFill("retail_price")&&this._wineData.retail_price!==e.price;return O`
      <div class="price-hint" role="status">
        ${e.exact?this._t("ui.addWine.vivinoPrice",{price:t}):e.vintage?this._t(this._wineData.vintage?"ui.addWine.vivinoPriceOtherVintage":"ui.addWine.vivinoPriceOfVintage",{price:t,vintage:e.vintage}):this._t("ui.addWine.vivinoPriceUnknownVintage",{price:t})}
        ${i?O`<button type="button" class="price-hint-btn" @click=${this._useVivinoPrice}>
              ${this._t("ui.addWine.vivinoPriceUse")}
            </button>`:U}
      </div>
    `}_onBarcodeDetected(e){this._barcode=e.detail.barcode,this._scanMode="idle",this._lookupBarcode()}_onLabelPhotoCaptured(e){"front"===this._captureStage?(this._frontImageRaw=e.detail.image,this._showBackPrompt=!0):this._finishLabelScan(e.detail.image)}async _finishLabelScan(e){const t=this._session;this._showBackPrompt=!1,this._labelLoading=!0,this._error="";try{const i=await this.hass.callWS({type:"wine_cellar/recognize_label",image:this._frontImageRaw,...e?{back_image:e}:{}});if(t!==this._session)return;if(i.result){const t=await Ue(this._frontImageRaw),n=e?await Ue(e):"",a=i.result,s="vivino_label"===a.source,o=(new Date).toISOString();this._wineData={...this._wineData,name:a.name||"",winery:a.winery||"",type:a.type||"red",vintage:a.vintage,region:a.region||"",country:a.country||"",grape_variety:a.grape_variety||"",disposition:a.disposition||"",drink_by:a.drink_by||"",drink_window:a.drink_window||"",peak_window:a.peak_window||"",description:a.description||"",retail_price:a.estimated_price||null,ai_ratings:a.ai_ratings||null,alcohol:a.alcohol||"",serving_temp:a.serving_temp||"",notes:a.notes||"",barcode:a.barcode||this._wineData.barcode||"",image_url:t,back_image_url:n,bottle_size:a.bottle_size,...s?{}:{ai_updated_at:o,ai_checked_at:o},...a.vivino_id?{vivino_id:a.vivino_id,rating:a.rating??null,ratings_count:a.ratings_count||null,...s&&a.alcohol?{alcohol:a.alcohol}:{},vivino_updated_at:o,vivino_checked_at:o}:{}},this._unknownVolume=a.volume_ml&&!a.bottle_size?a.volume_ml:0,this._dropUnfitPlace(),this._filledPrices={retail_price:this._wineData.retail_price},this._vivinoFilled=!1,this._scanMode="idle",this._step=this._quick?"review":"details",this._requestVivinoPrice(),this._captureStage="front",this._frontImageRaw=""}else{const e=i.error||this._t("ui.addWine.unknownError");this._error=this._t("ui.addWine.labelRecognitionFailed",{error:e}),console.error("Wine Cellar: label recognition failed:",e)}}catch(e){if(t!==this._session)return;const i=e?.message||String(e);console.error("Wine Cellar: label recognition error:",i),this._error=this._t("ui.addWine.labelRecognitionError",{msg:i})}this._labelLoading=!1}_t(e,t){return xe(e,this.hass?.language,t)}_goToStep(e){this._step=e}_fits(e,t=""){return qt(this.bottleSizes,e,t,this._wineData)}_fitsSomewhere(e){return Oe(e).length>0&&this._fits(e)||(e.storage_rows||[]).some(t=>this._fits(e,`storage-${t.row}`))}_setBottleSize(e){const t={bottle_size:e};this._wineData.retail_price&&this._wineData.retail_price===this._filledPrices.retail_price&&(t.retail_price=null),this._wineData={...this._wineData,...t},this._unknownVolume=0,this._dropUnfitPlace(),this._requestVivinoPrice()}_dropUnfitPlace(){const e=this.cabinets.find(e=>e.id===this._wineData.cabinet_id);e&&!this._fits(e,this._wineData.zone)&&(this._wineData={...this._wineData,cabinet_id:"",row:null,col:null,zone:"",depth:0})}_updateField(e,t){this._wineData={...this._wineData,[e]:t}}_drinkFrom(){const e=(this._wineData.drink_window||"").match(/\b(?:19|20)\d{2}\b/);return e?e[0]:""}_updateDrinkWindowPart(e,t){const i=("from"===e?t:this._drinkFrom()).trim(),n=("by"===e?t:this._wineData.drink_by||"").trim();this._wineData={...this._wineData,..."by"===e?{drink_by:t}:{},drink_window:i&&n?`${i}-${n}`:i||n||""}}_zoneUsage(e){const t=this.cabinets.find(e=>e.id===this._wineData.cabinet_id);return kt({cabinetId:this._wineData.cabinet_id||"",kind:"zone",zone:`storage-${e.row}`,row:null,col:null},t,this.wines)}_selectZone(e){const{used:t,capacity:i,nextDepth:n,full:a}=this._zoneUsage(e),s=e.name||("box"===e.type?this._t("ui.addWine.thisBox"):"shelf"===e.type?this._t("ui.addWine.thisShelf"):"stepped"===e.type?this._t("ui.addWine.thisStepped"):this._t("ui.addWine.thisBin"));a?this._error=this._t("ui.addWine.zoneFull",{label:s,used:t,capacity:i}):(this._error="",this._wineData={...this._wineData,zone:`storage-${e.row}`,row:null,col:null,depth:n})}_applyContainer(e){const t=this.cabinets.find(t=>t.id===e.cabinetId),i=St(e,t,this.wines);i?(this._error="",this._wineData={...this._wineData,...i}):this._error=this._t("ui.addWine.containerFull",{label:xt(e,this.cabinets,this.hass?.language)})}async _placeQuick(e){if(this._loading)return;const t=this._session;this._loading=!0,this._error="",await Promise.race([this._vivinoPriceRequest,new Promise(e=>setTimeout(e,4e3))]),t===this._session&&this.open&&(this._wineData={...this._wineData,...e.placement},await this._addWine(),this.open&&t===this._session&&this._clearPlacement())}_clearPlacement(){this._wineData={...this._wineData,cabinet_id:"",row:null,col:null,zone:"",depth:0}}_backToReview(){this._clearPlacement(),this._error="",this._step="review"}_quickRestart(){this._error="",this._unknownVolume=0,this._wineData=this._blankWine(),this._lookupResult=null,this._vivinoOffer=null,this._vivinoPriceLoading=!1,this._vivinoPriceKey="",this._filledPrices={},this._vivinoFilled=!1,this._captureStage="front",this._frontImageRaw="",this._showBackPrompt=!1,this._scanMode=this._hasLabelScan?"label":"idle",this._step="scan"}_planSlots(e){return Ct(this._wineData,this.cabinets,this.wines,e)}_availableSlots(){const e=function(e,t,i){const n=t.find(t=>t.id===e.cabinet_id);if(!n)return 1/0;if(e.zone){const t={cabinetId:n.id,kind:"bottom"===e.zone?"bottom":"zone",zone:e.zone,row:null,col:null};return"zone"!==t.kind||bt(n,e.zone)?kt(t,n,i).free:0}const a=Oe(n).length*(n.depth||1),s=i.filter(e=>e.cabinet_id===n.id&&null!==e.row&&null!==e.col).length;return Math.max(0,a-s)}(this._wineData,this.cabinets,this.wines);return Number.isFinite(e)?e:null}_setQuantity(e){const t=this._availableSlots(),i=null===t?99:Math.max(1,Math.min(99,t));this._quantity=Math.max(1,Math.min(i,Math.round(e)||1))}async _addWine(){this._loading=!0;try{if(this.buyListMode)await this.hass.callWS({type:"wine_cellar/add_to_buy_list",wine:this._wineData}),this.dispatchEvent(new CustomEvent("buy-list-updated",{bubbles:!0,composed:!0}));else{const e=this._planSlots(this._quantity);if(!e.length)return this._error=this._t("ui.addWine.noFreeSlot"),void(this._loading=!1);const t=[];for(let i=0;i<e.length;i++){this._addProgress=i+1;const n=await this.hass.callWS({type:"wine_cellar/add_wine",wine:{...this._wineData,...e[i]}});n?.wine?.id&&t.push(n.wine.id)}const i=this.cabinets.find(e=>e.id===this._wineData.cabinet_id),n=bt(i,this._wineData.zone||""),a="shelf"===n?.type||"stepped"===n?.type;this._wineData.zone&&t.length&&!a&&await this.hass.callWS({type:"wine_cellar/reorder_zone",cabinet_id:this._wineData.cabinet_id,zone:this._wineData.zone,wine_ids:t}),this.dispatchEvent(new CustomEvent("wine-added",{bubbles:!0,composed:!0}))}this._close()}catch(e){this._error=this._t("size_not_accepted"===e?.code?"ui.bottleSizes.noPlace":this.buyListMode?"ui.addWine.addToBuyListFailed":"ui.addWine.addWineFailed")}this._addProgress=0,this._loading=!1}async _quickAddToBuyList(){if(this._wineData.name){this._loading=!0;try{await this.hass.callWS({type:"wine_cellar/add_to_buy_list",wine:this._wineData}),this.dispatchEvent(new CustomEvent("buy-list-updated",{bubbles:!0,composed:!0})),this._close()}catch(e){this._error=this._t("ui.addWine.addToBuyListFailed")}this._loading=!1}}_renderStepIndicator(){const e=this._steps.indexOf(this._step);return O`
      <div class="step-indicator">
        ${this._steps.map((t,i)=>O`
            <div
              class="step-dot ${i===e?"active":""} ${i<e?"done":""}"
            ></div>
          `)}
      </div>
    `}_renderScanStep(){return"barcode"===this._scanMode?O`
        <div class="scan-section">
          <barcode-scanner
            .hass=${this.hass}
            .active=${!0}
            @barcode-detected=${this._onBarcodeDetected}
            @scanner-error=${e=>{this._error=e.detail.error,this._scanMode="idle"}}
          ></barcode-scanner>
          ${this._loading?O`<div class="label-loading"><span class="loading-spinner"></span><div style="margin-top: 8px">${this._t("ui.addWine.lookingUpBarcode")}</div></div>`:U}
          ${this._error?O`<div class="error-msg">${this._error}</div>`:U}
          <div class="camera-actions">
            <button class="btn btn-outline" @click=${()=>{this._scanMode="idle",this._error=""}}>${this._t("ui.addWine.cancelScan")}</button>
          </div>
        </div>
        <div class="dialog-footer">
          <button class="btn btn-outline" @click=${this._close}>${this._t("ui.common.cancel")}</button>
        </div>
      `:"label"===this._scanMode?O`
        <div class="scan-section">
          ${this._labelLoading?O`
                <div class="label-loading">
                  <span class="loading-spinner"></span>
                  <div style="margin-top: 8px">${this._vivinoLabelScan?this._t("ui.addWine.recognizingLabelVivino"):this._t("ui.addWine.analyzingLabel")}</div>
                </div>
              `:this._showBackPrompt?O`
                  <div style="text-align:center;padding:24px 12px">
                    <div style="font-size:2em;margin-bottom:8px">✅</div>
                    <div style="margin-bottom:12px;font-weight:500">${this._t("ui.addWine.frontLabelCaptured")}</div>
                    <p style="font-size:0.85em;color:var(--wc-text-secondary);margin-bottom:16px">
                      ${this._t("ui.addWine.addBackPhotoQuestion")}
                    </p>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
                      <button class="btn btn-primary" @click=${()=>{this._showBackPrompt=!1,this._captureStage="back"}}>${this._t("ui.addWine.addBackPhotoBtn")}</button>
                      <button class="btn btn-outline" @click=${()=>this._finishLabelScan()}>${this._t("ui.addWine.skipUseFrontOnly")}</button>
                    </div>
                  </div>
                `:O`
                  ${"back"===this._captureStage?O`<div class="hint" style="text-align:center;margin-bottom:6px">${this._t("ui.addWine.photographBackLabel")}</div>`:U}
                  <label-camera
                    .hass=${this.hass}
                    .active=${!0}
                    @photo-captured=${this._onLabelPhotoCaptured}
                  ></label-camera>
                `}
          ${this._error?O`<div class="error-msg">${this._error}</div>`:U}
          <div class="camera-actions">
            <button class="btn btn-outline" @click=${()=>{this._scanMode="idle",this._error="",this._labelLoading=!1,this._showBackPrompt=!1,this._captureStage="front",this._frontImageRaw=""}}>${this._t("ui.common.cancel")}</button>
          </div>
        </div>
        <div class="dialog-footer">
          <button class="btn btn-outline" @click=${this._close}>${this._t("ui.common.cancel")}</button>
        </div>
      `:O`
      <div class="scan-section">
        <div class="scan-options">
          <button class="scan-option" @click=${()=>{this._scanMode="barcode",this._error=""}}>
            <span class="scan-option-icon">📷</span>
            <div class="scan-option-text">
              <div class="scan-option-title">${this._t("ui.addWine.scanBarcodeTitle")}</div>
              <div class="scan-option-desc">${this._t("ui.addWine.scanBarcodeDesc")}</div>
            </div>
          </button>

          <button
            class="scan-option ${this._hasLabelScan?"":"disabled"}"
            @click=${()=>this._hasLabelScan&&(()=>{this._scanMode="label",this._error=""})()}
            title=${this._hasLabelScan?"":this._t("ui.addWine.configureLabelScanTitle")}
          >
            <span class="scan-option-icon">🤖</span>
            <div class="scan-option-text">
              <div class="scan-option-title">${this._t("ui.addWine.recognizeLabelTitle")}</div>
              <div class="scan-option-desc">
                ${this._hasLabelScan?this._t("ui.addWine.takePhotoOfLabel"):this._t("ui.addWine.requiresLabelScan")}
              </div>
            </div>
          </button>

          <button
            class="scan-option ${this._hasGemini?"":"disabled"}"
            @click=${()=>this._hasGemini&&this._openScanList()}
            title=${this._hasGemini?"":this._t("ui.addWine.configureGeminiTitle")}
          >
            <span class="scan-option-icon">🍽️</span>
            <div class="scan-option-text">
              <div class="scan-option-title">${this._t("ui.addWine.scanListTitle")}</div>
              <div class="scan-option-desc">
                ${this._hasGemini?this._t("ui.addWine.scanListDesc"):this._t("ui.addWine.requiresGeminiKey")}
              </div>
            </div>
          </button>
        </div>

        <div class="or-divider">${this._t("ui.addWine.orEnterManually")}</div>

        <div class="barcode-input-row">
          <input
            type="text"
            placeholder="${this._t("ui.addWine.barcodePlaceholder")}"
            .value=${this._barcode}
            @input=${e=>this._barcode=e.target.value}
            @keypress=${e=>"Enter"===e.key&&this._lookupBarcode()}
          />
          <button class="btn btn-primary" @click=${this._lookupBarcode}>
            ${this._loading?O`<span class="loading-spinner"></span>`:this._t("ui.addWine.lookUpBtn")}
          </button>
        </div>

        ${this._lookupResult?O`
              <div class="lookup-result">
                <div class="result-name">${this._lookupResult.name}</div>
                <div class="result-detail">
                  ${this._lookupResult.winery}
                  ${this._lookupResult.vintage?` · ${this._lookupResult.vintage}`:""}
                </div>
              </div>
            `:U}

        <div class="or-divider">${this._t("ui.addWine.orSearchByName")}</div>

        <div class="barcode-input-row">
          <input
            class="search-input"
            type="text"
            placeholder="${this._t("ui.addWine.searchNamePlaceholder")}"
            @keypress=${e=>"Enter"===e.key&&this._searchWine()}
          />
          <button class="btn btn-outline" @click=${this._searchWine}>
            ${this._loading?O`<span class="loading-spinner"></span>`:this._t("ui.addWine.searchBtn")}
          </button>
        </div>

        ${this._searchResults.length>0?O`
              <div class="search-results">
                <div class="search-results-label">
                  ${this._t("ui.addWine.resultsCount",{n:this._searchResults.length,plural:this._searchResults.length>1?"s":""})}
                </div>
                ${this._searchResults.map(e=>O`
                    <button
                      class="search-result-item"
                      @click=${()=>this._selectSearchResult(e)}
                    >
                      ${e.image_url?O`<img class="search-result-thumb" src="${e.image_url}" alt="" />`:O`<div class="search-result-thumb" style="display:flex;align-items:center;justify-content:center;font-size:1.2em;">🍷</div>`}
                      <div class="search-result-info">
                        <div class="search-result-name">${e.name||this._t("ui.addWine.unknownName")}</div>
                        <div class="search-result-meta">
                          ${e.winery||""}${e.vintage?` · ${e.vintage}`:""}${e.region?` · ${e.region}`:""}
                        </div>
                      </div>
                      ${e.rating?O`<span class="search-result-rating">★ ${e.rating.toFixed(1)}</span>`:U}
                    </button>
                  `)}
              </div>
            `:U}

        ${this._error?O`<div class="error-msg">${this._error}</div>`:U}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${this._close}>${this._t("ui.common.cancel")}</button>
        <button
          class="btn btn-outline"
          @click=${()=>this._goToStep("details")}
        >
          ${this._t("ui.addWine.skipManualEntry")}
        </button>
      </div>
    `}_renderIdentityFields(){return O`
      <div class="form-group">
        <label>${this._t("ui.addWine.wineNameLabel")}</label>
        <input
          type="text"
          .value=${this._wineData.name||""}
          @input=${e=>this._updateField("name",e.target.value)}
        />
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>${je(this._wineData.type,this.hass?.language)}</label>
          <input
            type="text"
            .value=${this._wineData.winery||""}
            @input=${e=>this._updateField("winery",e.target.value)}
          />
        </div>
        <div class="form-group">
          <label>${this._t("ui.addWine.vintageLabel")}</label>
          <input
            type="number"
            .value=${this._wineData.vintage?.toString()||""}
            @input=${e=>this._updateField("vintage",parseInt(e.target.value)||null)}
            @change=${()=>this._requestVivinoPrice()}
          />
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>${this._t("ui.addWine.typeLabel")}</label>
          <select
            @change=${e=>this._updateField("type",e.target.value)}
          >
            ${Ne(this.enableWhisky,this.enableCider,this.hass?.language).map(([e,t])=>O`<option value=${e} ?selected=${(this._wineData.type||"red")===e}>${t}</option>`)}
          </select>
        </div>
        <div class="form-group">
          <div class="label-row">
            <label>${this._t("ui.addWine.purchasePriceLabel")}</label>
            <label class="inline-check" title="${this._t("ui.wineDetail.giftTitle")}">
              <input type="checkbox" .checked=${!!this._wineData.gift}
                @change=${e=>{const t=e.target.checked;this._wineData={...this._wineData,gift:t,...t?{price:null}:{}}}} />
              ${this._t("ui.wineDetail.giftLabel")}
            </label>
          </div>
          <input
            type="number"
            step="0.01"
            ?disabled=${!!this._wineData.gift}
            placeholder=${this._wineData.gift?"—":""}
            .value=${this._wineData.price?.toString()||""}
            @input=${e=>this._updateField("price",parseFloat(e.target.value)||null)}
          />
        </div>
      </div>
    `}_renderSizeField(){return this.bottleSizes.enabled?O`<div class="form-group">
          <label>${this._t("ui.bottleSizes.fieldLabel")}</label>
          <select @change=${e=>this._setBottleSize(e.target.value)}>
            ${Ht(this.bottleSizes,[this._wineData.bottle_size]).map(e=>O`<option value=${e.id} ?selected=${e.id===Et(this._wineData)}>
                ${Nt(e,this.bottleSizes,this.hass?.language)}
              </option>`)}
          </select>
          ${this._unknownVolume?O`<div class="price-hint" role="status">
                ${this._t("ui.bottleSizes.labelVolumeUnknown",{volume:It(this._unknownVolume,this.bottleSizes.unit,this.hass?.language)})}
              </div>`:U}
        </div>`:U}_renderReviewStep(){const e=this._wineData,t=li(e,this.wines,this.cabinets,this._quantity,this.hass?.language,this.bottleSizes),i=!!t&&t.room>=this._quantity;return O`
      <div class="dialog-body">
        ${e.image_url?O`<img class="review-photo" src=${e.image_url} alt="" />`:U}
        ${this._renderIdentityFields()}
        ${this._renderVivinoPrice()}
        ${this._renderSizeField()}
        ${this._renderQuantityStepper(99)}
        ${t?O`
              <button
                class="btn btn-primary quick-place"
                ?disabled=${!i||!e.name?.trim()||this._loading}
                @click=${()=>this._placeQuick(t)}
              >
                <span class="quick-place-where">
                  ${this._loading?O`<span class="loading-spinner"></span>${this._addProgress&&this._quantity>1?O` ${this._addProgress}/${this._quantity}`:U}`:this._t("ui.addWine.quickPutIn",{label:t.label})}
                </span>
                <span class="quick-place-why">
                  ${i?t.insteadOf?this._t("ui.addWine.quickInstead",{label:t.insteadOf}):t.reason:this._t("ui.addWine.quickTooMany",{n:t.room,count:this._quantity})}
                </span>
              </button>
            `:O`<div class="quick-none">${this._t("ui.addWine.quickNoSuggestion")}</div>`}
        ${this._error?O`<div class="error-msg">${this._error}</div>`:U}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" ?disabled=${this._loading} @click=${this._quickRestart}>
          ${this._t("ui.addWine.back")}
        </button>
        <button class="btn btn-outline" ?disabled=${this._loading} @click=${()=>this._goToStep("details")}>
          ${this._t("ui.addWine.quickAllDetails")}
        </button>
        <button
          class="btn ${t?"btn-outline":"btn-primary"}"
          ?disabled=${!e.name?.trim()||this._loading}
          @click=${()=>this._goToStep("location")}
        >
          ${this._t("ui.addWine.quickOtherPlace")}
        </button>
      </div>
    `}_renderDetailsStep(){return O`
      <div class="dialog-body">
        ${this._renderIdentityFields()}

        <div class="form-row">
          <div class="form-group">
            <label>${this._t("ui.addWine.currentValueLabel")}</label>
            <input
              type="number"
              step="0.01"
              .value=${this._wineData.retail_price?.toString()||""}
              @input=${e=>this._updateField("retail_price",parseFloat(e.target.value)||null)}
            />
            ${this._renderVivinoPrice()}
          </div>
          <div class="form-group">
            <label>${this._t("ui.addWine.regionLabel")}</label>
            <input
              type="text"
              .value=${this._wineData.region||""}
              @input=${e=>this._updateField("region",e.target.value)}
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${this._t("ui.addWine.countryLabel")}</label>
            <input
              type="text"
              .value=${this._wineData.country||""}
              @input=${e=>this._updateField("country",e.target.value)}
            />
          </div>
          ${this._renderSizeField()}
        </div>

        <div class="form-group">
          <label>${Me(this._wineData.type,!1,this.hass?.language)}</label>
          <input
            type="text"
            .value=${this._wineData.grape_variety||""}
            @input=${e=>this._updateField("grape_variety",e.target.value)}
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${this._t("ui.wineDetail.alcoholLabel")}</label>
            <input
              type="text"
              placeholder="${this._t("ui.wineDetail.alcoholPlaceholder")}"
              .value=${this._wineData.alcohol||""}
              @input=${e=>this._updateField("alcohol",e.target.value)}
            />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.servingTempLabel")}</label>
            <input
              type="text"
              placeholder="${this._t("ui.wineDetail.servingTempPlaceholder")}"
              .value=${this._wineData.serving_temp||""}
              @input=${e=>this._updateField("serving_temp",e.target.value)}
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>${this._t(this._wineData.gift?"ui.wineDetail.receivedDateLabel":"ui.addWine.purchaseDateLabel")}</label>
            <input
              type="date"
              .value=${this._wineData.purchase_date||""}
              @input=${e=>this._updateField("purchase_date",e.target.value)}
            />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.drinkFromLabel")}</label>
            <input
              type="text"
              placeholder="${this._t("ui.wineDetail.drinkFromPlaceholder")}"
              .value=${this._drinkFrom()}
              @input=${e=>this._updateDrinkWindowPart("from",e.target.value)}
            />
          </div>
          <div class="form-group">
            <label>${this._t("ui.addWine.drinkByLabel")}</label>
            <input
              type="text"
              placeholder="${this._t("ui.addWine.drinkByPlaceholder")}"
              .value=${this._wineData.drink_by||""}
              @input=${e=>this._updateDrinkWindowPart("by",e.target.value)}
            />
          </div>
          <div class="form-group">
            <label>${this._t("ui.wineDetail.peakWindowLabel")}</label>
            <input
              type="text"
              placeholder="${this._t("ui.wineDetail.peakWindowPlaceholder")}"
              .value=${this._wineData.peak_window||""}
              @input=${e=>this._updateField("peak_window",e.target.value)}
            />
          </div>
        </div>

        <div class="form-group">
          <label>${this._t("ui.addWine.notesLabel")}</label>
          <textarea
            .value=${this._wineData.notes||""}
            @input=${e=>this._updateField("notes",e.target.value)}
          ></textarea>
        </div>

        <div class="rating-section">
          <div class="rating-label">${this._t("ui.addWine.myRatingLabel")}</div>
          <star-rating
            .value=${this._wineData.user_rating||0}
            @rating-change=${e=>this._updateField("user_rating",e.detail.value||null)}
          ></star-rating>
        </div>
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${()=>this._quick&&this._wineData.name?this._backToReview():this._goToStep("scan")}>
          ${this._t("ui.addWine.back")}
        </button>
        ${this.buyListMode?U:O`
              <button
                class="btn btn-primary"
                style="background: #e65100;"
                @click=${this._quickAddToBuyList}
                ?disabled=${!this._wineData.name||this._loading}
                title="${this._t("ui.addWine.buyListBtnTitle")}"
              >
                ${this._loading?O`<span class="loading-spinner"></span>`:this._t("ui.addWine.buyListBtn")}
              </button>
            `}
        <button
          class="btn btn-primary"
          @click=${()=>this._goToStep(this.buyListMode?"confirm":"location")}
          ?disabled=${!this._wineData.name}
        >
          ${this._t("ui.addWine.next")}
        </button>
      </div>
    `}_renderSuggestions(){const e=ri(this._wineData,this.wines,this.cabinets,3,this.hass?.language,this.bottleSizes);if(!e.length)return U;const t=ft(this._wineData),i="same-type"===e[0].tier,n=e=>e.usage.full?this._t("ui.addWine.fullUsage",{used:e.usage.used,capacity:e.usage.capacity}):Number.isFinite(e.usage.free)?1===e.usage.free?this._t("ui.addWine.oneFree"):this._t("ui.addWine.nFree",{n:e.usage.free}):this._t("ui.addWine.room");return O`
      <div class="suggest-strip">
        <div class="suggest-title">
          ${i?this._t("ui.addWine.suggestedTitleByType"):this._t("ui.addWine.suggestedTitle")}
        </div>
        ${e.map(e=>{const a=!!t&&_t(t,e.container);return O`
            <button
              class="suggest-item ${e.usage.full?"full":""} ${a?"selected":""}"
              ?disabled=${e.usage.full}
              @click=${()=>this._applyContainer(e.container)}
            >
              <span class="suggest-where">${e.label}</span>
              <span class="suggest-why">${e.reason}</span>
              <span class="suggest-space ${e.usage.full||e.usage.free<=1?"tight":""}">
                ${n(e)}
              </span>
            </button>
            ${e.alternative?O`
                  <div class="suggest-alt">
                    ${i?this._t("ui.addWine.noRoomPutIn"):this._t("ui.addWine.noRoomSplit")}
                    <button @click=${()=>this._applyContainer(e.alternative.container)}>
                      ${e.alternative.label}
                    </button>
                    (${1===e.alternative.free?this._t("ui.addWine.oneFree"):this._t("ui.addWine.nFree",{n:e.alternative.free})})${this._t("ui.addWine.orFreeSlotFirst")}
                  </div>
                `:U}
          `})}
      </div>
    `}_renderSlotPicker(e){const{row:t,col:i,zone:n}=this._wineData,a=new Map((e.storage_rows||[]).map(e=>[e.row,e])),s=Oe(e).length>0,o=!n&&null!=t&&null!=i,r=this._fits(e),l=n||o||!r?null:zt(e,this.wines),d=e.depth||1,c=o?this._t("ui.addWine.slotSelected",{row:t+1,col:i+1}):n?this._zonePositionLabel(e):l?this._t("ui.addWine.nextOpenSlotHint",{row:l.row+1,col:l.col+1}):this._t(s&&r?"ui.addWine.gridFull":"ui.addWine.pickZoneOrSlot"),h=(n,a)=>{const s=kt({cabinetId:e.id,kind:"slot",zone:"",row:n,col:a},e,this.wines),c=this.wines.filter(t=>t.cabinet_id===e.id&&!t.zone&&t.row===n&&t.col===a).sort((e,t)=>(e.depth||0)-(t.depth||0)),h=c[0]?.type,p=o&&t===n&&i===a,u=!!l&&l.row===n&&l.col===a,g=c.length?this._t("ui.addWine.slotUsed",{row:n+1,col:a+1,used:s.used,depth:d,names:c.map(e=>e.name).join(", ")}):this._t("ui.addWine.slotFree",{row:n+1,col:a+1}),v=h?Le[h]||Le.red:"",b=h?Re[h]||Re.red:"";return O`
        <button
          type="button"
          class="slot-cell ${r?"":"refused"} ${c.length?"filled":""} ${p?"selected":""} ${u?"next":""}"
          style=${v?`--slot-color:${v};--slot-ink:${b}`:""}
          ?disabled=${s.full||!r}
          aria-pressed=${p?"true":"false"}
          aria-label=${g}
          title=${r?g:`${g} — ${this._t("ui.bottleSizes.noPlace")}`}
          @click=${()=>{this._error="",this._wineData={...this._wineData,row:n,col:a,zone:"",depth:s.nextDepth}}}
        >${p?"✓":d>1&&s.used?`${s.used}/${d}`:""}</button>
      `};return O`
      <div class="slot-picker" role="group" aria-label=${this._t("ui.addWine.slotGridLabel",{cabinet:e.name})}>
        <div class="slot-rows" style="--slot-cols:${e.cols}">
          ${Array.from({length:e.rows},(t,i)=>{const s=a.get(i);if(s&&("shelf"===s.type||"stepped"===s.type))return this._renderShelfPicker(e,s);if(s){const t=this._zoneUsage(s),i=this._fits(e,`storage-${s.row}`),a=n===`storage-${s.row}`;return O`
                <button
                  type="button"
                  class="slot-zone ${i?"":"refused"} ${a?"selected":""}"
                  ?disabled=${(t.full||!i)&&!a}
                  aria-pressed=${a?"true":"false"}
                  title=${i?t.full?this._t("ui.addWine.fullTitle"):"":this._t("ui.bottleSizes.noPlace")}
                  @click=${()=>this._selectZone(s)}
                >
                  ${a?"✓ ":""}${this._zoneShortLabel(s)}
                  <span class="slot-zone-count">${t.used}/${t.capacity}</span>
                </button>
              `}return O`
              <div class="slot-row">
                ${Array.from({length:Ve(e,i)},(e,t)=>h(i,t))}
              </div>
            `})}
        </div>
      </div>
      ${c?O`<div class="slot-status" role="status">${c}</div>`:U}
    `}_renderShelfPicker(e,t){const i=`storage-${t.row}`,n=this._zoneUsage(t),a=this._zoneShortLabel(t),s=this._fits(e,i),o=new Map(this.wines.filter(t=>t.cabinet_id===e.id&&t.zone===i).map(e=>[e.depth||0,e]));let r;if("shelf"===t.type){const e=Be(t.shelf_levels);r=(t.shelf_levels||[]).map((t,i)=>{const n=e.find(e=>e.level===i&&"front"===e.lane),a=e.find(e=>e.level===i&&"back"===e.lane);return De(n,a,i).map(({lane:e,index:t})=>({depth:("front"===e?n:a).start+t,small:"back"===e}))})}else r=Fe(t.stepped_levels).map(e=>Array.from({length:e.size},(t,i)=>({depth:e.start+i,small:!1})));const l=Math.max(1,...r.map(e=>e.reduce((e,t)=>e+(t.small?.75:1),0))),d=Math.max(1,...r.map(e=>e.length)),c=({depth:e,small:n})=>{const a=o.get(e),r=this._wineData.zone===i&&(this._wineData.depth||0)===e,l=this._zoneSlotLabel(t,e),d=a?`${l} — ${a.name}`:l,c=a?Le[a.type]||Le.red:"";return O`
        <button
          type="button"
          class="slot-cell ${s?"":"refused"} ${n?"back":""} ${a?"filled":""} ${r?"selected":""}"
          style=${c?`--slot-color:${c}`:""}
          ?disabled=${!!a||!s}
          aria-pressed=${r?"true":"false"}
          aria-label=${d}
          title=${s?d:`${d} — ${this._t("ui.bottleSizes.noPlace")}`}
          @click=${()=>{this._error="",this._wineData={...this._wineData,zone:i,row:null,col:null,depth:e}}}
        >${r?"✓":""}</button>
      `};return O`
      <div class="slot-shelf" role="group" aria-label=${a}>
        <div class="slot-shelf-label">
          <span>${a}</span>
          <span class="slot-zone-count">${n.used}/${n.capacity}</span>
        </div>
        <div class="slot-boards" style="--slot-units:${l};--slot-items:${d}">
          ${r.filter(e=>e.length).reverse().map(e=>O`<div class="slot-row">${e.map(c)}</div>`)}
        </div>
      </div>
    `}_zoneSlotLabel(e,t){const i=e=>t>=e.start&&t<e.start+e.size;if("shelf"===e.type){const n=Be(e.shelf_levels).find(i);if(n){return`${this._t("ui.card.shelfGroupHeader",{n:n.level+1,lane:this._t("front"===n.lane?"ui.card.shelfFront":"ui.card.shelfBack")})} · ${this._t("ui.addWine.zoneSlot",{n:t-n.start+1})}`}}else if("stepped"===e.type){const n=Fe(e.stepped_levels).find(i);if(n)return`${this._t("ui.card.steppedGroupHeader",{n:n.level+1})} · ${this._t("ui.addWine.zoneSlot",{n:t-n.start+1})}`}return""}_zonePositionLabel(e){const t=bt(e,this._wineData.zone||"");return t?[this._zoneShortLabel(t),this._zoneSlotLabel(t,this._wineData.depth||0)].filter(Boolean).join(" · "):""}_zoneShortLabel(e){return e.name?e.name:"box"===e.type?this._t("ui.addWine.boxShort"):"shelf"===e.type?this._t("ui.addWine.shelfShort"):this._t("stepped"===e.type?"storageRowType.stepped":"storageRowType.bulk")}_renderLocationStep(){const e=this.cabinets.find(e=>e.id===this._wineData.cabinet_id);return O`
      <div class="dialog-body">
        <div style="font-weight: 500; margin-bottom: 8px">${this._t("ui.addWine.chooseLocation")}</div>
        <div style="font-size: 0.85em; color: var(--wc-text-secondary); margin-bottom: 12px">
          ${this._t("ui.addWine.selectCabinetHint")}
        </div>

        ${this._renderSuggestions()}

        <div class="location-grid">
          ${this.cabinets.map(e=>O`
              <div
                class="location-cabinet ${this._wineData.cabinet_id===e.id?"selected":""} ${this._fitsSomewhere(e)?"":"refused"}"
                title=${this._fitsSomewhere(e)?"":this._t("ui.bottleSizes.noPlace")}
                @click=${()=>{this._fitsSomewhere(e)&&(this._error="",this._wineData={...this._wineData,cabinet_id:e.id,row:null,col:null,zone:""})}}
              >
                <div class="cab-name">${e.name}</div>
                <div class="cab-info">${Ie(e)||e.storage_rows?.length?this._t("ui.addWine.slotsTotal",{n:Oe(e).length*(e.depth||1)+(e.storage_rows||[]).reduce((e,t)=>e+vt(t),0)}):this._t("ui.addWine.slotsCount",{rows:e.rows,cols:e.cols})}</div>
              </div>
            `)}
        </div>

        ${e?this._renderSlotPicker(e):U}
        ${this._error?O`<div class="error-msg">${this._error}</div>`:U}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${()=>this._quick?this._backToReview():this._goToStep("details")}>
          ${this._t("ui.addWine.back")}
        </button>
        <button class="btn btn-primary" @click=${()=>this._onLocationNext()}>
          ${this._t("ui.addWine.next")}
        </button>
      </div>
    `}_onLocationNext(){let e=this._wineData;const t=this.cabinets.find(t=>t.id===e.cabinet_id),i=e=>null==e||isNaN(e),n=!!e.zone||!i(e.row);if(!t||this._fits(t,e.zone)){if(t&&!e.zone&&i(e.row)&&i(e.col)){const i=zt(t,this.wines);if(!i)return void(this._error=this._t("ui.addWine.gridFull"));e={...e,row:i.row,col:i.col},this._wineData=e}if(!e.cabinet_id||e.zone||!i(e.row)&&!i(e.col)){if(t&&!e.zone&&null!=e.row&&null!=e.col){if(e.row<0||e.row>=t.rows||e.col<0||e.col>=Ve(t,e.row))return void(this._error=e.row>=0&&e.row<t.rows&&Ve(t,e.row)<t.cols?this._t("ui.addWine.slotOutsideRow",{cabinet:t.name,row:e.row+1,n:Ve(t,e.row)}):this._t("ui.addWine.slotOutside",{cabinet:t.name,rows:t.rows,cols:t.cols}));if((t.storage_rows||[]).some(t=>t.row===e.row))return void(this._error=this._t("ui.addWine.rowIsBinOrBox"));const i=new Set(this.wines.filter(t=>t.cabinet_id===e.cabinet_id&&t.row===e.row&&t.col===e.col).map(e=>e.depth||0)),n=t.depth||1;let a=0;for(;i.has(a);)a++;if(a>=n)return void(this._error=this._t("ui.addWine.slotFull",{row:e.row+1,col:e.col+1,used:i.size,depth:n}));this._wineData={...this._wineData,depth:a}}this._error="",this._goToStep("confirm")}else this._error=this._t("ui.addWine.pickZoneOrSlot")}else this._error=this._t(!n&&this._fitsSomewhere(t)?"ui.addWine.pickZoneOrSlot":"ui.bottleSizes.noPlace")}_renderQuantityStepper(e){return O`
      <div class="qty-row">
        <span class="qty-label">${this._t("ui.addWine.bottlesLabel")}</span>
        <div class="qty-stepper">
          <button
            class="qty-btn"
            ?disabled=${this._quantity<=1}
            @click=${()=>this._setQuantity(this._quantity-1)}
          >−</button>
          <input
            class="qty-input"
            type="number"
            min="1"
            max=${e}
            .value=${String(this._quantity)}
            @change=${e=>this._setQuantity(Number(e.target.value))}
          />
          <button
            class="qty-btn"
            ?disabled=${this._quantity>=e}
            @click=${()=>this._setQuantity(this._quantity+1)}
          >+</button>
        </div>
      </div>
    `}_renderQuantityPicker(){const e=this._availableSlots(),t=null===e?99:Math.max(1,Math.min(99,e)),i=this._wineData.cabinet_id?this._planSlots(this._quantity):null;return O`
      ${this._renderQuantityStepper(t)}
      <div class="qty-hint">
        ${null===e?this._t("ui.addWine.identicalUnassigned"):0===e?this._t("ui.addWine.destinationFull"):O`${this._t("ui.addWine.slotsFreeHere",{n:e,plural:e>1?"s":""})}
              ${i&&i.length>1?this._t("ui.addWine.consecutiveSlots",{n:i.length}):""}`}
      </div>
    `}_renderConfirmStep(){const e=this.cabinets.find(e=>e.id===this._wineData.cabinet_id)?.name||this._t("wineLocation.unassigned"),t=this.cabinets.find(e=>e.id===this._wineData.cabinet_id),i=(this._wineData.zone?t?.storage_rows.find(e=>`storage-${e.row}`===this._wineData.zone):void 0)?this._zonePositionLabel(t):null!=this._wineData.row&&null!=this._wineData.col?this._t("ui.addWine.posRowCol",{row:(this._wineData.row??0)+1,col:(this._wineData.col??0)+1}):this._t("ui.addWine.notSpecified");return O`
      <div class="dialog-body">
        <div style="font-weight: 500; margin-bottom: 12px">${this._t("ui.addWine.confirmAndAdd")}</div>

        <div class="confirm-summary">
          <div class="summary-row">
            <span class="summary-label">${this._t("ui.addWine.nameLabel")}</span>
            <span class="summary-value">${this._wineData.name}</span>
          </div>
          ${this._wineData.winery?O`
                <div class="summary-row">
                  <span class="summary-label">${je(this._wineData.type,this.hass?.language)}</span>
                  <span class="summary-value">${this._wineData.winery}</span>
                </div>
              `:U}
          ${this._wineData.vintage?O`
                <div class="summary-row">
                  <span class="summary-label">${this._t("ui.addWine.vintageLabel")}</span>
                  <span class="summary-value">${this._wineData.vintage}</span>
                </div>
              `:U}
          <div class="summary-row">
            <span class="summary-label">${this._t("ui.addWine.typeLabel")}</span>
            <span class="summary-value">
              ${Ee(this.hass?.language)[this._wineData.type||"red"]}
            </span>
          </div>
          ${this.bottleSizes.enabled?O`
                <div class="summary-row">
                  <span class="summary-label">${this._t("ui.bottleSizes.fieldLabel")}</span>
                  <span class="summary-value">
                    ${Nt(jt(this.bottleSizes,this._wineData.bottle_size),this.bottleSizes,this.hass?.language)}
                  </span>
                </div>
              `:U}
          ${this.buyListMode?U:O`
                <div class="summary-row">
                  <span class="summary-label">${this._t("ui.addWine.cabinetLabel")}</span>
                  <span class="summary-value">${e}</span>
                </div>
                <div class="summary-row">
                  <span class="summary-label">${this._t("ui.addWine.positionLabel")}</span>
                  <span class="summary-value">${i}</span>
                </div>
              `}
          ${this._wineData.user_rating?O`
                <div class="summary-row">
                  <span class="summary-label">${this._t("ui.addWine.myRatingLabel")}</span>
                  <span class="summary-value">${this._wineData.user_rating}/5</span>
                </div>
              `:U}
        </div>

        ${this.buyListMode?U:this._renderQuantityPicker()}

        ${this._error?O`<div class="error-msg">${this._error}</div>`:U}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${()=>this._goToStep(this.buyListMode?"details":"location")}>
          ${this._t("ui.addWine.back")}
        </button>
        <button class="btn btn-primary" @click=${this._addWine}>
          ${this._loading?O`<span class="loading-spinner"></span>${this._addProgress&&this._quantity>1?O` ${this._addProgress}/${this._quantity}`:U}`:this.buyListMode?this._t("ui.addWine.titleBuyList"):this._quantity>1?this._t("ui.addWine.addNBottles",{n:this._quantity}):this._t("ui.addWine.title")}
        </button>
      </div>
    `}render(){return this.open?O`
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" @click=${e=>e.stopPropagation()}>
          ${ge(this._close,this._t("ui.common.close"))}
          <div class="dialog-header">${this.buyListMode?this._t("ui.addWine.titleBuyList"):this._t("ui.addWine.title")}</div>
          ${this._renderStepIndicator()}
          ${"scan"===this._step?this._renderScanStep():U}
          ${"review"===this._step?this._renderReviewStep():U}
          ${"details"===this._step?this._renderDetailsStep():U}
          ${"location"===this._step?this._renderLocationStep():U}
          ${"confirm"===this._step?this._renderConfirmStep():U}
        </div>
      </div>
    `:U}};Vn.styles=[ve,o`
      .step-indicator {
        display: flex;
        justify-content: center;
        gap: 8px;
        padding: 12px 20px;
      }

      .step-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--wc-border);
        transition: all 0.2s;
      }

      .step-dot.active {
        background: var(--wc-primary);
        width: 24px;
        border-radius: 4px;
      }

      .step-dot.done {
        background: var(--wc-primary);
      }

      .scan-section {
        padding: 16px 20px;
      }

      .scan-options {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-bottom: 16px;
      }

      .scan-option {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px;
        border: 2px solid rgba(255, 255, 255, 0.2);
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.2s;
        background: rgba(255, 255, 255, 0.06);
        color: var(--wc-text);
        text-align: left;
        font-size: 0.95em;
        width: 100%;
      }

      .scan-option:hover {
        border-color: var(--wc-primary);
        background: rgba(255, 255, 255, 0.12);
      }

      .scan-option-icon {
        font-size: 1.5em;
        flex-shrink: 0;
      }

      .scan-option-text {
        flex: 1;
      }

      .scan-option-title {
        font-weight: 600;
        margin-bottom: 2px;
      }

      .scan-option-desc {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .scan-option.disabled {
        opacity: 0.5;
        cursor: default;
      }

      .barcode-input-row {
        display: flex;
        gap: 8px;
        margin-top: 12px;
      }

      .barcode-input-row input {
        flex: 1;
        padding: 10px 14px;
        border: 2px solid var(--wc-border);
        border-radius: 10px;
        font-size: 1em;
        text-align: center;
        letter-spacing: 2px;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        box-sizing: border-box;
      }

      .barcode-input-row input:focus {
        border-color: var(--wc-primary);
        outline: none;
      }

      .or-divider {
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 14px 0;
        color: var(--wc-text-secondary);
        font-size: 0.85em;
      }

      .or-divider::before,
      .or-divider::after {
        content: "";
        flex: 1;
        height: 1px;
        background: var(--wc-border);
      }

      .search-input {
        width: 100%;
        padding: 10px 14px;
        border: 2px solid var(--wc-border);
        border-radius: 10px;
        font-size: 1em;
        box-sizing: border-box;
        background: var(--wc-field-bg);
        color: var(--wc-text);
      }

      .search-input:focus {
        border-color: var(--wc-primary);
        outline: none;
      }

      .lookup-result {
        background: rgba(114, 47, 55, 0.05);
        border: 1px solid rgba(114, 47, 55, 0.2);
        border-radius: 10px;
        padding: 12px;
        margin-top: 12px;
        text-align: left;
      }

      .lookup-result .result-name {
        font-weight: 600;
        font-size: 1em;
      }

      .lookup-result .result-detail {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        margin-top: 2px;
      }

      .location-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
        gap: 8px;
        margin-top: 12px;
      }

      .suggest-strip {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-bottom: 14px;
        padding: 10px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        background: rgba(114, 47, 55, 0.04);
      }

      .suggest-title {
        font-size: 0.75em;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--wc-text-secondary);
      }

      .suggest-item {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 8px;
        width: 100%;
        text-align: left;
        font: inherit;
        color: inherit;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-field-bg);
        padding: 8px 10px;
        cursor: pointer;
        transition: all 0.15s;
      }

      .suggest-item:hover:not(.full) {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.08);
      }

      .suggest-item.selected {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.12);
      }

      .suggest-item.full {
        cursor: default;
        opacity: 0.65;
      }

      .suggest-item.full .suggest-where {
        text-decoration: line-through;
      }

      .suggest-where {
        font-weight: 600;
        font-size: 0.85em;
      }

      .suggest-why {
        flex: 1 1 130px;
        font-size: 0.78em;
        color: var(--wc-text-secondary);
      }

      .suggest-space {
        font-size: 0.75em;
        white-space: nowrap;
        color: var(--wc-text-secondary);
      }

      .suggest-space.tight {
        color: #c62828;
      }

      .suggest-alt {
        margin: -2px 0 2px 10px;
        font-size: 0.75em;
        color: var(--wc-text-secondary);
      }

      .suggest-alt button {
        font: inherit;
        color: var(--wc-primary);
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        text-decoration: underline;
      }

      .review-photo {
        display: block;
        width: 72px;
        height: 72px;
        object-fit: cover;
        border-radius: 10px;
        margin: 0 auto 12px;
      }

      /* In the quick review the price hint stands between two fields. */
      .dialog-body > .price-hint {
        margin: 0 0 14px;
      }

      .quick-place {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        width: 100%;
        margin-top: 14px;
        padding: 12px 14px;
        text-align: left;
        white-space: normal;
      }

      .quick-place-where {
        font-size: 1.05em;
        font-weight: 700;
      }

      .quick-place-why {
        font-size: 0.85em;
        font-weight: 400;
        opacity: 0.9;
      }

      .quick-none {
        margin-top: 14px;
        text-align: center;
        font-size: 0.85em;
        color: var(--wc-text-secondary);
      }

      .location-cabinet {
        border: 2px solid var(--wc-border);
        border-radius: 10px;
        padding: 12px;
        text-align: center;
        cursor: pointer;
        transition: all 0.2s;
      }

      .location-cabinet:hover {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.05);
      }

      .slot-cell.refused:disabled,
      .slot-zone.refused:disabled,
      .location-cabinet.refused {
        opacity: 0.3;
        cursor: not-allowed;
      }

      .location-cabinet.selected {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.1);
      }

      .location-cabinet .cab-name {
        font-weight: 600;
        font-size: 0.9em;
      }

      .location-cabinet .cab-info {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        margin-top: 4px;
      }

      .slot-picker {
        margin-top: 12px;
        padding: 8px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        overflow-x: auto;
      }

      .slot-rows {
        --slot-gap: 4px;
        display: flex;
        flex-direction: column;
        gap: var(--slot-gap);
        /* A wide rack scrolls sideways rather than shrinking past a fingertip. */
        min-width: calc(var(--slot-cols) * (28px + var(--slot-gap)));
      }

      .slot-row {
        display: flex;
        justify-content: center;
        gap: var(--slot-gap);
      }

      .slot-cell {
        flex: 0 1 calc((100% - (var(--slot-cols) - 1) * var(--slot-gap)) / var(--slot-cols));
        box-sizing: border-box;
        min-width: 0;
        max-width: 56px;
        height: 32px;
        padding: 0;
        border: 1px dashed var(--wc-text-secondary);
        border-radius: 6px;
        background: transparent;
        color: var(--wc-text);
        font: inherit;
        font-size: 0.7em;
        cursor: pointer;
      }

      .slot-cell.filled {
        border: 1px solid rgba(0, 0, 0, 0.25);
        background: var(--slot-color);
        color: var(--slot-ink);
      }

      .slot-cell.next {
        border: 2px solid var(--wc-primary);
      }

      .slot-cell:disabled,
      .slot-zone:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }

      .slot-cell.selected,
      .slot-zone.selected {
        border: 2px solid var(--wc-primary);
        background: var(--wc-primary);
        color: #fff;
        /* A red bottle is nearly the same colour; the ring tells them apart. */
        box-shadow: 0 0 0 2px var(--wc-text);
      }

      .slot-cell:focus-visible,
      .slot-zone:focus-visible {
        outline: 2px solid var(--wc-primary);
        outline-offset: 2px;
      }

      .slot-zone {
        min-height: 32px;
        padding: 4px 10px;
        border: 1px solid var(--wc-border);
        border-radius: 6px;
        background: rgba(114, 47, 55, 0.08);
        color: var(--wc-text);
        font: inherit;
        font-size: 0.8em;
        cursor: pointer;
      }

      .slot-shelf {
        padding: 4px 6px 8px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
      }

      .slot-shelf-label {
        margin-bottom: 4px;
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        text-align: center;
      }

      .slot-boards {
        --slot-gap: 3px;
        --slot-size: calc((100% - (var(--slot-items) - 1) * var(--slot-gap)) / var(--slot-units));
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: calc(var(--slot-units) * 22px + var(--slot-items) * var(--slot-gap));
      }

      .slot-boards .slot-cell {
        flex: 0 0 min(var(--slot-size), 56px);
      }

      .slot-boards .slot-cell.back {
        flex-basis: min(calc(var(--slot-size) * 0.75), 42px);
      }

      .slot-zone-count {
        margin-left: 6px;
        opacity: 0.75;
      }

      .slot-status {
        margin-top: 6px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .price-hint {
        margin-top: 6px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .price-hint-btn {
        display: block;
        margin-top: 6px;
        padding: 4px 10px;
        border: 1px solid var(--wc-primary);
        border-radius: 6px;
        background: transparent;
        color: var(--wc-primary);
        font: inherit;
        cursor: pointer;
      }

      .error-msg {
        color: #c62828;
        font-size: 0.85em;
        margin-top: 8px;
      }

      .loading-spinner {
        display: inline-block;
        width: 20px;
        height: 20px;
        border: 2px solid var(--wc-border);
        border-top-color: var(--wc-primary);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .qty-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-top: 14px;
      }

      .qty-label {
        font-size: 0.85em;
        font-weight: 500;
        color: var(--wc-text-secondary);
      }

      .qty-stepper {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .qty-btn {
        width: 32px;
        height: 32px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        font-size: 1.1em;
        line-height: 1;
        cursor: pointer;
      }

      .qty-btn:hover:not(:disabled) {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
      }

      .qty-btn:disabled {
        opacity: 0.4;
        cursor: default;
      }

      .qty-input {
        width: 56px;
        padding: 6px 4px;
        text-align: center;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        font-size: 1em;
        font-weight: 600;
      }

      .qty-hint {
        margin-top: 6px;
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        line-height: 1.4;
      }

      .confirm-summary {
        background: rgba(128, 128, 128, 0.08);
        border-radius: 10px;
        padding: 16px;
      }

      .confirm-summary .summary-row {
        display: flex;
        justify-content: space-between;
        padding: 4px 0;
        font-size: 0.9em;
      }

      .confirm-summary .summary-label {
        color: var(--wc-text-secondary);
      }

      .confirm-summary .summary-value {
        font-weight: 500;
      }

      .label-loading {
        text-align: center;
        padding: 20px;
      }

      .label-loading .loading-spinner {
        width: 32px;
        height: 32px;
        border-width: 3px;
      }

      .camera-actions {
        display: flex;
        gap: 8px;
        justify-content: center;
        padding: 8px 0;
      }

      .rating-section {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid var(--wc-border);
      }

      .rating-label {
        font-size: 0.85em;
        font-weight: 500;
        color: var(--wc-text-secondary);
        margin-bottom: 6px;
      }

      .search-results {
        margin-top: 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 280px;
        overflow-y: auto;
      }

      .search-results-label {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        margin-bottom: 2px;
      }

      .search-result-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.15s;
        background: transparent;
        text-align: left;
        color: var(--wc-text);
        width: 100%;
        box-sizing: border-box;
      }

      .search-result-item:hover {
        border-color: var(--wc-primary);
        background: var(--wc-hover);
      }

      .search-result-thumb {
        width: 36px;
        height: 48px;
        border-radius: 4px;
        object-fit: cover;
        flex-shrink: 0;
        background: rgba(128, 128, 128, 0.1);
      }

      .search-result-info {
        flex: 1;
        min-width: 0;
      }

      .search-result-name {
        font-weight: 600;
        font-size: 0.9em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .search-result-meta {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin-top: 2px;
      }

      .search-result-rating {
        font-size: 0.8em;
        font-weight: 600;
        color: #f5a623;
        flex-shrink: 0;
      }
    `,be],e([he({type:Boolean})],Vn.prototype,"open",void 0),e([he({attribute:!1})],Vn.prototype,"hass",void 0),e([he({attribute:!1})],Vn.prototype,"cabinets",void 0),e([he({attribute:!1})],Vn.prototype,"wines",void 0),e([he({attribute:!1})],Vn.prototype,"preselectedCabinet",void 0),e([he({attribute:!1})],Vn.prototype,"preselectedRow",void 0),e([he({attribute:!1})],Vn.prototype,"preselectedCol",void 0),e([he({attribute:!1})],Vn.prototype,"preselectedZone",void 0),e([he({attribute:!1})],Vn.prototype,"preselectedDepth",void 0),e([he({type:Boolean})],Vn.prototype,"buyListMode",void 0),e([he({type:Boolean})],Vn.prototype,"quickAdd",void 0),e([he({type:Boolean})],Vn.prototype,"enableWhisky",void 0),e([he({type:Boolean})],Vn.prototype,"enableCider",void 0),e([he({attribute:!1})],Vn.prototype,"bottleSizes",void 0),e([he({type:String})],Vn.prototype,"defaultWineType",void 0),e([pe()],Vn.prototype,"_step",void 0),e([pe()],Vn.prototype,"_scanMode",void 0),e([pe()],Vn.prototype,"_barcode",void 0),e([pe()],Vn.prototype,"_loading",void 0),e([pe()],Vn.prototype,"_quantity",void 0),e([pe()],Vn.prototype,"_addProgress",void 0),e([pe()],Vn.prototype,"_lookupResult",void 0),e([pe()],Vn.prototype,"_wineData",void 0),e([pe()],Vn.prototype,"_error",void 0),e([pe()],Vn.prototype,"_hasGemini",void 0),e([pe()],Vn.prototype,"_hasLabelScan",void 0),e([pe()],Vn.prototype,"_vivinoLabelScan",void 0),e([pe()],Vn.prototype,"_labelLoading",void 0),e([pe()],Vn.prototype,"_captureStage",void 0),e([pe()],Vn.prototype,"_frontImageRaw",void 0),e([pe()],Vn.prototype,"_showBackPrompt",void 0),e([pe()],Vn.prototype,"_searchResults",void 0),e([pe()],Vn.prototype,"_unknownVolume",void 0),e([pe()],Vn.prototype,"_vivinoOffer",void 0),e([pe()],Vn.prototype,"_vivinoPriceLoading",void 0),Vn=e([le("add-wine-dialog")],Vn);let In=class extends oe{constructor(){super(...arguments),this.value="",this.filter="all",this.drinkFilter="",this.foodFilter="",this.typeCounts=null,this.drinkCounts=null,this.foodCounts=null,this.enableWhisky=!1,this.enableCider=!1}_t(e,t){return xe(e,this.hass?.language,t)}_emit(e){const t=this.shadowRoot?.querySelector("input");this.dispatchEvent(new CustomEvent("search-change",{detail:{query:t?.value||"",filter:this.filter,drinkFilter:this.drinkFilter,foodFilter:this.foodFilter,...e},bubbles:!0,composed:!0}))}_onInput(e){this._emit({query:e.target.value})}_clear(){this._emit({query:""});const e=this.shadowRoot?.querySelector("input");e&&(e.value="",e.focus())}_onFilterChange(e){this.filter=e,this._emit({filter:e})}_onDrinkFilterChange(e){this.drinkFilter=this.drinkFilter===e?"":e,this._emit({drinkFilter:this.drinkFilter})}_renderFoodFilter(){const e=this.foodCounts;if(!e)return U;const t=[...new Set([...Object.keys(e),...this.foodFilter?[this.foodFilter]:[]])];if(!t.length)return U;const i=e=>ct(e)?this._t(`foodCategory.${e}`):e;return O`
      <select
        class="type-chip food-select ${this.foodFilter?"active":""}"
        aria-label=${this._t("ui.inventory.pairsWith")}
        @change=${e=>this._emit({foodFilter:e.target.value})}
      >
        <option value="" ?selected=${!this.foodFilter}>🍽️ ${this._t("ui.inventory.pairsWith")}</option>
        ${t.sort((e,t)=>i(e).localeCompare(i(t))).map(t=>O`<option value=${t} ?selected=${this.foodFilter===t}>
            ${ht[t]??"🍽️"} ${i(t)} (${e[t]??0})
          </option>`)}
      </select>
    `}_count(e,t){return e?O`<span class="chip-count">${e[t]??0}</span>`:U}render(){const e=[{id:"all",label:this._t("ui.inventory.preset.allLabel")},{id:"red",label:this._t("wineType.red")},{id:"white",label:this._t("wineType.white")},{id:"rosé",label:this._t("wineType.rosé")},{id:"sparkling",label:this._t("wineType.sparkling")},{id:"dessert",label:this._t("wineType.dessert")},...this.enableWhisky?[{id:"whisky",label:this._t("wineType.whisky")},{id:"spirit",label:this._t("wineType.spirit")}]:[],...this.enableCider?[{id:"cider",label:this._t("wineType.cider")}]:[]];return O`
      <div class="search-container">
        <div class="search-input-wrapper">
          <span class="search-icon">🔍</span>
          <input
            type="search"
            placeholder="${this._t("ui.inventory.searchPlaceholder")}"
            enterkeyhint="search"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            .value=${this.value}
            @input=${this._onInput}
          />
          ${this.value?O`
                <button class="search-clear" title="${this._t("ui.common.clearSearch")}" aria-label="${this._t("ui.common.clearSearch")}" @click=${this._clear}>
                  ✕
                </button>
              `:U}
        </div>
        <div class="filter-chips">
          ${e.map(e=>O`
              <button
                class="type-chip ${"all"===e.id?"all":""} ${this.filter===e.id?"active":""}"
                style=${We(e.id)}
                @click=${()=>this._onFilterChange(e.id)}
              >
                ${e.label}${this._count(this.typeCounts,e.id)}
              </button>
            `)}
          ${[{id:"D",key:"drinkNow",color:"#2e7d32"},{id:"H",key:"hold",color:"#1565c0"},{id:"P",key:"pastPeak",color:"#c62828"},{id:"year",key:"thisYear",color:"#e65100"},{id:"peak",key:"atPeak",color:"#1b5e20"}].map((e,t)=>O`
              <button
                class="type-chip drink-chip ${0===t?"first":""} ${this.drinkFilter===e.id?"active":""}"
                style="--chip-color:${e.color};--chip-tint:${e.color}22;--chip-glow:${e.color}66;--chip-ink:#fff"
                @click=${()=>this._onDrinkFilterChange(e.id)}
              >
                <span class="drink-dot"></span>${this._t(`ui.disposition.${e.key}`)}${this._count(this.drinkCounts,e.id)}
              </button>
            `)}
          ${this._renderFoodFilter()}
        </div>
      </div>
    `}};var En;In.styles=[ve,me,o`
      :host {
        display: block;
      }

      /* The chips and the field used to share one non-wrapping row. Six chips
         that refuse to break left the input 46px wide on a phone, of which two
         were usable for text. The field keeps a floor and the chips drop to
         their own line rather than crushing it. */
      .search-container {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 0 16px 8px;
        align-items: center;
      }

      .search-input-wrapper {
        flex: 1 1 220px;
        min-width: 0;
        position: relative;
      }

      .search-icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--wc-text-secondary);
        font-size: 0.9em;
        pointer-events: none;
      }

      input {
        width: 100%;
        padding: 8px 38px 8px 32px;
        border: 1px solid var(--wc-border);
        border-radius: 20px;
        font-size: 0.9em;
        background: var(--wc-field-bg);
        box-shadow: var(--wc-sheen);
        color: var(--wc-text);
        box-sizing: border-box;
        transition: border-color 0.2s, box-shadow 0.2s;
      }

      input:focus {
        border-color: var(--wc-primary-text);
        box-shadow: 0 0 0 3px rgba(154, 74, 84, 0.2);
        outline: none;
      }

      /* Safari zooms the whole page when a focused field computes under 16px,
         which is the other half of "the search box is unusable on my phone".
         Touch pointers only, so the desktop field keeps its size. */
      @media (pointer: coarse) {
        input {
          font-size: 16px;
        }
      }

      /* One clear button, ours: WebKit's own only appears on some platforms
         and would sit on top of this one where it does. */
      input::-webkit-search-cancel-button,
      input::-webkit-search-decoration {
        -webkit-appearance: none;
        appearance: none;
      }

      /* 30px rather than the icon's visual size: this is a thumb target on the
         device where the field was unusable in the first place. */
      .search-clear {
        position: absolute;
        right: 5px;
        top: 50%;
        transform: translateY(-50%);
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--wc-text-secondary);
        font-size: 0.8em;
        line-height: 1;
        cursor: pointer;
        padding: 0;
      }

      .search-clear:hover {
        background: rgba(114, 47, 55, 0.12);
        color: var(--wc-text);
      }

      .filter-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      /* The drinking-status chips share the type chips' row and look, with
         a little extra room before the first one to set them apart. */
      .drink-chip.first {
        margin-left: 8px;
      }

      .chip-count {
        opacity: 0.7;
        font-variant-numeric: tabular-nums;
      }

      .food-select {
        max-width: 100%;
        min-width: 0;
        font-family: inherit;
        text-overflow: ellipsis;
      }

      .drink-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--chip-color);
      }

      .type-chip.active .drink-dot {
        background: #fff;
      }

      /* Touch: room for the 44px clear button inside the field. */
      @media (pointer: coarse) {
        input {
          padding-right: 52px;
        }
        .search-clear {
          right: 0;
        }
      }
    `,be],e([he({attribute:!1})],In.prototype,"hass",void 0),e([he({type:String})],In.prototype,"value",void 0),e([he({type:String})],In.prototype,"filter",void 0),e([he({type:String})],In.prototype,"drinkFilter",void 0),e([he({type:String})],In.prototype,"foodFilter",void 0),e([he({attribute:!1})],In.prototype,"typeCounts",void 0),e([he({attribute:!1})],In.prototype,"drinkCounts",void 0),e([he({attribute:!1})],In.prototype,"foodCounts",void 0),e([he({type:Boolean})],In.prototype,"enableWhisky",void 0),e([he({type:Boolean})],In.prototype,"enableCider",void 0),In=e([le("wine-search-bar")],In);const jn=50,Mn=e=>"box"===e||"bulk"===e;let Nn=En=class extends oe{constructor(){super(...arguments),this.open=!1,this.cabinets=[],this.wines=[],this.bottleSizes=Tt,this.enableWhisky=!1,this.enableCider=!1,this.hasGemini=!1,this._mode="list",this._editCabinet={},this._primaryStorageRows=[],this._secondaryStorageRows=[],this._primaryStyle="grid",this._secondaryStyle="none",this._secondaryPosition="below",this._secondaryGridRows=1,this._rowCols=[],this._slotSizes={primary:[],secondary:[]},this._slotRules={primary:{},secondary:{}},this._deleteCabinet=null,this._loading=!1,this._error=""}_t(e,t){return xe(e,this.hass?.language,t)}updated(e){e.has("open")&&this.open&&(this._mode="list",this._error="")}_close(){this._mode="list",this._error="",this.dispatchEvent(new CustomEvent("close"))}_notifyUpdate(){this.dispatchEvent(new CustomEvent("racks-updated",{bubbles:!0,composed:!0}))}_winesInCabinet(e){return this.wines.filter(t=>t.cabinet_id===e).length}_rowsFor(e){return"primary"===e?this._primaryStorageRows:this._secondaryStorageRows}_setRowsFor(e,t){"primary"===e?this._primaryStorageRows=t:this._secondaryStorageRows=t}_sensorEntityIds(e){const t=this.hass?.states||{};return Object.keys(t).filter(i=>i.startsWith("sensor.")&&t[i]?.attributes?.device_class===e).sort((e,i)=>(t[e].attributes.friendly_name||e).localeCompare(t[i].attributes.friendly_name||i))}_renderSensorPickers(){const e=this.hass?.states||{},t=t=>e[t]?.attributes?.friendly_name||t,i=this._editCabinet,n=i.temp_sensor_entity_id||"",a=i.humidity_sensor_entity_id||"",s=this._sensorEntityIds("temperature"),o=this._sensorEntityIds("humidity"),r=e=>{const t=parseFloat(e.replace(",","."));return Number.isFinite(t)?t:null},l=[n===Fi?i.temp_manual_at:null,a===Fi?i.humidity_manual_at:null].filter(e=>!!e).sort().reverse()[0];return O`
      <div class="sensor-picker-row">
        <div class="sensor-picker-wrap">
          <span>🌡️</span>
          <select
            class="sensor-select"
            @change=${e=>this._editCabinet={...this._editCabinet,temp_sensor_entity_id:e.target.value}}
          >
            <option value="" ?selected=${!n}>${this._t("ui.rack.sensorNone")}</option>
            <option value=${Fi} ?selected=${n===Fi}>✍️ ${this._t("ui.rack.sensorManual")}</option>
            ${s.map(e=>O`<option value=${e} ?selected=${n===e}>${t(e)}</option>`)}
          </select>
          ${n===Fi?O`<input
                  class="sensor-manual-input"
                  type="number"
                  step="0.5"
                  .value=${i.temp_manual_value?.toString()??""}
                  @input=${e=>this._editCabinet={...this._editCabinet,temp_manual_value:r(e.target.value)}}
                />${Ai(this.hass)?"°F":"°C"}`:U}
        </div>
        <div class="sensor-picker-wrap">
          <span>💧</span>
          <select
            class="sensor-select"
            @change=${e=>this._editCabinet={...this._editCabinet,humidity_sensor_entity_id:e.target.value}}
          >
            <option value="" ?selected=${!a}>${this._t("ui.rack.sensorNone")}</option>
            <option value=${Fi} ?selected=${a===Fi}>✍️ ${this._t("ui.rack.sensorManual")}</option>
            ${o.map(e=>O`<option value=${e} ?selected=${a===e}>${t(e)}</option>`)}
          </select>
          ${a===Fi?O`<input
                  class="sensor-manual-input"
                  type="number"
                  step="1"
                  .value=${i.humidity_manual_value?.toString()??""}
                  @input=${e=>this._editCabinet={...this._editCabinet,humidity_manual_value:r(e.target.value)}}
                />%`:U}
        </div>
      </div>
      ${l?O`<div class="sensor-manual-note">
            ${this._t("ui.rack.manualLastEntry",{date:new Date(l).toLocaleString(this.hass?.language,{dateStyle:"medium",timeStyle:"short"})})}
          </div>`:U}
    `}_styleFor(e){return"primary"===e?this._primaryStyle:this._secondaryStyle}_shelfRows(e){return this._rowsFor(e).filter(e=>"shelf"===e.type)}_bulkRow(e){return this._rowsFor(e).find(e=>"bulk"===e.type)}_boxRow(e){return this._rowsFor(e).find(e=>"box"===e.type)}_steppedRows(e){return this._rowsFor(e).filter(e=>"stepped"===e.type)}_slotRowCount(e){const t=this._styleFor(e);return"none"===t?0:"grid"===t?"primary"===e?this._editCabinet.rows||1:this._secondaryGridRows:"shelf"===t?Math.max(1,this._shelfRows(e).length):"stepped"===t?Math.max(1,this._steppedRows(e).length):1}_slotFinalRows(e,t){const i=this._slotShapeRows(e,t),n={...this._savesSizes()?{accepted_sizes:this._slotSizes[e]}:{},...this._savesRules()?{placement_rules:this._slotRules[e]}:{}};return i.map(e=>({...e,...n}))}_savesSizes(){return this.bottleSizes.enabled||this._slotSizes.primary.length>0||this._slotSizes.secondary.length>0}_finalAcceptedSizes(){return this._slotSizes[this._gridSlot()]}_gridSlot(){return"grid"!==this._primaryStyle&&"grid"===this._secondaryStyle?"secondary":"primary"}_savesRules(){return Jt(this._slotRules.primary)||Jt(this._slotRules.secondary)||!!this._editCabinet.placement_rules||(this._editCabinet.storage_rows||[]).some(e=>e.placement_rules)}_setRules(e,t){this._slotRules={...this._slotRules,[e]:{...this._slotRules[e],...t}}}_toggleSize(e,t){const i=this._slotSizes[e],n=i.includes(t)?i.filter(e=>e!==t):[...i,t];this._slotSizes={...this._slotSizes,[e]:n}}_slotShapeRows(e,t){const i=this._styleFor(e);if("none"===i||"grid"===i)return[];if("shelf"===i)return this._shelfRows(e).map((e,i)=>({...e,row:t+i}));if("stepped"===i)return this._steppedRows(e).map((e,i)=>({...e,row:t+i}));const n="bulk"===i?this._bulkRow(e):this._boxRow(e);return n?[{...n,row:t}]:[]}_finalStorageRows(){const e="none"!==this._secondaryStyle;if(e&&"above"===this._secondaryPosition){return[...this._slotFinalRows("secondary",0),...this._slotFinalRows("primary",this._slotRowCount("secondary"))]}return[...this._slotFinalRows("primary",0),...e?this._slotFinalRows("secondary",this._slotRowCount("primary")):[]]}_finalRows(){return this._slotRowCount("primary")+this._slotRowCount("secondary")}_finalCols(){return"grid"===this._primaryStyle||"grid"===this._secondaryStyle?this._editCabinet.cols||8:1}_primarySlots(e){return Ve({cols:this._editCabinet.cols||8,row_cols:this._rowCols},e)}_primaryStaggered(){const e=this._editCabinet.cols||8;return Array.from({length:this._editCabinet.rows||1},(e,t)=>this._primarySlots(t)).some(t=>t<e)}_finalRowCols(){if("grid"!==this._primaryStyle||!this._primaryStaggered())return[];const e=Array.from({length:this._finalRows()},()=>this._finalCols()),t="none"!==this._secondaryStyle&&"above"===this._secondaryPosition?this._slotRowCount("secondary"):0;for(let i=0;i<(this._editCabinet.rows||1);i++)e[t+i]=this._primarySlots(i);return e}_setRowSlots(e,t){const i=this._editCabinet.cols||1,n=Array.from({length:this._editCabinet.rows||1},(e,t)=>this._primarySlots(t));n[e]=Math.max(1,Math.min(i,t)),this._rowCols=n}_toggleStagger(){const e=this._editCabinet.cols||1;this._primaryStaggered()||e<2?this._rowCols=[]:this._rowCols=Array.from({length:this._editCabinet.rows||1},(t,i)=>i%2?e-1:e)}_finalDepth(){return("grid"===this._primaryStyle||"grid"===this._secondaryStyle)&&this._editCabinet.depth||1}static _capacityOf(e){return"box"===e.type?(e.boxes||[]).reduce((e,t)=>e+t,0):"shelf"===e.type?(e.shelf_levels||[]).reduce((e,t)=>e+t.front+t.back,0):"stepped"===e.type?(e.stepped_levels||[]).reduce((e,t)=>e+t,0):e.capacity||0}_displacedWines(){const e=this._editCabinet.id;if(!e)return[];const t=this._finalRows(),i=this._finalCols(),n=this._finalDepth(),a=this._finalStorageRows(),s={cols:i,row_cols:this._finalRowCols()};return this.wines.filter(i=>{if(i.cabinet_id!==e)return!1;if(i.zone){const e=a.find(e=>`storage-${e.row}`===i.zone);return!e||(i.depth||0)>=En._capacityOf(e)}return null!=i.row&&null!=i.col&&(i.row>=t||i.col>=Ve(s,i.row)||((i.depth||0)>=n||a.some(e=>e.row===i.row)))})}_startAdd(){this._mode="add",this._error="",this._editCabinet={name:"",rows:1,cols:8,depth:1,has_bottom_zone:!1,bottom_zone_name:""},this._primaryStorageRows=[],this._secondaryStorageRows=[],this._primaryStyle="grid",this._secondaryStyle="none",this._secondaryPosition="below",this._secondaryGridRows=1,this._rowCols=[],this._slotSizes={primary:[],secondary:[]},this._slotRules={primary:{},secondary:{}}}_startEdit(e){this._mode="edit",this._error="",this._editCabinet={...e};const t=e.rows||0,i=(e.storage_rows||[]).map(e=>"box"!==e.type||e.boxes?"shelf"!==e.type||e.shelf_levels?"stepped"!==e.type||e.stepped_levels?{...e}:{...e,stepped_levels:Pe(e.capacity||5,3)}:{...e,shelf_levels:[{front:e.capacity||4,back:0}]}:{...e,boxes:[e.capacity||12]}).sort((e,t)=>e.row-t.row),n=new Map(i.map(e=>[e.row,e])),a=[];let s=0;for(;s<t;){const e=s,i=n.get(s);if(i){const o=i.type,r=[];do{r.push(n.get(s)),s++}while(!Mn(o)&&s<t&&n.get(s)?.type===o);a.push({style:o,rows:r,start:e,size:s-e})}else{for(;s<t&&!n.has(s);)s++;a.push({style:"grid",rows:[],start:e,size:s-e})}}this._rowCols=[],this._slotSizes={primary:[...e.accepted_sizes||[]],secondary:[]},this._slotRules={primary:{...e.placement_rules},secondary:{}};const o=(t,i)=>{if(i){const n=i.rows[0]?.accepted_sizes??e.accepted_sizes??[];this._slotSizes={...this._slotSizes,[t]:[...n]};const a=i.rows[0]?.placement_rules??e.placement_rules??{};this._slotRules={...this._slotRules,[t]:{...a}}}if("primary"===t&&"grid"===i?.style&&(this._editCabinet={...this._editCabinet,rows:i.size},Ie(e)&&(this._rowCols=Array.from({length:i.size},(t,n)=>Ve(e,i.start+n)))),!i)return void("primary"===t?(this._primaryStyle="grid",this._primaryStorageRows=[]):(this._secondaryStyle="none",this._secondaryStorageRows=[]));const n=i.rows.map((e,t)=>({...e,row:t}));"primary"===t?(this._primaryStyle=i.style,this._primaryStorageRows=n):(this._secondaryStyle=i.style,this._secondaryStorageRows=n,this._secondaryGridRows="grid"===i.style?Math.max(1,i.size):1)};if(a.length<=1)o("primary",a[0]),o("secondary",void 0),this._secondaryPosition="below";else if(2===a.length){const[e,t]=a,i=Mn(e.style)!==Mn(t.style)?Mn(t.style):e.size>=t.size;o("primary",i?e:t),o("secondary",i?t:e),this._secondaryPosition=i?"below":"above"}else this._primaryStyle="grid",this._primaryStorageRows=[],this._secondaryStyle="none",this._secondaryStorageRows=[],this._secondaryPosition="below"}static _buildAlternatingLevels(e,t,i){const n=Math.max(0,e),a=Math.max(0,t);return Array.from({length:Math.max(1,i)},(e,t)=>t%2==0?{front:n,back:a}:{front:a,back:n})}_sharedShelfFrontBack(e){const t=this._shelfRows(e)[0]?.shelf_levels?.[0];return{front:t?.front??4,back:t?.back??0}}_applySharedFrontBack(e,t,i){const n=Math.max(0,t),a=Math.max(0,i);this._setRowsFor(e,this._rowsFor(e).map(e=>{if("shelf"!==e.type)return e;const t=En._buildAlternatingLevels(n,a,e.shelf_levels?.length||1),i=t.reduce((e,t)=>e+t.front+t.back,0);return{...e,shelf_levels:t,capacity:i}}))}_setSharedFront(e,t){this._applySharedFrontBack(e,t,this._sharedShelfFrontBack(e).back)}_setSharedBack(e,t){this._applySharedFrontBack(e,this._sharedShelfFrontBack(e).front,t)}_setShelfLevelCountAt(e,t,i){i=Math.max(1,Math.min(6,i));const{front:n,back:a}=this._sharedShelfFrontBack(e),s=this._shelfRows(e);if(!s[t])return;const o=En._buildAlternatingLevels(n,a,i),r=o.reduce((e,t)=>e+t.front+t.back,0);s[t]={...s[t],shelf_levels:o,capacity:r},this._setRowsFor(e,[...this._rowsFor(e).filter(e=>"shelf"!==e.type),...s])}_setShelfCount(e,t){t=Math.max(1,Math.min(20,t));const{front:i,back:n}=this._sharedShelfFrontBack(e),a=this._shelfRows(e),s=Array.from({length:t},(e,t)=>{const s=a[t],o=En._buildAlternatingLevels(i,n,s?.shelf_levels?.length||1),r=o.reduce((e,t)=>e+t.front+t.back,0);return{row:t,name:s?.name||"",type:"shelf",capacity:r,shelf_levels:o}});this._setRowsFor(e,[...this._rowsFor(e).filter(e=>"shelf"!==e.type),...s])}_updateShelfName(e,t,i){const n=this._shelfRows(e).map((e,n)=>n===t?{...e,name:i}:e);this._setRowsFor(e,[...this._rowsFor(e).filter(e=>"shelf"!==e.type),...n])}_setBulkCapacity(e,t){t=Math.max(1,Math.min(500,t));const i={row:0,name:this._bulkRow(e)?.name||"",type:"bulk",capacity:t};this._setRowsFor(e,[...this._rowsFor(e).filter(e=>"bulk"!==e.type),i])}_updateBoxCount(e,t){const i=this._boxRow(e),n=[...i?.boxes||[6]];for(;n.length<t;)n.push(6);for(;n.length>t;)n.pop();const a=n.reduce((e,t)=>e+t,0),s={row:0,name:i?.name||"",type:"box",capacity:a,boxes:n};this._setRowsFor(e,[...this._rowsFor(e).filter(e=>"box"!==e.type),s])}_updateBoxSize(e,t,i){const n=this._boxRow(e),a=[...n?.boxes||[6]];a[t]=i;const s=a.reduce((e,t)=>e+t,0),o={row:0,name:n?.name||"",type:"box",capacity:s,boxes:a};this._setRowsFor(e,[...this._rowsFor(e).filter(e=>"box"!==e.type),o])}_sharedSteppedFirstRow(e){return this._steppedRows(e)[0]?.stepped_levels?.[0]??5}_applySharedSteppedFirstRow(e,t){const i=Math.max(1,Math.min(30,t));this._setRowsFor(e,this._rowsFor(e).map(e=>{if("stepped"!==e.type)return e;const t=Pe(i,e.stepped_levels?.length||1),n=t.reduce((e,t)=>e+t,0);return{...e,stepped_levels:t,capacity:n}}))}_setSteppedRowCountAt(e,t,i){i=Math.max(1,Math.min(10,i));const n=this._sharedSteppedFirstRow(e),a=this._steppedRows(e);if(!a[t])return;const s=Pe(n,i),o=s.reduce((e,t)=>e+t,0);a[t]={...a[t],stepped_levels:s,capacity:o},this._setRowsFor(e,[...this._rowsFor(e).filter(e=>"stepped"!==e.type),...a])}_setSteppedCount(e,t){t=Math.max(1,Math.min(20,t));const i=this._sharedSteppedFirstRow(e),n=this._steppedRows(e),a=Array.from({length:t},(e,t)=>{const a=n[t],s=Pe(i,a?.stepped_levels?.length||3),o=s.reduce((e,t)=>e+t,0);return{row:t,name:a?.name||"",type:"stepped",capacity:o,stepped_levels:s}});this._setRowsFor(e,[...this._rowsFor(e).filter(e=>"stepped"!==e.type),...a])}_updateSteppedName(e,t,i){const n=this._steppedRows(e).map((e,n)=>n===t?{...e,name:i}:e);this._setRowsFor(e,[...this._rowsFor(e).filter(e=>"stepped"!==e.type),...n])}_lazyInitSlot(e,t){"shelf"===t&&0===this._shelfRows(e).length?this._setShelfCount(e,1):"bulk"!==t||this._bulkRow(e)?"box"!==t||this._boxRow(e)?"stepped"===t&&0===this._steppedRows(e).length&&this._setSteppedCount(e,1):this._updateBoxCount(e,1):this._setBulkCapacity(e,20)}_setPrimaryStyle(e){e!==this._primaryStyle&&(this._primaryStyle=e,Mn(e)&&(this._secondaryStyle="none"),this._lazyInitSlot("primary",e))}_setSecondaryStyle(e){this._secondaryStyle=e,"none"!==e&&this._lazyInitSlot("secondary",e)}_setSecondaryPosition(e){this._secondaryPosition=e}_setSecondaryGridRows(e){this._secondaryGridRows=Math.max(1,Math.min(10,e))}_startDelete(e){this._mode="delete-confirm",this._error="",this._deleteCabinet=e}_addRow(){const e=this._editCabinet.rows||1;e>=jn||this._finalRows()>=jn||(this._primaryStaggered()&&(this._rowCols=[...Array.from({length:e},(e,t)=>this._primarySlots(t)),this._primarySlots(Math.max(0,e-2))]),this._editCabinet={...this._editCabinet,rows:e+1})}_removeRow(){const e=this._editCabinet.rows||1;e<=1||(this._rowCols=this._rowCols.slice(0,e-1),this._editCabinet={...this._editCabinet,rows:e-1})}_addCol(){const e=this._editCabinet.cols||1;e>=jn||(this._editCabinet={...this._editCabinet,cols:e+1})}_removeCol(){const e=this._editCabinet.cols||1;e<=1||(this._editCabinet={...this._editCabinet,cols:e-1})}_typeRows(e){const t=e.target,i=Math.min(jn,Math.max(1,Math.round(Number(t.value))||1));for(let e=-1;this._editCabinet.rows!==e&&(this._editCabinet.rows||1)!==i;)e=this._editCabinet.rows||1,e<i?this._addRow():this._removeRow();t.value=String(this._editCabinet.rows||1)}_typeCols(e){const t=e.target,i=Math.min(jn,Math.max(1,Math.round(Number(t.value))||1));this._editCabinet={...this._editCabinet,cols:i},t.value=String(i)}_addDepth(){const e=this._editCabinet.depth||1;e>=6||(this._editCabinet={...this._editCabinet,depth:e+1})}_removeDepth(){const e=this._editCabinet.depth||1;e<=1||(this._editCabinet={...this._editCabinet,depth:e-1})}async _saveAdd(){this._loading=!0,this._error="";try{const e=await this.hass.callWS({type:"wine_cellar/add_cabinet",cabinet:{name:this._editCabinet.name||this._t("ui.rack.newRackName"),rows:this._finalRows(),cols:this._finalCols(),depth:this._finalDepth(),has_bottom_zone:!1,bottom_zone_name:"",storage_rows:this._finalStorageRows(),row_cols:this._finalRowCols(),order:this.cabinets.length,orientation:"vertical",layout:this._editCabinet.layout||"auto",temp_sensor_entity_id:this._editCabinet.temp_sensor_entity_id||"",humidity_sensor_entity_id:this._editCabinet.humidity_sensor_entity_id||"",temp_manual_value:this._editCabinet.temp_sensor_entity_id===Fi?this._editCabinet.temp_manual_value??null:null,humidity_manual_value:this._editCabinet.humidity_sensor_entity_id===Fi?this._editCabinet.humidity_manual_value??null:null,...this._savesSizes()||this._editCabinet.accepted_sizes?.length?{accepted_sizes:this._finalAcceptedSizes()}:{},...this._savesRules()?{placement_rules:this._slotRules[this._gridSlot()]}:{}}});if(e?.error)throw new Error(e.error);this._notifyUpdate(),this._mode="list"}catch{this._error=this._t("ui.rack.failedToAddRack")}this._loading=!1}async _saveEdit(){this._loading=!0,this._error="";try{const e=this._editCabinet.id,t=this._displacedWines(),i=await this.hass.callWS({type:"wine_cellar/update_cabinet",cabinet_id:e,updates:{name:this._editCabinet.name,rows:this._finalRows(),cols:this._finalCols(),depth:this._finalDepth(),has_bottom_zone:!1,bottom_zone_name:"",storage_rows:this._finalStorageRows(),row_cols:this._finalRowCols(),orientation:"vertical",layout:this._editCabinet.layout||"auto",temp_sensor_entity_id:this._editCabinet.temp_sensor_entity_id||"",humidity_sensor_entity_id:this._editCabinet.humidity_sensor_entity_id||"",temp_manual_value:this._editCabinet.temp_sensor_entity_id===Fi?this._editCabinet.temp_manual_value??null:null,humidity_manual_value:this._editCabinet.humidity_sensor_entity_id===Fi?this._editCabinet.humidity_manual_value??null:null,...this._savesSizes()||this._editCabinet.accepted_sizes?.length?{accepted_sizes:this._finalAcceptedSizes()}:{},...this._savesRules()?{placement_rules:this._slotRules[this._gridSlot()]}:{}}});if(i?.error)throw new Error(i.error);for(const e of t)await this.hass.callWS({type:"wine_cellar/update_wine",wine_id:e.id,updates:{cabinet_id:"",row:null,col:null,zone:"",depth:0}});this._notifyUpdate(),this._mode="list"}catch{this._error=this._t("ui.rack.failedToUpdateRack")}this._loading=!1}async _confirmDelete(){if(this._deleteCabinet){this._loading=!0,this._error="";try{await this.hass.callWS({type:"wine_cellar/remove_cabinet",cabinet_id:this._deleteCabinet.id}),this._notifyUpdate(),this._mode="list",this._deleteCabinet=null}catch{this._error=this._t("ui.rack.failedToDeleteRack")}this._loading=!1}}async _moveUp(e){const t=[...this.cabinets].sort((e,t)=>e.order-t.order),i=t.findIndex(t=>t.id===e.id);if(i<=0)return;const n=t[i-1];try{await Promise.all([this.hass.callWS({type:"wine_cellar/update_cabinet",cabinet_id:e.id,updates:{order:n.order}}),this.hass.callWS({type:"wine_cellar/update_cabinet",cabinet_id:n.id,updates:{order:e.order}})]),this._notifyUpdate()}catch{this._error=this._t("ui.rack.failedToReorderRacks")}}async _moveDown(e){const t=[...this.cabinets].sort((e,t)=>e.order-t.order),i=t.findIndex(t=>t.id===e.id);if(i<0||i>=t.length-1)return;const n=t[i+1];try{await Promise.all([this.hass.callWS({type:"wine_cellar/update_cabinet",cabinet_id:e.id,updates:{order:n.order}}),this.hass.callWS({type:"wine_cellar/update_cabinet",cabinet_id:n.id,updates:{order:e.order}})]),this._notifyUpdate()}catch{this._error=this._t("ui.rack.failedToReorderRacks")}}_rowPattern(e){const t=Array.from({length:e.rows},(t,i)=>Ve(e,i));return t.length>6?`${t.slice(0,4).join("/")}/…`:t.join("/")}_renderList(){const e=[...this.cabinets].sort((e,t)=>e.order-t.order);return O`
      <div class="dialog-body">
        <div class="rack-list">
          ${e.map((t,i)=>{const n=t.storage_rows||[],a=(t.rows||0)>n.length,s=new Map;for(const e of n)s.set(e.type,(s.get(e.type)||0)+1);return O`
                <div class="rack-item">
                  <div class="rack-info">
                    <div class="rack-name">${t.name}</div>
                    <div class="rack-meta">
                      ${a?O`${Ie(t)?this._t("ui.rack.staggeredRows",{rows:t.rows,pattern:this._rowPattern(t)}):this._t("ui.rack.gridDimensions",{rows:t.rows,cols:t.cols})}${(t.depth||1)>1?this._t("ui.rack.gridDeepSuffix",{depth:t.depth}):""}`:U}
                      ${this._t("ui.rack.bottlesCountSuffix",{n:this._winesInCabinet(t.id),plural:1===this._winesInCabinet(t.id)?"":"s"})}
                      ${[...s.entries()].map(([e,t])=>"shelf"===e?this._t(1===t?"ui.rack.shelfCountSuffixOne":"ui.rack.shelfCountSuffixMany",{n:t}):"box"===e?this._t(1===t?"ui.rack.boxCountSuffixOne":"ui.rack.boxCountSuffixMany",{n:t}):"")}
                    </div>
                  </div>
                  <div class="rack-actions">
                    <button
                      class="small-btn"
                      @click=${()=>this._moveUp(t)}
                      ?disabled=${0===i}
                      title="${this._t("ui.rack.moveUpTitle")}"
                    >↑</button>
                    <button
                      class="small-btn"
                      @click=${()=>this._moveDown(t)}
                      ?disabled=${i===e.length-1}
                      title="${this._t("ui.rack.moveDownTitle")}"
                    >↓</button>
                    <button
                      class="small-btn"
                      @click=${()=>this._startEdit(t)}
                    >${this._t("ui.common.edit")}</button>
                    <button
                      class="small-btn danger"
                      @click=${()=>this._startDelete(t)}
                    >${this._t("ui.rack.delBtn")}</button>
                  </div>
                </div>
              `})}

          <button class="add-rack-btn" @click=${this._startAdd}>
            ${this._t("ui.rack.addRackBtn")}
          </button>
        </div>
      </div>
      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${this._close}>${this._t("ui.common.close")}</button>
      </div>
    `}_renderSlotForm(e){const t=this._styleFor(e),i=this._editCabinet.cols||8,n=this._editCabinet.depth||1;if("grid"===t){if("secondary"===e)return O`
          <div class="stepper-row">
            <div class="stepper-wrap">
              <div class="stepper-label">${this._t("ui.rack.rowsLabel")}</div>
              <div class="stepper">
                <button class="stepper-btn" @click=${()=>this._setSecondaryGridRows(this._secondaryGridRows-1)} ?disabled=${this._secondaryGridRows<=1}>−</button>
                <span class="stepper-value">${this._secondaryGridRows}</span>
                <button class="stepper-btn" @click=${()=>this._setSecondaryGridRows(this._secondaryGridRows+1)} ?disabled=${this._secondaryGridRows>=10}>+</button>
              </div>
            </div>
          </div>
          <p style="font-size:0.75em;color:var(--wc-text-secondary);margin:0">${this._t("ui.rack.secondaryGridHint")}</p>
        `;const t=this._editCabinet.rows||1;return O`
        <div class="grid-editor-title">${this._t("ui.rack.gridLayoutTitle")}</div>
        <div class="stepper-row">
          <div class="stepper-wrap">
            <div class="stepper-label">${this._t("ui.rack.rowsLabel")}</div>
            <div class="stepper">
              <button class="stepper-btn" @click=${this._removeRow} ?disabled=${t<=1}>−</button>
              <input class="stepper-value" type="number" inputmode="numeric" min="1" max=${jn}
                aria-label=${this._t("ui.rack.rowsLabel")} .value=${String(t)} @change=${this._typeRows} />
              <button class="stepper-btn" @click=${this._addRow} ?disabled=${this._finalRows()>=jn}>+</button>
            </div>
          </div>
          <div class="stepper-wrap">
            <div class="stepper-label">${this._t("ui.rack.columnsLabel")}</div>
            <div class="stepper">
              <button class="stepper-btn" @click=${this._removeCol} ?disabled=${i<=1}>−</button>
              <input class="stepper-value" type="number" inputmode="numeric" min="1" max=${jn}
                aria-label=${this._t("ui.rack.columnsLabel")} .value=${String(i)} @change=${this._typeCols} />
              <button class="stepper-btn" @click=${this._addCol} ?disabled=${i>=jn}>+</button>
            </div>
          </div>
          <div class="stepper-wrap">
            <div class="stepper-label">${this._t("ui.rack.depthLabel")}</div>
            <div class="stepper">
              <button class="stepper-btn" @click=${this._removeDepth} ?disabled=${n<=1}>−</button>
              <span class="stepper-value">${n}</span>
              <button class="stepper-btn" @click=${this._addDepth} ?disabled=${n>=6}>+</button>
            </div>
          </div>
        </div>

        <button
          class="small-btn stagger-btn ${this._primaryStaggered()?"active":""}"
          ?disabled=${i<2}
          @click=${this._toggleStagger}
          title="${this._t("ui.rack.staggeredHint")}"
        >${this._primaryStaggered()?this._t("ui.rack.staggeredReset"):this._t("ui.rack.staggeredBtn")}</button>

        <!-- Visual grid preview -->
        <div class="grid-preview">
          ${Array.from({length:t},(e,t)=>{const n=this._primarySlots(t),a=23*(Math.min(i,15)-Math.min(n,15))/2;return O`
              <div class="grid-preview-row">
                <span class="grid-preview-label">R${t+1}</span>
                ${a?O`<span style="width:${a}px;flex-shrink:0"></span>`:U}
                ${Array.from({length:Math.min(n,15)},()=>O`<div class="grid-preview-cell"></div>`)}
                ${n>15?O`<span style="font-size:0.65em;color:var(--wc-text-secondary)">+${n-15}</span>`:U}
                ${this._primaryStaggered()?O`
                      <div class="row-cap-stepper" style="margin-left:${a+8}px">
                        <button class="stepper-btn-sm" ?disabled=${n<=1} @click=${()=>this._setRowSlots(t,n-1)}>−</button>
                        <span class="stepper-val-sm">${n}</span>
                        <button class="stepper-btn-sm" ?disabled=${n>=i} @click=${()=>this._setRowSlots(t,n+1)}>+</button>
                      </div>`:U}
              </div>
            `})}
        </div>
      `}if("shelf"===t){const t=this._sharedShelfFrontBack(e),i=this._shelfRows(e);return O`
        <div class="stepper-row">
          <div class="stepper-wrap">
            <div class="stepper-label">${this._t("ui.rack.shelfCountLabel")}</div>
            <div class="stepper">
              <button class="stepper-btn" @click=${()=>this._setShelfCount(e,i.length-1)} ?disabled=${i.length<=1}>−</button>
              <span class="stepper-value">${i.length}</span>
              <button class="stepper-btn" @click=${()=>this._setShelfCount(e,i.length+1)} ?disabled=${i.length>=20}>+</button>
            </div>
          </div>
          <div class="stepper-wrap">
            <div class="stepper-label">${this._t("ui.rack.shelfFrontLabel")}</div>
            <div class="stepper">
              <button class="stepper-btn" @click=${()=>this._setSharedFront(e,t.front-1)} ?disabled=${t.front<=0}>−</button>
              <span class="stepper-value">${t.front}</span>
              <button class="stepper-btn" @click=${()=>this._setSharedFront(e,t.front+1)} ?disabled=${t.front>=30}>+</button>
            </div>
          </div>
          <div class="stepper-wrap">
            <div class="stepper-label">${this._t("ui.rack.shelfBackLabel")}</div>
            <div class="stepper">
              <button class="stepper-btn" @click=${()=>this._setSharedBack(e,t.back-1)} ?disabled=${t.back<=0}>−</button>
              <span class="stepper-value">${t.back}</span>
              <button class="stepper-btn" @click=${()=>this._setSharedBack(e,t.back+1)} ?disabled=${t.back>=30}>+</button>
            </div>
          </div>
        </div>
        <p style="font-size:0.75em;color:var(--wc-text-secondary);margin:0 0 8px">${this._t("ui.rack.shelfAlternateHint")}</p>

        <!-- Name + row count per shelf — front/back are shared above,
             but how many boards each shelf has is its own choice. -->
        <div class="row-list">
          ${i.map((t,i)=>{const n=t.shelf_levels?.length||1;return O`
              <div class="row-entry storage">
                <span class="row-num">${i+1}</span>
                <input
                  type="text"
                  class="row-name-input"
                  style="flex:1"
                  .value=${t.name||""}
                  @input=${t=>this._updateShelfName(e,i,t.target.value)}
                  placeholder="${this._t("ui.rack.shelfNamePlaceholder",{n:i+1})}"
                />
                <span class="row-type-info" style="flex:0;font-size:0.7em">${this._t("ui.rack.shelfLevelsLabel")}</span>
                <div class="row-cap-stepper">
                  <button class="stepper-btn-sm" @click=${()=>this._setShelfLevelCountAt(e,i,n-1)} ?disabled=${n<=1}>−</button>
                  <span class="stepper-val-sm">${n}</span>
                  <button class="stepper-btn-sm" @click=${()=>this._setShelfLevelCountAt(e,i,n+1)} ?disabled=${n>=6}>+</button>
                </div>
                <span class="row-type-info" style="flex:0">= ${t.capacity}</span>
              </div>
            `})}
        </div>
      `}if("bulk"===t){const t=this._bulkRow(e)?.capacity||20;return O`
        <div class="stepper-row">
          <div class="stepper-wrap">
            <div class="stepper-label">${this._t("ui.rack.bulkCapacityLabel")}</div>
            <div class="stepper">
              <button class="stepper-btn" @click=${()=>this._setBulkCapacity(e,t-1)} ?disabled=${t<=1}>−</button>
              <span class="stepper-value">${t}</span>
              <button class="stepper-btn" @click=${()=>this._setBulkCapacity(e,t+1)} ?disabled=${t>=500}>+</button>
            </div>
          </div>
        </div>
      `}if("stepped"===t){const t=this._sharedSteppedFirstRow(e),i=this._steppedRows(e);return O`
        <div class="stepper-row">
          <div class="stepper-wrap">
            <div class="stepper-label">${this._t("ui.rack.steppedCountLabel")}</div>
            <div class="stepper">
              <button class="stepper-btn" @click=${()=>this._setSteppedCount(e,i.length-1)} ?disabled=${i.length<=1}>−</button>
              <span class="stepper-value">${i.length}</span>
              <button class="stepper-btn" @click=${()=>this._setSteppedCount(e,i.length+1)} ?disabled=${i.length>=20}>+</button>
            </div>
          </div>
          <div class="stepper-wrap">
            <div class="stepper-label">${this._t("ui.rack.steppedFirstRowLabel")}</div>
            <div class="stepper">
              <button class="stepper-btn" @click=${()=>this._applySharedSteppedFirstRow(e,t-1)} ?disabled=${t<=1}>−</button>
              <span class="stepper-value">${t}</span>
              <button class="stepper-btn" @click=${()=>this._applySharedSteppedFirstRow(e,t+1)} ?disabled=${t>=30}>+</button>
            </div>
          </div>
        </div>

        <!-- Name + row count per quinconce unit — the bottom-row count is
             shared above, but how many rows each one stacks is its own
             choice. -->
        <div class="row-list">
          ${i.map((t,i)=>{const n=t.stepped_levels?.length||1;return O`
              <div class="row-entry storage">
                <span class="row-num">${i+1}</span>
                <input
                  type="text"
                  class="row-name-input"
                  style="flex:1"
                  .value=${t.name||""}
                  @input=${t=>this._updateSteppedName(e,i,t.target.value)}
                  placeholder="${this._t("ui.rack.steppedNamePlaceholder",{n:i+1})}"
                />
                <span class="row-type-info" style="flex:0;font-size:0.7em">${this._t("ui.rack.steppedRowCountLabel")}</span>
                <div class="row-cap-stepper">
                  <button class="stepper-btn-sm" @click=${()=>this._setSteppedRowCountAt(e,i,n-1)} ?disabled=${n<=1}>−</button>
                  <span class="stepper-val-sm">${n}</span>
                  <button class="stepper-btn-sm" @click=${()=>this._setSteppedRowCountAt(e,i,n+1)} ?disabled=${n>=10}>+</button>
                </div>
                <span class="row-type-info" style="flex:0">= ${t.capacity}</span>
              </div>
            `})}
        </div>
      `}const a=this._boxRow(e),s=a?.boxes||[6];return O`
      <div class="stepper-row">
        <div class="stepper-wrap">
          <div class="stepper-label">${this._t("ui.rack.boxCountLabel")}</div>
          <div class="stepper">
            <button class="stepper-btn" @click=${()=>this._updateBoxCount(e,s.length-1)} ?disabled=${s.length<=1}>−</button>
            <span class="stepper-value">${s.length}</span>
            <button class="stepper-btn" @click=${()=>this._updateBoxCount(e,s.length+1)} ?disabled=${s.length>=10}>+</button>
          </div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px">
        ${s.map((t,i)=>O`
          <select
            class="row-cap-select"
            @change=${t=>this._updateBoxSize(e,i,parseInt(t.target.value,10))}
          >
            ${[...new Set([...Ce,t])].sort((e,t)=>e-t).map(e=>O`<option value=${e} ?selected=${t===e}>${this._t("ui.rack.boxSizeOption",{s:e})}</option>`)}
          </select>
        `)}
        <span style="font-size:0.7em;color:var(--wc-text-secondary);">= ${s.reduce((e,t)=>e+t,0)}</span>
      </div>
    `}_misfits(e){if(!this.bottleSizes.enabled||!this._editCabinet.id)return[];const t={...this._editCabinet,accepted_sizes:this._finalAcceptedSizes(),storage_rows:this._finalStorageRows()};return this.wines.filter(i=>i.cabinet_id===t.id&&!e.includes(i)&&!qt(this.bottleSizes,t,i.zone,i))}_renderAcceptedSizes(e){if(!this.bottleSizes.enabled)return U;if("secondary"===e&&"grid"===this._primaryStyle&&"grid"===this._secondaryStyle)return U;const t=this._slotSizes[e];return O`
      <div class="form-group">
        <label>${this._t("ui.bottleSizes.acceptedLabel")}</label>
        <div class="style-toggle size-toggle">
          <button
            class="style-toggle-btn ${t.length?"":"active"}"
            aria-pressed=${t.length?"false":"true"}
            @click=${()=>this._slotSizes={...this._slotSizes,[e]:[]}}
          >${this._t("ui.bottleSizes.acceptedAll")}</button>
          ${Ht(this.bottleSizes,t).map(i=>O`
            <button
              class="style-toggle-btn ${t.includes(i.id)?"active":""}"
              aria-pressed=${t.includes(i.id)?"true":"false"}
              @click=${()=>this._toggleSize(e,i.id)}
            >${Nt(i,this.bottleSizes,this.hass?.language)}</button>
          `)}
        </div>
      </div>
    `}_renderRules(e){if("secondary"===e&&"grid"===this._primaryStyle&&"grid"===this._secondaryStyle)return U;const t=this._slotRules[e],i=t.types||[],n=Ee(this.hass?.language),a=[...new Set([...Ne(this.enableWhisky,this.enableCider,this.hass?.language).map(([e])=>e),...i])],s=(e,t,i)=>O`
      <button
        class="style-toggle-btn ${e?"active":""}"
        aria-pressed=${e?"true":"false"}
        @click=${i}
      >${t}</button>
    `;return O`
      <div class="form-group">
        <label>${this._t("ui.rules.typesLabel")}</label>
        <div class="style-toggle size-toggle">
          ${s(!i.length,this._t("ui.rules.any"),()=>this._setRules(e,{types:[]}))}
          ${a.map(t=>s(i.includes(t),n[t]||t,()=>this._setRules(e,{types:i.includes(t)?i.filter(e=>e!==t):[...i,t]})))}
        </div>
        <div class="style-toggle size-toggle" style="margin-top:6px">
          ${["","soon","keep"].map(i=>s((t.stage||"")===i,this._t("ui.rules.stage"+(i?"soon"===i?"Soon":"Keep":"Any")),()=>this._setRules(e,{stage:i})))}
        </div>
        ${this.hasGemini?O`<input
              type="text"
              maxlength="200"
              style="margin-top:6px"
              placeholder=${this._t("ui.rules.notePlaceholder")}
              aria-label=${this._t("ui.rules.notePlaceholder")}
              .value=${t.note||""}
              @input=${t=>this._setRules(e,{note:t.target.value})}
            />`:U}
        <p style="font-size:0.75em;color:var(--wc-text-secondary);margin:4px 0 0">${this._t("ui.rules.hint")}</p>
      </div>
    `}_renderForm(){const e="edit"===this._mode,t=e?this._displacedWines():[],i=e?this._misfits(t):[],n=ze(this.hass?.language),a=["grid","stepped","shelf","bulk","box"],s=Mn(this._primaryStyle),o=!s||"none"!==this._secondaryStyle,r=s?a.filter(e=>e===this._secondaryStyle):a,l=e=>"grid"===e?this._t("ui.rack.styleGrid"):n[e];return O`
      <div class="dialog-body">
        <div class="form-group">
          <label>${this._t("ui.rack.rackNameLabel")}</label>
          <input
            type="text"
            .value=${this._editCabinet.name||""}
            @input=${e=>this._editCabinet={...this._editCabinet,name:e.target.value}}
          />
        </div>

        <div class="form-group">
          <label>${this._t("ui.rack.positionLabel")}</label>
          <select
            @change=${e=>this._editCabinet={...this._editCabinet,layout:e.target.value}}
          >
            ${[["auto","ui.rack.positionAuto"],["new_line","ui.rack.positionNewLine"],["full_width","ui.rack.positionFullWidth"]].map(([e,t])=>O`<option
                value=${e}
                ?selected=${(this._editCabinet.layout||"auto")===e}
              >${this._t(t)}</option>`)}
          </select>
        </div>

        <!-- Whole-cabinet sensors: used as-is by a plain grid rack, and as
             the fallback for any zone below that doesn't set its own. -->
        <div class="form-group">
          <label>${this._t("ui.rack.cabinetSensorsLabel")}</label>
          ${this._renderSensorPickers()}
        </div>

        <!-- Primary style: exactly one of these five, chosen once -->
        <div class="form-group">
          <label>${this._t("ui.rack.styleLabel")}</label>
          <div class="style-toggle">
            ${a.map(e=>O`
              <button
                class="style-toggle-btn ${this._primaryStyle===e?"active":""}"
                @click=${()=>this._setPrimaryStyle(e)}
              >${l(e)}</button>
            `)}
          </div>
        </div>

        <div class="grid-editor">${this._renderSlotForm("primary")}</div>
        ${this._renderAcceptedSizes("primary")}
        ${this._renderRules("primary")}

        <!-- Secondary zone: optional, stacked above or below the primary
             style chosen above. Not offered for bins and crates. -->
        ${o?O`<div class="form-group">
          <label>${this._t("ui.rack.secondaryStyleLabel")}</label>
          <div class="style-toggle">
            <button
              class="style-toggle-btn ${"none"===this._secondaryStyle?"active":""}"
              @click=${()=>this._setSecondaryStyle("none")}
            >${this._t("ui.rack.secondaryNone")}</button>
            ${r.map(e=>O`
              <button
                class="style-toggle-btn ${this._secondaryStyle===e?"active":""}"
                @click=${()=>this._setSecondaryStyle(e)}
              >${l(e)}</button>
            `)}
          </div>
          <p style="font-size:0.75em;color:var(--wc-text-secondary);margin:4px 0 0">${this._t("ui.rack.secondaryHint")}</p>
        </div>`:U}

        ${"none"!==this._secondaryStyle?O`
              <div class="form-group">
                <label>${this._t("ui.rack.secondaryPositionLabel")}</label>
                <div class="style-toggle">
                  <button
                    class="style-toggle-btn ${"above"===this._secondaryPosition?"active":""}"
                    @click=${()=>this._setSecondaryPosition("above")}
                  >${this._t("ui.rack.secondaryAbove")}</button>
                  <button
                    class="style-toggle-btn ${"below"===this._secondaryPosition?"active":""}"
                    @click=${()=>this._setSecondaryPosition("below")}
                  >${this._t("ui.rack.secondaryBelow")}</button>
                </div>
              </div>
              <div class="grid-editor">${this._renderSlotForm("secondary")}</div>
              ${this._renderAcceptedSizes("secondary")}
              ${this._renderRules("secondary")}
            `:U}

        ${i.length>0?O`<div class="warning-msg">
              ${i.length>1?this._t("ui.bottleSizes.acceptedWarnMany",{n:i.length}):this._t("ui.bottleSizes.acceptedWarnOne")}
            </div>`:U}
        ${t.length>0?O`
              <div class="warning-msg">
                ${t.length>1?this._t("ui.rack.warningBeforeMany",{n:t.length}):this._t("ui.rack.warningBeforeOne")}
                <strong>${this._t("wineLocation.unassigned")}</strong>
                ${t.length>1?this._t("ui.rack.warningAfterMany"):this._t("ui.rack.warningAfterOne")}
                <div class="warning-list">
                  ${t.slice(0,6).map(e=>O`<div>${e.name||this._t("ui.rack.unnamedWine")}</div>`)}
                  ${t.length>6?O`<div>${this._t("ui.rack.andNMore",{n:t.length-6})}</div>`:U}
                </div>
              </div>
            `:U}

        ${this._error?O`<div class="error-msg" style="color:#ef5350;margin-top:8px">${this._error}</div>`:U}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${()=>this._mode="list"}>
          ${this._t("ui.common.cancel")}
        </button>
        <button
          class="btn btn-primary"
          @click=${e?this._saveEdit:this._saveAdd}
          ?disabled=${this._loading}
        >
          ${this._loading?this._t("ui.wineDetail.saving"):this._t("ui.wineDetail.save")}
        </button>
      </div>
    `}_renderDeleteConfirm(){if(!this._deleteCabinet)return U;const e=this._winesInCabinet(this._deleteCabinet.id);return O`
      <div class="dialog-body">
        <div class="delete-info">
          ${this._t("ui.rack.deleteConfirmQuestion",{name:this._deleteCabinet.name})}
          ${e>0?O`<br /><span class="delete-count"
                >${e>1?this._t("ui.rack.deleteWinesUnassignedMany",{count:e}):this._t("ui.rack.deleteWinesUnassignedOne")}</span
              >`:U}
        </div>
        ${this._error?O`<div style="color:#ef5350;font-size:0.85em">${this._error}</div>`:U}
      </div>
      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${()=>this._mode="list"}>
          ${this._t("ui.common.cancel")}
        </button>
        <button
          class="btn btn-primary"
          style="background:#c62828"
          @click=${this._confirmDelete}
          ?disabled=${this._loading}
        >
          ${this._loading?this._t("ui.rack.deletingBtn"):this._t("ui.rack.deleteBtn")}
        </button>
      </div>
    `}render(){if(!this.open)return U;const e={list:this._t("ui.rack.dialogTitleManage"),add:this._t("ui.rack.dialogTitleAdd"),edit:this._t("ui.rack.dialogTitleEdit"),"delete-confirm":this._t("ui.rack.dialogTitleDeleteConfirm")};return O`
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" @click=${e=>e.stopPropagation()}>
          ${ge(this._close,this._t("ui.common.close"))}
          <div class="dialog-header">${e[this._mode]}</div>
          ${"list"===this._mode?this._renderList():U}
          ${"add"===this._mode||"edit"===this._mode?this._renderForm():U}
          ${"delete-confirm"===this._mode?this._renderDeleteConfirm():U}
        </div>
      </div>
    `}};Nn.styles=[ve,o`
      .rack-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .rack-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 12px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        transition: background 0.2s;
      }

      .rack-item:hover {
        background: var(--wc-hover);
      }

      .rack-info {
        flex: 1;
        min-width: 0;
      }

      .rack-name {
        font-weight: 600;
        font-size: 0.95em;
      }

      .rack-meta {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        margin-top: 2px;
      }

      .rack-actions {
        display: flex;
        gap: 4px;
        align-items: center;
        flex-shrink: 0;
      }

      .small-btn {
        background: transparent;
        border: 1px solid var(--wc-border);
        border-radius: 6px;
        cursor: pointer;
        padding: 4px 8px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        transition: all 0.2s;
      }

      .small-btn:hover {
        background: var(--wc-hover);
      }

      .small-btn:disabled {
        opacity: 0.3;
        cursor: default;
      }

      .small-btn.danger {
        color: #c62828;
        border-color: rgba(198, 40, 40, 0.3);
      }

      .small-btn.danger:hover {
        background: rgba(198, 40, 40, 0.08);
      }

      .warning-msg {
        background: rgba(255, 152, 0, 0.1);
        border: 1px solid rgba(255, 152, 0, 0.3);
        border-radius: 8px;
        padding: 10px;
        font-size: 0.85em;
        color: #e65100;
        margin-top: 12px;
      }

      .warning-list {
        margin-top: 6px;
        padding-left: 10px;
        font-size: 0.95em;
        opacity: 0.85;
      }

      .delete-info {
        font-size: 0.95em;
        margin: 12px 0;
        line-height: 1.5;
      }

      .delete-count {
        color: #c62828;
        font-weight: 600;
      }

      .style-toggle {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .style-toggle-btn {
        flex: 1 1 45%;
        padding: 8px 10px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.85em;
        transition: all 0.15s;
      }

      .size-toggle .style-toggle-btn {
        flex: 0 1 auto;
      }

      .style-toggle-btn.active {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.08);
        font-weight: 600;
      }

      .add-rack-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 10px;
        border: 2px dashed var(--wc-border);
        border-radius: 10px;
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.9em;
        transition: all 0.2s;
        width: 100%;
      }

      .add-rack-btn:hover {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.05);
      }

      /* Grid editor */
      .grid-editor {
        margin-top: 12px;
      }

      .grid-editor-title {
        font-size: 0.85em;
        font-weight: 600;
        color: var(--wc-text);
        margin-bottom: 12px;
      }

      /* Stepper controls for cols/depth */
      .stepper-row {
        display: flex;
        gap: 12px;
        margin-bottom: 12px;
      }

      .stepper {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 0;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        overflow: hidden;
      }

      .stepper-label {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 4px;
        font-weight: 500;
      }

      .stepper-wrap {
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .stepper-btn {
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        border: none;
        cursor: pointer;
        font-size: 1.1em;
        font-weight: 600;
        color: var(--wc-text-secondary);
        transition: all 0.15s;
        flex-shrink: 0;
      }

      .stepper-btn:hover:not(:disabled) {
        background: rgba(114, 47, 55, 0.1);
        color: var(--wc-primary);
      }

      .stepper-btn:disabled {
        opacity: 0.25;
        cursor: default;
      }

      .stepper-value {
        flex: 1;
        text-align: center;
        font-size: 0.9em;
        font-weight: 600;
        color: var(--wc-text);
        padding: 6px 0;
        min-width: 40px;
      }

      input.stepper-value {
        width: 40px;
        box-sizing: border-box;
        border: none;
        border-radius: 0;
        background: transparent;
        font-family: inherit;
        appearance: textfield;
        -moz-appearance: textfield;
      }

      input.stepper-value::-webkit-inner-spin-button,
      input.stepper-value::-webkit-outer-spin-button {
        appearance: none;
        margin: 0;
      }

      /* Visual grid preview */
      .grid-preview {
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        padding: 8px;
        margin-bottom: 8px;
        overflow-x: auto;
      }

      .stagger-btn {
        margin: 0 0 8px;
      }
      .stagger-btn.active {
        border-color: var(--wc-primary);
      }

      .grid-preview-row {
        display: flex;
        gap: 3px;
        margin-bottom: 3px;
        align-items: center;
      }

      .grid-preview-row:last-child {
        margin-bottom: 0;
      }

      .grid-preview-label {
        width: 28px;
        font-size: 0.65em;
        font-weight: 600;
        color: var(--wc-text-secondary);
        text-align: center;
        flex-shrink: 0;
      }

      .grid-preview-cell {
        width: 20px;
        height: 16px;
        border-radius: 3px;
        background: rgba(114, 47, 55, 0.15);
        border: 1px solid rgba(114, 47, 55, 0.25);
        flex-shrink: 0;
      }

      .grid-preview-row.storage .grid-preview-cell {
        background: rgba(139, 105, 20, 0.15);
        border-color: rgba(139, 105, 20, 0.3);
      }

      .grid-preview-storage-label {
        font-size: 0.6em;
        color: #8b6914;
        font-weight: 600;
        white-space: nowrap;
        padding-left: 4px;
      }

      .grid-preview-row.storage .grid-preview-cell {
        width: unset;
        flex: 1;
        max-width: none;
      }

      /* Row list */
      .row-list {
        display: flex;
        flex-direction: column;
        gap: 3px;
        max-height: 200px;
        overflow-y: auto;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        padding: 6px;
      }

      .row-entry {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 4px 6px;
        border-radius: 6px;
        font-size: 0.8em;
        transition: background 0.15s;
      }

      .row-entry:hover {
        background: var(--wc-hover);
      }

      .row-entry.storage {
        background: rgba(139, 105, 20, 0.1);
        border: 1px solid rgba(139, 105, 20, 0.3);
      }

      .row-entry .row-num {
        width: 28px;
        font-weight: 600;
        color: var(--wc-text-secondary);
        font-size: 0.85em;
      }

      .row-type-select {
        padding: 2px 4px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.8em;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        cursor: pointer;
      }

      .row-name-input {
        width: 80px;
        padding: 2px 6px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.8em;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        flex-shrink: 1;
        min-width: 60px;
      }

      .row-cap-select {
        padding: 2px 4px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.8em;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        cursor: pointer;
      }

      .sensor-picker-row {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        margin: 4px 0 8px;
      }

      .sensor-picker-wrap {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 0.75em;
        color: var(--wc-text-secondary);
      }

      .sensor-manual-input {
        width: 60px;
        padding: 2px 4px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.85em;
        background: var(--wc-bg);
        color: var(--wc-text);
      }

      .sensor-manual-note {
        font-size: 0.7em;
        color: var(--wc-text-secondary);
        margin: -4px 0 8px;
      }

      .sensor-select {
        max-width: 220px;
        padding: 2px 4px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.85em;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        cursor: pointer;
      }

      .row-shelf-input {
        width: 32px;
        padding: 2px 4px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.8em;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        text-align: center;
      }

      .row-cap-stepper {
        display: flex;
        align-items: center;
        gap: 2px;
      }

      .stepper-btn-sm {
        width: 20px;
        height: 20px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        cursor: pointer;
        font-size: 0.8em;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }

      .stepper-btn-sm:hover {
        background: var(--wc-hover);
      }

      .stepper-val-sm {
        font-size: 0.8em;
        font-weight: 600;
        min-width: 22px;
        text-align: center;
      }

      .row-type-info {
        flex: 1;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .row-entry input[type="text"] {
        width: 100px;
        padding: 2px 6px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.85em;
        background: var(--wc-field-bg);
        color: var(--wc-text);
      }

      .row-controls {
        display: flex;
        gap: 6px;
        margin-top: 6px;
      }

      .row-ctrl-btn {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 6px 0;
        border: 1px dashed var(--wc-border);
        border-radius: 6px;
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.8em;
        transition: all 0.15s;
      }

      .row-ctrl-btn:hover:not(:disabled) {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.05);
      }

      .row-ctrl-btn:disabled {
        opacity: 0.3;
        cursor: default;
      }

      .row-ctrl-btn.danger:hover:not(:disabled) {
        border-color: #c62828;
        color: #c62828;
        background: rgba(198, 40, 40, 0.05);
      }

      /* Rows / Columns / Depth side by side need ~360px at full size; on a
         small phone they ran past the sheet's edge. Slimmer buttons and a
         narrower value cell keep all three on one line. */
      @media (max-width: 400px) {
        .stepper-row {
          gap: 8px;
        }
        .stepper-wrap {
          min-width: 0;
        }
        .stepper-btn {
          width: 30px;
        }
        .stepper-value {
          min-width: 26px;
        }
      }
    `,be],e([he({type:Boolean})],Nn.prototype,"open",void 0),e([he({attribute:!1})],Nn.prototype,"hass",void 0),e([he({attribute:!1})],Nn.prototype,"cabinets",void 0),e([he({attribute:!1})],Nn.prototype,"wines",void 0),e([he({attribute:!1})],Nn.prototype,"bottleSizes",void 0),e([he({type:Boolean})],Nn.prototype,"enableWhisky",void 0),e([he({type:Boolean})],Nn.prototype,"enableCider",void 0),e([he({type:Boolean})],Nn.prototype,"hasGemini",void 0),e([pe()],Nn.prototype,"_mode",void 0),e([pe()],Nn.prototype,"_editCabinet",void 0),e([pe()],Nn.prototype,"_primaryStorageRows",void 0),e([pe()],Nn.prototype,"_secondaryStorageRows",void 0),e([pe()],Nn.prototype,"_primaryStyle",void 0),e([pe()],Nn.prototype,"_secondaryStyle",void 0),e([pe()],Nn.prototype,"_secondaryPosition",void 0),e([pe()],Nn.prototype,"_secondaryGridRows",void 0),e([pe()],Nn.prototype,"_rowCols",void 0),e([pe()],Nn.prototype,"_slotSizes",void 0),e([pe()],Nn.prototype,"_slotRules",void 0),e([pe()],Nn.prototype,"_deleteCabinet",void 0),e([pe()],Nn.prototype,"_loading",void 0),e([pe()],Nn.prototype,"_error",void 0),Nn=En=e([le("rack-settings-dialog")],Nn);let On=class extends oe{constructor(){super(...arguments),this.open=!1,this.cellarWines=[],this._phase="capture",this._wines=[],this._restaurantName=null,this._currency="USD",this._error="",this._enriching=!1,this._expandedIndex=null,this._addedIndices=new Set,this._cancelEnrichment=!1,this._buyListIndices=new Set,this._detailWine=null,this._showDetail=!1,this.hasGemini=!1}_t(e,t){return xe(e,this.hass?.language,t)}updated(e){e.has("open")&&this.open&&(this._phase="capture",this._wines=[],this._restaurantName=null,this._currency="USD",this._error="",this._enriching=!1,this._expandedIndex=null,this._addedIndices=new Set,this._buyListIndices=new Set,this._cancelEnrichment=!1)}_close(){this._cancelEnrichment=!0,this.open=!1,this.dispatchEvent(new CustomEvent("close"))}async _onPhotoCaptured(e){this._phase="extracting",this._error="";try{const t=await this.hass.callWS({type:"wine_cellar/extract_wine_list",image:e.detail.image});if(t.error)return this._error=t.error,void(this._phase="capture");const i=t;if(!i||!Array.isArray(i.wines))return this._error=this._t("ui.wineList.noWinesFoundImage"),void(this._phase="capture");const n=this._wines.length,a=i.wines.map((e,t)=>({...e,index:n+t,vivino_rating:null,vivino_ratings_count:null,vivino_price:null,vivino_image_url:"",ai_ratings:e.ai_ratings||null,ai_description:e.description||"",ai_disposition:e.disposition||"",ai_drink_window:e.drink_window||"",ai_estimated_price:e.estimated_retail_price||null,vivino_status:"pending",ai_status:e.ai_ratings||e.disposition||e.description?"done":"skipped"}));this._wines=[...this._wines,...a],this._restaurantName=i.restaurant_name||this._restaurantName,this._currency=i.currency||"USD",this._phase="results"}catch(e){this._error=this._t("ui.wineList.extractionFailed",{error:e?.message||e}),this._phase="capture"}}async _startVivinoEnrichment(){this._enriching=!0,this._cancelEnrichment=!1;for(const e of this._wines){if(this._cancelEnrichment)break;if("pending"===e.vivino_status){e.vivino_status="loading",this._wines=[...this._wines];try{const t=await this.hass.callWS({type:"wine_cellar/enrich_wine_vivino",wine:{name:e.name,winery:e.winery,vintage:e.vintage,type:e.type}});t.result&&(e.vivino_rating=t.result.rating,e.vivino_ratings_count=t.result.ratings_count,e.vivino_price=t.result.price||null,e.vivino_image_url=t.result.image_url||""),e.vivino_status="done"}catch{e.vivino_status="error"}this._wines=[...this._wines],await new Promise(e=>setTimeout(e,1e3))}}this._enriching=!1}async _addToCellar(e){try{await this.hass.callWS({type:"wine_cellar/add_wine",wine:{name:e.name,winery:e.winery,vintage:e.vintage,type:e.type,region:e.region,country:e.country,grape_variety:e.grape_variety,rating:e.vivino_rating,ratings_count:e.vivino_ratings_count,image_url:e.vivino_image_url,price:e.list_price,purchase_date:Hi(),retail_price:e.vivino_price||e.ai_estimated_price,description:e.ai_description,ai_ratings:e.ai_ratings,disposition:e.ai_disposition,drink_window:e.ai_drink_window}}),this._addedIndices=new Set([...this._addedIndices,e.index]),this.dispatchEvent(new CustomEvent("wine-added",{bubbles:!0,composed:!0}))}catch(e){console.error("Failed to add wine from list",e)}}async _addToBuyList(e){try{await this.hass.callWS({type:"wine_cellar/add_to_buy_list",wine:{name:e.name,winery:e.winery,vintage:e.vintage,type:e.type,region:e.region,country:e.country,grape_variety:e.grape_variety,rating:e.vivino_rating,ratings_count:e.vivino_ratings_count,image_url:e.vivino_image_url,price:e.list_price,retail_price:e.vivino_price||e.ai_estimated_price,description:e.ai_description,ai_ratings:e.ai_ratings,disposition:e.ai_disposition,drink_window:e.ai_drink_window}}),this._buyListIndices=new Set([...this._buyListIndices,e.index]),this.dispatchEvent(new CustomEvent("buy-list-updated",{bubbles:!0,composed:!0}))}catch(e){console.error("Failed to add wine to buy list",e)}}_scanAnotherPage(){this._phase="capture",this._error=""}_formatPrice(e,t="USD"){return null==e?"---":gt(e,t,this.hass?.language)}_calcMarkup(e,t){if(!e||!t||t<=0)return null;const i=(e-t)/t*100,n=e/t;return{text:`${i>=0?"+":""}${Math.round(i)}%`,color:n<=1.5?"#2e7d32":n<=2.5?"#f57f17":"#c62828"}}_getValueBadge(e){const t=e.list_price,i=e.vivino_price||e.ai_estimated_price;if(!t||!i)return null;const n=t/i;return n<=1.5?{label:this._t("ui.wineList.greatValue"),color:"#2e7d32"}:n<=2?{label:this._t("ui.wineList.fairPrice"),color:"#558b2f"}:n<=3?{label:this._t("ui.wineList.typical"),color:"#f57f17"}:{label:this._t("ui.wineList.premium"),color:"#c62828"}}_showWineDetail(e){this._detailWine={id:`winelist-${e.index}`,barcode:"",name:e.name,winery:e.winery,region:e.region,country:e.country,vintage:e.vintage||0,type:e.type||"red",grape_variety:e.grape_variety,rating:e.vivino_rating||0,ratings_count:e.vivino_ratings_count||0,image_url:e.vivino_image_url||"",price:e.list_price||0,retail_price:e.vivino_price||e.ai_estimated_price||0,purchase_date:"",drink_by:"",drink_window:e.ai_drink_window||"",notes:"",description:e.ai_description||"",food_pairings:"",alcohol:"",cabinet_id:"",row:null,col:null,depth:0,zone:"",disposition:e.ai_disposition||"",ai_ratings:e.ai_ratings,added_at:""},this._showDetail=!0}_findCellarMatch(e){if(!this.cellarWines?.length)return null;const t=(e.name||"").toLowerCase().trim(),i=(e.winery||"").toLowerCase().trim(),n=e.vintage;return this.cellarWines.find(e=>{const a=(e.name||"").toLowerCase().trim(),s=(e.winery||"").toLowerCase().trim(),o=a.includes(t)||t.includes(a),r=!i||!s||s.includes(i)||i.includes(s),l=!n||!e.vintage||n===e.vintage;return o&&r&&l})||null}_renderWineItem(e){const t=Le[e.type]||Le.red,i=this._expandedIndex===e.index,n=this._addedIndices.has(e.index),a=e.vivino_price||e.ai_estimated_price,s=this._calcMarkup(e.list_price,a),o=this._getValueBadge(e),r=this._findCellarMatch(e);return O`
      <div
        class="wine-list-item ${i?"expanded":""}"
        @click=${()=>this._showWineDetail(e)}
      >
        <div class="wl-type-dot" style="background: ${t}"></div>
        ${e.vivino_image_url?O`<img class="wl-thumb" src="${e.vivino_image_url}" alt="" />`:U}
        <div class="wl-info">
          <div class="wl-name">
            ${e.winery?`${e.winery} `:""}${e.name}
            ${r?O`<span class="wl-cellar-badge">${this._t("ui.wineList.inCellarBadge")}</span>`:U}
          </div>
          <div class="wl-meta">
            ${e.vintage||this._t("ui.common.nonVintage")} ${e.region?`• ${e.region}`:""}
            ${e.grape_variety?`• ${e.grape_variety}`:""}
          </div>

          <!-- Prices + Scores combined row -->
          <div class="wl-price-row">
            ${null!==e.list_price?O`<span class="wl-list-price">${this._formatPrice(e.list_price,this._currency)}</span>`:U}
            ${a?O`<span class="wl-market-price">${this._formatPrice(a,"USD")}</span>`:U}
            ${s?O`<span class="wl-markup-badge" style="background:${s.color}">${s.text}</span>`:U}
            ${o?O`<span class="wl-value-badge" style="background:${o.color}">${o.label}</span>`:U}
            ${"loading"===e.vivino_status?O`<span class="wl-loading-dot"></span>`:e.vivino_rating?O`<span class="wl-vivino-rating">\u2605 ${e.vivino_rating.toFixed(1)}</span>`:U}
            ${"loading"===e.ai_status?O`<span class="wl-loading-dot"></span>`:U}
            ${r?.user_rating?O`<span class="wl-user-score">\uD83C\uDF77 ${r.user_rating}/100</span>`:U}
            ${e.ai_ratings?.rating_ws?O`<span class="wl-ai-chip">WS ${e.ai_ratings.rating_ws}</span>`:U}
            ${e.ai_ratings?.rating_rp?O`<span class="wl-ai-chip">RP ${e.ai_ratings.rating_rp}</span>`:U}
            ${e.ai_ratings?.rating_jd?O`<span class="wl-ai-chip">JD ${e.ai_ratings.rating_jd}</span>`:U}
            ${e.ai_ratings?.rating_ag?O`<span class="wl-ai-chip">AG ${e.ai_ratings.rating_ag}</span>`:U}
          </div>

          <!-- Expanded details -->
          ${i?O`
                <div class="wl-expanded-detail">
                  ${e.ai_description?O`<div class="wl-detail-row" style="font-style:italic">${e.ai_description}</div>`:U}
                  ${e.ai_drink_window?O`<div class="wl-detail-row"><span class="wl-detail-label">${this._t("ui.wineList.drinkWindowLabel")}</span>${e.ai_drink_window}</div>`:U}
                  ${e.glass_price?O`<div class="wl-detail-row"><span class="wl-detail-label">${this._t("ui.wineList.byTheGlassLabel")}</span>${this._formatPrice(e.glass_price,this._currency)}</div>`:U}
                  ${e.bottle_size&&"750ml"!==e.bottle_size?O`<div class="wl-detail-row"><span class="wl-detail-label">${this._t("ui.wineList.sizeLabel")}</span>${e.bottle_size}</div>`:U}
                  ${e.vivino_rating?O`<div class="wl-detail-row"><span class="wl-detail-label">${this._t("ui.wineList.vivinoLabel")}</span>${e.vivino_rating.toFixed(1)}${e.vivino_ratings_count?this._t("ui.wineDetail.ratingsCountSuffix",{count:e.vivino_ratings_count.toLocaleString()}):""}</div>`:U}
                </div>
              `:U}
        </div>

        <div class="wl-actions" @click=${e=>e.stopPropagation()}>
          <button
            class="wl-add-btn ${n?"added":""}"
            ?disabled=${n}
            @click=${()=>!n&&this._addToCellar(e)}
          >
            ${n?"✓":this._t("ui.wineList.addBtn")}
          </button>
          <button
            class="wl-buy-btn ${this._buyListIndices.has(e.index)?"added":""}"
            ?disabled=${this._buyListIndices.has(e.index)}
            @click=${()=>!this._buyListIndices.has(e.index)&&this._addToBuyList(e)}
          >
            ${this._buyListIndices.has(e.index)?"✓":this._t("ui.wineList.buyBtn")}
          </button>
        </div>
      </div>
    `}render(){if(!this.open)return U;const e=this._wines.filter(e=>"done"===e.vivino_status||"error"===e.vivino_status).length,t=this._wines.length;return O`
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" style="max-width:600px" @click=${e=>e.stopPropagation()}>
          ${ge(this._close,this._t("ui.common.close"))}
          <div class="header">
            <span class="header-title">
              ${"capture"===this._phase?this._t("ui.wineList.scanTitle"):this._restaurantName?`🍽️ ${this._restaurantName}`:this._t("ui.wineList.scannedListTitle")}
            </span>
          </div>

          ${"capture"===this._phase?O`
                ${this._error?O`<div class="error-msg">${this._error}</div>`:U}
                ${this._wines.length>0?O`<div class="header-subtitle">${this._wines.length>1?this._t("ui.wineList.alreadyScannedHintMany",{n:this._wines.length}):this._t("ui.wineList.alreadyScannedHintOne",{n:this._wines.length})}</div>`:O`<div class="header-subtitle">${this._t("ui.wineList.captureSubtitle")}</div>`}
                <div style="padding: 0 16px 16px">
                  <label-camera .hass=${this.hass} .hint=${this._t("ui.wineList.pointAtList")} .active=${"capture"===this._phase} @photo-captured=${this._onPhotoCaptured}></label-camera>
                </div>
                ${this._wines.length>0?O`
                      <div class="footer-actions">
                        <button class="btn btn-primary" @click=${()=>this._phase="results"}>
                          ${this._t("ui.wineList.backToResults",{n:this._wines.length})}
                        </button>
                      </div>
                    `:U}
              `:U}

          ${"extracting"===this._phase?O`
                <div class="extracting">
                  <div class="spinner"></div>
                  <div>${this._t("ui.wineList.analyzingList")}</div>
                  <div style="font-size:0.85em">${this._t("ui.wineList.geminiReading")}</div>
                  <div style="font-size:0.78em; color: var(--secondary-text-color); margin-top: 8px;">${this._t("ui.wineList.longListsHint")}</div>
                </div>
              `:U}

          ${"results"===this._phase?O`
                <div class="header-subtitle">
                  ${1===t?this._t("ui.wineList.winesFoundOne",{n:t}):this._t("ui.wineList.winesFoundMany",{n:t})}
                  ${"USD"!==this._currency?this._t("ui.wineList.pricesInCurrency",{currency:this._currency}):""}
                </div>

                <!-- Vivino enrichment progress -->
                ${this._enriching?O`
                      <div class="enrichment-bar">
                        <span>\uD83C\uDF47 Vivino ${e}/${t}</span>
                        <div class="progress-track">
                          <div
                            class="progress-fill vivino"
                            style="width: ${t?e/t*100:0}%"
                          ></div>
                        </div>
                      </div>
                    `:U}

                <div class="wine-list-results">
                  ${this._wines.map(e=>this._renderWineItem(e))}
                </div>

                <div class="footer-actions">
                  ${!this._enriching&&this._wines.some(e=>"pending"===e.vivino_status)?O`
                        <button
                          class="btn btn-primary"
                          style="background:#8e24aa"
                          @click=${this._startVivinoEnrichment}
                        >
                          ${this._t("ui.wineList.getVivinoScoresBtn")}
                        </button>
                      `:U}
                  <button
                    class="btn btn-primary"
                    style="background:#00695c"
                    @click=${this._scanAnotherPage}
                  >
                    ${this._t("ui.wineList.scanAnotherPageBtn")}
                  </button>
                </div>
              `:U}
        </div>
      </div>

      <!-- Wine detail dialog for wine list items -->
      <wine-detail-dialog
        .wine=${this._detailWine}
        .hass=${this.hass}
        .open=${this._showDetail}
        .hasGemini=${this.hasGemini}
        .currency=${this._currency}
        .mode=${"winelist"}
        @close=${()=>this._showDetail=!1}
      ></wine-detail-dialog>
    `}};On.styles=[ve,o`
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 36px;
        padding: 12px 60px 8px 20px;
      }

      .header-title {
        font-size: 1.1em;
        font-weight: 600;
        color: var(--wc-text);
      }

      .header-subtitle {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        padding: 0 20px 12px;
      }



      .extracting {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
        padding: 40px 20px;
        color: var(--wc-text-secondary);
      }

      .spinner {
        width: 40px;
        height: 40px;
        border: 3px solid var(--wc-border);
        border-top: 3px solid var(--wc-primary, #6d4c41);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .error-msg {
        padding: 12px 20px;
        color: #c62828;
        font-size: 0.85em;
        background: rgba(198, 40, 40, 0.08);
        border-radius: 8px;
        margin: 0 20px 12px;
      }

      .enrichment-bar {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 20px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .progress-track {
        flex: 1;
        height: 4px;
        background: var(--wc-border);
        border-radius: 2px;
        overflow: hidden;
      }

      .progress-fill {
        height: 100%;
        border-radius: 2px;
        transition: width 0.3s;
      }

      .progress-fill.vivino { background: #8e24aa; }
      .progress-fill.ai { background: #1565c0; }

      .wine-list-results {
        max-height: 55vh;
        overflow-y: auto;
        padding: 0 16px 16px;
      }

      .wine-list-item {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 5px 10px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        margin-bottom: 3px;
        transition: background 0.2s;
        cursor: pointer;
      }

      .wine-list-item:hover {
        background: rgba(255, 255, 255, 0.04);
      }

      .wine-list-item.expanded {
        background: rgba(255, 255, 255, 0.06);
      }

      .wl-type-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        flex-shrink: 0;
        margin-top: 5px;
      }

      .wl-thumb {
        width: 22px;
        height: 32px;
        border-radius: 3px;
        object-fit: cover;
        flex-shrink: 0;
      }

      .wl-info {
        flex: 1;
        min-width: 0;
      }

      .wl-name {
        font-weight: 600;
        font-size: 0.82em;
        color: var(--wc-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wl-cellar-badge {
        font-size: 0.65em;
        font-weight: 700;
        padding: 1px 4px;
        border-radius: 4px;
        background: rgba(46, 125, 50, 0.2);
        border: 1px solid rgba(46, 125, 50, 0.4);
        color: #4caf50;
        margin-left: 4px;
        vertical-align: middle;
      }

      .wl-meta {
        font-size: 0.72em;
        color: var(--wc-text-secondary);
        margin-top: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wl-vivino-rating {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        font-size: 0.78em;
        font-weight: 600;
        color: #f5a623;
      }

      .wl-user-score {
        font-size: 0.78em;
        font-weight: 600;
        color: #4caf50;
      }

      .wl-price-row {
        display: flex;
        gap: 4px;
        align-items: center;
        margin-top: 1px;
        font-size: 0.78em;
        flex-wrap: wrap;
      }

      .wl-list-price {
        font-weight: 600;
        color: var(--wc-text);
      }

      .wl-market-price {
        color: var(--wc-text-secondary);
        text-decoration: line-through;
      }

      .wl-markup-badge {
        font-size: 0.68em;
        font-weight: 600;
        padding: 1px 5px;
        border-radius: 6px;
        color: #fff;
      }

      .wl-value-badge {
        font-size: 0.66em;
        font-weight: 500;
        padding: 1px 5px;
        border-radius: 6px;
        color: #fff;
      }

      .wl-ai-chip {
        font-size: 0.65em;
        padding: 1px 4px;
        border-radius: 8px;
        background: rgba(245, 166, 35, 0.12);
        border: 1px solid rgba(245, 166, 35, 0.3);
        color: #f5a623;
        font-weight: 600;
      }

      .wl-expanded-detail {
        margin-top: 4px;
        padding-top: 4px;
        border-top: 1px solid var(--wc-border);
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        line-height: 1.3;
      }

      .wl-detail-row {
        margin-bottom: 2px;
      }

      .wl-detail-label {
        font-weight: 600;
        color: var(--wc-text);
        margin-right: 4px;
      }

      .wl-loading-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border: 2px solid var(--wc-border);
        border-top: 2px solid var(--wc-primary, #6d4c41);
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      }

      .wl-actions {
        flex-shrink: 0;
      }

      .wl-add-btn {
        background: #2e7d32;
        color: #fff;
        border: none;
        border-radius: 5px;
        font-size: 0.7em;
        padding: 3px 6px;
        cursor: pointer;
        white-space: nowrap;
      }

      .wl-add-btn:hover { background: #1b5e20; }

      .wl-add-btn.added {
        background: #546e7a;
        cursor: default;
      }

      .wl-buy-btn {
        background: #e65100;
        color: #fff;
        border: none;
        border-radius: 5px;
        font-size: 0.7em;
        padding: 3px 6px;
        cursor: pointer;
        white-space: nowrap;
        margin-top: 2px;
      }

      .wl-buy-btn:hover { background: #bf360c; }

      .wl-buy-btn.added {
        background: #546e7a;
        cursor: default;
      }

      .footer-actions {
        display: flex;
        gap: 8px;
        padding: 12px 16px 16px;
        border-top: 1px solid var(--wc-border);
        justify-content: center;
        flex-wrap: wrap;
      }

      .footer-actions .btn {
        font-size: 0.8em;
        padding: 6px 12px;
      }

      @media (max-width: 599px) {
        .wine-list-results {
          max-height: 65vh;
        }
      }
    `,be],e([he({type:Boolean})],On.prototype,"open",void 0),e([he({attribute:!1})],On.prototype,"hass",void 0),e([he({attribute:!1})],On.prototype,"cellarWines",void 0),e([pe()],On.prototype,"_phase",void 0),e([pe()],On.prototype,"_wines",void 0),e([pe()],On.prototype,"_restaurantName",void 0),e([pe()],On.prototype,"_currency",void 0),e([pe()],On.prototype,"_error",void 0),e([pe()],On.prototype,"_enriching",void 0),e([pe()],On.prototype,"_expandedIndex",void 0),e([pe()],On.prototype,"_addedIndices",void 0),e([pe()],On.prototype,"_cancelEnrichment",void 0),e([pe()],On.prototype,"_buyListIndices",void 0),e([pe()],On.prototype,"_detailWine",void 0),e([pe()],On.prototype,"_showDetail",void 0),e([he({type:Boolean})],On.prototype,"hasGemini",void 0),On=e([le("wine-list-dialog")],On);const Hn={store:"Purchased from",location:"Location",bin:"bin",size:"Bottle size"},Un={id:"id",name:"name",winery:"winery",vintage:"vintage",type:"type",region:"region",country:"country","grape variety":"grape_variety",grape_variety:"grape_variety",rating:"rating","ratings count":"ratings_count",ratings_count:"ratings_count","purchase price":"price",price:"price","retail price":"retail_price",retail_price:"retail_price","purchase date":"purchase_date",purchase_date:"purchase_date",gift:"gift",cadeau:"gift","drink by":"drink_by",drink_by:"drink_by","drink window":"drink_window",drink_window:"drink_window",disposition:"disposition",notes:"notes",description:"description","food pairings":"food_pairings",food_pairings:"food_pairings",alcohol:"alcohol",barcode:"barcode",cabinet:"cabinet",row:"row",col:"col",zone:"zone",depth:"depth","user rating":"user_rating",user_rating:"user_rating","added at":"added_at",added_at:"added_at","wine name":"name",wine:"name",producer:"winery","wine producer":"winery",year:"vintage","wine type":"type",color:"color",category:"category",grape:"grape_variety",grapes:"grape_variety",varietal:"grape_variety",appellation:"region",subregion:"sub_region","sub-region":"sub_region",locale:"locale",origin:"country",cost:"price",bottlecost:"price","my rating":"user_rating",score:"user_rating","my score":"user_rating",myscore:"user_rating",my:"user_rating",pscore:"user_rating","tasting notes":"notes","public tasting note":"notes",comments:"notes","bottle note":"notes",bottlenote:"notes","private note":"notes","purchase note":"purchase_note",purchasenote:"purchase_note",abv:"alcohol",upc:"barcode",ean:"barcode",winebarcode:"barcode",maturity:"drink_window",begin:"begin_drink",end:"end_drink","begin consumption":"begin_drink","end consumption":"end_drink",begindrink:"begin_drink",enddrink:"end_drink","begin drinking":"begin_drink","end drinking":"end_drink",beginconsume:"begin_drink",endconsume:"end_drink",location:"location",bin:"bin",shelf:"location",quantity:"quantity",qty:"quantity",inventory:"quantity",size:"size","bottle size":"size",bottlesize:"size",store:"store",storename:"store",purchasedate:"purchase_date","delivery date":"purchase_date",bottlestate:"bottle_state"},qn=new Set(["notes"]),Gn=new Set(["ratings_count","row","col","depth"]),Kn=new Set(["unknown"]),Zn={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:String.fromCharCode(160)};function Qn(e){const t=function(e){return e.includes("&")?e.replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi,(e,t)=>{if("#"===t[0]){const i="x"===t[1]||"X"===t[1]?parseInt(t.slice(2),16):parseInt(t.slice(1),10);return Number.isFinite(i)&&i>0&&i<=1114111?String.fromCodePoint(i):e}return Zn[t.toLowerCase()]??e}):e}(e.trim()).trim();return Kn.has(t.toLowerCase())?"":t}function Jn(e){let t=e.replace(/[^0-9.,]/g,"");if(!t)return null;const i=t.lastIndexOf(","),n=t.lastIndexOf("."),a=i>=0?t.length-i-1:-1;t=i>n&&a>=1&&a<=2?t.replace(/\./g,"").replace(",","."):t.replace(/,/g,"");const s=parseFloat(t);return Number.isFinite(s)?s:null}function Yn(e){return parseFloat(e.replace(",","."))}function Xn(e){const t=Yn(e);return!Number.isFinite(t)||t<=0?null:t<=5?Math.round(10*t)/10:t<=10?Math.round(5*t)/10:t<=100?Math.round(t/2)/10:null}function ea(e){if(!e)return"";const t=e.match(/\b(1[89]\d{2}|2[01]\d{2})\b/);return t?t[1]:""}function ta(e,t){const i=e.trim();if(/^\d{4}-\d{2}-\d{2}/.test(i))return i.slice(0,10);const n=i.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s.*)?$/);if(n){const[,e,i,a]=n,[s,o]=t||+e>12?[i,e]:[e,i];if(+s>=1&&+s<=12&&+o>=1&&+o<=31)return`${a}-${s.padStart(2,"0")}-${o.padStart(2,"0")}`}return i}const ia=/spark|champ|prosecco|\bcava\b|cr[eé]mant|franciacorta|p[eé]t[- ]?nat|frizzante|\bsekt\b|mousseux|effervescent|schaumwein|mousserende/,na=String.fromCharCode(65533),aa=new Set(["red","white","rosé","sparkling","dessert","whisky","spirit","cider"]),sa=/whisk(?:e)?y|bourbon|scotch/,oa=/\bcider\b|\bcidre\b|\bsidra\b|\bperry\b/,ra=/\bspirits?\b|\brum\b|\brhum\b|\bgin\b|vodka|brandy|cognac|armagnac|calvados|tequila|mezcal|liqueur|grappa|eau[- ]de[- ]vie|schnapps|\bpisco\b/;function la(e){if(!e)return null;const t=e.toLowerCase();return/\bred\b|rouge|rosso|tinto|\brot(?:wein)?\b|\brood\b|\brød/.test(t)?"red":/\bwhite\b|blanc|bianco|blanco|wei(?:ß|ss)|\bwitte?\b|\bhvid/.test(t)?"white":/ros[eé]|rosado|rosato|blush/.test(t)||t.includes("ros"+na)?"rosé":/\borange\b|amber|skin[- ]contact/.test(t)?"orange":null}function da(e,t,i){const n=(e||"").trim().toLowerCase();if(aa.has(n))return n;const a=[e,t,i].filter(Boolean).join(" ").toLowerCase();if(!a)return null;if(sa.test(a))return"whisky";if(oa.test(a))return"cider";if(ra.test(a))return"spirit";if(/fortified|sherry|madeira|dessert|sweet|moelleux|liquoreux|sauternes|\bport\b/.test(a))return"dessert";const s=la(e)??la(t)??la(i);return!ia.test(a)||null!==s&&"white"!==s?"orange"===s?"white":s:"sparkling"}function ca(e){const t=e.split(/\r?\n/)[0]||"",i=e=>t.split(e).length-1;return[",","\t",";"].reduce((e,t)=>i(t)>i(e)?t:e)}function ha(e,t){const i={};return e.forEach((e,n)=>{const a=Un[e.toLowerCase().trim()];if(!a||null==t[n])return;const s=Qn(t[n]);s&&(qn.has(a)&&i[a]?i[a]=`${i[a]}\n${s}`:i[a]=s)}),i}function pa(...e){return e.filter(e=>e&&e.trim()).join("\n")}function ua(e,t=Hn,i){const n=(e,t=[],i=0,n=0)=>({wines:t,skippedConsumed:i,cappedRows:n,error:e}),a=65279===e.charCodeAt(0)?e.slice(1):e,s=function(e){const t=ca(e),i=[];let n=[],a="",s=!1;const o=()=>{n.push(a),a=""},r=()=>{o(),n.some(e=>""!==e.trim())&&i.push(n),n=[]};for(let i=0;i<e.length;i++){const n=e[i];s?'"'===n?'"'===e[i+1]?(a+='"',i++):s=!1:a+=n:'"'===n?s=!0:n===t?o():"\r"===n||("\n"===n?r():a+=n)}return(""!==a||n.length>0)&&r(),i}(a),o=";"===ca(a);if(s.length<2)return n("no_rows");const r=s[0];if(!r.some(e=>"name"===Un[e.toLowerCase().trim()]))return n("no_name_column");const l=[];let d=0,c=0;for(let e=1;e<s.length;e++){const n=ha(r,s[e]);if(!n.name)continue;if("0"===n.bottle_state){d++;continue}const a=n.quantity?parseInt(n.quantity,10):NaN;if(Number.isFinite(a)&&a<=0){d++;continue}let h=Number.isFinite(a)?a:1;h>100&&(h=100,c++);const p={};for(const e of["id","barcode","country","grape_variety","disposition","description","food_pairings","alcohol","cabinet","zone","added_at","drink_by"])n[e]&&(p[e]=n[e]);for(const e of Gn){if(!n[e])continue;const t=Yn(n[e]);Number.isFinite(t)&&(p[e]=t)}if(n.gift){const e=n.gift.toLowerCase();["yes","y","true","1","x","oui","o"].includes(e)?p.gift=!0:["no","n","false","0","non"].includes(e)&&(p.gift=!1)}const u=n.winery||"";let g=n.name;if(!p.id&&u&&g.toLowerCase().startsWith(`${u.toLowerCase()} `)){const e=g.slice(u.length+1).trim();e&&(g=e)}p.name=g,u&&(p.winery=u);const v=n.vintage?parseInt(n.vintage,10):NaN;Number.isFinite(v)&&1001!==v&&(p.vintage=v);const b=da(n.type,n.color,n.category);b&&(p.type=b);let m=n.region||"";n.sub_region&&n.sub_region!==m&&(m=m?`${m}, ${n.sub_region}`:n.sub_region),!m&&n.locale&&(m=n.locale),m&&(p.region=m);const _=n.price?Jn(n.price):null;_&&_>0&&(p.price=_);const f=n.retail_price?Jn(n.retail_price):null;if(f&&f>0&&(p.retail_price=f),n.rating){const e=Yn(n.rating);Number.isFinite(e)&&e>0&&(p.rating=e)}if(n.user_rating){const e=Xn(n.user_rating);null!==e&&(p.user_rating=e)}n.purchase_date&&(p.purchase_date=ta(n.purchase_date,o));const w=ea(n.begin_drink),y=ea(n.end_drink);n.drink_window?p.drink_window=n.drink_window:(w||y)&&(p.drink_window=w&&y?`${w}-${y}`:y||`${w}+`),!p.drink_by&&y&&(p.drink_by=y);const k=n.size?i?.(n.size):null;k&&(p.bottle_size=k);const x=!n.size||k||/^750\s*ml$/i.test(n.size.replace(/\s+/g," "))?"":n.size,$=[n.location,n.bin&&`${t.bin} ${n.bin}`].filter(Boolean).join(", "),S=pa(n.notes,n.purchase_note,n.store&&`${t.store}: ${n.store}`,$&&`${t.location}: ${$}`,x&&`${t.size}: ${x}`);S&&(p.notes=S);const z=p.id?1:h;for(let e=0;e<z;e++)l.push({...p})}return 0===l.length?n(d>0?"all_consumed":"no_wines",[],d,c):n(null,l,d,c)}const ga={no_rows:"ui.inventory.csvNoRows",no_name_column:"ui.inventory.csvNoNameColumn",all_consumed:"ui.inventory.csvAllConsumed",no_wines:"ui.inventory.csvNoWines"},va="wine_cellar_inventory_prefs_v1",ba="all",ma="all",_a="all",fa="all",wa="all",ya="all",ka="all",xa=0,$a=null,Sa=null,za=null,Ca="all";let Pa=class extends oe{constructor(){super(...arguments),this.open=!1,this.wines=[],this.cabinets=[],this.hasGemini=!1,this.enableWhisky=!1,this.enableCider=!1,this.bottleSizes=Tt,this.showVivinoAwards=!1,this.aiFallbackAlways=!1,this.currency="USD",this.metadataLanguage="en",this.chamberingRoomSensor="",this.chamberingTimeConstantMinutes=75,this.chamberingEquilibrationHours=24,this.analyzing=!1,this.batchVivino=!1,this.pairingMode=!1,this._showPairingPicker=!1,this._searchQuery="",this._typeFilter=ba,this._dispositionFilter=ma,this._countryFilter=_a,this._grapeFilter=fa,this._foodFilter=wa,this._cabinetFilter=ya,this._sizeFilter=ka,this._minRating=xa,this._maxPrice=$a,this._vintageMin=Sa,this._vintageMax=za,this._preset=Ca,this._showFilters=!1,this._sortField="name",this._sortDir="asc",this._detailWine=null,this._showDetail=!1,this._backingUp=!1,this._importing=!1,this._restoring=!1,this._confirmRestore=!1,this._restoreData=null,this._confirmImport=!1,this._pendingImport=null,this._importMatches=0,this._importNotes="",this._statusMsg="",this._serverBackingUp=!1,this._serverBackupLabel="",this._showServerRestore=!1,this._serverBackups=[],this._serverRestoring=!1,this._backupKeep=10,this._backupKeepChoices=[0,5,10,20,50],this._storageInfo=null,this._enriching="",this._confirmEnrich="",this._confirmEnrichRetry=!1,this._showReview=!1,this._selected=new Set,this._showBulkEdit=!1,this._bulkSaving=!1,this._bulk={setPrice:!1,price:"",setGift:!1,gift:!0,setDate:!1,date:""},this._viewMode="inventory",this._historyItems=[],this._deleteArmedHistoryId="",this._historyLoading=!1,this._buyAgainOnly=!1,this._editingHistoryId="",this._editRating=0,this._editNotes="",this._editBuyAgain=!1,this._historySaving=!1}_formatError(e){if("string"==typeof e)return e;if(e?.message&&e?.code)return`${e.message} (${e.code})`;if(e?.message)return e.message;if(e?.error&&"string"==typeof e.error)return e.error;if(e?.body&&"string"==typeof e.body)return e.body;try{return JSON.stringify(e)}catch{return String(e)}}_logStatus(e,t){const i=this._formatError(t);return console.error(`Cork Dork: ${e}`,t),i}_t(e,t){return xe(e,this.hass?.language,t)}updated(e){e.has("open")&&this.open&&(this._searchQuery="",this._showDetail=!1,this._detailWine=null,this._statusMsg="",this._confirmRestore=!1,this._confirmEnrich="",this._confirmEnrichRetry=!1,this._confirmImport=!1,this._pendingImport=null,this._showServerRestore=!1,this._restoreData=null,this._viewMode="inventory",this._historyItems=[],this._buyAgainOnly=!1,this._editingHistoryId="",this._showPairingPicker=this.pairingMode),e.has("open")&&!this.open&&this.pairingMode&&this._clearFilters()}_close(){this.open=!1,this._stopSelecting(),this.dispatchEvent(new CustomEvent("close"))}_stopSelecting(){this._selected=new Set,this._showBulkEdit=!1}_toggleSelected(e){const t=new Set(this._selected);t.has(e)?t.delete(e):t.add(e),this._selected=t}_openBulkEdit(){this._bulk={setPrice:!1,price:"",setGift:!1,gift:!0,setDate:!1,date:""},this._showBulkEdit=!0}async _applyBulkEdit(){const e=this._bulk,t={};if(e.setGift&&(t.gift=e.gift),e.setPrice&&(!e.setGift||!e.gift)){const i=parseFloat(e.price.replace(",","."));t.price=Number.isFinite(i)&&i>0?i:null}e.setDate&&(t.purchase_date=e.date);const i=[...this._selected];if(i.length&&Object.keys(t).length){this._bulkSaving=!0;try{const e=await this.hass.callWS({type:"wine_cellar/update_wines",wine_ids:i,updates:t}),n=e?.updated??i.length;this._statusMsg=this._t(1===n?"ui.inventory.bulkDoneOne":"ui.inventory.bulkDoneMany",{n:n}),this._stopSelecting(),this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}catch(e){this._statusMsg=this._t("ui.inventory.bulkFailed",{error:this._logStatus("bulk edit failed",e)})}this._bulkSaving=!1}}_renderSelectBar(e){const t=this._selected.size,i=e.length>0&&e.every(e=>this._selected.has(e.id));return O`
      <div class="inv-select-bar">
        <span class="inv-select-count">
          ${this._t(1===t?"ui.inventory.selectedOne":"ui.inventory.selectedMany",{n:t})}
        </span>
        <button
          class="inv-btn"
          @click=${()=>{const t=new Set(this._selected);for(const n of e)i?t.delete(n.id):t.add(n.id);this._selected=t}}
        >
          ${i?this._t("ui.inventory.unselectShown"):this._t("ui.inventory.selectAllShown",{n:e.length})}
        </button>
        <span class="inv-select-spacer"></span>
        ${t?O`<button class="inv-btn" @click=${()=>this._stopSelecting()}>${this._t("ui.inventory.unselectAll")}</button>`:U}
        <button class="inv-btn inv-btn-primary" ?disabled=${!t} @click=${this._openBulkEdit}>
          ${this._t("ui.inventory.bulkEditBtn")}
        </button>
      </div>
    `}_renderBulkEdit(){if(!this._showBulkEdit)return U;const e=this._selected.size,t=this._bulk,i=e=>this._bulk={...this._bulk,...e},n=t.setGift&&t.gift,a=!t.setPrice&&!t.setGift&&!t.setDate;return O`
      <div class="inv-confirm-overlay" @click=${()=>this._showBulkEdit=!1}>
        <div class="inv-confirm-box inv-bulk-box" @click=${e=>e.stopPropagation()}>
          <h3>${this._t(1===e?"ui.inventory.bulkEditTitleOne":"ui.inventory.bulkEditTitleMany",{n:e})}</h3>
          <p>${this._t("ui.inventory.bulkEditIntro")}</p>

          <div class="inv-bulk-row">
            <label class="inv-bulk-check">
              <input type="checkbox" .checked=${t.setPrice} ?disabled=${n}
                @change=${e=>i({setPrice:e.target.checked})} />
              ${this._t("ui.wineDetail.purchasePriceLabel")}
            </label>
            <input type="number" step="0.01" min="0" inputmode="decimal"
              .value=${n?"":t.price}
              placeholder=${n?"—":this.currency}
              ?disabled=${!t.setPrice||n}
              @input=${e=>i({price:e.target.value})} />
          </div>

          <div class="inv-bulk-row">
            <label class="inv-bulk-check">
              <input type="checkbox" .checked=${t.setGift}
                @change=${e=>i({setGift:e.target.checked})} />
              ${this._t("ui.wineDetail.giftLabel")}
            </label>
            <select ?disabled=${!t.setGift}
              @change=${e=>i({gift:"yes"===e.target.value})}>
              <option value="yes" ?selected=${t.gift}>${this._t("ui.inventory.bulkGiftYes")}</option>
              <option value="no" ?selected=${!t.gift}>${this._t("ui.inventory.bulkGiftNo")}</option>
            </select>
          </div>
          ${n?O`<div class="inv-bulk-note">${this._t("ui.inventory.bulkGiftClearsPrice")}</div>`:U}

          <div class="inv-bulk-row">
            <label class="inv-bulk-check">
              <input type="checkbox" .checked=${t.setDate}
                @change=${e=>i({setDate:e.target.checked})} />
              ${this._t("ui.inventory.bulkDateLabel")}
            </label>
            <input type="date" .value=${t.date} ?disabled=${!t.setDate}
              @input=${e=>i({date:e.target.value})} />
          </div>

          <div class="inv-confirm-btns">
            <button class="inv-confirm-cancel" @click=${()=>this._showBulkEdit=!1}>${this._t("ui.common.cancel")}</button>
            <button class="inv-confirm-go" ?disabled=${a||this._bulkSaving} @click=${this._applyBulkEdit}>
              ${this._t(1===e?"ui.inventory.bulkApplyOne":"ui.inventory.bulkApplyMany",{n:e})}
            </button>
          </div>
        </div>
      </div>
    `}connectedCallback(){super.connectedCallback(),this._loadPrefs()}_loadPrefs(){try{const e=localStorage.getItem(va);if(!e)return;const t=JSON.parse(e);t.sortField&&(this._sortField=t.sortField),t.sortDir&&(this._sortDir=t.sortDir),t.typeFilter&&(this._typeFilter=t.typeFilter),t.dispositionFilter&&(this._dispositionFilter=t.dispositionFilter),t.countryFilter&&(this._countryFilter=t.countryFilter),t.grapeFilter&&(this._grapeFilter=t.grapeFilter),t.foodFilter&&("all"===t.foodFilter||ot.includes(t.foodFilter))&&(this._foodFilter=t.foodFilter),t.cabinetFilter&&(this._cabinetFilter=t.cabinetFilter),t.sizeFilter&&(this._sizeFilter=t.sizeFilter),"number"==typeof t.minRating&&(this._minRating=t.minRating),void 0!==t.maxPrice&&(this._maxPrice=t.maxPrice),void 0!==t.vintageMin&&(this._vintageMin=t.vintageMin),void 0!==t.vintageMax&&(this._vintageMax=t.vintageMax),t.preset&&(this._preset=t.preset)}catch{}}_savePrefs(){try{localStorage.setItem(va,JSON.stringify({sortField:this._sortField,sortDir:this._sortDir,typeFilter:this._typeFilter,dispositionFilter:this._dispositionFilter,countryFilter:this._countryFilter,grapeFilter:this._grapeFilter,foodFilter:this._foodFilter,cabinetFilter:this._cabinetFilter,sizeFilter:this._sizeFilter,minRating:this._minRating,maxPrice:this._maxPrice,vintageMin:this._vintageMin,vintageMax:this._vintageMax,preset:this._preset}))}catch{}}_clearFilters(){this._typeFilter=ba,this._dispositionFilter=ma,this._countryFilter=_a,this._grapeFilter=fa,this._foodFilter=wa,this._cabinetFilter=ya,this._sizeFilter=ka,this._minRating=xa,this._maxPrice=$a,this._vintageMin=Sa,this._vintageMax=za,this._preset=Ca,this._searchQuery="",this._savePrefs()}_filtersBySize(){return this.bottleSizes.enabled&&this.bottleSizes.sizes.some(e=>e.id===this._sizeFilter)}_activeFilterCount(){let e=0;return"all"!==this._typeFilter&&e++,"all"!==this._dispositionFilter&&e++,"all"!==this._countryFilter&&e++,"all"!==this._grapeFilter&&e++,"all"!==this._foodFilter&&e++,"all"!==this._cabinetFilter&&e++,this._filtersBySize()&&e++,this._minRating>0&&e++,null!==this._maxPrice&&e++,null!==this._vintageMin&&e++,null!==this._vintageMax&&e++,"all"!==this._preset&&e++,e}_countryOptions(){return at(this.wines,e=>e.country?[e.country]:[])}_grapeOptions(){return at(this.wines,e=>nt(e.grape_variety))}_foodOptions(){return at(this.wines,e=>ut(e,this.metadataLanguage)).sort((e,t)=>this._foodLabel(e).localeCompare(this._foodLabel(t)))}_foodLabel(e){return ct(e)?this._t(`foodCategory.${e}`):e}_pickPairing(e){this._clearFilters(),this._foodFilter=e,this._savePrefs(),this._showPairingPicker=!1}_renderPairingPicker(){if(!this._showPairingPicker)return U;const e=new Map;for(const t of this.wines)for(const i of ut(t,this.metadataLanguage))e.set(i,(e.get(i)??0)+1);const t=this._foodOptions(),i=this._winesWithoutPairings();return O`
      <div class="inv-confirm-overlay" @click=${()=>this._showPairingPicker=!1}>
        <div class="inv-confirm-box inv-pairing-box" @click=${e=>e.stopPropagation()}>
          <h3>${this._t("ui.inventory.pairingTitle")}</h3>
          <p>${t.length?this._t("ui.inventory.pairingIntro"):this._t("ui.inventory.pairingEmpty")}</p>
          <div class="inv-pairing-grid">
            ${t.map(t=>O`
                <button class="inv-pairing-option" @click=${()=>this._pickPairing(t)}>
                  <span class="inv-pairing-icon">${ht[t]??"🍽️"}</span>
                  <span class="inv-pairing-label">${this._foodLabel(t)}</span>
                  <small>${e.get(t)??0}</small>
                </button>
              `)}
          </div>
          ${i?O`<small class="inv-pairing-missing">${i>1?this._t("ui.inventory.missingPairingsHintMany",{n:i}):this._t("ui.inventory.missingPairingsHintOne",{n:i})}</small>`:U}
          <div class="inv-confirm-btns">
            <button class="inv-confirm-cancel" @click=${()=>this._showPairingPicker=!1}>
              ${this._t("ui.common.cancel")}
            </button>
          </div>
        </div>
      </div>
    `}_winesWithoutPairings(){return this.wines.filter(e=>!nt(e.food_pairings).length).length}_missingVivinoData(e){return!e.food_pairings||!e.description}_missingAIData(e){return!e.disposition||!e.drink_window}_winesNeedingVivino(){return this.wines.filter(e=>!e.vivino_checked_at&&this._missingVivinoData(e))}_winesNeedingAI(){return this.wines.filter(e=>!e.ai_checked_at&&this._missingAIData(e))}_winesVivinoNotFound(){return this.wines.filter(e=>!!e.vivino_checked_at&&this._missingVivinoData(e))}_winesAINotFound(){return this.wines.filter(e=>!!e.ai_checked_at&&this._missingAIData(e))}async _runEnrich(e,t=!1){const i=t?"vivino"===e?this._winesVivinoNotFound():this._winesAINotFound():"vivino"===e?this._winesNeedingVivino():this._winesNeedingAI();if(this._confirmEnrich="",this._confirmEnrichRetry=!1,!i.length)return;const n="vivino"===e?"Vivino":this._t("ui.inventory.whatAiInfer");this._enriching=e,this._statusMsg=this._t("ui.inventory.refreshingWines",{n:i.length,source:n});try{const a=await this.hass.callWS({type:"vivino"===e?"wine_cellar/batch_refresh_vivino":"wine_cellar/batch_analyze_wines",wine_ids:i.map(e=>e.id)});if(a?.error)this._statusMsg=this._t("ui.inventory.refreshFailed",{error:a.error});else{const e=a?.updated??0,i=a?.unchanged??0,s=a?.errors??0,o=n,r=[this._t("ui.inventory.enrichUpdated",{n:e})];i&&r.push(this._t("ui.inventory.enrichUnchanged",{n:i,source:o})),s&&r.push(this._t("ui.inventory.enrichErrors",{n:s})),this._statusMsg=`${r.join(", ")}.`+(i?t?" "+this._t("ui.inventory.enrichRetryNote"):" "+this._t("ui.inventory.enrichMoveToRetryNote"):""),this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}}catch(e){this._statusMsg=this._t("ui.inventory.refreshFailed",{error:this._logStatus("enrich refresh failed",e)})}this._enriching=""}_matchesPreset(e,t,i){switch(this._preset){case"drink_this_year":return Ye(e,t);case"past_peak":return"P"===e.disposition;case"unrated":return!e.user_rating;case"incomplete":return!(e.food_pairings&&e.description&&e.drink_window&&e.image_url);case"no_price":return!e.price&&!e.gift;case"recent":return!!e.added_at&&e.added_at>=i;default:return!0}}_getFilteredAndSortedWines(){let e=[...this.wines];if("all"!==this._typeFilter&&(e=e.filter(e=>e.type===this._typeFilter)),"all"!==this._dispositionFilter){const t=this._dispositionFilter;e=e.filter(e=>"none"===t?!e.disposition:e.disposition===t)}if("all"!==this._countryFilter){const t=qe(this._countryFilter);e=e.filter(e=>qe(e.country)===t)}if("all"!==this._grapeFilter){const t=qe(this._grapeFilter);e=e.filter(e=>qe(e.grape_variety).includes(t))}if("all"!==this._foodFilter&&(e=e.filter(e=>ut(e,this.metadataLanguage).includes(this._foodFilter))),"all"!==this._cabinetFilter){const t=new Set(this.cabinets.map(e=>e.id));e=e.filter(e=>"unassigned"===this._cabinetFilter?!e.cabinet_id||!t.has(e.cabinet_id):e.cabinet_id===this._cabinetFilter)}if(this._filtersBySize()&&(e=e.filter(e=>jt(this.bottleSizes,e.bottle_size).id===this._sizeFilter)),this._minRating>0&&(e=e.filter(e=>(e.rating||0)>=this._minRating)),null!==this._maxPrice){const t=this._maxPrice;e=e.filter(e=>{const i=e.retail_price||e.price;return!!i&&i<=t})}if(null!==this._vintageMin){const t=this._vintageMin;e=e.filter(e=>null!==e.vintage&&e.vintage>=t)}if(null!==this._vintageMax){const t=this._vintageMax;e=e.filter(e=>null!==e.vintage&&e.vintage<=t)}if("all"!==this._preset){const t=(new Date).getFullYear(),i=new Date(Date.now()-2592e6).toISOString();e=e.filter(e=>this._matchesPreset(e,t,i))}this._searchQuery&&(e=e.filter(e=>Qe(e,this._searchQuery,this.cabinets)));const t="asc"===this._sortDir?1:-1;return e.sort((e,i)=>{switch(this._sortField){case"name":return t*e.name.localeCompare(i.name);case"winery":return t*(e.winery||"").localeCompare(i.winery||"");case"vintage":return t*((e.vintage||0)-(i.vintage||0));case"type":return t*(e.type||"").localeCompare(i.type||"");case"rating":return t*((e.rating||0)-(i.rating||0));case"user_rating":return t*((e.user_rating||0)-(i.user_rating||0));case"price":return t*((e.retail_price||e.price||0)-(i.retail_price||i.price||0));case"drink_by":return it(Je(e),Je(i),t,(e,t)=>e-t);case"urgency":{const n=e=>"P"===e.disposition?0:"D"===e.disposition?1:"H"===e.disposition?2:3,a=n(e)-n(i);return 0!==a?t*a:it(Je(e),Je(i),t,(e,t)=>e-t)}case"purchase_date":return it(e.purchase_date||null,i.purchase_date||null,t,(e,t)=>e.localeCompare(t));case"added_at":return t*(e.added_at||"").localeCompare(i.added_at||"");case"cabinet":{const n=this.cabinets.find(t=>t.id===e.cabinet_id)?.name||"",a=this.cabinets.find(e=>e.id===i.cabinet_id)?.name||"";return t*n.localeCompare(a)}default:return 0}}),e}_computeStats(e){const t=e.length;let i=0;const n={};for(const t of e){t.retail_price?i+=t.retail_price:t.price&&(i+=t.price);const e=t.type||"unknown";n[e]=(n[e]||0)+1}return{count:t,totalValue:i,byType:n}}async _switchToHistory(){this._viewMode="history",this._historyLoading=!0,this._loadStorageInfo();try{const e=await this.hass.callWS({type:"wine_cellar/get_wine_history"});this._historyItems=(e?.history||[]).sort((e,t)=>(t.removed_at||"").localeCompare(e.removed_at||""))}catch(e){console.error("Failed to load wine history",e),this._historyItems=[]}this._historyLoading=!1}async _clearHistory(){try{await this.hass.callWS({type:"wine_cellar/clear_wine_history"}),this._historyItems=[],this._loadStorageInfo(),this._statusMsg=this._t("ui.inventory.historyCleared")}catch(e){console.error("Failed to clear history",e)}}async _restoreFromHistory(e){try{await this.hass.callWS({type:"wine_cellar/restore_wine",history_id:e}),this._historyItems=this._historyItems.filter(t=>t.id!==e),this._statusMsg=this._t("ui.inventory.wineRestoredUnassigned"),this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}catch(e){console.error("Failed to restore wine from history",e),this._statusMsg=this._t("ui.inventory.restoreWineFailed")}}async _deleteFromHistory(e){if(this._deleteArmedHistoryId===e){this._deleteArmedHistoryId="";try{await this.hass.callWS({type:"wine_cellar/delete_history_entry",history_id:e}),this._historyItems=this._historyItems.filter(t=>t.id!==e),this._loadStorageInfo(),this._statusMsg=this._t("ui.inventory.historyEntryDeleted")}catch(e){console.error("Failed to delete history entry",e),this._statusMsg=this._t("ui.inventory.deleteHistoryEntryFailed")}}else this._deleteArmedHistoryId=e}_startEditHistory(e){this._editingHistoryId!==e.id?(this._editingHistoryId=e.id,this._editRating=e.personal_rating??0,this._editNotes=e.drink_notes||"",this._editBuyAgain=!!e.buy_again):this._editingHistoryId=""}async _saveHistoryEntry(e){this._historySaving=!0;try{const t=await this.hass.callWS({type:"wine_cellar/update_history_entry",history_id:e,personal_rating:this._editRating||null,drink_notes:this._editNotes.trim(),buy_again:this._editBuyAgain});this._historyItems=this._historyItems.map(i=>i.id===e?t.entry:i),this._editingHistoryId="",this._statusMsg=this._t("ui.inventory.historySaved"),this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}catch(e){console.error("Failed to save history entry",e),this._statusMsg=this._t("ui.inventory.historySaveFailed")}this._historySaving=!1}_renderHistoryEditor(e){return O`
      <div class="inv-history-editor">
        <div style="display:flex;align-items:center;gap:8px;font-size:0.85em;color:var(--wc-text-secondary)">
          ${this._t("ui.inventory.myRatingLabel")}
          <star-rating
            .value=${this._editRating}
            .size=${22}
            @rating-change=${e=>this._editRating=e.detail.value}
          ></star-rating>
        </div>
        <textarea
          rows="3"
          placeholder="${this._t("ui.inventory.drinkNotesPlaceholder")}"
          .value=${this._editNotes}
          @input=${e=>this._editNotes=e.target.value}
        ></textarea>
        <label>
          <input type="checkbox" .checked=${this._editBuyAgain}
            @change=${e=>this._editBuyAgain=e.target.checked} />
          <span>🛒 ${this._t("ui.inventory.buyAgainLabel")}
            <small style="color:var(--wc-text-secondary)"> — ${this._t("ui.inventory.buyAgainHint")}</small></span>
        </label>
        <div class="inv-editor-btns">
          <button class="inv-btn" @click=${()=>this._editingHistoryId=""}>${this._t("ui.common.cancel")}</button>
          <button class="inv-btn active" ?disabled=${this._historySaving}
            @click=${()=>this._saveHistoryEntry(e.id)}>${this._t("ui.common.save")}</button>
        </div>
      </div>
    `}_formatReason(e){const t=Ae(this.hass?.language);return t.find(t=>t.id===e)?.label||e}_formatDate(e){if(!e)return"";try{return new Date(e).toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}catch{return e}}_renderHistory(){if(this._historyLoading)return O`<div class="inv-empty">${this._t("ui.inventory.loadingHistory")}</div>`;if(0===this._historyItems.length)return O`
        ${this._renderStorageInfo()}
        <div class="inv-empty">${this._t("ui.inventory.noHistory")}</div>
        <div class="inv-footer">
          <span class="inv-count">${this._t("ui.inventory.winesRemoved",{n:0})}</span>
        </div>
      `;const e=this._historyItems.filter(e=>e.buy_again).length,t=this._buyAgainOnly?this._historyItems.filter(e=>e.buy_again):this._historyItems;return O`
      ${this._renderStorageInfo()}
      <div class="inv-history-filter">
        <button class="inv-btn ${this._buyAgainOnly?"active":""}"
          @click=${()=>this._buyAgainOnly=!this._buyAgainOnly}
        >${this._t("ui.inventory.buyAgainOnly")} (${e})</button>
      </div>
      <div class="inv-list">
        ${0===t.length?O`<div class="inv-empty">${this._t("ui.inventory.noBuyAgain")}</div>`:U}
        ${t.map(e=>O`
          <div class="inv-history-item">
            ${e.image_url?O`<img class="inv-thumb" src="${e.image_url}" alt="" loading="lazy" />`:O`<div class="inv-dot" style="background:${Le[e.type]||"#999"}"></div>`}
            <div class="inv-info">
              <div class="inv-name">
                ${e.buy_again?O`<span class="inv-buy-again" title="${this._t("ui.inventory.buyAgainTitle")}">🛒</span>`:U}${e.name}
              </div>
              <div class="inv-meta">
                ${e.winery}${e.vintage?` · ${e.vintage}`:""}
                · <span class="inv-reason-badge">${this._formatReason(e.reason)}</span>
              </div>
              ${e.personal_rating?O`<star-rating .value=${e.personal_rating} .size=${14} readonly></star-rating>`:U}
              ${e.drink_notes?O`<div class="inv-drink-notes">${e.drink_notes}</div>`:U}
            </div>
            <div class="inv-right">
              ${e.price?O`<div class="inv-price">${gt(e.price,this.currency,this.hass?.language)}</div>`:U}
              <div class="inv-location">${this._formatDate(e.removed_at)}</div>
              <div style="display:flex;flex-direction:column;gap:4px;margin-top:4px;align-items:flex-end">
                <button class="inv-btn" @click=${()=>this._startEditHistory(e)}>
                  ${e.drink_notes||e.personal_rating?this._t("ui.inventory.editNotesBtn"):this._t("ui.inventory.addNotesBtn")}
                </button>
                <button class="inv-btn" @click=${()=>this._restoreFromHistory(e.id)}>${this._t("ui.inventory.restoreBtn")}</button>
                <button class="inv-btn"
                  style="color:${this._deleteArmedHistoryId===e.id?"#fff":"#c62828"};${this._deleteArmedHistoryId===e.id?"background:#c62828;border-color:#c62828":""}"
                  @click=${()=>this._deleteFromHistory(e.id)}
                >🗑 ${this._deleteArmedHistoryId===e.id?this._t("ui.inventory.deleteConfirmBtn"):this._t("ui.inventory.deleteBtn")}</button>
              </div>
            </div>
            ${this._editingHistoryId===e.id?this._renderHistoryEditor(e):U}
          </div>
        `)}
      </div>
      <div class="inv-footer">
        <span class="inv-count">${this._t("ui.inventory.winesRemoved",{n:this._historyItems.length})}</span>
        ${this._statusMsg?O`<div class="inv-status">${this._statusMsg}</div>`:U}
        <div class="inv-footer-btns">
          <button class="inv-btn" @click=${this._clearHistory}>${this._t("ui.inventory.clearHistoryBtn")}</button>
        </div>
      </div>
    `}_renderEnrichRow(e,t,i,n,a){if(!t.length)return U;if("ai"===e&&!this.hasGemini)return U;const s=!!this._enriching;return O`
      <div class="inv-enrich-row ${i?"retry":""}">
        <span class="inv-enrich-text">${n}</span>
        <button
          class="inv-btn"
          ?disabled=${s}
          @click=${()=>{this._confirmEnrich=e,this._confirmEnrichRetry=i}}
        >
          ${this._enriching===e?this._t("ui.inventory.working"):`${a} (${t.length})`}
        </button>
      </div>
    `}_renderEnrichBar(){const e=this._winesNeedingVivino(),t=this._winesNeedingAI(),i=this._winesVivinoNotFound(),n=this._winesAINotFound();return e.length||t.length||i.length||n.length?O`
      <div class="inv-enrich">
        ${this._renderEnrichRow("vivino",e,!1,O`<strong>${e.length}</strong> ${this._t("ui.inventory.enrichMissingVivino")}`,this._t("ui.inventory.fillFromVivino"))}
        ${this._renderEnrichRow("ai",t,!1,O`<strong>${t.length}</strong> ${this._t("ui.inventory.enrichMissingAI")}`,this._t("ui.inventory.analyzeWithAi"))}
        ${this._renderEnrichRow("vivino",i,!0,O`<strong>${i.length}</strong> ${this._t("ui.inventory.enrichRetryVivino")}`,this._t("ui.inventory.retryVivino"))}
        ${this._renderEnrichRow("ai",n,!0,O`<strong>${n.length}</strong> ${this._t("ui.inventory.enrichRetryAI")}`,this._t("ui.inventory.retryAI"))}
      </div>
    `:U}_startReview(e){this._showReview=!1,this.dispatchEvent(new CustomEvent("ai"===e?"batch-ai-scan":"batch-vivino-scan"))}_renderReviewChooser(){return this._showReview?O`
      <div class="inv-confirm-overlay" @click=${()=>this._showReview=!1}>
        <div class="inv-confirm-box" @click=${e=>e.stopPropagation()}>
          <h3>${this._t("ui.inventory.reviewTitle")}</h3>
          <p>${this._t("ui.inventory.reviewIntro")}</p>
          <div class="inv-review-options">
            ${this.hasGemini?O`
              <button class="inv-review-option" style="background:#1565c0" @click=${()=>this._startReview("ai")}>
                <span>${this._t("ui.card.aiBatchScanBtn")}</span>
                <small>${this._t("ui.card.fullAiAnalysisTitle")}</small>
              </button>
            `:U}
            <button class="inv-review-option" style="background:#8e24aa" @click=${()=>this._startReview("vivino")}>
              <span>${this._t("ui.card.vivinoBatchScanBtn")}</span>
              <small>${this._t("ui.card.refreshVivinoTitle")}</small>
            </button>
          </div>
          <div class="inv-confirm-btns">
            <button class="inv-confirm-cancel" @click=${()=>this._showReview=!1}>
              ${this._t("ui.common.cancel")}
            </button>
          </div>
        </div>
      </div>
    `:U}_renderEnrichConfirm(){if(!this._confirmEnrich)return U;const e=this._confirmEnrich,t=this._confirmEnrichRetry,i=t?"vivino"===e?this._winesVivinoNotFound().length:this._winesAINotFound().length:"vivino"===e?this._winesNeedingVivino().length:this._winesNeedingAI().length;return O`
      <div class="inv-confirm-overlay" @click=${()=>this._confirmEnrich=""}>
        <div class="inv-confirm-box" @click=${e=>e.stopPropagation()}>
          <h3>
            ${"vivino"===e?t?this._t("ui.inventory.retryVivinoQ"):this._t("ui.inventory.fillFromVivinoQ"):t?this._t("ui.inventory.retryAiQ"):this._t("ui.inventory.analyzeWithAiQ")}
          </h3>
          <p>
            ${i>1?this._t("ui.inventory.enrichConfirmBodyMany",{count:i}):this._t("ui.inventory.enrichConfirmBodyOne",{count:i})}
          </p>
          <div class="inv-confirm-stats">
            ${t?this._t("ui.inventory.retryExplain"):this._t("ui.inventory.newExplain",{source:"vivino"===e?this._t("ui.inventory.vivinoCatalogue"):this._t("ui.inventory.whatAiInfer")})}
          </div>
          <div class="inv-confirm-stats">
            ${"vivino"===e?this._t("ui.inventory.vivinoFillsExplain"):this._t("ui.inventory.aiFillsExplain")}
          </div>
          <div class="inv-confirm-btns">
            <button class="inv-confirm-cancel" @click=${()=>this._confirmEnrich=""}>
              ${this._t("ui.common.cancel")}
            </button>
            <button class="inv-confirm-go" @click=${()=>this._runEnrich(e,t)}>
              ${this._t("ui.common.start")}
            </button>
          </div>
        </div>
      </div>
    `}_renderStorageInfo(){const e=this._storageInfo;if(!e)return U;const t=e.total_bytes?Math.round(e.history_bytes/e.total_bytes*100):0,i=e.history_bytes>524288;return O`
      <div class="inv-storage-info ${i?"heavy":""}">
        ${this._t("ui.inventory.dbSize",{total:this._formatBytes(e.total_bytes),history:this._formatBytes(e.history_bytes),share:t,wines:e.wines_count,archived:e.history_count})}
        ${i?O`<br /><small>${this._t("ui.inventory.heavyHistoryHint")}</small>`:U}
      </div>
    `}_exportCSV(){const e=this._getFilteredAndSortedWines(),t=e=>{if(null==e)return"";const t=String(e);return t.includes(",")||t.includes('"')||t.includes("\n")||t.includes("\r")?`"${t.replace(/"/g,'""')}"`:t},i=e.map(e=>[e.id,e.name,e.winery,e.vintage,e.type,e.region,e.country,e.grape_variety,Kt(this.bottleSizes,e),e.rating,e.ratings_count,e.price,e.retail_price,e.purchase_date,e.gift?"yes":"no",e.drink_by,e.drink_window,e.disposition,e.notes,e.description,e.food_pairings,e.alcohol,this.cabinets.find(t=>t.id===e.cabinet_id)?.name||"",null!==e.row?e.row+1:"",null!==e.col?e.col+1:"",e.zone,e.depth,e.user_rating,e.added_at].map(t).join(",")),n="\ufeff"+[["ID","Name","Winery","Vintage","Type","Region","Country","Grape Variety","Size","Rating","Ratings Count","Purchase Price","Retail Price","Purchase Date","Gift","Drink By","Drink Window","Disposition","Notes","Description","Food Pairings","Alcohol","Cabinet","Row","Col","Zone","Depth","User Rating","Added At"].join(","),...i].join("\n");this._downloadFile(n,`wine-cellar-inventory-${(new Date).toISOString().slice(0,10)}.csv`,"text/csv;charset=utf-8;")}async _backupJSON(){this._backingUp=!0,this._statusMsg="";try{const e=await this.hass.callWS({type:"wine_cellar/get_backup"}),t=JSON.stringify(e,null,2);this._downloadFile(t,`wine-cellar-backup-${(new Date).toISOString().slice(0,10)}.json`,"application/json"),this._statusMsg=this._t("ui.inventory.backupSaved",{wines:e.wines?.length||0,cabinets:e.cabinets?.length||0,buyList:e.buy_list?.length||0})}catch(e){this._statusMsg=this._t("ui.inventory.backupFailed",{error:this._logStatus("local backup save failed",e)})}this._backingUp=!1}_triggerImportCSV(){const e=this.shadowRoot?.querySelector("#inv-csv-input");e&&(e.value="",e.click())}async _handleImportCSV(e){const t=e.target.files?.[0];if(!t)return;let i;this._statusMsg="";try{i=ua(function(e){const t=e instanceof Uint8Array?e:new Uint8Array(e);try{return new TextDecoder("utf-8",{fatal:!0}).decode(t)}catch{return new TextDecoder("windows-1252").decode(t)}}(await t.arrayBuffer()),{store:this._t("ui.inventory.importNoteStore"),location:this._t("ui.inventory.importNoteLocation"),bin:this._t("ui.inventory.importNoteBin"),size:this._t("ui.inventory.importNoteSize")},e=>this.bottleSizes.enabled||/\(\d+ ml\)$/.test(e)?Qt(this.bottleSizes,e):null)}catch(e){return void(this._statusMsg=this._t("ui.inventory.importFailed",{error:this._logStatus("CSV parse failed",e)}))}if(i.error)return void(this._statusMsg=this._t("ui.inventory.importFailed",{error:this._t(ga[i.error])}));const n=i.wines,{skippedConsumed:a,cappedRows:s}=i;this._importNotes=[a?this._t(a>1?"ui.inventory.importDrunkMany":"ui.inventory.importDrunkOne",{n:a}):"",s?this._t(s>1?"ui.inventory.importCappedMany":"ui.inventory.importCappedOne",{n:s,max:100}):""].filter(Boolean).join(" ");const o=new Set(this.wines.map(e=>e.id));if(this._importMatches=n.filter(e=>e.id&&o.has(String(e.id))).length,this._importMatches>0)return this._pendingImport=n,void(this._confirmImport=!0);await this._runImport(n,"add")}async _runImport(e,t){this._confirmImport=!1,this._pendingImport=null,this._importing=!0,this._statusMsg="";try{const i=await this.hass.callWS({type:"wine_cellar/import_wines",wines:e,mode:t}),n=i.imported||0,a=i.updated||0,s=i.location_skipped||0,o=a?this._t("ui.inventory.importUpdated",{updated:a,addedPart:n?this._t("ui.inventory.importAddedPart",{n:n}):""}):this._t("ui.inventory.importSuccess",{n:n}),r=s?s>1?this._t("ui.inventory.importSkippedNoteMany",{skipped:s}):this._t("ui.inventory.importSkippedNoteOne",{skipped:s}):"";this._statusMsg=[o,r,this._importNotes].filter(Boolean).join(" "),this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}catch(e){this._statusMsg=this._t("ui.inventory.importFailed",{error:this._logStatus("wine import failed",e)})}this._importing=!1}_triggerRestore(){const e=this.shadowRoot?.querySelector("#inv-json-input");e&&(e.value="",e.click())}async _handleRestoreFile(e){const t=e.target.files?.[0];if(t)try{const e=await t.text(),i=JSON.parse(e);if(!i.wines||!Array.isArray(i.wines))return void(this._statusMsg=this._t("ui.inventory.invalidBackupWines"));if(!i.cabinets||!Array.isArray(i.cabinets))return void(this._statusMsg=this._t("ui.inventory.invalidBackupCabinets"));this._restoreData=i,this._confirmRestore=!0}catch(e){this._statusMsg=this._t("ui.inventory.invalidJsonFile",{error:this._logStatus("invalid restore JSON",e)})}}async _executeRestore(){if(this._restoreData){this._confirmRestore=!1,this._restoring=!0,this._statusMsg="";try{const e=await this.hass.callWS({type:"wine_cellar/restore_backup",backup:this._restoreData});e.error?this._statusMsg=this._t("ui.inventory.restoreFailed",{error:e.error}):(this._statusMsg=this._t("ui.inventory.restoredCount",{wines:e.wines,cabinets:e.cabinets,buyList:e.buy_list}),this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0})))}catch(e){this._statusMsg=this._t("ui.inventory.restoreFailed",{error:this._logStatus("local restore failed",e)})}this._restoring=!1,this._restoreData=null}}async _serverBackupSave(){this._serverBackingUp=!0,this._serverBackupLabel=this._t("ui.inventory.savingEllipsis"),this._statusMsg="";try{const e=await this.hass.callWS({type:"wine_cellar/server_backup_save"});e&&e.error?(this._statusMsg=this._t("ui.inventory.serverBackupFailed",{error:e.error}),this._serverBackupLabel=""):(this._statusMsg=this._t("ui.inventory.savedToServer",{wines:e?.wines??"?",cabinets:e?.cabinets??"?"}),this._serverBackupLabel=this._t("ui.inventory.savedCheckmark"),setTimeout(()=>{this._serverBackupLabel=""},4e3))}catch(e){this._statusMsg=this._t("ui.inventory.serverBackupFailed",{error:this._logStatus("server backup save failed",e)}),this._serverBackupLabel=""}this._serverBackingUp=!1}async _serverBackupShowRestore(){this._showServerRestore=!0,this._statusMsg="";try{const e=await this.hass.callWS({type:"wine_cellar/server_backup_list"});this._serverBackups=e?.backups||[],"number"==typeof e?.keep&&(this._backupKeep=e.keep),Array.isArray(e?.keep_choices)&&(this._backupKeepChoices=e.keep_choices)}catch(e){this._statusMsg=this._t("ui.inventory.listBackupsFailed",{error:this._logStatus("server backup list failed",e)}),this._serverBackups=[]}}_formatBytes(e){return e?e<1024?`${e} B`:e<1048576?`${Math.round(e/1024)} KB`:`${(e/1048576).toFixed(1)} MB`:"0 KB"}async _setBackupKeep(e){this._backupKeep=e;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{server_backup_keep:e}}),this._statusMsg=0===e?this._t("ui.inventory.keepEveryBackup"):this._t("ui.inventory.keepNBackups",{n:e})}catch(e){this._statusMsg=this._t("ui.inventory.retentionSaveFailed",{error:this._logStatus("backup retention save failed",e)})}}async _serverBackupDelete(e){try{const t=await this.hass.callWS({type:"wine_cellar/server_backup_delete",filename:e});if(t?.error)return void(this._statusMsg=this._t("ui.inventory.deleteFailed",{error:t.error}));this._serverBackups=this._serverBackups.filter(t=>t.filename!==e),this._statusMsg=this._t("ui.inventory.deletedFile",{filename:e})}catch(e){this._statusMsg=this._t("ui.inventory.deleteFailed",{error:this._logStatus("server backup delete failed",e)})}}async _loadStorageInfo(){try{this._storageInfo=await this.hass.callWS({type:"wine_cellar/get_storage_info"})}catch{this._storageInfo=null}}async _serverBackupRestore(e){this._showServerRestore=!1,this._serverRestoring=!0,this._statusMsg="";try{const t=await this.hass.callWS({type:"wine_cellar/server_backup_restore",filename:e});t.error?this._statusMsg=this._t("ui.inventory.restoreFailed",{error:t.error}):(this._statusMsg=this._t("ui.inventory.restoredFromServer",{wines:t.wines,cabinets:t.cabinets,filename:e}),this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0})))}catch(e){this._statusMsg=this._t("ui.inventory.restoreFailed",{error:this._logStatus("server backup restore failed",e)})}this._serverRestoring=!1}_downloadFile(e,t,i){const n=new Blob([e],{type:i}),a=URL.createObjectURL(n),s=document.createElement("a");s.href=a,s.download=t,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a)}_showWineDetail(e){this._detailWine=e,this._showDetail=!0}_numberOrNull(e){const t=e.target.value.trim();if(!t)return null;const i=Number(t);return Number.isFinite(i)?i:null}_renderFilterPanel(e){const t=this._foodOptions(),i=this._countryOptions(),n=this._grapeOptions();return O`
      <div class="inv-filter-panel">
        <label class="inv-filter-field">
          <span>${this._t("ui.inventory.readyToDrink")}</span>
          <select
            @change=${e=>{this._dispositionFilter=e.target.value,this._savePrefs()}}
          >
            <option value="all" ?selected=${"all"===this._dispositionFilter}>${this._t("ui.common.any")}</option>
            <option value="D" ?selected=${"D"===this._dispositionFilter}>${this._t("ui.inventory.filterDrinkNow")}</option>
            <option value="H" ?selected=${"H"===this._dispositionFilter}>${this._t("ui.inventory.filterHold")}</option>
            <option value="P" ?selected=${"P"===this._dispositionFilter}>${this._t("ui.inventory.filterPastPeak")}</option>
            <option value="none" ?selected=${"none"===this._dispositionFilter}>
              ${this._t("ui.inventory.filterNotAnalyzed")}
            </option>
          </select>
        </label>

        <label class="inv-filter-field">
          <span>${this._t("ui.inventory.pairsWith")}</span>
          <select
            @change=${e=>{this._foodFilter=e.target.value,this._savePrefs()}}
          >
            <option value="all" ?selected=${"all"===this._foodFilter}>${this._t("ui.inventory.anyFood")}</option>
            ${t.map(e=>O`<option value=${e} ?selected=${this._foodFilter===e}>${this._foodLabel(e)}</option>`)}
          </select>
          ${e?O`<small class="inv-filter-hint"
                >${e>1?this._t("ui.inventory.missingPairingsHintMany",{n:e}):this._t("ui.inventory.missingPairingsHintOne",{n:e})}</small
              >`:U}
        </label>

        <label class="inv-filter-field">
          <span>${this._t("ui.inventory.country")}</span>
          <select
            @change=${e=>{this._countryFilter=e.target.value,this._savePrefs()}}
          >
            <option value="all" ?selected=${"all"===this._countryFilter}>${this._t("ui.common.any")}</option>
            ${i.map(e=>O`<option value=${e} ?selected=${this._countryFilter===e}>${e}</option>`)}
          </select>
        </label>

        <label class="inv-filter-field">
          <span>${this._t("ui.inventory.grape")}</span>
          <select
            @change=${e=>{this._grapeFilter=e.target.value,this._savePrefs()}}
          >
            <option value="all" ?selected=${"all"===this._grapeFilter}>${this._t("ui.common.any")}</option>
            ${n.map(e=>O`<option value=${e} ?selected=${this._grapeFilter===e}>${e}</option>`)}
          </select>
        </label>

        <label class="inv-filter-field">
          <span>${this._t("ui.inventory.cabinet")}</span>
          <select
            @change=${e=>{this._cabinetFilter=e.target.value,this._savePrefs()}}
          >
            <option value="all" ?selected=${"all"===this._cabinetFilter}>${this._t("ui.common.any")}</option>
            ${this.cabinets.map(e=>O`<option value=${e.id} ?selected=${this._cabinetFilter===e.id}>
                  ${e.name}
                </option>`)}
            <option value="unassigned" ?selected=${"unassigned"===this._cabinetFilter}>
              ${this._t("wineLocation.unassigned")}
            </option>
          </select>
        </label>

        ${this.bottleSizes.enabled?O`<label class="inv-filter-field">
              <span>${this._t("ui.bottleSizes.fieldLabel")}</span>
              <select
                @change=${e=>{this._sizeFilter=e.target.value,this._savePrefs()}}
              >
                <option value="all" ?selected=${!this._filtersBySize()}>${this._t("ui.common.any")}</option>
                ${Ht(this.bottleSizes,[this._sizeFilter,...this.wines.map(e=>e.bottle_size)]).map(e=>O`<option value=${e.id} ?selected=${this._sizeFilter===e.id}>
                    ${Nt(e,this.bottleSizes,this.hass?.language)}
                  </option>`)}
              </select>
            </label>`:U}

        <label class="inv-filter-field">
          <span>${this._t("ui.inventory.minRating")}</span>
          <select
            @change=${e=>{this._minRating=Number(e.target.value),this._savePrefs()}}
          >
            ${[0,3,3.5,4,4.5].map(e=>O`<option value=${e} ?selected=${this._minRating===e}>
                  ${0===e?this._t("ui.common.any"):`★ ${e}+`}
                </option>`)}
          </select>
        </label>

        <label class="inv-filter-field">
          <span>${this._t("ui.inventory.maxPrice")}</span>
          <input
            type="number"
            min="0"
            placeholder="${this._t("ui.common.any")}"
            .value=${null===this._maxPrice?"":String(this._maxPrice)}
            @change=${e=>{this._maxPrice=this._numberOrNull(e),this._savePrefs()}}
          />
          <small class="inv-filter-hint">${this._t("ui.inventory.pricedOnly")}</small>
        </label>

        <label class="inv-filter-field">
          <span>${this._t("ui.inventory.vintage")}</span>
          <div class="inv-filter-range">
            <input
              type="number"
              placeholder="${this._t("ui.inventory.fromPlaceholder")}"
              .value=${null===this._vintageMin?"":String(this._vintageMin)}
              @change=${e=>{this._vintageMin=this._numberOrNull(e),this._savePrefs()}}
            />
            <input
              type="number"
              placeholder="${this._t("ui.inventory.toPlaceholder")}"
              .value=${null===this._vintageMax?"":String(this._vintageMax)}
              @change=${e=>{this._vintageMax=this._numberOrNull(e),this._savePrefs()}}
            />
          </div>
        </label>
      </div>
    `}_renderWineItem(e){const t=Le[e.type]||Le.red,i=He(e,this.cabinets,this.hass?.language).text,n=Je(e),a=e.retail_price||e.price,s=Ot(this.bottleSizes,e,this.hass?.language),o=e.retail_price&&e.retail_price_currency||this.currency;return O`
      <div
        class="inv-item ${this._selected.has(e.id)?"selected":""}"
        @click=${()=>this._showWineDetail(e)}
      >
        <label class="inv-check-hit" @click=${e=>e.stopPropagation()}>
          <input type="checkbox" class="inv-check" .checked=${this._selected.has(e.id)}
            @change=${()=>this._toggleSelected(e.id)} />
        </label>
        ${e.image_url?O`<img class="inv-thumb" src="${e.image_url}" alt="" loading="lazy" />`:O`<div class="inv-dot" style="background: ${t}"></div>`}
        <div class="inv-info">
          <div class="inv-name">${e.name}</div>
          <div class="inv-meta">
            ${e.winery}${e.vintage?` · ${e.vintage}`:""}${s?` · ${s}`:""}${e.rating?` · ★${e.rating.toFixed(1)}`:""}${e.disposition?O` ·
                  <span
                    style="color: ${"D"===e.disposition?"#2e7d32":"H"===e.disposition?"#1565c0":"P"===e.disposition?"#c62828":"inherit"}"
                    >${"D"===e.disposition?this._t("ui.disposition.drink"):"H"===e.disposition?this._t("ui.disposition.hold"):"P"===e.disposition?this._t("ui.disposition.pastPeak"):""}</span
                  >`:U}${n?O` · <span class="inv-drink-by">${this._t("ui.inventory.byYear",{year:n})}</span>`:U}
          </div>
        </div>
        <div class="inv-right">
          ${a?O`<div class="inv-price">${gt(a,o,this.hass?.language)}</div>`:U}
          <div class="inv-location">${i}</div>
        </div>
      </div>
    `}render(){if(!this.open)return U;const e=this._getFilteredAndSortedWines(),t=this._activeFilterCount(),i=t>0||!!this._searchQuery,n=this._computeStats(i?e:this.wines),a=this._winesWithoutPairings(),s=[{value:"name",label:this._t("ui.inventory.sort.name")},{value:"winery",label:this._t("ui.inventory.sort.winery")},{value:"vintage",label:this._t("ui.inventory.sort.vintage")},{value:"type",label:this._t("ui.inventory.sort.type")},{value:"rating",label:this._t("ui.inventory.sort.rating")},{value:"user_rating",label:this._t("ui.inventory.sort.myRating")},{value:"price",label:this._t("ui.inventory.sort.price")},{value:"drink_by",label:this._t("ui.inventory.sort.drinkBy")},{value:"urgency",label:this._t("ui.inventory.sort.urgency")},{value:"purchase_date",label:this._t("ui.inventory.sort.purchaseDate")},{value:"added_at",label:this._t("ui.inventory.sort.dateAdded")},{value:"cabinet",label:this._t("ui.inventory.sort.cabinet")}],o=[{id:"all",label:this._t("ui.inventory.preset.allLabel"),hint:this._t("ui.inventory.preset.allHint")},{id:"drink_this_year",label:this._t("ui.inventory.preset.drinkThisYearLabel"),hint:this._t("ui.inventory.preset.drinkThisYearHint",{year:(new Date).getFullYear()})},{id:"past_peak",label:this._t("ui.inventory.preset.pastPeakLabel"),hint:this._t("ui.inventory.preset.pastPeakHint")},{id:"unrated",label:this._t("ui.inventory.preset.unratedLabel"),hint:this._t("ui.inventory.preset.unratedHint")},{id:"incomplete",label:this._t("ui.inventory.preset.incompleteLabel"),hint:this._t("ui.inventory.preset.incompleteHint")},{id:"no_price",label:this._t("ui.inventory.preset.noPriceLabel"),hint:this._t("ui.inventory.preset.noPriceHint")},{id:"recent",label:this._t("ui.inventory.preset.recentLabel"),hint:this._t("ui.inventory.preset.recentHint")}],r=[{id:"all",label:this._t("ui.inventory.preset.allLabel")},{id:"red",label:this._t("wineType.red")},{id:"white",label:this._t("wineType.white")},{id:"rosé",label:this._t("wineType.rosé")},{id:"sparkling",label:this._t("wineType.sparkling")},{id:"dessert",label:this._t("wineType.dessert")},...this.enableWhisky?[{id:"whisky",label:this._t("wineType.whisky")},{id:"spirit",label:this._t("wineType.spirit")}]:[],...this.enableCider?[{id:"cider",label:this._t("wineType.cider")}]:[]],l=this._importing||this._restoring||this._backingUp||this._serverBackingUp||this._serverRestoring;return O`
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" style="max-width:800px;position:relative" @click=${e=>e.stopPropagation()}>
          ${ge(this._close,this._t("ui.common.close"))}
          <!-- Header -->
          <div class="inv-header">
            <span class="inv-header-title">${this._t("ui.inventory.title")}</span>
            <div class="inv-header-actions">
              <button
                class="inv-review-btn"
                @click=${()=>this._showReview=!0}
                ?disabled=${this.analyzing||this.batchVivino}
              >
                ${this.analyzing?this._t("ui.card.aiScanning"):this.batchVivino?this._t("ui.card.vivinoScanning"):this._t("ui.inventory.reviewBtn")}
              </button>
            </div>
          </div>

          <!-- Inventory / History Toggle -->
          <div class="inv-toggle">
            <button
              class="${"inventory"===this._viewMode?"active":""}"
              @click=${()=>{this._viewMode="inventory"}}
            >${this._t("ui.inventory.tabInventory")}</button>
            <button
              class="${"history"===this._viewMode?"active":""}"
              @click=${()=>this._switchToHistory()}
            >${this._t("ui.inventory.tabHistory")}</button>
          </div>

          ${"history"===this._viewMode?this._renderHistory():O`
          <!-- Summary Stats -->
          <div class="inv-stats">
            <div class="stat">
              <span class="stat-value">${n.count}</span>
              ${i?this._t("ui.inventory.ofNBottles",{n:this.wines.length}):this._t("ui.card.statBottles")}
            </div>
            ${n.totalValue?O`
                  <div class="stat">
                    <span class="stat-value"
                      >${gt(n.totalValue,this.currency,this.hass?.language)}</span
                    >
                    ${this._t("ui.inventory.estValue")}
                  </div>
                `:U}
            ${Object.entries(n.byType).map(([e,t])=>O`
                <div class="stat">
                  <span
                    class="inv-type-dot-sm"
                    style="background:${Le[e]||"#999"}"
                  ></span>
                  <span class="stat-value">${t}</span>
                  ${Ee(this.hass?.language)[e]||e}
                </div>
              `)}
          </div>

          <!-- Search + Sort -->
          <div class="inv-controls">
            <div class="inv-search-wrapper">
              <span class="inv-search-icon">🔍</span>
              <input
                type="text"
                placeholder="${this._t("ui.inventory.searchPlaceholder")}"
                .value=${this._searchQuery}
                @input=${e=>{this._searchQuery=e.target.value}}
              />
            </div>
            <div class="inv-sort">
              <select
                @change=${e=>{this._sortField=e.target.value,this._savePrefs()}}
              >
                ${s.map(e=>O`<option value=${e.value} ?selected=${this._sortField===e.value}>
                      ${e.label}
                    </option>`)}
              </select>
              <button
                class="inv-sort-dir"
                @click=${()=>{this._sortDir="asc"===this._sortDir?"desc":"asc",this._savePrefs()}}
                title="${"asc"===this._sortDir?this._t("ui.inventory.ascending"):this._t("ui.inventory.descending")}"
              >
                ${"asc"===this._sortDir?"↑":"↓"}
              </button>
              <button
                class="inv-filter-toggle ${t?"active":""}"
                @click=${()=>{this._showFilters=!this._showFilters}}
                title="${this._t("ui.inventory.moreFiltersTitle")}"
              >
                ${this._t("ui.inventory.filtersBtn")}${t?O`<span class="inv-filter-badge">${t}</span>`:U}
              </button>
            </div>
          </div>

          <!-- Quick views -->
          <div class="inv-chips">
            ${o.map(e=>O`
                <button
                  class="inv-chip preset ${this._preset===e.id?"active":""}"
                  title=${e.hint}
                  @click=${()=>{this._preset=e.id,this._savePrefs()}}
                >
                  ${e.label}
                </button>
              `)}
          </div>

          <!-- Type Filter Chips -->
          <div class="inv-chips">
            ${r.map(e=>O`
                <button
                  class="type-chip ${"all"===e.id?"all":""} ${this._typeFilter===e.id?"active":""}"
                  style=${We(e.id)}
                  @click=${()=>{this._typeFilter=e.id,this._savePrefs()}}
                >
                  ${e.label}
                </button>
              `)}
          </div>

          ${this._showFilters?this._renderFilterPanel(a):U}

          ${this.pairingMode&&"all"!==this._foodFilter?O`
                <div class="inv-pairing-banner">
                  <span>${ht[this._foodFilter]??"🍽️"} ${this._t("ui.inventory.pairingBanner",{food:this._foodLabel(this._foodFilter)})}</span>
                  <button class="inv-clear-filters" @click=${()=>this._showPairingPicker=!0}>
                    ${this._t("ui.inventory.pairingChange")}
                  </button>
                </div>
              `:U}

          ${i?O`
                <div class="inv-active-filters">
                  <span
                    >${this._t("ui.inventory.winesShown",{shown:e.length,total:this.wines.length})}${t?this._t("ui.inventory.filtersActive",{n:t,plural:t>1?"s":""}):""}</span
                  >
                  <button class="inv-clear-filters" @click=${this._clearFilters}>
                    ${this._t("ui.inventory.clearAll")}
                  </button>
                </div>
              `:U}

          ${this._renderEnrichBar()}

          ${this._renderSelectBar(e)}

          <!-- Wine List -->
          <div class="inv-list">
            ${0===e.length?O`<div class="inv-empty">${this._t("ui.card.noSearchResults")}</div>`:e.map(e=>this._renderWineItem(e))}
          </div>

          <!-- Footer -->
          <div class="inv-footer">
            <span class="inv-count">
              ${e.length===this.wines.length?this._t("ui.inventory.footerCountAll",{n:e.length}):this._t("ui.inventory.footerCountFiltered",{shown:e.length,total:this.wines.length})}
            </span>
            ${this._statusMsg?O`<div class="inv-status">${this._statusMsg}</div>`:U}
            <div class="inv-footer-btns">
              <button
                class="inv-btn"
                @click=${this._serverBackupSave}
                ?disabled=${l}
                title="${this._t("ui.inventory.saveServerBackupTitle")}"
              >
                ${this._serverBackupLabel||this._t("ui.inventory.serverBackupBtn")}
              </button>
              <button
                class="inv-btn"
                @click=${this._serverBackupShowRestore}
                ?disabled=${l}
                title="${this._t("ui.inventory.restoreServerBackupTitle")}"
              >
                ${this._serverRestoring?this._t("ui.inventory.restoringEllipsis"):this._t("ui.inventory.serverRestoreBtn")}
              </button>
              <button
                class="inv-btn"
                @click=${this._backupJSON}
                ?disabled=${l}
                title="${this._t("ui.inventory.downloadBackupTitle")}"
              >
                ${this._backingUp?this._t("ui.inventory.savingEllipsis"):this._t("ui.inventory.downloadBtn")}
              </button>
              <button
                class="inv-btn"
                @click=${this._triggerRestore}
                ?disabled=${l}
                title="${this._t("ui.inventory.restoreFromFileTitle")}"
              >
                ${this._restoring?this._t("ui.inventory.restoringEllipsis"):this._t("ui.inventory.uploadBtn")}
              </button>
              <button
                class="inv-btn"
                @click=${this._triggerImportCSV}
                ?disabled=${l}
                title="${this._t("ui.inventory.importCsvTitle")}"
              >
                ${this._importing?this._t("ui.inventory.importingEllipsis"):this._t("ui.inventory.importCsvBtn")}
              </button>
              <button
                class="inv-btn"
                @click=${this._exportCSV}
                ?disabled=${l}
                title="${this._t("ui.inventory.exportCsvTitle")}"
              >
                ${this._t("ui.inventory.exportCsvBtn")}
              </button>
            </div>
          </div>

          `}

          <!-- Hidden file inputs -->
          <input
            type="file"
            id="inv-csv-input"
            accept=".csv,.tsv,.txt"
            style="display:none"
            @change=${this._handleImportCSV}
          />
          <input
            type="file"
            id="inv-json-input"
            accept=".json"
            style="display:none"
            @change=${this._handleRestoreFile}
          />

          <!-- Server Restore Picker Overlay -->
          ${this._showServerRestore?O`
                <div class="inv-confirm-overlay" @click=${()=>this._showServerRestore=!1}>
                  <div class="inv-confirm-box" style="max-width:420px" @click=${e=>e.stopPropagation()}>
                    <h3>${this._t("ui.inventory.serverBackupsTitle")}</h3>
                    <label class="inv-keep-row">
                      <span>${this._t("ui.inventory.keepTheLast")}</span>
                      <select
                        @change=${e=>this._setBackupKeep(Number(e.target.value))}
                      >
                        ${this._backupKeepChoices.map(e=>O`<option value=${e} ?selected=${this._backupKeep===e}>
                            ${0===e?this._t("ui.inventory.allNeverDelete"):this._t("ui.inventory.nBackups",{n:e})}
                          </option>`)}
                      </select>
                    </label>
                    ${0===this._serverBackups.length?O`<p>${this._t("ui.inventory.noServerBackups")}</p>`:O`
                        <p>
                          ${this._t("ui.inventory.selectBackupToRestore1")} <strong>${this._t("ui.common.replace")}</strong>
                          ${this._t("ui.inventory.selectBackupToRestore2",{n:this._serverBackups.length,size:this._formatBytes(this._serverBackups.reduce((e,t)=>e+(t.size||0),0))})}
                        </p>
                        <div class="inv-backup-list">
                          ${this._serverBackups.map(e=>O`
                              <div class="inv-backup-row">
                                <button
                                  class="inv-btn inv-backup-pick"
                                  @click=${()=>this._serverBackupRestore(e.filename)}
                                >
                                  <div>${e.timestamp?new Date(e.timestamp).toLocaleString():e.filename}</div>
                                  <div class="inv-backup-meta">
                                    ${e.error?this._t("ui.inventory.unreadableFile"):this._t("ui.inventory.backupMeta",{wines:e.wines,cabinets:e.cabinets,size:this._formatBytes(e.size||0)})}
                                  </div>
                                </button>
                                <button
                                  class="inv-backup-del"
                                  title="${this._t("ui.inventory.deleteThisBackup")}"
                                  @click=${()=>this._serverBackupDelete(e.filename)}
                                >
                                  🗑
                                </button>
                              </div>
                            `)}
                        </div>
                      `}
                    <div class="inv-confirm-btns">
                      <button class="inv-confirm-cancel" @click=${()=>this._showServerRestore=!1}>
                        ${this._t("ui.common.close")}
                      </button>
                    </div>
                  </div>
                </div>
              `:U}

          ${this._renderEnrichConfirm()}
          ${this._renderReviewChooser()}
          ${this._renderBulkEdit()}
          ${this._renderPairingPicker()}

          <!-- CSV Import Mode Overlay -->
          ${this._confirmImport&&this._pendingImport?O`
                <div class="inv-confirm-overlay" @click=${()=>this._confirmImport=!1}>
                  <div class="inv-confirm-box" @click=${e=>e.stopPropagation()}>
                    <h3>${this._t("ui.inventory.updateExistingQ")}</h3>
                    <p>
                      ${this._t("ui.inventory.csvEditedExportNote")}
                    </p>
                    <div class="inv-confirm-stats">
                      <strong>${this._importMatches}</strong> ${this._t("ui.inventory.rowsMatchExisting",{plural:this._importMatches>1?"s":""})} ·
                      <strong>${this._pendingImport.length-this._importMatches}</strong> ${this._t("ui.common.new",{plural:this._pendingImport.length-this._importMatches>1?"x":""})}
                      <br />
                      <small>
                        ${this._t("ui.inventory.updateOnlyTouchesNote")}
                      </small>
                    </div>
                    <div class="inv-confirm-btns">
                      <button
                        class="inv-confirm-cancel"
                        @click=${()=>this._runImport(this._pendingImport,"add")}
                      >
                        ${this._t("ui.inventory.addAllAsNew")}
                      </button>
                      <button
                        class="inv-confirm-go"
                        @click=${()=>this._runImport(this._pendingImport,"update")}
                      >
                        ${this._t("ui.inventory.updateNWines",{n:this._importMatches,plural:this._importMatches>1?"s":""})}
                      </button>
                    </div>
                  </div>
                </div>
              `:U}

          <!-- Restore Confirmation Overlay -->
          ${this._confirmRestore&&this._restoreData?O`
                <div class="inv-confirm-overlay" @click=${()=>this._confirmRestore=!1}>
                  <div class="inv-confirm-box" @click=${e=>e.stopPropagation()}>
                    <h3>${this._t("ui.inventory.restoreBackupQ")}</h3>
                    <p>
                      ${this._t("ui.inventory.restoreWillReplaceNote")}
                    </p>
                    <div class="inv-confirm-stats">
                      ${this._t("ui.inventory.backupContains")}<br />
                      <strong>${this._restoreData.wines?.length||0}</strong> ${this._t("ui.inventory.winesWord")} ·
                      <strong>${this._restoreData.cabinets?.length||0}</strong> ${this._t("ui.inventory.racksWord")} ·
                      <strong>${this._restoreData.buy_list?.length||0}</strong> ${this._t("ui.inventory.buyListItemsWord")}
                      ${this._restoreData.timestamp?O`<br /><small>${this._t("ui.inventory.createdLabel",{date:new Date(this._restoreData.timestamp).toLocaleString()})}</small>`:U}
                    </div>
                    <div class="inv-confirm-btns">
                      <button class="inv-confirm-cancel" @click=${()=>this._confirmRestore=!1}>
                        ${this._t("ui.common.cancel")}
                      </button>
                      <button class="inv-confirm-go" @click=${this._executeRestore}>
                        ${this._t("ui.inventory.restoreNowBtn")}
                      </button>
                    </div>
                  </div>
                </div>
              `:U}
        </div>
      </div>

      <!-- Sub-dialog: Wine Detail -->
      <wine-detail-dialog
        .wine=${this._detailWine}
        .hass=${this.hass}
        .cabinets=${this.cabinets}
        .open=${this._showDetail}
        .hasGemini=${this.hasGemini}
        .currency=${this.currency}
        .enableWhisky=${this.enableWhisky}
        .enableCider=${this.enableCider}
        .bottleSizes=${this.bottleSizes}
        .showVivinoAwards=${this.showVivinoAwards}
        .aiFallbackAlways=${this.aiFallbackAlways}
        .chamberingRoomSensor=${this.chamberingRoomSensor}
        .chamberingTimeConstantMinutes=${this.chamberingTimeConstantMinutes}
        .chamberingEquilibrationHours=${this.chamberingEquilibrationHours}
        .mode=${"cellar"}
        @close=${()=>this._showDetail=!1}
        @wine-updated=${()=>{this.dispatchEvent(new CustomEvent("wine-updated",{bubbles:!0,composed:!0}))}}
        @locate-wine=${e=>{this._showDetail=!1,this.dispatchEvent(new CustomEvent("locate-wine",{detail:e.detail,bubbles:!0,composed:!0}))}}
        @copy-wine=${e=>{this._showDetail=!1,this.dispatchEvent(new CustomEvent("copy-wine",{detail:e.detail,bubbles:!0,composed:!0}))}}
        @move-wine=${e=>{this._showDetail=!1,this.dispatchEvent(new CustomEvent("move-wine",{detail:e.detail,bubbles:!0,composed:!0}))}}
        @remove-wine=${e=>{this._showDetail=!1,this.dispatchEvent(new CustomEvent("remove-wine",{detail:e.detail,bubbles:!0,composed:!0}))}}
      ></wine-detail-dialog>
    `}};Pa.styles=[ve,me,o`
      .inv-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 36px;
        padding: 12px 60px 8px 20px;
      }

      .inv-header-title {
        font-size: 1.1em;
        font-weight: 600;
        color: var(--wc-text);
      }



      .inv-header-actions {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .inv-review-btn {
        background: #37474f;
        color: #fff;
        border: none;
        border-radius: 16px;
        padding: 5px 12px;
        font-size: 0.8em;
        cursor: pointer;
      }

      .inv-review-btn:disabled {
        opacity: 0.6;
        cursor: default;
      }

      .inv-review-options {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 12px;
      }

      .inv-review-option {
        display: flex;
        flex-direction: column;
        gap: 2px;
        border: none;
        border-radius: 10px;
        padding: 10px 14px;
        color: #fff;
        cursor: pointer;
        text-align: left;
        font-size: 0.9em;
        font-weight: 500;
      }

      .inv-pairing-box {
        max-width: 520px;
        max-height: 85%;
        overflow-y: auto;
      }

      .inv-pairing-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
        gap: 8px;
        margin-bottom: 12px;
      }

      .inv-pairing-option {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 10px 6px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        background: var(--wc-hover);
        color: var(--wc-text);
        cursor: pointer;
        font-size: 0.8em;
      }

      .inv-pairing-option:hover {
        border-color: var(--wc-accent, #722f37);
      }

      .inv-pairing-icon {
        font-size: 1.8em;
        line-height: 1.2;
      }

      .inv-pairing-label {
        font-weight: 500;
        text-align: center;
      }

      .inv-pairing-option small {
        color: var(--wc-text-secondary);
      }

      .inv-pairing-missing {
        display: block;
        margin-bottom: 12px;
        color: var(--wc-text-secondary);
      }

      .inv-pairing-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 0 16px 8px;
        padding: 8px 12px;
        border-radius: 10px;
        background: var(--wc-hover);
        font-size: 0.9em;
        font-weight: 500;
        color: var(--wc-text);
      }

      .inv-review-option small {
        font-size: 0.8em;
        font-weight: 400;
        opacity: 0.85;
      }

      .inv-stats {
        display: flex;
        gap: 16px;
        padding: 4px 20px 10px;
        flex-wrap: wrap;
        font-size: 0.82em;
        color: var(--wc-text-secondary);
      }

      .inv-stats .stat {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .inv-stats .stat-value {
        font-weight: 600;
        color: var(--wc-text);
      }

      .inv-type-dot-sm {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        margin-right: 2px;
      }

      .inv-controls {
        display: flex;
        gap: 8px;
        padding: 0 16px 8px;
        align-items: center;
        flex-wrap: wrap;
      }

      .inv-search-wrapper {
        flex: 1;
        min-width: 140px;
        position: relative;
      }

      .inv-search-wrapper input {
        width: 100%;
        padding: 8px 12px 8px 30px;
        border: 1px solid var(--wc-border);
        border-radius: 20px;
        font-size: 0.88em;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        box-sizing: border-box;
      }

      .inv-search-wrapper input:focus {
        outline: none;
        border-color: var(--wc-primary);
      }

      .inv-search-icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 0.85em;
        pointer-events: none;
      }

      /* Sort, direction and Filters stay on the right, also when the row
         wraps under the search box. */
      .inv-sort {
        display: flex;
        gap: 4px;
        align-items: center;
        margin-left: auto;
      }

      /* One height for the whole sort row. The select drops its native
         appearance because Safari otherwise ignores height on it. */
      .inv-sort select,
      .inv-sort-dir,
      .inv-filter-toggle {
        box-sizing: border-box;
        height: 32px;
      }

      .inv-sort select {
        -webkit-appearance: none;
        appearance: none;
        padding: 0 26px 0 12px;
        border: 1px solid var(--wc-border);
        border-radius: 14px;
        background: var(--wc-field-bg)
          url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%23888' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
          no-repeat right 10px center;
        color: var(--wc-text);
        font-size: 0.8em;
        cursor: pointer;
      }

      .inv-sort-dir {
        background: none;
        border: 1px solid var(--wc-border);
        border-radius: 14px;
        padding: 0 9px;
        cursor: pointer;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        line-height: 1;
      }

      .inv-sort-dir:hover {
        background: var(--wc-hover);
      }

      .inv-filter-toggle {
        background: none;
        border: 1px solid var(--wc-border);
        border-radius: 14px;
        padding: 0 10px;
        cursor: pointer;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        line-height: 1;
        display: flex;
        align-items: center;
        gap: 5px;
        white-space: nowrap;
      }

      .inv-filter-toggle:hover {
        background: var(--wc-hover);
      }

      .inv-filter-toggle.active {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
      }

      .inv-filter-badge {
        background: var(--wc-primary);
        color: #fff;
        border-radius: 9px;
        padding: 1px 6px;
        font-size: 0.85em;
        font-weight: 600;
      }

      .inv-filter-panel {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 10px 12px;
        padding: 12px 16px;
        margin: 0 16px 10px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        background: var(--wc-field-bg);
      }

      .inv-filter-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 0.75em;
        color: var(--wc-text-secondary);
      }

      .inv-filter-field select,
      .inv-filter-field input {
        padding: 6px 8px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        font-size: 1.05em;
        width: 100%;
        box-sizing: border-box;
      }

      .inv-filter-field select:focus,
      .inv-filter-field input:focus {
        outline: none;
        border-color: var(--wc-primary);
      }

      .inv-filter-range {
        display: flex;
        gap: 6px;
      }

      .inv-filter-hint {
        font-size: 0.9em;
        opacity: 0.75;
        line-height: 1.3;
      }

      .inv-active-filters {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 0 16px 10px;
        padding: 6px 10px;
        border-radius: 8px;
        background: rgba(114, 47, 55, 0.08);
        font-size: 0.75em;
        color: var(--wc-text-secondary);
      }

      .inv-clear-filters {
        background: none;
        border: none;
        color: var(--wc-primary);
        cursor: pointer;
        font-size: 1em;
        font-weight: 600;
        padding: 2px 4px;
        white-space: nowrap;
      }

      .inv-clear-filters:hover {
        text-decoration: underline;
      }

      .inv-drink-by {
        opacity: 0.8;
      }

      .inv-enrich {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 0 16px 10px;
        padding: 8px 10px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        font-size: 0.75em;
        color: var(--wc-text-secondary);
      }

      .inv-enrich-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }

      .inv-enrich-row.retry {
        opacity: 0.75;
        border-top: 1px solid var(--wc-border);
        padding-top: 6px;
      }

      .inv-enrich-text {
        line-height: 1.4;
      }

      .inv-enrich-text strong {
        color: var(--wc-text);
      }

      .inv-enrich-btns {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }

      .inv-storage-info {
        margin: 0 16px 8px;
        padding: 6px 10px;
        border-radius: 8px;
        background: var(--wc-field-bg);
        border: 1px solid var(--wc-border);
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        line-height: 1.4;
      }

      .inv-storage-info.heavy {
        border-color: #c98a00;
      }

      .inv-keep-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        margin-bottom: 8px;
      }

      .inv-keep-row select {
        padding: 5px 8px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        font-size: 1em;
        cursor: pointer;
      }

      .inv-backup-list {
        max-height: 250px;
        overflow-y: auto;
        margin: 8px 0;
      }

      .inv-backup-row {
        display: flex;
        gap: 4px;
        margin-bottom: 4px;
      }

      .inv-backup-pick {
        flex: 1;
        text-align: left;
        font-size: 0.82em;
        padding: 8px 12px;
      }

      .inv-backup-meta {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
      }

      .inv-backup-del {
        background: none;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        color: var(--wc-text-secondary);
        cursor: pointer;
        padding: 0 10px;
        font-size: 0.9em;
      }

      .inv-backup-del:hover {
        border-color: #c62828;
        color: #c62828;
      }

      .inv-chips {
        display: flex;
        justify-content: flex-end;
        gap: 6px;
        padding: 0 16px 10px;
        flex-wrap: wrap;
      }

      .inv-chip.preset.active {
        background: var(--wc-text-secondary);
        border-color: var(--wc-text-secondary);
      }

      .inv-chip {
        padding: 4px 10px;
        border-radius: 14px;
        border: 1px solid var(--wc-border);
        background: var(--wc-field-bg);
        box-shadow: var(--wc-sheen);
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.75em;
        transition: all 0.2s;
        white-space: nowrap;
      }

      .inv-chip:hover {
        background: var(--wc-hover);
        color: var(--wc-text);
      }

      .inv-chip.active {
        background: var(--wc-primary-grad);
        color: #fff;
        border-color: transparent;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 3px 10px rgba(114, 47, 55, 0.3);
      }

      .inv-list {
        max-height: 55vh;
        overflow-y: auto;
        padding: 0 16px 8px;
      }

      .inv-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-bottom: 1px solid var(--wc-border);
        cursor: pointer;
        transition: background 0.15s;
      }

      .inv-item:hover {
        background: var(--wc-hover);
      }

      .inv-item.selected {
        background: rgba(114, 47, 55, 0.1);
      }

      .inv-check {
        width: 18px;
        height: 18px;
        flex-shrink: 0;
        margin: 0;
        cursor: pointer;
      }

      /* A larger tap area around the checkbox, so a near miss doesn't open
         the bottle instead. */
      .inv-check-hit {
        display: flex;
        align-items: center;
        align-self: stretch;
        margin: -10px 0 -10px -12px;
        padding: 0 4px 0 12px;
        cursor: pointer;
      }

      .inv-select-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin: 0 16px 8px;
        padding: 8px 12px;
        border-radius: 10px;
        background: var(--wc-hover);
        font-size: 0.9em;
      }

      .inv-select-count {
        font-weight: 600;
        color: var(--wc-text);
      }

      .inv-select-spacer {
        flex: 1;
      }

      .inv-btn.inv-btn-primary {
        background: #722f37;
        border-color: #722f37;
        color: #fff;
      }

      .inv-btn.inv-btn-primary:disabled {
        opacity: 0.5;
        cursor: default;
      }

      .inv-bulk-box {
        text-align: left;
      }

      .inv-bulk-box h3,
      .inv-bulk-box p {
        text-align: center;
      }

      .inv-bulk-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 10px;
      }

      .inv-bulk-check {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 0.85em;
        color: var(--wc-text);
        cursor: pointer;
      }

      .inv-bulk-row input[type="number"],
      .inv-bulk-row input[type="date"],
      .inv-bulk-row select {
        width: 150px;
        padding: 6px 8px;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        background: var(--wc-field-bg);
        color: var(--wc-text);
        font-size: 0.85em;
        box-sizing: border-box;
      }

      .inv-bulk-row :disabled {
        opacity: 0.5;
      }

      .inv-bulk-note {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin: -4px 0 10px;
      }

      .inv-confirm-go:disabled {
        opacity: 0.5;
        cursor: default;
      }

      .inv-item:last-child {
        border-bottom: none;
      }

      .inv-thumb {
        width: 48px;
        height: 66px;
        border-radius: 4px;
        object-fit: cover;
        flex-shrink: 0;
      }

      .inv-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .inv-info {
        flex: 1;
        min-width: 0;
      }

      .inv-name {
        font-weight: 600;
        font-size: 0.88em;
        color: var(--wc-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .inv-meta {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin-top: 1px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .inv-right {
        text-align: right;
        flex-shrink: 0;
        min-width: 60px;
      }

      .inv-price {
        font-weight: 600;
        font-size: 0.85em;
        color: var(--wc-text);
      }

      .inv-location {
        font-size: 0.72em;
        color: var(--wc-text-secondary);
      }

      .inv-empty {
        text-align: center;
        padding: 40px 20px;
        color: var(--wc-text-secondary);
        font-size: 0.9em;
      }

      .inv-footer {
        display: flex;
        gap: 8px;
        padding: 10px 16px 16px;
        border-top: 1px solid var(--wc-border);
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
      }

      .inv-count {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .inv-footer-btns {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }

      .inv-btn {
        font-size: 0.76em;
        padding: 5px 12px;
        border-radius: 16px;
        border: 1px solid var(--wc-border);
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.15s;
      }

      .inv-btn:hover {
        background: var(--wc-hover);
        border-color: var(--wc-text-secondary);
      }

      .inv-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .inv-status {
        width: 100%;
        text-align: center;
        font-size: 0.78em;
        padding: 4px 0 0;
        color: #2e7d32;
        font-weight: 500;
      }

      /* Restore confirm overlay */
      .inv-confirm-overlay {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
        border-radius: 16px;
      }

      /* Translucent like the other glass sheets, so it needs their blur too:
         without it the list behind read straight through the fields. */
      .inv-confirm-box {
        background: var(--wc-bg);
        -webkit-backdrop-filter: var(--wc-blur);
        backdrop-filter: var(--wc-blur);
        border-radius: 12px;
        padding: 24px;
        max-width: 380px;
        width: 90%;
        text-align: center;
      }

      .inv-confirm-box h3 {
        margin: 0 0 8px;
        font-size: 1em;
        color: var(--wc-text);
      }

      .inv-confirm-box p {
        margin: 0 0 16px;
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        line-height: 1.4;
      }

      .inv-confirm-stats {
        font-size: 0.82em;
        color: var(--wc-text);
        margin: 0 0 16px;
        padding: 10px;
        background: rgba(0, 0, 0, 0.05);
        border-radius: 8px;
      }

      .inv-confirm-btns {
        display: flex;
        gap: 8px;
        justify-content: center;
      }

      .inv-confirm-btns button {
        padding: 8px 20px;
        border-radius: 20px;
        border: none;
        font-size: 0.85em;
        cursor: pointer;
        font-weight: 500;
      }

      .inv-confirm-cancel {
        background: var(--wc-hover);
        color: var(--wc-text);
      }

      .inv-confirm-go {
        background: #e65100;
        color: #fff;
      }

      .inv-toggle {
        display: flex;
        margin: 0 16px 8px;
        border: 1px solid var(--wc-border);
        border-radius: 20px;
        overflow: hidden;
      }

      .inv-toggle button {
        flex: 1;
        padding: 6px 0;
        border: none;
        background: transparent;
        color: var(--wc-text-secondary);
        font-size: 0.82em;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
      }

      .inv-toggle button.active {
        background: var(--wc-primary);
        color: #fff;
      }

      .inv-history-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border-bottom: 1px solid var(--wc-border);
      }

      .inv-history-item:last-child {
        border-bottom: none;
      }

      .inv-history-item {
        flex-wrap: wrap;
      }

      .inv-buy-again {
        margin-right: 4px;
        cursor: help;
      }

      .inv-drink-notes {
        font-size: 0.78em;
        font-style: italic;
        color: var(--wc-text-secondary);
        margin-top: 3px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        white-space: pre-line;
      }

      .inv-history-editor {
        flex-basis: 100%;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 0 2px;
      }

      .inv-history-editor textarea {
        width: 100%;
        box-sizing: border-box;
        padding: 8px;
        border-radius: 8px;
        border: 1px solid var(--wc-border);
        background: transparent;
        color: var(--wc-text);
        font: inherit;
        font-size: 0.85em;
        resize: vertical;
      }

      .inv-history-editor label {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.85em;
        color: var(--wc-text);
        cursor: pointer;
      }

      .inv-history-editor .inv-editor-btns {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }

      .inv-history-filter {
        display: flex;
        justify-content: flex-end;
        padding: 8px 12px 0;
      }

      .inv-btn.active {
        background: var(--wc-primary);
        border-color: var(--wc-primary);
        color: #fff;
      }

      .inv-reason-badge {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 10px;
        font-size: 0.72em;
        font-weight: 500;
        background: rgba(114, 47, 55, 0.12);
        color: var(--wc-primary);
      }

      @media (max-width: 599px) {
        .inv-controls {
          flex-direction: column;
          gap: 6px;
        }
        .inv-search-wrapper {
          width: 100%;
        }
        .inv-sort {
          align-self: flex-end;
        }
        .inv-stats {
          gap: 8px;
          font-size: 0.78em;
          padding: 4px 16px 8px;
        }
        .inv-list {
          max-height: 60vh;
        }
        .inv-footer {
          justify-content: center;
        }
        .inv-footer-btns {
          justify-content: center;
        }
      }
    `,be],e([he({type:Boolean})],Pa.prototype,"open",void 0),e([he({attribute:!1})],Pa.prototype,"hass",void 0),e([he({attribute:!1})],Pa.prototype,"wines",void 0),e([he({attribute:!1})],Pa.prototype,"cabinets",void 0),e([he({type:Boolean})],Pa.prototype,"hasGemini",void 0),e([he({type:Boolean})],Pa.prototype,"enableWhisky",void 0),e([he({type:Boolean})],Pa.prototype,"enableCider",void 0),e([he({attribute:!1})],Pa.prototype,"bottleSizes",void 0),e([he({type:Boolean})],Pa.prototype,"showVivinoAwards",void 0),e([he({type:Boolean})],Pa.prototype,"aiFallbackAlways",void 0),e([he({type:String})],Pa.prototype,"currency",void 0),e([he({type:String})],Pa.prototype,"metadataLanguage",void 0),e([he({type:String})],Pa.prototype,"chamberingRoomSensor",void 0),e([he({type:Number})],Pa.prototype,"chamberingTimeConstantMinutes",void 0),e([he({type:Number})],Pa.prototype,"chamberingEquilibrationHours",void 0),e([he({type:Boolean})],Pa.prototype,"analyzing",void 0),e([he({type:Boolean})],Pa.prototype,"batchVivino",void 0),e([he({type:Boolean})],Pa.prototype,"pairingMode",void 0),e([pe()],Pa.prototype,"_showPairingPicker",void 0),e([pe()],Pa.prototype,"_searchQuery",void 0),e([pe()],Pa.prototype,"_typeFilter",void 0),e([pe()],Pa.prototype,"_dispositionFilter",void 0),e([pe()],Pa.prototype,"_countryFilter",void 0),e([pe()],Pa.prototype,"_grapeFilter",void 0),e([pe()],Pa.prototype,"_foodFilter",void 0),e([pe()],Pa.prototype,"_cabinetFilter",void 0),e([pe()],Pa.prototype,"_sizeFilter",void 0),e([pe()],Pa.prototype,"_minRating",void 0),e([pe()],Pa.prototype,"_maxPrice",void 0),e([pe()],Pa.prototype,"_vintageMin",void 0),e([pe()],Pa.prototype,"_vintageMax",void 0),e([pe()],Pa.prototype,"_preset",void 0),e([pe()],Pa.prototype,"_showFilters",void 0),e([pe()],Pa.prototype,"_sortField",void 0),e([pe()],Pa.prototype,"_sortDir",void 0),e([pe()],Pa.prototype,"_detailWine",void 0),e([pe()],Pa.prototype,"_showDetail",void 0),e([pe()],Pa.prototype,"_backingUp",void 0),e([pe()],Pa.prototype,"_importing",void 0),e([pe()],Pa.prototype,"_restoring",void 0),e([pe()],Pa.prototype,"_confirmRestore",void 0),e([pe()],Pa.prototype,"_restoreData",void 0),e([pe()],Pa.prototype,"_confirmImport",void 0),e([pe()],Pa.prototype,"_pendingImport",void 0),e([pe()],Pa.prototype,"_importMatches",void 0),e([pe()],Pa.prototype,"_statusMsg",void 0),e([pe()],Pa.prototype,"_serverBackingUp",void 0),e([pe()],Pa.prototype,"_serverBackupLabel",void 0),e([pe()],Pa.prototype,"_showServerRestore",void 0),e([pe()],Pa.prototype,"_serverBackups",void 0),e([pe()],Pa.prototype,"_serverRestoring",void 0),e([pe()],Pa.prototype,"_backupKeep",void 0),e([pe()],Pa.prototype,"_backupKeepChoices",void 0),e([pe()],Pa.prototype,"_storageInfo",void 0),e([pe()],Pa.prototype,"_enriching",void 0),e([pe()],Pa.prototype,"_confirmEnrich",void 0),e([pe()],Pa.prototype,"_confirmEnrichRetry",void 0),e([pe()],Pa.prototype,"_showReview",void 0),e([pe()],Pa.prototype,"_selected",void 0),e([pe()],Pa.prototype,"_showBulkEdit",void 0),e([pe()],Pa.prototype,"_bulkSaving",void 0),e([pe()],Pa.prototype,"_bulk",void 0),e([pe()],Pa.prototype,"_viewMode",void 0),e([pe()],Pa.prototype,"_historyItems",void 0),e([pe()],Pa.prototype,"_deleteArmedHistoryId",void 0),e([pe()],Pa.prototype,"_historyLoading",void 0),e([pe()],Pa.prototype,"_buyAgainOnly",void 0),e([pe()],Pa.prototype,"_editingHistoryId",void 0),e([pe()],Pa.prototype,"_editRating",void 0),e([pe()],Pa.prototype,"_editNotes",void 0),e([pe()],Pa.prototype,"_editBuyAgain",void 0),e([pe()],Pa.prototype,"_historySaving",void 0),Pa=e([le("inventory-dialog")],Pa);let Fa=class extends oe{constructor(){super(...arguments),this.config=Tt,this._editing="",this._name="",this._quantity="",this._error=""}_t(e,t){return xe(`ui.bottleSizes.${e}`,this.hass?.language,t)}_emit(e){this.dispatchEvent(new CustomEvent("set-bottle-sizes",{detail:{updates:e},bubbles:!0,composed:!0}))}_saveSizes(e){this._emit({bottle_sizes:e.map(({id:e,name:t,ml:i,enabled:n})=>({id:e,name:t,ml:i,enabled:n}))})}_open(e){this._editing=e?e.id:"new",this._name=e?Mt(e,this.hass?.language):"",this._quantity=e?String(Vt(e.ml,this.config.unit)):"",this._error=""}_submit(){const{sizes:e,unit:t}=this.config,i=e.find(e=>e.id===this._editing);let n=this._name.trim(),a=function(e,t){return Math.round(e*At[t])}(Number(this._quantity.replace(",",".")),t);if(i&&this._quantity===String(Vt(i.ml,t))&&(a=i.ml),!n&&!i?.builtin||!(a>=50&&a<=3e4)){const e=this.hass?.language;return void(this._error=this._t("invalid",{min:It(50,t,e),max:It(3e4,t,e)}))}i?.builtin&&n===xe(`bottleSize.${i.id}`,this.hass?.language)&&(n=""),this._saveSizes(i?e.map(e=>e===i?{...e,name:n,ml:a}:e):[...e,{id:`custom-${Date.now().toString(36)}`,name:n,ml:a,enabled:!0}]),this._editing=""}_renderForm(e){return O`
      <div class="form">
        <label>
          ${this._t("nameLabel")}
          <input
            type="text"
            maxlength="40"
            .value=${this._name}
            @input=${e=>this._name=e.target.value}
          />
        </label>
        <label>
          ${this._t("quantityLabel",{unit:Wt(this.config.unit)})}
          <input
            type="number"
            min="0"
            step="any"
            .value=${this._quantity}
            ?disabled=${e?.id===Bt}
            @input=${e=>this._quantity=e.target.value}
          />
        </label>
        ${this._error?O`<div class="error">${this._error}</div>`:U}
        <div class="actions">
          <button class="btn btn-outline small" @click=${()=>this._editing=""}>
            ${xe("ui.common.cancel",this.hass?.language)}
          </button>
          <button class="btn btn-primary small" @click=${this._submit}>${this._t("save")}</button>
        </div>
      </div>
    `}_renderSize(e){const t=this.hass?.language;return this._editing===e.id?this._renderForm(e):O`
      <div class="row">
        <label class="check">
          <input
            type="checkbox"
            .checked=${e.enabled}
            ?disabled=${e.id===Bt}
            @change=${t=>{const i=t.target.checked;this._saveSizes(this.config.sizes.map(t=>t===e?{...t,enabled:i}:t))}}
          />
          <span>${Mt(e,t)} <span class="volume">${It(e.ml,this.config.unit,t)}</span></span>
        </label>
        <button
          class="icon-btn"
          title=${this._t("edit")}
          aria-label="${this._t("edit")}: ${Nt(e,this.config,t)}"
          @click=${()=>this._open(e)}
        >✏️</button>
        ${e.builtin?U:O`<button
              class="icon-btn"
              title=${this._t("remove")}
              aria-label="${this._t("remove")}: ${Nt(e,this.config,t)}"
              @click=${()=>this._saveSizes(this.config.sizes.filter(t=>t!==e))}
            >🗑️</button>`}
      </div>
    `}render(){const{enabled:e,sizes:t,unitSetting:i}=this.config;return O`
      <div class="row">
        <label class="check">
          <input
            type="checkbox"
            .checked=${e}
            @change=${e=>this._emit({bottle_sizes_enabled:e.target.checked})}
          />
          ${this._t("enable")}
        </label>
      </div>
      ${e?O`
            <div class="sizes">
              <div class="row">
                <span style="flex:1 1 auto">${this._t("unitLabel")}</span>
                <select @change=${e=>this._emit({volume_unit:e.target.value})}>
                  <option value="" ?selected=${!i}>
                    ${this._t("unitAuto",{unit:Wt(Lt(this.hass))})}
                  </option>
                  ${Dt.map(e=>O`<option value=${e} ?selected=${e===i}>${Wt(e)}</option>`)}
                </select>
              </div>
              <div class="group-label">${this._t("listLabel")}</div>
              ${t.map(e=>this._renderSize(e))}
              ${"new"===this._editing?this._renderForm():O`<div class="row">
                    <button class="btn btn-outline small" @click=${()=>this._open()}>+ ${this._t("add")}</button>
                  </div>`}
            </div>
          `:U}
    `}};Fa.styles=[ve,o`
      .row {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 0;
        font-size: 0.85em;
        color: var(--wc-text);
      }
      label.check {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1 1 auto;
        min-width: 0;
        cursor: pointer;
      }
      .sizes {
        padding: 0 0 6px 4px;
      }
      .sizes .row {
        padding: 3px 0;
      }
      .volume {
        color: var(--wc-text-secondary);
      }
      .group-label {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        margin: 4px 0;
      }
      .icon-btn {
        border: none;
        background: transparent;
        cursor: pointer;
        padding: 4px 6px;
        font-size: 1em;
        line-height: 1;
        flex-shrink: 0;
      }
      select,
      input[type="text"],
      input[type="number"] {
        padding: 5px 8px;
        border-radius: 8px;
        border: 1px solid var(--wc-border);
        background: var(--wc-field-bg);
        color: var(--wc-text);
        font: inherit;
        min-width: 0;
        box-sizing: border-box;
      }
      .form {
        display: grid;
        grid-template-columns: 1fr 7em;
        gap: 6px 8px;
        padding: 6px 0 10px;
        font-size: 0.85em;
        color: var(--wc-text);
      }
      .form label {
        display: flex;
        flex-direction: column;
        gap: 3px;
        font-size: 0.9em;
        color: var(--wc-text-secondary);
      }
      .form .actions {
        grid-column: 1 / -1;
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
      .error {
        grid-column: 1 / -1;
        color: #ef5350;
      }
      .small {
        padding: 5px 12px;
        font-size: 0.95em;
      }
    `,be],e([he({attribute:!1})],Fa.prototype,"hass",void 0),e([he({attribute:!1})],Fa.prototype,"config",void 0),e([pe()],Fa.prototype,"_editing",void 0),e([pe()],Fa.prototype,"_name",void 0),e([pe()],Fa.prototype,"_quantity",void 0),e([pe()],Fa.prototype,"_error",void 0),Fa=e([le("bottle-sizes-editor")],Fa);let Ba=class extends oe{constructor(){super(...arguments),this.open=!1,this.aiFallbackAlways=!1,this.vivinoKeepPhoto=!1,this.enableWhisky=!1,this.enableCider=!1,this.showVivinoAwards=!1,this.showVintage=!1,this.quickAdd=!1,this.bottleSizes=Tt,this.defaultWineType="red",this.dispositionDisplay="letter",this.metadataLanguage="",this.haLanguage="en",this.supportedLanguages=["en","fr","de"],this.metadataCurrency="",this.haCurrency="EUR",this.supportedCurrencies=["USD","EUR","GBP","CHF"],this.cardBackground=null}_t(e,t){return xe(e,this.hass?.language,t)}_close(){this.dispatchEvent(new CustomEvent("close"))}_setFallback(e){this.dispatchEvent(new CustomEvent("set-ai-fallback-always",{detail:{value:e}}))}_setKeepPhoto(e){this.dispatchEvent(new CustomEvent("set-vivino-keep-photo",{detail:{value:e}}))}_setEnableWhisky(e){this.dispatchEvent(new CustomEvent("set-enable-whisky",{detail:{value:e}}))}_setEnableCider(e){this.dispatchEvent(new CustomEvent("set-enable-cider",{detail:{value:e}}))}_setDefaultWineType(e){this.dispatchEvent(new CustomEvent("set-default-wine-type",{detail:{value:e}}))}_setDispositionDisplay(e){this.dispatchEvent(new CustomEvent("set-disposition-display",{detail:{value:e}}))}_setLanguage(e){this.dispatchEvent(new CustomEvent("set-metadata-language",{detail:{value:e}}))}_onBackgroundPicked(e){const t=e.target,i=t.files?.[0];if(t.value="",!i)return;const n=new FileReader;n.onload=()=>{this.dispatchEvent(new CustomEvent("set-card-background",{detail:{value:n.result}}))},n.readAsDataURL(i)}_setCurrency(e){this.dispatchEvent(new CustomEvent("set-metadata-currency",{detail:{value:e}}))}_displayName(e,t){try{const i=new Intl.DisplayNames([this.hass?.language||"en"],{type:e}).of(t)||t;return i.charAt(0).toUpperCase()+i.slice(1)}catch{return t}}_renderLocaleSelect(e,t,i,n,a){const s=t=>"currency"===e?`${t} — ${this._displayName(e,t)}`:this._displayName(e,t),o=n.map(e=>({code:e,text:s(e)})).sort((e,t)=>e.text.localeCompare(t.text,this.hass?.language||"en"));return O`
      <select
        class="settings-select"
        @change=${e=>a(e.target.value)}
      >
        <option value="" ?selected=${!t}>${this._t("ui.vivinoAiSettings.followHa",{value:s(i)})}</option>
        ${o.map(e=>O`<option value=${e.code} ?selected=${e.code===t}>${e.text}</option>`)}
      </select>
    `}render(){return this.open?O`
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" style="max-width:420px" @click=${e=>e.stopPropagation()}>
          ${ge(this._close,this._t("ui.common.close"))}
          <div class="dialog-header" style="border-bottom:none;padding-bottom:4px">${this._t("ui.vivinoAiSettings.title")}</div>
          <div style="padding:0 24px 20px">

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.enableWhisky}
                @change=${e=>this._setEnableWhisky(e.target.checked)}
              />
              ${this._t("ui.vivinoAiSettings.enableWhisky")}
            </label>
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.enableCider}
                @change=${e=>this._setEnableCider(e.target.checked)}
              />
              ${this._t("ui.vivinoAiSettings.enableCider")}
            </label>
          </div>

          <bottle-sizes-editor
            style="display:block;border-bottom:1px solid var(--wc-border)"
            .hass=${this.hass}
            .config=${this.bottleSizes}
          ></bottle-sizes-editor>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.showVivinoAwards}
                @change=${e=>this.dispatchEvent(new CustomEvent("set-show-vivino-awards",{detail:{value:e.target.checked},bubbles:!0,composed:!0}))}
              />
              ${this._t("ui.vivinoAiSettings.showVivinoAwards")}
            </label>
          </div>

          <div class="settings-row">
            <span class="settings-label">${this._t("ui.vivinoAiSettings.defaultWineTypeLabel")}</span>
            <select
              class="settings-select"
              .value=${this.defaultWineType}
              @change=${e=>this._setDefaultWineType(e.target.value)}
            >
              ${Ne(this.enableWhisky,this.enableCider,this.hass?.language).map(([e,t])=>O`
                <option value=${e} ?selected=${e===this.defaultWineType}>${t}</option>
              `)}
            </select>
          </div>

          <div class="settings-row stacked">
            <span class="settings-label">${this._t("ui.vivinoAiSettings.dispositionDisplayLabel")}</span>
            <div class="pill-group">
              <button
                class="pill ${"letter"===this.dispositionDisplay?"active":""}"
                @click=${()=>this._setDispositionDisplay("letter")}
              >${this._t("ui.vivinoAiSettings.dispositionDisplayLetter")}</button>
              <button
                class="pill ${"label"===this.dispositionDisplay?"active":""}"
                @click=${()=>this._setDispositionDisplay("label")}
              >${this._t("ui.vivinoAiSettings.dispositionDisplayLabelText")}</button>
              <button
                class="pill ${"dot"===this.dispositionDisplay?"active":""}"
                @click=${()=>this._setDispositionDisplay("dot")}
              >${this._t("ui.vivinoAiSettings.dispositionDisplayDot")}</button>
              <button
                class="pill ${"off"===this.dispositionDisplay?"active":""}"
                @click=${()=>this._setDispositionDisplay("off")}
              >${this._t("ui.vivinoAiSettings.dispositionDisplayOff")}</button>
            </div>
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.showVintage}
                @change=${e=>this.dispatchEvent(new CustomEvent("set-show-vintage",{detail:{value:e.target.checked},bubbles:!0,composed:!0}))}
              />
              ${this._t("ui.vivinoAiSettings.showVintage")}
            </label>
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.quickAdd}
                @change=${e=>this.dispatchEvent(new CustomEvent("set-quick-add",{detail:{value:e.target.checked},bubbles:!0,composed:!0}))}
              />
              ${this._t("ui.vivinoAiSettings.quickAdd")}
            </label>
          </div>

          <div class="settings-row">
            <span class="settings-label">${this._t("ui.vivinoAiSettings.cardBackgroundLabel")}</span>
            <div class="pill-group" style="align-items:center">
              ${this.cardBackground?O`<span class="bg-thumb" style="background-image:url('${this.cardBackground}')"></span>`:O`<span style="color:var(--wc-text-secondary);font-size:0.9em">${this._t("ui.vivinoAiSettings.cardBackgroundTheme")}</span>`}
              <label class="pill" style="display:inline-flex;align-items:center">
                ${this.cardBackground?this._t("ui.vivinoAiSettings.cardBackgroundChange"):this._t("ui.vivinoAiSettings.cardBackgroundUpload")}
                <input type="file" accept="image/*" hidden @change=${this._onBackgroundPicked} />
              </label>
              ${this.cardBackground?O`<button class="pill" @click=${()=>this.dispatchEvent(new CustomEvent("set-card-background",{detail:{value:null}}))}>
                    ${this._t("ui.vivinoAiSettings.cardBackgroundRemove")}
                  </button>`:U}
            </div>
          </div>

          <div class="settings-row">
            <span class="settings-label">${this._t("ui.vivinoAiSettings.currencyLabel")}</span>
            ${this._renderLocaleSelect("currency",this.metadataCurrency,this.haCurrency,this.supportedCurrencies,e=>this._setCurrency(e))}
          </div>

          <div class="settings-row">
            <span class="settings-label">${this._t("ui.vivinoAiSettings.languageLabel")}</span>
            ${this._renderLocaleSelect("language",this.metadataLanguage,this.haLanguage,this.supportedLanguages,e=>this._setLanguage(e))}
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.aiFallbackAlways}
                @change=${e=>this._setFallback(e.target.checked)}
              />
              ${this._t("ui.vivinoAiSettings.alwaysTryAi")}
            </label>
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.vivinoKeepPhoto}
                @change=${e=>this._setKeepPhoto(e.target.checked)}
              />
              ${this._t("ui.vivinoAiSettings.keepMyPhoto")}
            </label>
          </div>

          <div class="info-section">
            <h3 class="info-title">🍇🤖 ${this._t("ui.vivinoAiSettings.infoTitle")}</h3>

            <div class="info-block">
              <div class="info-block-title">🍇 ${this._t("ui.vivinoAiSettings.vivinoProvidesTitle")}</div>
              <ul>
                <li>${this._t("ui.vivinoAiSettings.vivinoBottlePhoto")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoCommunityRating")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoDescription")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoFoodPairings")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoAlcohol")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoGrapeInfo")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoDrinkingWindow")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoProfile")}</li>
                <li>${this._t("ui.vivinoAiSettings.vivinoMarketPrice")}</li>
              </ul>
            </div>

            <div class="info-block">
              <div class="info-block-title">🤖 ${this._t("ui.vivinoAiSettings.aiProvidesTitle")}</div>
              <ul>
                <li>${this._t("ui.vivinoAiSettings.aiEstimatedPrice")}</li>
                <li>${this._t("ui.vivinoAiSettings.aiTastingDescription")}</li>
                <li>${this._t("ui.vivinoAiSettings.aiFoodPairings")}</li>
                <li>${this._t("ui.vivinoAiSettings.aiCriticScores")}</li>
                <li>${this._t("ui.vivinoAiSettings.aiDispositionInfo",{drinkNow:this._t("ui.disposition.drinkNow"),hold:this._t("ui.disposition.hold"),pastPeak:this._t("ui.disposition.pastPeak"),window:this._t("ui.vivinoAiSettings.drinkingWindow")})}</li>
                <li>${this._t("ui.vivinoAiSettings.aiGrapeInfo")}</li>
              </ul>
            </div>

            <p class="info-note">
              ${this._t("ui.vivinoAiSettings.infoNote")}
            </p>
          </div>
          </div>
        </div>
      </div>
    `:U}};Ba.styles=[ve,o`
      .settings-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 0;
        border-bottom: 1px solid var(--wc-border);
        font-size: 0.85em;
      }

      /* A long title: the choices go on the line below it. */
      .settings-row.stacked {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
      .settings-row.stacked .settings-label {
        align-self: stretch;
      }
      .settings-row.stacked .pill-group {
        flex-wrap: wrap;
      }
      /* A little tighter, so the four choices fit on one line. */
      .settings-row.stacked .pill {
        padding-left: 8px;
        padding-right: 8px;
      }

      .settings-row:last-of-type {
        border-bottom: none;
      }

      /* The label keeps at least a few words' width: a select with a long
         option ("Follow Home Assistant (EUR — euro)") otherwise grows to fit
         it on a phone and squeezes the label into one letter per line. */
      .settings-label {
        color: var(--wc-text);
        flex: 1 1 auto;
        min-width: 7em;
      }

      .pill-group {
        display: flex;
        gap: 4px;
      }

      .pill {
        padding: 3px 10px;
        border-radius: 12px;
        border: 1px solid var(--wc-border);
        cursor: pointer;
        background: transparent;
        color: var(--wc-text-secondary);
        font-size: 0.9em;
      }

      /* Same selected look as the tabs and type chips. */
      .pill.active {
        background: var(--wc-primary-grad);
        color: #fff;
        border-color: transparent;
      }

      .bg-thumb {
        width: 44px;
        height: 30px;
        border-radius: 6px;
        border: 1px solid var(--wc-border);
        background: var(--wc-field-bg) center / cover no-repeat;
        flex-shrink: 0;
      }

      .settings-select {
        flex: 0 1 auto;
        min-width: 0;
        max-width: 60%;
        text-overflow: ellipsis;
        padding: 3px 8px;
        border-radius: 8px;
        border: 1px solid var(--wc-border);
        background: var(--wc-field-bg);
        color: var(--wc-text);
        font-size: 0.9em;
      }

      .fallback-label {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        color: var(--wc-text);
      }

      .info-section {
        margin-top: 16px;
        padding-top: 16px;
        border-top: 1px solid var(--wc-border);
      }

      .info-title {
        margin: 0 0 12px;
        font-size: 0.95em;
        color: var(--wc-text);
      }

      .info-block {
        margin-bottom: 16px;
      }

      .info-block-title {
        font-weight: 600;
        font-size: 0.85em;
        color: var(--wc-text);
        margin-bottom: 6px;
      }

      .info-block ul {
        margin: 0;
        padding-left: 20px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        line-height: 1.7;
      }

      .info-note {
        margin: 0;
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        font-style: italic;
      }

      @media (pointer: coarse) {
        .fallback-label {
          min-height: 44px;
        }
      }
    `,be],e([he({attribute:!1})],Ba.prototype,"hass",void 0),e([he({type:Boolean})],Ba.prototype,"open",void 0),e([he({type:Boolean})],Ba.prototype,"aiFallbackAlways",void 0),e([he({type:Boolean})],Ba.prototype,"vivinoKeepPhoto",void 0),e([he({type:Boolean})],Ba.prototype,"enableWhisky",void 0),e([he({type:Boolean})],Ba.prototype,"enableCider",void 0),e([he({type:Boolean})],Ba.prototype,"showVivinoAwards",void 0),e([he({type:Boolean})],Ba.prototype,"showVintage",void 0),e([he({type:Boolean})],Ba.prototype,"quickAdd",void 0),e([he({attribute:!1})],Ba.prototype,"bottleSizes",void 0),e([he({type:String})],Ba.prototype,"defaultWineType",void 0),e([he({type:String})],Ba.prototype,"dispositionDisplay",void 0),e([he({type:String})],Ba.prototype,"metadataLanguage",void 0),e([he({type:String})],Ba.prototype,"haLanguage",void 0),e([he({attribute:!1})],Ba.prototype,"supportedLanguages",void 0),e([he({type:String})],Ba.prototype,"metadataCurrency",void 0),e([he({type:String})],Ba.prototype,"haCurrency",void 0),e([he({attribute:!1})],Ba.prototype,"supportedCurrencies",void 0),e([he({type:String})],Ba.prototype,"cardBackground",void 0),Ba=e([le("vivino-ai-settings-dialog")],Ba);let Da=class extends oe{constructor(){super(...arguments),this._config={type:""},this._cabinets=[],this._wines=[],this._loaded=!1,this._error="",this._hasGemini=!1,this._aiFallbackAlways=!1,this._currency="USD",this._enableWhisky=!1,this._enableCider=!1,this._bottleSizes=Tt,this._showVivinoAwards=!1,this._defaultWineType="red",this._showVintage=!1,this._dispositionDisplay="letter",this._chamberingRoomSensor="",this._chamberingTimeConstantMinutes=75,this._chamberingEquilibrationHours=24,this._selectedWine=null,this._showDetail=!1,this._picker=null,this._showAdd=!1,this._addAt=null,this._notice="",this._unsubscribe=null,this._subscribing=!1,this._generation=0}get hass(){return ke(this._hass,this._config?.language)}set hass(e){this._hass=e}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={show_header:!0,...e}}static getConfigElement(){return document.createElement("wine-cellar-section-card-editor")}static getStubConfig(){return{type:"custom:wine-cellar-section-card",section:""}}getCardSize(){const e=this._cabinet;return e?Math.max(2,Math.ceil(e.rows/2)+1):3}getGridOptions(){return{columns:6,min_columns:3}}connectedCallback(){super.connectedCallback(),this._load(),this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),this._generation++,this._unsubscribe?.(),this._unsubscribe=null,window.clearTimeout(this._refreshTimer),window.clearTimeout(this._noticeTimer)}updated(e){e.has("hass")&&this.hass&&!this._loaded&&!this._error&&(this._load(),this._subscribe())}get _cabinet(){return function(e,t){if(!t)return;const i=t.trim().toLowerCase();return e.find(e=>e.id===t)||e.find(e=>(e.name||"").trim().toLowerCase()===i)}(this._cabinets,this._config.section)}async _load(){if(this.hass)try{const[e,t,i]=await Promise.all([this.hass.callWS({type:"wine_cellar/get_wines"}),this.hass.callWS({type:"wine_cellar/get_cabinets"}),this.hass.callWS({type:"wine_cellar/get_capabilities"}).catch(()=>({}))]);this._wines=e.wines||[],this._cabinets=(t.cabinets||[]).sort((e,t)=>e.order-t.order),this._hasGemini=!!i?.has_gemini,this._aiFallbackAlways=!!i?.ai_fallback_always,this._currency=i?.metadata_currency||"USD",this._enableWhisky=!!i?.enable_whisky,this._enableCider=!!i?.enable_cider,this._bottleSizes=Rt(i,this.hass),this._showVivinoAwards=!!i?.show_vivino_awards,this._defaultWineType=i?.default_wine_type||"red",this._showVintage=!!i?.show_vintage,this._dispositionDisplay=i?.disposition_display||"letter",this._chamberingRoomSensor=i?.chambering_room_sensor||"",this._chamberingTimeConstantMinutes=i?.chambering_time_constant_minutes??75,this._chamberingEquilibrationHours=i?.chambering_equilibration_hours??24,this._error="",this._loaded=!0,this._selectedWine&&(this._selectedWine=this._wines.find(e=>e.id===this._selectedWine.id)||null,this._selectedWine||(this._showDetail=!1))}catch(e){this._error=e?.message||this._t("ui.sectionCard.unavailable")}}async _subscribe(){if(!this.hass?.connection||this._unsubscribe||this._subscribing)return;this._subscribing=!0;const e=this._generation;try{const t=await this.hass.connection.subscribeEvents(()=>{window.clearTimeout(this._refreshTimer),this._refreshTimer=window.setTimeout(()=>this._load(),400)},"wine_cellar_updated");if(e!==this._generation)return void t();this._unsubscribe=t}catch{}finally{this._subscribing=!1}}_t(e,t){return xe(e,this.hass?.language,t)}_toast(e){this._notice=e,window.clearTimeout(this._noticeTimer),this._noticeTimer=window.setTimeout(()=>this._notice="",4e3)}_openWine(e){this._picker=null,this._selectedWine=e,this._showDetail=!0}_openAdd(e){this._picker=null,this._addAt=e,this._showAdd=!0}_onCellClick(e){const{wine:t,wines:i=[],cabinet:n,row:a,col:s,wineCount:o=0,cabinetDepth:r=1}=e.detail,l=[...i.length?i:t?[t]:[]].sort((e,t)=>(e.depth||0)-(t.depth||0)),d=o<r?{cabinet:n.id,row:a,col:s,zone:"",depth:this._firstFreeDepth(l)}:void 0;return 1===l.length&&r<2?this._openWine(l[0]):0===l.length&&d?this._openAdd(d):void(this._picker={title:this._t("ui.sectionCard.slotTitle",{row:a+1,col:s+1}),wines:l,add:d})}_onZoneClick(e){const{wine:t,cabinet:i,zone:n,depth:a}=e.detail;if(t)return this._openWine(t);const s=n||"bottom",o=this._wines.filter(e=>e.cabinet_id===i.id&&e.zone===s),r=void 0!==a?a:this._firstFreeDepth(o);this._openAdd({cabinet:i.id,row:null,col:null,zone:s,depth:r})}_onZoneContainerClick(e){const{cabinet:t,zone:i,storageRow:n}=e.detail,a=this._wines.filter(e=>e.cabinet_id===t.id&&e.zone===i).sort((e,t)=>(e.depth||0)-(t.depth||0)),s=kt({cabinetId:t.id,kind:"zone",zone:i,row:null,col:null},t,this._wines),o=s.full?void 0:{cabinet:t.id,row:null,col:null,zone:i,depth:s.nextDepth},r=n?.name||bt(t,i)?.name||$e("wineLocation",this.hass?.language).storage;this._picker={title:r,wines:a,add:o}}_firstFreeDepth(e){const t=new Set(e.map(e=>e.depth||0));let i=0;for(;t.has(i);)i++;return i}async _onRemoveWine(e){try{await this.hass.callWS({type:"wine_cellar/remove_wine",wine_id:e.detail.wine_id,reason:e.detail.reason||"other"}),this._showDetail=!1,await this._load()}catch(e){console.error("Wine Cellar: failed to remove wine",e)}}async _setAiFallbackAlways(e){if(e===this._aiFallbackAlways)return;const t=this._aiFallbackAlways;this._aiFallbackAlways=e;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{ai_fallback_always:e}})}catch{this._aiFallbackAlways=t,this._toast(this._t("toast.changeAiFallbackFailed"))}}_onFullCardOnly(){this._showDetail=!1,this._toast(this._t("ui.sectionCard.fullCardOnly"))}render(){const e=this._cabinet,t=!1!==this._config.show_header;if(this._error)return O`<ha-card><div class="message">${this._error}</div></ha-card>`;if(!this._loaded)return O`<ha-card><div class="message">${this._t("ui.sectionCard.loading")}</div></ha-card>`;if(!e){const e=this._cabinets.map(e=>e.name).join(", ");return O`
        <ha-card>
          <div class="message">
            ${this._config.section?this._t("ui.sectionCard.noSectionNamed",{name:this._config.section}):this._t("ui.sectionCard.chooseSection")}
            ${e?O`<br />${this._t("ui.sectionCard.sectionsList",{names:e})}`:U}
          </div>
        </ha-card>
      `}const i=this._wines.filter(t=>t.cabinet_id===e.id),n=$t(e).reduce((t,i)=>t+yt(i,e),0);return O`
      <ha-card>
        ${t?O`
              <div class="header">
                <!-- The grid already shows the rack's name; only a custom
                     title is worth a line of its own. -->
                <span class="title">${this._config.title||""}</span>
                <span class="counts">
                  ${this._t(1===i.length?"ui.sectionCard.bottlesOne":"ui.sectionCard.bottlesMany",{n:i.length})}
                  ${n?O` · ${this._t("ui.sectionCard.free",{n:Math.max(0,n-i.length)})}`:U}
                </span>
              </div>
            `:U}
        <div class="grid-wrap">
          <cabinet-grid
            .hass=${this.hass}
            .cabinet=${e}
            .wines=${i}
            .dispositionDisplay=${this._dispositionDisplay}
            .showVintage=${this._showVintage}
            .bottleSizes=${this._bottleSizes}
            @cell-click=${this._onCellClick}
            @zone-click=${this._onZoneClick}
            @zone-container-click=${this._onZoneContainerClick}
            @cabinet-updated=${()=>this._load()}
          ></cabinet-grid>
        </div>
        ${this._notice?O`<div class="notice">${this._notice}</div>`:U}
      </ha-card>

      ${this._picker?this._renderPicker(this._picker):U}

      <wine-detail-dialog
        .wine=${this._selectedWine}
        .wines=${this._wines}
        .hass=${this.hass}
        .cabinets=${this._cabinets}
        .open=${this._showDetail}
        .hasGemini=${this._hasGemini}
        .aiFallbackAlways=${this._aiFallbackAlways}
        .showVivinoAwards=${this._showVivinoAwards}
        .enableWhisky=${this._enableWhisky}
        .enableCider=${this._enableCider}
        .bottleSizes=${this._bottleSizes}
        .currency=${this._currency}
        .mode=${"cellar"}
        .chamberingRoomSensor=${this._chamberingRoomSensor}
        .chamberingTimeConstantMinutes=${this._chamberingTimeConstantMinutes}
        .chamberingEquilibrationHours=${this._chamberingEquilibrationHours}
        @close=${()=>this._showDetail=!1}
        @remove-wine=${this._onRemoveWine}
        @wine-updated=${()=>this._load()}
        @move-wine=${this._onFullCardOnly}
        @copy-wine=${this._onFullCardOnly}
        @locate-wine=${()=>this._showDetail=!1}
        @set-ai-fallback-always=${e=>this._setAiFallbackAlways(e.detail.value)}
      ></wine-detail-dialog>

      <add-wine-dialog
        .open=${this._showAdd}
        .hass=${this.hass}
        .cabinets=${this._cabinets}
        .wines=${this._wines}
        .preselectedCabinet=${this._addAt?.cabinet||""}
        .preselectedRow=${this._addAt?.row??null}
        .preselectedCol=${this._addAt?.col??null}
        .preselectedZone=${this._addAt?.zone||""}
        .preselectedDepth=${this._addAt?.depth||0}
        .enableWhisky=${this._enableWhisky}
        .enableCider=${this._enableCider}
        .bottleSizes=${this._bottleSizes}
        .defaultWineType=${this._defaultWineType}
        @close=${()=>this._showAdd=!1}
        @wine-added=${()=>this._load()}
      ></add-wine-dialog>
    `}_renderPicker(e){return O`
      <div class="picker-backdrop" @click=${()=>this._picker=null}>
        <div class="picker" @click=${e=>e.stopPropagation()}>
          <h3>${e.title}</h3>
          ${e.wines.length?e.wines.map((e,t)=>O`
                  <button class="picker-item" @click=${()=>this._openWine(e)}>
                    <span>${e.winery?`${e.winery} — `:""}${e.name}${e.vintage?` ${e.vintage}`:""}</span>
                    <small>${t+1}</small>
                  </button>
                `):O`<div class="message">${this._t("ui.common.empty")}</div>`}
          <div class="picker-actions">
            <button @click=${()=>this._picker=null}>${this._t("ui.common.close")}</button>
            ${e.add?O`<button class="primary" @click=${()=>this._openAdd(e.add)}>${this._t("ui.sectionCard.addHere")}</button>`:U}
          </div>
        </div>
      </div>
    `}};function Ta(e){try{return new Intl.DisplayNames([e],{type:"language"}).of(e)||e}catch{return e}}Da.styles=[ve,o`
      ha-card {
        overflow: hidden;
      }
      .header {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 8px;
        padding: 10px 16px 0;
      }
      .title {
        font-weight: 600;
        font-size: 1.05em;
        color: var(--wc-text);
      }
      .counts {
        font-size: 0.85em;
        color: var(--wc-text-secondary);
        white-space: nowrap;
      }
      .grid-wrap {
        padding: 8px 12px 12px;
      }
      .message {
        padding: 16px;
        color: var(--wc-text-secondary);
        font-size: 0.9em;
      }
      .message b {
        color: var(--wc-text);
      }
      .notice {
        margin: 0 12px 12px;
        padding: 8px 10px;
        border-radius: 8px;
        background: rgba(114, 47, 55, 0.12);
        color: var(--wc-text);
        font-size: 0.85em;
      }
      .picker-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.45);
        z-index: 7;
        display: flex;
        align-items: flex-end;
        justify-content: center;
      }
      .picker {
        background: var(--wc-surface);
        color: var(--wc-text);
        width: min(480px, 100%);
        max-height: 70vh;
        overflow: auto;
        border-radius: 16px 16px 0 0;
        padding: 12px 16px 20px;
      }
      .picker h3 {
        margin: 4px 0 10px;
        font-size: 1em;
      }
      .picker-item {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        padding: 10px 8px;
        border: none;
        border-bottom: 1px solid var(--wc-border);
        background: none;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .picker-item small {
        color: var(--wc-text-secondary);
      }
      .picker-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 12px;
      }
      .picker-actions button {
        padding: 8px 14px;
        border-radius: 8px;
        border: 1px solid var(--wc-border);
        background: none;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      .picker-actions button.primary {
        background: var(--wc-primary);
        border-color: var(--wc-primary);
        color: #fff;
      }
    `],e([he({attribute:!1})],Da.prototype,"hass",null),e([pe()],Da.prototype,"_config",void 0),e([pe()],Da.prototype,"_cabinets",void 0),e([pe()],Da.prototype,"_wines",void 0),e([pe()],Da.prototype,"_loaded",void 0),e([pe()],Da.prototype,"_error",void 0),e([pe()],Da.prototype,"_hasGemini",void 0),e([pe()],Da.prototype,"_aiFallbackAlways",void 0),e([pe()],Da.prototype,"_currency",void 0),e([pe()],Da.prototype,"_enableWhisky",void 0),e([pe()],Da.prototype,"_enableCider",void 0),e([pe()],Da.prototype,"_bottleSizes",void 0),e([pe()],Da.prototype,"_showVivinoAwards",void 0),e([pe()],Da.prototype,"_defaultWineType",void 0),e([pe()],Da.prototype,"_showVintage",void 0),e([pe()],Da.prototype,"_dispositionDisplay",void 0),e([pe()],Da.prototype,"_chamberingRoomSensor",void 0),e([pe()],Da.prototype,"_chamberingTimeConstantMinutes",void 0),e([pe()],Da.prototype,"_chamberingEquilibrationHours",void 0),e([pe()],Da.prototype,"_selectedWine",void 0),e([pe()],Da.prototype,"_showDetail",void 0),e([pe()],Da.prototype,"_picker",void 0),e([pe()],Da.prototype,"_showAdd",void 0),e([pe()],Da.prototype,"_addAt",void 0),e([pe()],Da.prototype,"_notice",void 0),Da=e([le("wine-cellar-section-card")],Da);let Aa=class extends oe{constructor(){super(...arguments),this._config={type:""},this._cabinets=[],this._fetched=!1,this._label=e=>{const t={section:"section",title:"title",show_header:"showHeader",language:"language"}[e.name];return t?xe(`ui.sectionCard.editor.${t}`,this.hass?.language):e.name}}setConfig(e){this._config=e}updated(e){e.has("hass")&&this.hass&&!this._fetched&&(this._fetched=!0,this.hass.callWS({type:"wine_cellar/get_cabinets"}).then(e=>{this._cabinets=(e.cabinets||[]).sort((e,t)=>e.order-t.order)}).catch(()=>this._cabinets=[]))}_schema(){return[{name:"section",required:!0,selector:{select:{mode:"dropdown",options:this._cabinets.map(e=>({value:e.id,label:e.name}))}}},{name:"title",selector:{text:{}}},{name:"show_header",selector:{boolean:{}}},{name:"language",selector:{select:{mode:"dropdown",options:fe.map(e=>({value:e,label:Ta(e)}))}}}]}render(){return this.hass?O`
      <ha-form
        .hass=${this.hass}
        .data=${{show_header:!0,...this._config}}
        .schema=${this._schema()}
        .computeLabel=${this._label}
        @value-changed=${e=>{const t={...this._config,...e.detail.value};t.title||delete t.title,t.language||delete t.language,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}}
      ></ha-form>
    `:U}};e([he({attribute:!1})],Aa.prototype,"hass",void 0),e([pe()],Aa.prototype,"_config",void 0),e([pe()],Aa.prototype,"_cabinets",void 0),Aa=e([le("wine-cellar-section-card-editor")],Aa),window.customCards=window.customCards||[],window.customCards.push({type:"wine-cellar-section-card",name:"Cork Dork — Section",description:"One rack of your cellar as a tile: its bottles, tap for details, add to a free slot",preview:!1});function La(e){return e.cols<=2&&!e.storage_rows?.length&&!e.has_bottom_zone&&"full_width"!==e.layout}let Ra=class extends oe{constructor(){super(...arguments),this._onUnhandledRejection=e=>{const t=e.reason;"not_found"===t?.code&&"Subscription not found."===t?.message&&(e.preventDefault(),console.debug("Cork Dork: suppressed stale websocket subscription cleanup error"))},this._wines=[],this._cabinets=[],this._stats=null,this._activeTab="all",this._searchQuery="",this._searchFilter="all",this._selectedWine=null,this._showDetail=!1,this._detailMode="cellar",this._showAddDialog=!1,this._addPreselect={cabinet:"",row:null,col:null,zone:"",depth:0},this._loading=!0,this._showRackSettings=!1,this._copiedWine=null,this._movingWine=null,this._placingWineId="",this._unassignedPressTimer=null,this._unassignedPressed=!1,this._unassignedTouching=!1,this._placesCache=null,this._analyzing=!1,this._batchVivino=!1,this._showBatchVivinoConfirm=!1,this._showBatchAiConfirm=!1,this._showBatchChooser=!1,this._batchAiFallback=!1,this._vivinoSyncing=!1,this._toast="",this._hasGemini=!1,this._hasVivinoAccount=!1,this._vivinoMode="import",this._pendingRemovals={},this._removalFocusVid=null,this._removalConfirmWine=null,this._vivinoConflicts=[],this._conflictFocusVid=null,this._conflictConfirmVid=null,this._conflictResolving=null,this._metadataLanguage="en",this._metadataLanguageSetting="",this._haLanguage="en",this._metadataCurrencySetting="",this._haCurrency="EUR",this._supportedLanguages=["en","fr","de"],this._metadataCurrency="USD",this._supportedCurrencies=["USD","EUR","GBP","CHF"],this._aiFallbackAlways=!1,this._vivinoKeepPhoto=!1,this._enableWhisky=!1,this._enableCider=!1,this._bottleSizes=Tt,this._showVivinoAwards=!1,this._defaultWineType="red",this._showVintage=!1,this._quickAdd=!1,this._addFromHeader=!1,this._dispositionDisplay="letter",this._drinkFilter="",this._foodFilter="",this._dimMatches=null,this._cardBackground=null,this._chamberingRoomSensor="",this._chamberingTimeConstantMinutes=75,this._chamberingEquilibrationHours=24,this._showVivinoAiSettings=!1,this._showWineList=!1,this._showInventory=!1,this._inventoryPairing=!1,this._findingsCache=null,this._unsubscribe=null,this._subscribing=!1,this._connectionGeneration=0,this._refreshTimer=0,this._lastRefresh=0,this._toastTimer=0,this._showArrangement=!1,this._showPlacementPlan=!1,this._dismissedArrangements=[],this._buyList=[],this._addToBuyListMode=!1,this._movingBuyListItem=null,this._depthPanelOpen=!1,this._depthPanelCabinet=null,this._depthPanelRow=null,this._depthPanelCol=null,this._depthPanelWines=[],this._depthPanelMaxDepth=1,this._zonePanelOpen=!1,this._zonePanelCabinet=null,this._zonePanelZone="",this._zonePanelType="bulk",this._zonePanelCapacity=20,this._zonePanelName="",this._zonePanelWines=[],this._zonePanelStorageRow=null,this._zonePanelDragWineId=null,this._zonePanelDragOverKey=null,this._zonePanelNewBoxSize=6,this._rackPanelOpen=!1,this._rackPanelCabinet=null,this._rackPanelWines=[],this._rackPanelDragWineId=null,this._rackPanelDragOverKey=null,this._shelfPanelOpen=!1,this._shelfPanelCabinet=null,this._shelfPanelWines=[],this._shelfPanelDragWineId=null,this._shelfPanelDragOverKey=null,this._highlightWineId=null,this._confirmZoneSort=!1,this._zoneSorting=!1,this._pairingsHashHandled=!1,this._onLocationChanged=()=>{const e=this._config?.pairings_hash?.trim();if(!e)return;const t=e.startsWith("#")?e:`#${e}`;requestAnimationFrame(()=>{window.location.hash===t?this._pairingsHashHandled||(this._pairingsHashHandled=!0,this._inventoryPairing=!0,this._showInventory=!0):this._pairingsHashHandled=!1})},this._themesSeen={}}get hass(){return ke(this._hass,this._config?.language)}set hass(e){this._hass=e}setConfig(e){const t=e.cabinets_per_row;if(null!=t&&(!Number.isInteger(t)||t<1||t>12))throw new Error("cabinets_per_row must be a whole number from 1 to 12");this._config=e}static getConfigElement(){return document.createElement("wine-cellar-card-editor")}static getStubConfig(){return{type:"custom:wine-cellar-card"}}connectedCallback(){super.connectedCallback(),window.addEventListener("unhandledrejection",this._onUnhandledRejection),window.addEventListener("location-changed",this._onLocationChanged),window.addEventListener("popstate",this._onLocationChanged),window.addEventListener("hashchange",this._onLocationChanged),this._loadData(),this._subscribeToUpdates(),this._onLocationChanged()}updated(e){super.updated?.(e),e.has("hass")&&this.hass?.themes!==this._themesSeen&&(this._themesSeen=this.hass?.themes,requestAnimationFrame(()=>this._syncGlassMode()))}_syncGlassMode(){let e=!!this.hass?.themes?.darkMode;const t=getComputedStyle(this).getPropertyValue("--primary-text-color").trim(),i=t?document.createElement("canvas").getContext("2d"):null;if(i){i.fillStyle="#010203",i.fillStyle=t;const n=String(i.fillStyle).match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);if(n&&"#010203"!==i.fillStyle){const[t,i,a]=n.slice(1).map(e=>parseInt(e,16));e=.299*t+.587*i+.114*a>140}}this.toggleAttribute("glass-dark",e)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("unhandledrejection",this._onUnhandledRejection),window.removeEventListener("location-changed",this._onLocationChanged),window.removeEventListener("popstate",this._onLocationChanged),window.removeEventListener("hashchange",this._onLocationChanged),this._cancelUnassignedPress(),this._connectionGeneration++,this._unsubscribe?.(),this._unsubscribe=null,this._refreshTimer&&(clearTimeout(this._refreshTimer),this._refreshTimer=0),this._toastTimer&&(clearTimeout(this._toastTimer),this._toastTimer=0)}async _subscribeToUpdates(){if(!this.hass?.connection||this._unsubscribe||this._subscribing)return void(this.hass||setTimeout(()=>this._subscribeToUpdates(),500));this._subscribing=!0;const e=this._connectionGeneration;try{const t=await this.hass.connection.subscribeEvents(()=>this._scheduleRefresh(),"wine_cellar_updated");if(e!==this._connectionGeneration)return void t();this._unsubscribe=t}catch(e){console.warn("Wine Cellar: could not subscribe to updates",e)}finally{this._subscribing=!1}}_scheduleRefresh(){if(this._refreshTimer)return;const e=Date.now()-this._lastRefresh,t=Math.max(400,3e3-e);this._refreshTimer=window.setTimeout(()=>{this._refreshTimer=0,this._loadData()},t)}async _loadData(){if(!this.hass)return void setTimeout(()=>this._loadData(),500);this._lastRefresh=Date.now();0===this._wines.length&&0===this._cabinets.length&&(this._loading=!0);try{const[e,t,i,n,a,s]=await Promise.all([this.hass.callWS({type:"wine_cellar/get_wines"}),this.hass.callWS({type:"wine_cellar/get_cabinets"}),this.hass.callWS({type:"wine_cellar/get_stats"}),this.hass.callWS({type:"wine_cellar/get_capabilities"}).catch(()=>({has_gemini:!1})),this.hass.callWS({type:"wine_cellar/get_buy_list"}).catch(()=>({buy_list:[]})),this.hass.callWS({type:"wine_cellar/get_pending_removals"}).catch(()=>({pending_removals:{}}))]);if(this._wines=e.wines||[],this._cabinets=(t.cabinets||[]).sort((e,t)=>e.order-t.order),this._stats=i,this._hasGemini=n?.has_gemini||!1,this._hasVivinoAccount=n?.has_vivino_account||!1,this._vivinoMode=n?.vivino_mode||"import",this._metadataLanguage=n?.metadata_language||"en",this._metadataLanguageSetting=n?.metadata_language_setting||"",this._haLanguage=n?.ha_language||"en",this._supportedLanguages=n?.supported_languages||["en","fr","de"],this._metadataCurrencySetting=n?.metadata_currency_setting||"",this._haCurrency=n?.ha_currency||"EUR",this._metadataCurrency=n?.metadata_currency||"USD",this._supportedCurrencies=n?.supported_currencies||["USD","EUR","GBP","CHF"],this._aiFallbackAlways=n?.ai_fallback_always||!1,this._vivinoKeepPhoto=n?.vivino_keep_photo||!1,this._enableWhisky=n?.enable_whisky||!1,this._enableCider=n?.enable_cider||!1,this._bottleSizes=Rt(n,this.hass),this._showVivinoAwards=n?.show_vivino_awards||!1,this._defaultWineType=n?.default_wine_type||"red",this._showVintage=n?.show_vintage||!1,this._quickAdd=n?.quick_add||!1,this._dispositionDisplay=n?.disposition_display||"letter",this._cardBackground=n?.card_background||null,this._chamberingRoomSensor=n?.chambering_room_sensor||"",this._chamberingTimeConstantMinutes=n?.chambering_time_constant_minutes??75,this._chamberingEquilibrationHours=n?.chambering_equilibration_hours??24,this._dismissedArrangements=n?.dismissed_arrangements||[],this._buyList=a?.buy_list||[],this._pendingRemovals=s?.pending_removals||{},this._removalFocusVid&&!this._pendingRemovals[this._removalFocusVid]&&(this._removalFocusVid=null),this._vivinoConflicts=s?.conflicts||[],this._conflictFocusVid&&!this._vivinoConflicts.some(e=>String(e.vintage_id)===this._conflictFocusVid)&&(this._conflictFocusVid=null),this._selectedWine){const e=this._wines.find(e=>e.id===this._selectedWine.id);e&&(this._selectedWine=e)}this._refreshDepthPanel(),this._refreshZonePanel(),this._refreshRackPanel(),this._refreshShelfPanel()}catch(e){console.error("Cork Dork: Failed to load data",e)}this._loading=!1}_getFilteredWines(e){let t=[...this._wines];return"unassigned"===this._activeTab?t=this._getUnassignedWines():"all"!==this._activeTab&&(t=t.filter(e=>e.cabinet_id===this._activeTab)),"type"!==e&&"all"!==this._searchFilter&&(t=t.filter(e=>e.type===this._searchFilter)),"drink"!==e&&this._drinkFilter&&(t=t.filter(e=>tt(e,this._drinkFilter))),"food"!==e&&this._foodFilter&&(t=t.filter(e=>ut(e,this._metadataLanguage).includes(this._foodFilter))),this._searchQuery&&(t=t.filter(e=>Qe(e,this._searchQuery,this._cabinets))),t}_typeCounts(){if("buy-list"===this._activeTab)return null;const e=this._getFilteredWines("type"),t={all:e.length};for(const i of e)t[i.type]=(t[i.type]??0)+1;return t}_drinkCounts(){if("buy-list"===this._activeTab)return null;const e={},t=this._getFilteredWines("drink");for(const i of et)e[i]=t.filter(e=>tt(e,i)).length;return e}_foodCounts(){if("buy-list"===this._activeTab)return null;const e={};for(const t of this._wines)for(const i of ut(t,this._metadataLanguage))e[i]=0;for(const t of this._getFilteredWines("food"))for(const i of ut(t,this._metadataLanguage))e[i]++;return e}_rackMatches(e){return!("all"!==this._searchFilter||!!this._drinkFilter||!!this._foodFilter)||this._searchQuery||this._movingWine||this._copiedWine||this._movingBuyListItem?null:new Set(e.map(e=>e.id))}_dimmedSlot(e){return e&&this._dimMatches&&!this._dimMatches.has(e.id)?"filtered-out":""}_t(e,t){return xe(e,this.hass?.language,t)}_dispositionBadge(e,t){if(!e||"off"===this._dispositionDisplay)return U;const i="dot"===this._dispositionDisplay;return O`<span class="depth-slot-disposition ${e}${i?" dot-style":""}">${i?"":t}</span>`}_gain(){const e=this._stats;return e?e.gain??e.total_value-e.total_cost:0}_money(e){return gt(e,this._metadataCurrency,this.hass?.language)}_showToast(e){this._toast=e,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=window.setTimeout(()=>{this._toastTimer=0,this._toast=""},2500)}_onCellClick(e){const{wine:t,wines:i=[],cabinet:n,row:a,col:s,wineCount:o=0,cabinetDepth:r=1}=e.detail,l=o<r,d=o;this._removalFocusVid&&t&&this._removalHighlightIds.includes(t.id)?this._removalConfirmWine=t:this._copiedWine&&l?this._pasteWine(n.id,a,s,d):this._movingWine&&l?this._executeMoveWine(n.id,a,s,"",d):this._movingBuyListItem&&l?this._executeMoveTocellar(n.id,a,s,"",d):r>=2?this._openDepthPanel(n,a,s,i,r):this._movingWine&&t&&t.id!==this._movingWine.id?this._executeSwapWine({cabinetId:n.id,row:a,col:s,depth:0},t):t?(this._selectedWine=t,this._detailMode="cellar",this._showDetail=!0):(this._addPreselect={cabinet:n.id,row:a,col:s,zone:"",depth:0},this._showAddDialog=!0)}_openDepthPanel(e,t,i,n,a){this._depthPanelCabinet=e,this._depthPanelRow=t,this._depthPanelCol=i,this._depthPanelWines=[...n].sort((e,t)=>(e.depth||0)-(t.depth||0)),this._depthPanelMaxDepth=a,this._depthPanelOpen=!0}_closeDepthPanel(){this._depthPanelOpen=!1}_refreshDepthPanel(){if(!this._depthPanelOpen||!this._depthPanelCabinet||null===this._depthPanelRow||null===this._depthPanelCol)return;const e=this._wines.filter(e=>e.cabinet_id===this._depthPanelCabinet.id&&e.row===this._depthPanelRow&&e.col===this._depthPanelCol);this._depthPanelWines=[...e].sort((e,t)=>(e.depth||0)-(t.depth||0))}_onDepthSlotClick(e,t){t?(this._selectedWine=t,this._detailMode="cellar",this._showDetail=!0):(this._addPreselect={cabinet:this._depthPanelCabinet.id,row:this._depthPanelRow,col:this._depthPanelCol,zone:"",depth:e},this._showAddDialog=!0)}_getDepthLabel(e){return["Front","2nd","3rd","4th","5th","6th"][e]||`${e+1}th`}_onZoneClick(e){const{wine:t,cabinet:i,zone:n,depth:a}=e.detail,s=void 0!==a;if(this._removalFocusVid&&t&&this._removalHighlightIds.includes(t.id))this._removalConfirmWine=t;else{if(this._copiedWine&&!t){const e=s?a:this._wines.filter(e=>e.cabinet_id===i.id&&e.zone===(n||"bottom")).length;return void this._pasteWine(i.id,null,null,e,n||"bottom",s)}!this._movingWine||t?!this._movingBuyListItem||t?this._movingWine&&t&&s&&t.id!==this._movingWine.id?this._executeSwapWine({cabinetId:i.id,zone:n||"bottom",depth:a},t):t?(this._selectedWine=t,this._detailMode="cellar",this._showDetail=!0):(this._addPreselect={cabinet:i.id,row:null,col:null,zone:n||"bottom",depth:s?a:0},this._showAddDialog=!0):this._executeMoveTocellar(i.id,null,null,n||"bottom",s?a:0,s):this._executeMoveWine(i.id,null,null,n||"bottom",s?a:0,s)}}_firstFreeDepth(e,t,i){const n=new Set(this._wines.filter(n=>n.cabinet_id===e&&n.zone===t&&n.id!==i).map(e=>e.depth||0));let a=0;for(;n.has(a);)a++;return a}async _reorderZone(e,t,i){await this.hass.callWS({type:"wine_cellar/reorder_zone",cabinet_id:e,zone:t,wine_ids:i})}async _placeOnTopOfBin(e,t,i){t&&i.length&&await this._reorderZone(e,t,i)}_onZoneContainerClick(e){const{cabinet:t,zone:i,storageRow:n}=e.detail,a=this._wines.filter(e=>e.cabinet_id===t.id&&e.zone===i).length,s=this._firstFreeDepth(t.id,i),o=n.capacity||20,r=a<o&&s<o;return this._copiedWine?r?void this._pasteWine(t.id,null,null,s,i):void this._showToast(this._t("toast.zoneFull",{zone:this._zoneTitle(n)})):this._movingWine?r?void this._executeMoveWine(t.id,null,null,i):void this._showToast(this._t("toast.zoneFullMove",{zone:this._zoneTitle(n)})):this._movingBuyListItem?r?void this._executeMoveTocellar(t.id,null,null,i):void this._showToast(this._t("toast.zoneFullMove",{zone:this._zoneTitle(n)})):void this._openZonePanel(t,i,n)}_openZonePanel(e,t,i){this._zonePanelCabinet=e,this._zonePanelZone=t,this._zonePanelType=i.type||"bulk",this._zonePanelCapacity=i.capacity||20,this._zonePanelName=this._zoneTitle(i),this._zonePanelStorageRow=i,this._zonePanelWines=this._wines.filter(i=>i.cabinet_id===e.id&&i.zone===t).sort((e,t)=>(e.depth||0)-(t.depth||0)),this._zonePanelOpen=!0}_zoneTitle(e){return e.name||ze(this.hass?.language)[e.type||"bulk"]}_closeZonePanel(){this._zonePanelOpen=!1}_refreshZonePanel(){if(!this._zonePanelOpen||!this._zonePanelCabinet)return;const e=this._cabinets.find(e=>e.id===this._zonePanelCabinet.id);if(e){this._zonePanelCabinet=e;const t=parseInt(this._zonePanelZone.replace("storage-",""),10),i=(e.storage_rows||[]).find(e=>e.row===t);i&&(this._zonePanelType=i.type||"bulk",this._zonePanelCapacity=i.capacity||20,this._zonePanelName=this._zoneTitle(i),this._zonePanelStorageRow=i)}this._zonePanelWines=this._wines.filter(e=>e.cabinet_id===this._zonePanelCabinet.id&&e.zone===this._zonePanelZone).sort((e,t)=>(e.depth||0)-(t.depth||0))}async _updateStorageRow(e){if(!this._zonePanelCabinet||!this._zonePanelStorageRow)return;const t=(this._zonePanelCabinet.storage_rows||[]).map(t=>t.row===this._zonePanelStorageRow.row?{...t,...e}:t);try{await this.hass.callWS({type:"wine_cellar/update_cabinet",cabinet_id:this._zonePanelCabinet.id,updates:{storage_rows:t}}),await this._loadData()}catch(e){console.error("Failed to resize zone:",e),this._showToast(this._t("toast.zoneResizeFailed"))}}_addBulkSlot(){this._zonePanelStorageRow&&this._updateStorageRow({capacity:(this._zonePanelStorageRow.capacity||0)+1})}_addBoxSlot(){if(!this._zonePanelStorageRow)return;const e=[...this._zonePanelStorageRow.boxes||[this._zonePanelStorageRow.capacity||0],this._zonePanelNewBoxSize];this._updateStorageRow({boxes:e,capacity:e.reduce((e,t)=>e+t,0)})}async _deleteZoneSlot(e){if(!this._zonePanelCabinet||!this._zonePanelStorageRow)return;const t=this._zonePanelWines[e],i=t?this._t("toast.deleteSlotConfirmNamed",{n:e+1,name:t.name}):this._t("toast.deleteSlotConfirm",{n:e+1});if(window.confirm(i))try{t&&await this.hass.callWS({type:"wine_cellar/update_wine",wine_id:t.id,updates:{cabinet_id:"",row:null,col:null,zone:"",depth:0}});const i=this._zonePanelWines.filter((t,i)=>i!==e).map(e=>e.id);if(i.length&&await this.hass.callWS({type:"wine_cellar/reorder_zone",cabinet_id:this._zonePanelCabinet.id,zone:this._zonePanelZone,wine_ids:i}),"box"===this._zonePanelType){const t=[...this._zonePanelStorageRow.boxes||[this._zonePanelStorageRow.capacity||0]];let i=0;for(let n=0;n<t.length;n++){if(e<i+t[n]){t[n]-=1,t[n]<=0&&t.splice(n,1);break}i+=t[n]}await this._updateStorageRow({boxes:t,capacity:t.reduce((e,t)=>e+t,0)})}else if("shelf"===this._zonePanelType){const t=Be(this._zonePanelStorageRow.shelf_levels).find(t=>e>=t.start&&e<t.start+t.size);if(t){const e=(this._zonePanelStorageRow.shelf_levels||[]).map((e,i)=>i===t.level?{...e,[t.lane]:Math.max(0,e[t.lane]-1)}:e),i=e.reduce((e,t)=>e+t.front+t.back,0);await this._updateStorageRow({shelf_levels:e,capacity:i})}}else await this._updateStorageRow({capacity:Math.max(0,(this._zonePanelStorageRow.capacity||1)-1)});this._showToast(t?this._t("toast.slotDeletedUnassigned"):this._t("toast.slotDeleted"))}catch(e){console.error("Failed to delete slot:",e),this._showToast(this._t("toast.deleteSlotFailed"))}}_onZonePanelSlotClick(e,t){if(t)return this._selectedWine=t,this._detailMode="cellar",void(this._showDetail=!0);this._copiedWine?this._pasteWine(this._zonePanelCabinet.id,null,null,e,this._zonePanelZone):this._movingWine?this._executeMoveWine(this._zonePanelCabinet.id,null,null,this._zonePanelZone,e):(this._addPreselect={cabinet:this._zonePanelCabinet.id,row:null,col:null,zone:this._zonePanelZone,depth:e},this._showAddDialog=!0)}_onUnassignedDragStart(e,t){e.dataTransfer&&(e.dataTransfer.effectAllowed="move",e.dataTransfer.setData("text/plain",JSON.stringify({wineId:t.id,cabinetId:"",row:null,col:null,zone:""})))}_onZonePanelDragStart(e,t){this._zonePanelDragWineId=t.id,e.dataTransfer&&(e.dataTransfer.effectAllowed="move",e.dataTransfer.setData("text/plain",JSON.stringify({wineId:t.id,cabinetId:t.cabinet_id,row:t.row??null,col:t.col??null,zone:t.zone||""})))}_onZonePanelDragEnd(){this._zonePanelDragWineId=null,this._zonePanelDragOverKey=null}_onZonePanelDragOver(e,t){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),this._zonePanelDragOverKey=t}async _onZonePanelBulkReorder(e,t){e.preventDefault(),this._zonePanelDragOverKey=null;const i=this._zonePanelDragWineId;if(this._zonePanelDragWineId=null,!i||!this._zonePanelCabinet)return;const n=[...this._zonePanelWines],a=n.findIndex(e=>e.id===i);if(-1===a||a===t)return;const[s]=n.splice(a,1);n.splice(t,0,s);try{await this._reorderZone(this._zonePanelCabinet.id,this._zonePanelZone,n.map(e=>e.id)),this._showToast(this._t("toast.wineReordered")),await this._loadData()}catch(e){console.error("Failed to reorder wine:",e),this._showToast(this._t("toast.reorderFailed"))}}async _onZonePanelBoxReorder(e,t,i){e.preventDefault(),this._zonePanelDragOverKey=null;const n=this._zonePanelDragWineId;if(this._zonePanelDragWineId=null,!n||!this._zonePanelCabinet||n===i?.id)return;const a=this._zonePanelWines.find(e=>e.id===n);if(a)try{await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:a.id,cabinet_id:this._zonePanelCabinet.id,zone:this._zonePanelZone,depth:t}),i&&await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:i.id,cabinet_id:this._zonePanelCabinet.id,zone:this._zonePanelZone,depth:a.depth||0}),this._showToast(this._t("toast.wineReordered")),await this._loadData()}catch(e){console.error("Failed to reorder wine:",e),this._showToast(this._t("toast.reorderFailed"))}}async _sortZoneByDateAdded(e){if(this._confirmZoneSort=!1,!this._zonePanelCabinet)return;const t=[...this._zonePanelWines].sort((t,i)=>{const n=t.added_at||"",a=i.added_at||"";return n||a?n?a?"newest"===e?a.localeCompare(n):n.localeCompare(a):-1:1:(t.depth||0)-(i.depth||0)});this._zoneSorting=!0;try{await this._reorderZone(this._zonePanelCabinet.id,this._zonePanelZone,t.map(e=>e.id)),this._showToast("newest"===e?this._t("toast.newestFirstToast"):this._t("toast.oldestFirstToast")),await this._loadData()}catch(e){console.error("Failed to sort zone:",e),this._showToast(this._t("toast.sortFailed"))}this._zoneSorting=!1}_getZoneSlotLabel(e,t){return this._t("ui.card.slot",{n:t+1})}_locateWine(e){const t=He(e,this._cabinets,this.hass?.language);t.cabinet?(this._searchQuery="",this._searchFilter="all",this._drinkFilter="",this._foodFilter="",this._activeTab=t.cabinet.id,this._highlightWineId=e.id,null!==e.row&&null!==e.col?this._openRackPanel(t.cabinet):"shelf"===t.storageRow?.type?this._openShelfPanel(t.cabinet):t.zone&&"bottom"!==t.zone&&t.storageRow?this._openZonePanel(t.cabinet,t.zone,t.storageRow):this._showToast(this._t("toast.inLocation",{location:t.text})),this.updateComplete.then(async()=>{this.shadowRoot?.getElementById("highlight-slot")?.scrollIntoView({behavior:"smooth",block:"center"});const e=[...this.shadowRoot?.querySelectorAll("cabinet-grid")||[]];await Promise.all(e.map(e=>e.updateComplete));for(const t of e){const e=t.shadowRoot?.querySelector(".locate-highlight");if(e){e.scrollIntoView({block:"center"});break}}}),setTimeout(()=>{this._highlightWineId===e.id&&(this._highlightWineId=null)},4e3)):this._showToast(this._t("toast.wineUnassigned"))}_onRackClick(e){const t=e.detail.cabinet;(t.storage_rows||[]).some(e=>"shelf"===e.type)?this._openShelfPanel(t):this._openRackPanel(t)}_openRackPanel(e){this._rackPanelCabinet=e,this._rackPanelWines=this._wines.filter(t=>t.cabinet_id===e.id&&null!==t.row&&null!==t.col),this._rackPanelOpen=!0}_closeRackPanel(){this._rackPanelOpen=!1}_refreshRackPanel(){if(!this._rackPanelOpen||!this._rackPanelCabinet)return;const e=this._cabinets.find(e=>e.id===this._rackPanelCabinet.id);e&&(this._rackPanelCabinet=e),this._rackPanelWines=this._wines.filter(e=>e.cabinet_id===this._rackPanelCabinet.id&&null!==e.row&&null!==e.col)}_openShelfPanel(e){this._shelfPanelCabinet=e,this._shelfPanelWines=this._wines.filter(t=>t.cabinet_id===e.id&&(t.zone||"").startsWith("storage-")),this._shelfPanelOpen=!0}_closeShelfPanel(){this._shelfPanelOpen=!1}_refreshShelfPanel(){if(!this._shelfPanelOpen||!this._shelfPanelCabinet)return;const e=this._cabinets.find(e=>e.id===this._shelfPanelCabinet.id);e&&(this._shelfPanelCabinet=e),this._shelfPanelWines=this._wines.filter(e=>e.cabinet_id===this._shelfPanelCabinet.id&&(e.zone||"").startsWith("storage-"))}_getShelfPanelRows(){return(this._shelfPanelCabinet?.storage_rows||[]).filter(e=>"shelf"===e.type)}_onShelfPanelSlotClick(e,t,i){if(this._shelfPanelCabinet)return i?(this._selectedWine=i,this._detailMode="cellar",void(this._showDetail=!0)):void(this._copiedWine?this._pasteWine(this._shelfPanelCabinet.id,null,null,t,e,!0):this._movingWine?this._executeMoveWine(this._shelfPanelCabinet.id,null,null,e,t,!0):(this._addPreselect={cabinet:this._shelfPanelCabinet.id,row:null,col:null,zone:e,depth:t},this._showAddDialog=!0))}_onShelfPanelDragStart(e,t){this._shelfPanelDragWineId=t.id,e.dataTransfer&&(e.dataTransfer.effectAllowed="move",e.dataTransfer.setData("text/plain",JSON.stringify({wineId:t.id,cabinetId:t.cabinet_id,row:t.row??null,col:t.col??null,zone:t.zone||"",depth:t.depth??null})))}_onShelfPanelDragEnd(){this._shelfPanelDragWineId=null,this._shelfPanelDragOverKey=null}_onShelfPanelDragOver(e,t){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),this._shelfPanelDragOverKey=t}async _onShelfPanelDrop(e,t,i,n){e.preventDefault(),this._shelfPanelDragOverKey=null;const a=this._shelfPanelDragWineId;if(this._shelfPanelDragWineId=null,!a||!this._shelfPanelCabinet||a===n?.id)return;const s=this._wines.find(e=>e.id===a);if(s&&!(s.zone===t&&(s.depth??null)===i||this._sizeBlocked(s,this._shelfPanelCabinet.id,t)||this._sizeBlocked(n,this._shelfPanelCabinet.id,s.zone)))try{n&&await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:n.id,cabinet_id:this._shelfPanelCabinet.id,zone:s.zone||"",depth:s.depth||0}),await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:s.id,cabinet_id:this._shelfPanelCabinet.id,zone:t,depth:i}),this._showToast(this._t("toast.wineReordered")),await this._loadData()}catch(e){console.error("Failed to reorder wine:",e),this._showToast(this._t("toast.reorderFailed"))}}_getRackSlots(){return this._rackPanelCabinet?Oe(this._rackPanelCabinet):[]}_addRackSlot(){if(!this._rackPanelCabinet)return;const e=this._rackPanelCabinet,{rows:t,cols:i}=e;if(Ie(e)){const n=Array.from({length:t},(t,i)=>Ve(e,i));return void(n[t-1]<i?(n[t-1]+=1,this._resizeRack({row_cols:n})):this._resizeRack({rows:t+1,row_cols:[...n,1]}))}t<=i?this._resizeRack({cols:i+1}):this._resizeRack({rows:t+1})}async _resizeRack(e){if(this._rackPanelCabinet)try{await this.hass.callWS({type:"wine_cellar/update_cabinet",cabinet_id:this._rackPanelCabinet.id,updates:e}),await this._loadData()}catch(e){console.error("Failed to resize rack:",e),this._showToast(this._t("toast.rackResizeFailed"))}}_isLastRackSlot(e,t){const i=this._getRackSlots();if(0===i.length)return!1;const n=i[i.length-1];return n.row===e&&n.col===t}async _deleteRackSlot(e,t){if(!this._rackPanelCabinet)return;const{rows:i,cols:n}=this._rackPanelCabinet;if(i<=1&&n<=1)return void this._showToast(this._t("toast.rackTooSmall"));const a=this._rackPanelWines.find(i=>i.row===e&&i.col===t),s=a?this._t("toast.deleteThisSlotConfirmNamed",{name:a.name}):this._t("toast.deleteThisSlotConfirm");if(window.confirm(s))try{if(a&&await this.hass.callWS({type:"wine_cellar/update_wine",wine_id:a.id,updates:{cabinet_id:"",row:null,col:null,zone:"",depth:0}}),Ie(this._rackPanelCabinet)){const e=this._rackPanelCabinet,t=Array.from({length:i},(t,i)=>Ve(e,i));t[i-1]>1?(t[i-1]-=1,await this._resizeRack({row_cols:t})):await this._resizeRack({rows:i-1,row_cols:t.slice(0,-1)})}else n>=i&&n>1?await this._resizeRack({cols:n-1}):await this._resizeRack({rows:i-1});this._showToast(a?this._t("toast.slotDeletedUnassigned"):this._t("toast.slotDeleted"))}catch(e){console.error("Failed to delete slot:",e),this._showToast(this._t("toast.deleteSlotFailed"))}}_onRackPanelSlotClick(e,t,i){const n=this._rackPanelCabinet;if(!n)return;const a=n.depth||1;if(a>=2){const i=this._rackPanelWines.filter(i=>i.row===e&&i.col===t);return this._closeRackPanel(),void this._openDepthPanel(n,e,t,i,a)}if(i)return this._selectedWine=i,this._detailMode="cellar",void(this._showDetail=!0);this._copiedWine?this._pasteWine(n.id,e,t,0):this._movingWine?this._executeMoveWine(n.id,e,t,"",0):this._movingBuyListItem?this._executeMoveTocellar(n.id,e,t,"",0):(this._addPreselect={cabinet:n.id,row:e,col:t,zone:"",depth:0},this._showAddDialog=!0)}_onRackPanelDragStart(e,t){this._rackPanelDragWineId=t.id,e.dataTransfer&&(e.dataTransfer.effectAllowed="move",e.dataTransfer.setData("text/plain",JSON.stringify({wineId:t.id,cabinetId:t.cabinet_id,row:t.row??null,col:t.col??null,zone:t.zone||""})))}_onRackPanelDragEnd(){this._rackPanelDragWineId=null,this._rackPanelDragOverKey=null}_onRackPanelDragOver(e,t){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),this._rackPanelDragOverKey=t}async _onRackPanelReorder(e,t,i,n){e.preventDefault(),this._rackPanelDragOverKey=null;const a=this._rackPanelDragWineId;if(this._rackPanelDragWineId=null,!a||!this._rackPanelCabinet||a===n?.id)return;const s=this._rackPanelWines.find(e=>e.id===a);if(s&&(s.row!==t||s.col!==i))try{await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:s.id,cabinet_id:this._rackPanelCabinet.id,row:t,col:i,zone:""}),n&&await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:n.id,cabinet_id:this._rackPanelCabinet.id,row:s.row,col:s.col,zone:""}),this._showToast(this._t("toast.wineReordered")),await this._loadData()}catch(e){console.error("Failed to reorder wine:",e),this._showToast(this._t("toast.reorderFailed"))}}_pickUpWine(e){this._zonePanelOpen=!1,this._rackPanelOpen=!1,this._shelfPanelOpen=!1,this._depthPanelOpen=!1,this._activeTab="all",this._movingWine=e,this._showToast(this._t("toast.tapToMove",{name:e.name}))}_onUnassignedTouchStart(e){this._cancelUnassignedPress(),this._unassignedPressed=!1,this._unassignedTouching=!0,this._unassignedPressTimer=window.setTimeout(async()=>{this._unassignedPressTimer=null,this._unassignedPressed=!0,this._pickUpWine(e),await this.updateComplete,this.shadowRoot?.querySelector("cabinet-grid")?.scrollIntoView({behavior:"smooth",block:"start"})},500)}_cancelUnassignedPress(){null!==this._unassignedPressTimer&&(clearTimeout(this._unassignedPressTimer),this._unassignedPressTimer=null)}_onUnassignedTouchEnd(e){this._cancelUnassignedPress(),this._unassignedTouching=!1,this._unassignedPressed&&e.cancelable&&e.preventDefault(),this._unassignedPressed=!1}_unassignedPlaces(e){const t=this.hass?.language,i=this._placesCache;if(i&&i.wines===this._wines&&i.cabinets===this._cabinets&&i.sizes===this._bottleSizes&&i.language===t)return i.places;const n=new Map,a=[...this._wines];for(const i of e.slice(0,10)){const e=li(i,a,this._cabinets,1,t,this._bottleSizes);e&&(n.set(i.id,e),a.push(di(i,e.placement)))}return this._placesCache={wines:this._wines,cabinets:this._cabinets,sizes:this._bottleSizes,language:t,places:n},n}async _acceptPlace(e,t){if(this._placingWineId)return;this._placingWineId=e.id;const i=t.placement,n=bt(this._cabinets.find(e=>e.id===i.cabinet_id),i.zone||"")?.type;try{await this._executeMoveWine(i.cabinet_id||"",i.row??null,i.col??null,i.zone||"",i.depth||0,"shelf"===n||"stepped"===n,e)}finally{this._placingWineId=""}}_renderPlanButton(){return this._hasGemini&&this._cabinets.length?O`
      <button class="btn btn-outline" style="margin:4px 0 8px" @click=${()=>this._showPlacementPlan=!0}>
        ✨ ${this._t("ui.plan.button")}
      </button>
    `:U}_renderUnassignedRow(e,t,i){const n=Le[e.type]||Le.red;return O`
      <div
        class="wine-list-item unassigned-row"
        draggable="true"
        @dragstart=${t=>{this._unassignedTouching?t.preventDefault():this._onUnassignedDragStart(t,e)}}
        @touchstart=${()=>this._onUnassignedTouchStart(e)}
        @touchmove=${this._cancelUnassignedPress}
        @touchend=${this._onUnassignedTouchEnd}
        @touchcancel=${this._onUnassignedTouchEnd}
        @contextmenu=${e=>{this._unassignedTouching&&e.preventDefault()}}
        @click=${()=>{this._movingBuyListItem||(this._selectedWine=e,this._detailMode="cellar",this._showDetail=!0)}}
      >
        ${e.image_url?O`<img class="wine-list-thumb" src="${e.image_url}" alt="" />`:O`<div class="wine-list-dot" style="background: ${n}"></div>`}
        <div class="wine-list-info">
          <div class="wine-list-name">${e.name}</div>
          <div class="wine-list-meta">
            ${e.winery}${e.vintage?` · ${e.vintage}`:""}${this._sizeTag(e)}
            ${e.rating?` · ★${e.rating}`:""}
            ${i&&e.disposition?O` · <span style="color: ${"D"===e.disposition?"#2e7d32":"H"===e.disposition?"#1565c0":"P"===e.disposition?"#c62828":"inherit"}">${"D"===e.disposition?this._t("ui.disposition.drink"):"H"===e.disposition?this._t("ui.disposition.hold"):"P"===e.disposition?this._t("ui.disposition.pastPeak"):""}</span>`:U}
          </div>
        </div>
        <div class="wine-list-location" style="color:#e65100">${this._t("wineLocation.unassigned")}</div>
        ${t?O`
              <div class="unassigned-place">
                <button
                  class="btn btn-outline"
                  ?disabled=${!!this._placingWineId}
                  @touchstart=${e=>e.stopPropagation()}
                  @click=${i=>{i.stopPropagation(),this._acceptPlace(e,t)}}
                >
                  ${this._t("ui.addWine.quickPutIn",{label:t.label})}
                </button>
                <span>${t.insteadOf?this._t("ui.addWine.quickInstead",{label:t.insteadOf}):t.reason}</span>
              </div>
            `:U}
      </div>
    `}async _executeMoveWine(e,t,i,n,a=0,s=!1,o=this._movingWine){if(o&&!this._sizeBlocked(o,e,n))try{await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:o.id,cabinet_id:e,zone:n,depth:a,...null!==t?{row:t}:{},...null!==i?{col:i}:{}}),n&&!s&&await this._placeOnTopOfBin(e,n,[o.id]),this._showToast(this._t("toast.wineMoved",{name:o.name})),this._movingWine?.id===o.id&&(this._movingWine=null),await this._loadData()}catch(e){console.error("Failed to move wine:",e),this._showToast(this._t("toast.moveFailed"))}}async _onWineDrop(e){const t=e.detail;if(t.explicitDepth)return void await this._onExactSlotDrop(t);if(t.targetWineId&&t.targetWineId!==t.wineId&&t.sourceCabinetId===t.targetCabinetId&&t.sourceZone&&t.sourceZone===t.targetZone){try{const e=this._wines.filter(e=>e.cabinet_id===t.targetCabinetId&&e.zone===t.targetZone).sort((e,t)=>(e.depth||0)-(t.depth||0)),i=e.findIndex(e=>e.id===t.wineId);if(-1===i)return;const[n]=e.splice(i,1),a=e.findIndex(e=>e.id===t.targetWineId);if(-1===a)return;e.splice(t.insertBefore?a:a+1,0,n),await this.hass.callWS({type:"wine_cellar/reorder_zone",cabinet_id:t.targetCabinetId,zone:t.targetZone,wine_ids:e.map(e=>e.id)}),this._showToast(this._t("toast.wineReordered")),await this._loadData()}catch(e){console.error("Failed to reorder wine:",e),this._showToast(this._t("toast.reorderFailed"))}return}if(!t.targetZone&&t.sourceCabinetId===t.targetCabinetId&&t.sourceRow===t.targetRow&&t.sourceCol===t.targetCol&&t.sourceZone===t.targetZone)return;let i=null;try{let e,n;if(null===t.targetRow||null===t.targetCol||t.targetZone||(e=this._wines.find(e=>e.cabinet_id===t.targetCabinetId&&e.row===t.targetRow&&e.col===t.targetCol)),this._sizeBlocked(this._wines.find(e=>e.id===t.wineId),t.targetCabinetId,t.targetZone))return;if(this._sizeBlocked(e,t.sourceCabinetId,t.sourceZone))return;if(e&&(await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:e.id,cabinet_id:t.sourceCabinetId,zone:t.sourceZone||"",...null!==t.sourceRow&&void 0!==t.sourceRow?{row:t.sourceRow}:{},...null!==t.sourceCol&&void 0!==t.sourceCol?{col:t.sourceCol}:{}}),i=()=>this.hass.callWS({type:"wine_cellar/move_wine",wine_id:e.id,cabinet_id:t.targetCabinetId,zone:t.targetZone||"",...null!==t.targetRow&&void 0!==t.targetRow?{row:t.targetRow}:{},...null!==t.targetCol&&void 0!==t.targetCol?{col:t.targetCol}:{}})),t.targetZone){const e=this._wines.filter(e=>e.cabinet_id===t.targetCabinetId&&e.zone===t.targetZone&&e.id!==t.wineId),i=this._cabinets.find(e=>e.id===t.targetCabinetId),a=parseInt(t.targetZone.replace("storage-",""),10),s=i?.storage_rows?.find(e=>e.row===a),o=s?.capacity||20;if(n=this._firstFreeDepth(t.targetCabinetId,t.targetZone,t.wineId),s&&(e.length>=o||n>=o))return void this._showToast(this._t("toast.zoneFullMove",{zone:this._zoneTitle(s)}))}await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:t.wineId,cabinet_id:t.targetCabinetId,zone:t.targetZone||"",...null!==t.targetRow&&void 0!==t.targetRow?{row:t.targetRow}:{},...null!==t.targetCol&&void 0!==t.targetCol?{col:t.targetCol}:{},...void 0!==n?{depth:n}:{}}),t.targetZone&&!e&&await this._placeOnTopOfBin(t.targetCabinetId,t.targetZone,[t.wineId]);const a=t.sourceCabinetId===t.targetCabinetId;this._showToast(a?this._t("toast.wineReordered"):e?this._t("toast.wineSwapped"):this._t("toast.wineMovedShort")),await this._loadData()}catch(e){if(console.error("Failed to move wine:",e),i)try{await i()}catch(e){return console.error("Failed to undo half-completed swap:",e),this._showToast(this._t("toast.moveUndoFailed")),void await this._loadData()}this._showToast(this._t("toast.moveFailed")),await this._loadData()}}async _onExactSlotDrop(e){if(e.sourceCabinetId===e.targetCabinetId&&e.sourceZone===e.targetZone&&e.sourceRow===e.targetRow&&e.sourceCol===e.targetCol&&(e.sourceDepth??null)===e.targetDepth)return;let t=null;try{const i=e.targetWineId?this._wines.find(t=>t.id===e.targetWineId):void 0;if(this._sizeBlocked(this._wines.find(t=>t.id===e.wineId),e.targetCabinetId,e.targetZone))return;if(this._sizeBlocked(i,e.sourceCabinetId,e.sourceZone))return;i&&(await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:i.id,cabinet_id:e.sourceCabinetId,zone:e.sourceZone||"",...null!==e.sourceRow&&void 0!==e.sourceRow?{row:e.sourceRow}:{},...null!==e.sourceCol&&void 0!==e.sourceCol?{col:e.sourceCol}:{},...null!==e.sourceDepth&&void 0!==e.sourceDepth?{depth:e.sourceDepth}:{}}),t=()=>this.hass.callWS({type:"wine_cellar/move_wine",wine_id:i.id,cabinet_id:e.targetCabinetId,zone:e.targetZone||"",depth:e.targetDepth})),await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:e.wineId,cabinet_id:e.targetCabinetId,zone:e.targetZone||"",depth:e.targetDepth});const n=e.sourceCabinetId===e.targetCabinetId;this._showToast(n?this._t("toast.wineReordered"):i?this._t("toast.wineSwapped"):this._t("toast.wineMovedShort")),await this._loadData()}catch(e){if(console.error("Failed to move wine:",e),t)try{await t()}catch(e){return console.error("Failed to undo half-completed swap:",e),this._showToast(this._t("toast.moveUndoFailed")),void await this._loadData()}this._showToast(this._t("toast.moveFailed")),await this._loadData()}}async _executeSwapWine(e,t){const i=this._movingWine;if(!i||i.id===t.id)return;if(this._sizeBlocked(i,e.cabinetId,e.zone))return;if(this._sizeBlocked(t,i.cabinet_id,i.zone))return;const n={cabinet_id:e.cabinetId,zone:e.zone||""};null!=e.row&&(n.row=e.row),null!=e.col&&(n.col=e.col),null!=e.depth&&(n.depth=e.depth);const a={cabinet_id:i.cabinet_id,zone:i.zone||""};null!==i.row&&(a.row=i.row),null!==i.col&&(a.col=i.col),(i.zone||null!==i.row)&&(a.depth=i.depth??0);let s=null;try{await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:t.id,...a}),s=()=>this.hass.callWS({type:"wine_cellar/move_wine",wine_id:t.id,...n}),await this.hass.callWS({type:"wine_cellar/move_wine",wine_id:i.id,...n}),this._showToast(this._t("toast.wineSwapped")),this._movingWine=null,await this._loadData()}catch(e){if(console.error("Failed to swap wine:",e),s)try{await s()}catch(e){return console.error("Failed to undo half-completed swap:",e),this._showToast(this._t("toast.moveUndoFailed")),void await this._loadData()}this._showToast(this._t("toast.moveFailed")),await this._loadData()}}_copyWine(e){this._copiedWine=e,this._showToast(this._t("toast.wineCopied",{name:e.name})),this._showDetail=!1,this._zonePanelOpen=!1,this._rackPanelOpen=!1,this._shelfPanelOpen=!1,this._depthPanelOpen=!1,this._activeTab="all"}async _pasteWine(e,t,i,n=0,a="",s=!1){if(this._copiedWine&&!this._sizeBlocked({bottle_size:this._copiedWine.bottle_size},e,a))try{const o=await this.hass.callWS({type:"wine_cellar/add_wine",wine:{barcode:this._copiedWine.barcode,name:this._copiedWine.name,winery:this._copiedWine.winery,region:this._copiedWine.region,country:this._copiedWine.country,vintage:this._copiedWine.vintage,type:this._copiedWine.type,grape_variety:this._copiedWine.grape_variety,rating:this._copiedWine.rating,image_url:this._copiedWine.image_url,back_image_url:this._copiedWine.back_image_url,price:this._copiedWine.price,retail_price:this._copiedWine.retail_price,retail_price_currency:this._copiedWine.retail_price_currency,purchase_date:this._copiedWine.purchase_date,drink_by:this._copiedWine.drink_by,notes:this._copiedWine.notes,description:this._copiedWine.description,food_pairings:this._copiedWine.food_pairings,alcohol:this._copiedWine.alcohol,bottle_size:this._copiedWine.bottle_size,ratings_count:this._copiedWine.ratings_count,cabinet_id:e,row:t,col:i,depth:n,zone:a,user_rating:this._copiedWine.user_rating,tasting_notes:this._copiedWine.tasting_notes,disposition:this._copiedWine.disposition,drink_window:this._copiedWine.drink_window,ai_ratings:this._copiedWine.ai_ratings,vivino_updated_at:this._copiedWine.vivino_updated_at,vivino_checked_at:this._copiedWine.vivino_checked_at,ai_updated_at:this._copiedWine.ai_updated_at,ai_checked_at:this._copiedWine.ai_checked_at,vivino_id:this._copiedWine.vivino_id,vivino_sync_id:this._copiedWine.vivino_sync_id,vivino_linked:this._copiedWine.vivino_linked,source:this._copiedWine.source}}),r=o?.wine?.id;a&&r&&!s&&await this._placeOnTopOfBin(e,a,[r]),this._showToast(this._t("toast.winePasted")),await this._loadData()}catch{this._showToast(this._t("toast.pasteFailed"))}}_batchAnalyzeWines(){this._showBatchAiConfirm=!0}async _runBatchAnalyzeWines(){this._showBatchAiConfirm=!1,this._analyzing=!0,this._showToast(this._t("toast.aiBatchRunning"));try{const e=await this.hass.callWS({type:"wine_cellar/batch_analyze_wines"});if(e.error)this._showToast(this._t("toast.aiBatchFailedError",{error:e.error}));else{const t=[this._t("toast.aiBatchComplete",{updated:e.updated,total:e.total})];e.errors>0&&t.push(this._t("toast.errorsCount",{n:e.errors})),this._showToast(t.join(" ")),await this._loadData()}}catch(e){this._showToast(this._t("toast.aiBatchFailed"))}this._analyzing=!1}get _arrangementFindings(){if(this._findingsCache&&this._findingsCache.wines===this._wines&&this._findingsCache.cabinets===this._cabinets&&this._findingsCache.dismissed===this._dismissedArrangements&&this._findingsCache.sizes===this._bottleSizes)return this._findingsCache.findings;const e=yi(this._wines,this._cabinets,this._dismissedArrangements,this.hass?.language,this._bottleSizes);return this._findingsCache={wines:this._wines,cabinets:this._cabinets,dismissed:this._dismissedArrangements,sizes:this._bottleSizes,findings:e},e}async _dismissArrangement(e){if(this._dismissedArrangements.includes(e))return;const t=this._dismissedArrangements,i=[...t,e];this._dismissedArrangements=i;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{dismissed_arrangements:i}})}catch(e){this._dismissedArrangements=t,this._showToast(this._t("toast.dismissSuggestionFailed"))}}async _setMetadataLanguage(e){if(e===this._metadataLanguageSetting)return;const t=this._metadataLanguageSetting;this._metadataLanguageSetting=e,this._metadataLanguage=e||this._haLanguage;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{metadata_language:e}})}catch(e){this._metadataLanguageSetting=t,this._metadataLanguage=t||this._haLanguage,this._showToast(this._t("toast.changeLanguageFailed"))}}async _setMetadataCurrency(e){if(e===this._metadataCurrencySetting)return;const t=this._metadataCurrencySetting;this._metadataCurrencySetting=e,this._metadataCurrency=e||this._haCurrency;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{metadata_currency:e}})}catch(e){this._metadataCurrencySetting=t,this._metadataCurrency=t||this._haCurrency,this._showToast(this._t("toast.changeCurrencyFailed"))}}async _setAiFallbackAlways(e){if(e===this._aiFallbackAlways)return;const t=this._aiFallbackAlways;this._aiFallbackAlways=e;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{ai_fallback_always:e}})}catch(e){this._aiFallbackAlways=t,this._showToast(this._t("toast.changeAiFallbackFailed"))}}async _setVivinoKeepPhoto(e){if(e===this._vivinoKeepPhoto)return;const t=this._vivinoKeepPhoto;this._vivinoKeepPhoto=e;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{vivino_keep_photo:e}})}catch(e){this._vivinoKeepPhoto=t,this._showToast(this._t("toast.changeAiFallbackFailed"))}}async _setEnableWhisky(e){if(e===this._enableWhisky)return;const t=this._enableWhisky;this._enableWhisky=e;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{enable_whisky:e}})}catch(e){this._enableWhisky=t,this._showToast(this._t("toast.changeEnableWhiskyFailed"))}}async _setEnableCider(e){if(e===this._enableCider)return;const t=this._enableCider;this._enableCider=e;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{enable_cider:e}})}catch(e){this._enableCider=t,this._showToast(this._t("toast.changeEnableCiderFailed"))}}async _setBottleSizes(e){const t=this._bottleSizes;this._bottleSizes=Rt({bottle_sizes_enabled:e.bottle_sizes_enabled??t.enabled,volume_unit:e.volume_unit??t.unitSetting,bottle_sizes:e.bottle_sizes?e.bottle_sizes.map(e=>({...e,builtin:t.sizes.find(t=>t.id===e.id)?.builtin??!1})).sort((e,t)=>e.ml-t.ml):t.sizes},this.hass);try{const i=await this.hass.callWS({type:"wine_cellar/update_settings",updates:e});if(i?.error){this._bottleSizes=t;const i=e.bottle_sizes?.length??t.sizes.length;this._showToast(this._t(i<t.sizes.length?"ui.bottleSizes.inUse":"ui.bottleSizes.changeFailed"))}}catch(e){this._bottleSizes=t,this._showToast(this._t("ui.bottleSizes.changeFailed"))}}_sizeTag(e){const t=Ot(this._bottleSizes,e,this.hass?.language);return t?` · ${t}`:""}_sizeBlocked(e,t,i){const n=this._cabinets.find(e=>e.id===t);if(!e||function(e,t,i,n){return!(!t||n.cabinet_id!==t.id||(n.zone||"")!==(i||""))||qt(e,t,i,n)}(this._bottleSizes,n,i,e))return!1;const a=this.hass?.language;return this._showToast(this._t("ui.bottleSizes.refused",{size:Mt(jt(this._bottleSizes,e.bottle_size),a),accepted:Gt(this._bottleSizes,n,i,a)})),!0}async _setShowVivinoAwards(e){if(e===this._showVivinoAwards)return;const t=this._showVivinoAwards;this._showVivinoAwards=e;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{show_vivino_awards:e}})}catch(e){this._showVivinoAwards=t,this._showToast(this._t("toast.changeShowVivinoAwardsFailed"))}}async _setDefaultWineType(e){if(e===this._defaultWineType)return;const t=this._defaultWineType;this._defaultWineType=e;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{default_wine_type:e}})}catch(e){this._defaultWineType=t,this._showToast(this._t("toast.changeDefaultWineTypeFailed"))}}async _setShowVintage(e){if(e===this._showVintage)return;const t=this._showVintage;this._showVintage=e;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{show_vintage:e}})}catch(e){this._showVintage=t,this._showToast(this._t("toast.changeShowVintageFailed"))}}async _setQuickAdd(e){if(e===this._quickAdd)return;const t=this._quickAdd;this._quickAdd=e;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{quick_add:e}})}catch(e){this._quickAdd=t,this._showToast(this._t("toast.changeQuickAddFailed"))}}async _setDispositionDisplay(e){if(e===this._dispositionDisplay)return;const t=this._dispositionDisplay;this._dispositionDisplay=e;try{await this.hass.callWS({type:"wine_cellar/update_settings",updates:{disposition_display:e}})}catch(e){this._dispositionDisplay=t,this._showToast(this._t("toast.changeDispositionDisplayFailed"))}}async _setCardBackground(e){try{let t=null;if(e&&(t=await Ue(e.split(",",2)[1]||"",1920,.82),!t))throw new Error("unreadable image");const i=await this.hass.callWS({type:"wine_cellar/set_card_background",...t?{image:t}:{}});this._cardBackground=i?.card_background||null}catch(e){this._showToast(this._t("toast.changeCardBackgroundFailed"))}}_batchRefreshVivino(){this._batchAiFallback=this._aiFallbackAlways,this._showBatchVivinoConfirm=!0}async _runBatchVivino(e){this._showBatchVivinoConfirm=!1,this._batchVivino=!0,this._showToast(this._t("toast.vivinoRefreshing"));try{const t=await this.hass.callWS({type:"wine_cellar/batch_refresh_vivino",photo_mode:e,ai_fallback:this._batchAiFallback?"use":"skip"});if(t.error)this._showToast(this._t("toast.vivinoBatchFailedError",{error:t.error}));else{const e=[this._t("toast.vivinoBatchComplete",{updated:t.updated,total:t.total})];t.photos_updated&&e.push(this._t("toast.vivinoPhotosUpdated",{n:t.photos_updated})),t.photos_kept&&e.push(this._t("toast.vivinoPhotosKept",{n:t.photos_kept})),t.ai_fallback_used&&e.push(this._t("toast.vivinoAiFallbackUsed",{n:t.ai_fallback_used}));const i=(t.mismatched||0)-(t.ai_fallback_used||0);i>0&&e.push(this._t("toast.vivinoNoMatch",{n:i})),t.errors>0&&e.push(this._t("toast.errorsCount",{n:t.errors})),this._showToast(e.join(", ")),await this._loadData()}}catch(e){this._showToast(this._t("toast.vivinoBatchRefreshFailed"))}this._batchVivino=!1}get _vivinoSyncMode(){return"sync"===this._vivinoMode}_removalCandidates(e){return this._wines.filter(t=>String(t.vivino_sync_id||t.vivino_id||"")===e&&String(t.source||"").startsWith("vivino"))}get _removalHighlightIds(){const e=this._removalFocusVid||this._conflictFocusVid;return e?this._removalCandidates(e).map(e=>e.id):[]}_conflictLabel(e){const t=this._removalCandidates(e)[0];return t?`${t.winery?`${t.winery} — `:""}${t.name}${t.vintage?` (${t.vintage})`:""}`:this._t("ui.card.vivinoWineFallback",{vid:e})}async _confirmConflictResolution(){const e=this._conflictConfirmVid;if(!e||this._conflictResolving)return;this._conflictConfirmVid=null,this._conflictResolving=e;const t=this._removalCandidates(e).length;try{const i=await this.hass.callWS({type:"wine_cellar/resolve_vivino_conflict",vivino_id:e});if(i.error)return void this._showToast(i.error);this._vivinoConflicts=i.conflicts||[],this._conflictFocusVid=null,this._showToast(1===t?this._t("toast.vivinoConflictUpdatedOne",{n:t}):this._t("toast.vivinoConflictUpdatedMany",{n:t})),await this._loadData()}catch{this._showToast(this._t("toast.vivinoConflictUpdateFailed"))}finally{this._conflictResolving=null}}_bottlePosition(e){if(!e.cabinet_id)return this._t("wineLocation.unassigned");const t=this._cabinets.find(t=>t.id===e.cabinet_id),i=[t?.name||this._t("ui.inventory.cabinet")];return e.zone?i.push(this._t("ui.card.bottlePositionZone",{zone:e.zone})):null!=e.row&&null!=e.col&&i.push(this._t("ui.card.bottlePositionRowSlot",{row:Number(e.row)+1,col:Number(e.col)+1})),i.join(", ")}async _confirmRemovalChoice(){const e=this._removalConfirmWine;if(e){this._removalConfirmWine=null;try{const t=await this.hass.callWS({type:"wine_cellar/resolve_vivino_removal",wine_id:e.id});if(t.error)return void this._showToast(t.error);this._pendingRemovals=t.pending_removals||{},this._removalFocusVid&&!this._pendingRemovals[this._removalFocusVid]&&(this._removalFocusVid=null);const i=Object.values(this._pendingRemovals).reduce((e,t)=>e+(t.count||0),0);this._showToast(i>0?this._t("toast.bottleRemovedMoreToChoose",{n:i}):this._t("toast.bottleRemovedAllResolved")),await this._loadData()}catch{this._showToast(this._t("toast.removeBottleFailed"))}}}async _syncVivino(){this._vivinoSyncing=!0,this._showToast(this._vivinoSyncMode?this._t("toast.vivinoSyncing"):this._t("toast.vivinoImporting"));try{const e=await this.hass.callWS({type:"wine_cellar/sync_vivino"});if(e.error)this._showToast(this._vivinoSyncMode?this._t("toast.vivinoSyncFailedError",{error:e.error}):this._t("toast.vivinoImportFailedError",{error:e.error}));else{const t=(e.cellar_imported||0)+(e.my_wines_imported||0),i=[this._vivinoSyncMode?1===t?this._t("toast.vivinoSyncCompleteOne",{n:t}):this._t("toast.vivinoSyncCompleteMany",{n:t}):1===t?this._t("toast.vivinoImportCompleteOne",{n:t}):this._t("toast.vivinoImportCompleteMany",{n:t})];e.cellar_removed>0&&i.push(1===e.cellar_removed?this._t("toast.vivinoRemovedCountOne",{n:e.cellar_removed}):this._t("toast.vivinoRemovedCountMany",{n:e.cellar_removed})),e.wishlist_imported>0&&i.push(this._t("toast.vivinoWishlistAdded",{n:e.wishlist_imported})),e.cellar_pushed>0&&i.push(this._t("toast.vivinoPushedCount",{n:e.cellar_pushed})),e.cellar_removal_choices>0&&i.push(1===e.cellar_removal_choices?this._t("toast.vivinoRemovalChoicesOne",{n:e.cellar_removal_choices}):this._t("toast.vivinoRemovalChoicesMany",{n:e.cellar_removal_choices})),e.cellar_conflicts>0&&i.push(1===e.cellar_conflicts?this._t("toast.vivinoConflictsOne",{n:e.cellar_conflicts}):this._t("toast.vivinoConflictsMany",{n:e.cellar_conflicts})),e.errors?.length&&i.push(this._t("toast.errorsCount",{n:e.errors.length})),this._showToast(i.join(" ")),await this._loadData()}}catch(e){this._showToast(this._vivinoSyncMode?this._t("toast.vivinoSyncFailed"):this._t("toast.vivinoImportFailed"))}this._vivinoSyncing=!1}_showBuyListDetail(e){this._selectedWine=e,this._detailMode="buylist",this._showDetail=!0}async _removeBuyListItem(e){try{await this.hass.callWS({type:"wine_cellar/remove_from_buy_list",item_id:e}),this._showToast(this._t("toast.removedFromBuyList")),await this._loadData()}catch(e){console.error("Failed to remove from buy list",e),this._showToast(this._t("toast.removeFromBuyListFailed"))}}_startMoveBuyListItem(e){this._movingBuyListItem=e,this._activeTab="all",this._showToast(this._t("toast.tapToPlace",{name:e.name}))}async _executeMoveTocellar(e,t,i,n,a=0,s=!1){if(this._movingBuyListItem&&!this._sizeBlocked({bottle_size:this._movingBuyListItem.bottle_size},e,n))try{const o=await this.hass.callWS({type:"wine_cellar/move_to_cellar",item_id:this._movingBuyListItem.id,cabinet_id:e,row:t,col:i,zone:n,depth:a}),r=o?.wine?.id;n&&r&&!s&&await this._placeOnTopOfBin(e,n,[r]),this._showToast(this._t("toast.movedToCellar",{name:this._movingBuyListItem.name})),this._movingBuyListItem=null,await this._loadData()}catch(e){console.error("Failed to move to cellar:",e),this._showToast(this._t("toast.moveToCellarFailed"))}}async _onRemoveWine(e){try{const{wine_id:t,reason:i,name:n,personal_rating:a,drink_notes:s,buy_again:o,archive:r}=e.detail,l={type:"wine_cellar/remove_wine",wine_id:t,reason:i||"other"};void 0!==o&&Object.assign(l,{personal_rating:a,drink_notes:s,buy_again:o}),!1===r&&(l.archive=!1),await this.hass.callWS(l),await this._loadData(),"drank"===i&&n&&this._showToast(this._t("toast.wineDrunk",{name:n})),!1===r&&n&&this._showToast(this._t("toast.wineDeleted",{name:n}))}catch(e){console.error("Failed to remove wine",e),this._showToast(this._t("toast.removeWineFailed"))}}async _onWineAdded(){await this._loadData()}_onSearch(e){this._searchQuery=e.detail.query,this._searchFilter=e.detail.filter,this._drinkFilter=e.detail.drinkFilter||"",this._foodFilter=e.detail.foodFilter||""}_getCabinetWines(e){return this._wines.filter(t=>t.cabinet_id===e)}_getUnassignedWines(){const e=new Set(this._cabinets.map(e=>e.id));return this._wines.filter(t=>!t.cabinet_id||!e.has(t.cabinet_id))}render(){if(this._loading)return O`
        <ha-card>
          <div class="loading">${this._t("ui.card.loading")}</div>
        </ha-card>
      `;const e=this._config?.title||"Cork Dork",t=this._getFilteredWines(),i=!!(this._searchQuery||"all"!==this._searchFilter||this._drinkFilter||this._foodFilter),n=this._getUnassignedWines();this._dimMatches=this._rackMatches(t);const a=!this._searchQuery&&"buy-list"!==this._activeTab&&"unassigned"!==this._activeTab&&("all"===this._activeTab||this._cabinets.some(e=>e.id===this._activeTab)),s=function(e){const t=new Set;for(let i=0;i+1<e.length;i++){const[n,a]=[e[i],e[i+1]];La(n)&&La(a)&&"new_line"!==a.layout&&(t.add(n.id).add(a.id),i++)}return t}(this._cabinets),o="buy-list"===this._activeTab&&!i,r="unassigned"===this._activeTab&&!i;return O`
      <ha-card
        class=${this._copiedWine||this._movingWine||this._movingBuyListItem?"mode-armed":""}
        style=${this._cardBackground?"--wc-rack-interior: linear-gradient(180deg, rgba(26, 26, 58, 0.35) 0%, rgba(13, 13, 43, 0.35) 100%); --wc-rack-fill: none; --wc-rack-inner-radius: 0; --wc-rack-glow: 0.05":""}
      >
        <div
          class="card-bg ${this._cardBackground?"custom":""}"
          style=${this._cardBackground?`--wc-card-bg-image:url("${this._cardBackground}")`:""}
        ></div>
        <div class="header-row">
          <div class="title">
            <span class="title-icon">🍷</span>
            <div class="title-text">
              <div>${e}</div>
              <div class="title-credit">${this._t("ui.card.titleCredit")}</div>
            </div>
          </div>
          <!-- Stats bar -->
          ${this._stats?O`
                <div class="stats-bar">
                  <div class="stat">
                    <span class="stat-value">${this._stats.total_bottles}</span>
                    ${this._t("ui.card.statBottles")}
                  </div>
                  <div class="stat">
                    <span class="stat-value">${this._stats.total_capacity}</span>
                    ${this._t("ui.card.statCapacity")}
                  </div>
                  ${this._stats.unplaced_bottles>0?O`
                        <div class="stat" title="${this._t("ui.card.unplacedTitle")}">
                          <span class="stat-value" style="color:#e65100">${this._stats.unplaced_bottles}</span>
                          ${this._t("ui.card.statUnplaced")}
                        </div>
                      `:U}
                  ${this._arrangementFindings.length?O`
                        <div
                          class="stat stat-action"
                          title="${this._t("ui.card.suggestionsTitle")}"
                          @click=${()=>this._showArrangement=!0}
                        >
                          <span class="stat-value">🧹 ${this._arrangementFindings.length}</span>
                          ${1===this._arrangementFindings.length?this._t("ui.card.tidyUp"):this._t("ui.card.tidyUps")}
                        </div>
                      `:U}
                  ${this._stats.total_value?O`
                        <div class="stat">
                          ${this._t("ui.card.statTotalValue")}
                          <span class="stat-value">${this._money(this._stats.total_value)}</span>
                          ${this._stats.total_cost?O`<span title="${this._t("ui.card.gainTitle")}" style="font-size:0.75em;cursor:help;color:${this._gain()>=0?"#2e7d32":"#c62828"}">${gt(this._gain(),this._metadataCurrency,this.hass?.language,{signed:!0})}</span>`:U}
                        </div>
                      `:U}
                </div>
              `:U}
          <div class="header-actions">
            <button
              class="btn btn-primary"
              style="font-size: 0.8em; padding: 5px 10px; background: #3949ab;"
              @click=${()=>this._showBatchChooser=!0}
              title="${this._t("ui.inventory.reviewIntro")}"
              ?disabled=${this._batchVivino||this._analyzing}
            >
              ${this._analyzing?this._t("ui.card.aiScanning"):this._batchVivino?this._t("ui.card.vivinoScanning"):this._t("ui.card.batchScanBtn")}
            </button>
            ${this._hasVivinoAccount?O`
              <button
                class="btn btn-primary"
                style="font-size: 0.8em; padding: 5px 10px; background: #b71c1c;"
                @click=${this._syncVivino}
                title="${this._vivinoSyncMode?this._t("ui.card.syncVivinoTitle"):this._t("ui.card.importVivinoTitle")}"
                ?disabled=${this._vivinoSyncing||this._batchVivino||this._analyzing}
              >
                ${this._vivinoSyncing?this._vivinoSyncMode?this._t("ui.card.vivinoSyncing"):this._t("ui.card.vivinoImporting"):this._vivinoSyncMode?this._t("ui.card.vivinoSyncBtn"):this._t("ui.card.vivinoImportBtn")}
              </button>
            `:U}
            <button
              class="btn btn-primary"
              style="font-size: 0.8em; padding: 5px 10px; background: #37474f;"
              @click=${()=>{this._inventoryPairing=!1,this._showInventory=!0}}
              title="${this._t("ui.card.inventoryTitle")}"
            >
              ${this._t("ui.card.inventoryBtn")}
            </button>
            <button
              class="btn btn-primary"
              style="font-size: 0.8em; padding: 5px 10px; background: #5e3557;"
              @click=${()=>{this._inventoryPairing=!0,this._showInventory=!0}}
              title="${this._t("ui.card.pairingsTitle")}"
            >
              ${this._t("ui.card.pairingsBtn")}
            </button>
            <button
              class="btn btn-primary"
              @click=${()=>{this._addPreselect={cabinet:"",row:null,col:null,zone:"",depth:0},this._addFromHeader=!0,this._showAddDialog=!0}}
              style="font-size: 0.8em; padding: 5px 10px; display: inline-flex; align-items: center; gap: 4px;"
            >
              <svg viewBox="0 0 24 24" width="1.2em" height="1.2em" fill="currentColor" fill-rule="evenodd" aria-hidden="true">
                <path d="M10 2h4v1h-.5v4.2c0 .9.5 1.7 1.2 2.2A4.5 4.5 0 0 1 16.5 13v8a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-8a4.5 4.5 0 0 1 1.8-3.6c.7-.5 1.2-1.3 1.2-2.2V3H10V2zm-1 12v4h6v-4H9z" />
              </svg>
              ${this._t("ui.card.addWineBtn")}
            </button>
          </div>
        </div>

        <!-- Copy mode banner -->
        ${this._copiedWine?O`
              <div class="copy-banner">
                <span>📋 ${this._t("ui.card.copyBannerText",{name:this._copiedWine.name})}</span>
                <button @click=${()=>this._copiedWine=null}>✕ ${this._t("ui.card.doneBtn")}</button>
              </div>
            `:U}

        <!-- Move mode banner -->
        ${this._movingWine?O`
              <div class="copy-banner">
                <span>📦 ${this._t("ui.card.moveBannerText",{name:this._movingWine.name})}</span>
                <button @click=${()=>this._movingWine=null}>✕ ${this._t("ui.common.cancel")}</button>
              </div>
            `:U}

        <!-- Buy list move mode banner -->
        ${this._movingBuyListItem?O`
              <div class="buy-list-banner">
                <span>🛒 ${this._t("ui.card.buyListMoveBannerText",{name:this._movingBuyListItem.name})}</span>
                <button @click=${()=>this._movingBuyListItem=null}>✕ ${this._t("ui.common.cancel")}</button>
              </div>
            `:U}

        <!-- Tab bar -->
        <div class="tab-bar">
          <button
            class="tab ${"all"===this._activeTab?"active":""}"
            @click=${()=>this._activeTab="all"}
          >
            ${this._t("ui.card.allSections")}
          </button>
          ${this._cabinets.map(e=>O`
              <button
                class="tab ${this._activeTab===e.id?"active":""}"
                @click=${()=>this._activeTab=e.id}
              >
                ${e.name}
                (${this._getCabinetWines(e.id).length})
              </button>
            `)}
          ${n.length>0?O`
                <button
                  class="tab ${"unassigned"===this._activeTab?"active":""}"
                  @click=${()=>this._activeTab="unassigned"}
                  style="${"unassigned"!==this._activeTab?"border-color: #e65100; color: #e65100;":""}"
                >
                  ${this._t("ui.card.unassignedTab",{n:n.length})}
                </button>
              `:U}
          <button
            class="tab ${"buy-list"===this._activeTab?"active":""}"
            @click=${()=>this._activeTab="buy-list"}
            style="${"buy-list"===this._activeTab?"border-color: #e65100; color: #e65100;":""}"
          >
            ${this._t("ui.card.buyListTab",{n:this._buyList.length})}
          </button>
          <button
            class="tab manage-racks-btn"
            @click=${()=>this._showRackSettings=!0}
          >
            ${this._t("ui.card.manageRacks")}
          </button>
          <button
            class="tab settings-tab-btn"
            @click=${()=>this._showVivinoAiSettings=!0}
          >
            ${this._t("ui.card.vivinoAiSettings")}
          </button>
        </div>

        <!-- Search bar -->
        <wine-search-bar
          .hass=${this.hass}
          .value=${this._searchQuery}
          .filter=${this._searchFilter}
          .drinkFilter=${this._drinkFilter}
          .foodFilter=${this._foodFilter}
          .foodCounts=${this._foodCounts()}
          .typeCounts=${this._typeCounts()}
          .drinkCounts=${this._drinkCounts()}
          .enableWhisky=${this._enableWhisky}
          .enableCider=${this._enableCider}
          @search-change=${this._onSearch}
        ></wine-search-bar>

        <!-- Cabinet grids -->
        ${Object.keys(this._pendingRemovals).length>0||this._vivinoConflicts.length>0?O`
          <div class="removal-panel">
            ${Object.keys(this._pendingRemovals).length>0?O`
              <div class="removal-panel-title">${this._t("ui.card.removalPanelTitle")}</div>
              ${Object.entries(this._pendingRemovals).map(([e,t])=>O`
                <div
                  class="removal-entry ${this._removalFocusVid===e?"active":""}"
                  @click=${()=>{this._removalFocusVid=this._removalFocusVid===e?null:e,this._removalFocusVid&&(this._conflictFocusVid=null)}}
                >
                  <span>${t.winery?`${t.winery} — `:""}${t.name||this._t("ui.card.unknownWine")}${t.vintage?` (${t.vintage})`:""}</span>
                  <span class="removal-count">${this._t("ui.card.removalChooseCount",{n:t.count})}</span>
                </div>
              `)}
              ${this._removalFocusVid?O`
                <div class="removal-hint">${this._t("ui.card.removalHint")}</div>
              `:U}
            `:U}
            ${this._vivinoConflicts.length>0?O`
              <div class="removal-panel-title conflict-title">${this._t("ui.card.conflictPanelTitle")}</div>
              ${this._vivinoConflicts.map(e=>{const t=String(e.vintage_id),i=this._removalCandidates(t).length,n=this._conflictFocusVid===t;return O`
                  <div
                    class="removal-entry conflict ${n?"active":""}"
                    @click=${()=>{this._conflictFocusVid=n?null:t,this._conflictFocusVid&&(this._removalFocusVid=null)}}
                  >
                    <span>${this._conflictLabel(t)}</span>
                    <span class="removal-count">${this._t("ui.card.conflictCounts",{vivino:e.vivino,here:i})}</span>
                  </div>
                  ${n?O`
                    <div class="removal-hint">${this._t("ui.card.conflictHint")}</div>
                    <button
                      class="btn btn-primary conflict-confirm"
                      ?disabled=${null!==this._conflictResolving}
                      @click=${e=>{e.stopPropagation(),this._conflictConfirmVid=t}}
                    >${this._conflictResolving===t?this._t("ui.card.conflictSyncing"):this._t("ui.card.conflictConfirmBtn",{n:i})}</button>
                  `:U}
                `})}
            `:U}
          </div>
        `:U}
        ${a?O`
              <div class="cabinets-row" style=${this._cabinetColumnsStyle()}>
                ${"all"===this._activeTab?this._cabinets.map(e=>O`
                        <cabinet-grid
                          class=${s.has(e.id)?"paired":""}
                          style=${function(e){return"full_width"===e.layout?"grid-column: 1 / -1;":"new_line"===e.layout?"grid-column-start: 1;":""}(e)}
                          .hass=${this.hass}
                          .cabinet=${e}
                          .wines=${this._getCabinetWines(e.id)}
                          .highlightWineId=${this._highlightWineId}
                          .matchIds=${this._dimMatches}
                          .removalHighlightIds=${this._removalHighlightIds}
                          .movingWineId=${this._movingWine?.id||null}
                          .dispositionDisplay=${this._dispositionDisplay}
                          .showVintage=${this._showVintage}
                          .bottleSizes=${this._bottleSizes}
                          @cell-click=${this._onCellClick}
                          @zone-click=${this._onZoneClick}
                          @zone-container-click=${this._onZoneContainerClick}
                          @rack-click=${this._onRackClick}
                          @cabinet-updated=${()=>this._loadData()}
                          @wine-drop=${this._onWineDrop}
                          @wine-longpress=${e=>{this._movingWine=e.detail.wine,this._showToast(this._t("toast.tapToMove",{name:e.detail.wine.name}))}}
                        ></cabinet-grid>
                      `):this._cabinets.filter(e=>e.id===this._activeTab).map(e=>O`
                          <cabinet-grid
                            .hass=${this.hass}
                            .cabinet=${e}
                            .wines=${this._getCabinetWines(e.id)}
                            .highlightWineId=${this._highlightWineId}
                            .matchIds=${this._dimMatches}
                            .removalHighlightIds=${this._removalHighlightIds}
                            .movingWineId=${this._movingWine?.id||null}
                            .dispositionDisplay=${this._dispositionDisplay}
                            .showVintage=${this._showVintage}
                            .bottleSizes=${this._bottleSizes}
                            @cell-click=${this._onCellClick}
                            @zone-click=${this._onZoneClick}
                            @zone-container-click=${this._onZoneContainerClick}
                            @rack-click=${this._onRackClick}
                            @cabinet-updated=${()=>this._loadData()}
                            @wine-drop=${this._onWineDrop}
                            @wine-longpress=${e=>{this._activeTab="all",this._movingWine=e.detail.wine,this._showToast(this._t("toast.tapToMove",{name:e.detail.wine.name}))}}
                          ></cabinet-grid>
                        `)}
              </div>
              ${!i&&"all"===this._activeTab&&n.length>0?O`
                    <div style="padding: 8px 16px 2px">
                      <div style="font-size: 0.9em; font-weight: 600; color: var(--wc-text-secondary); margin-bottom: 4px">
                        ${this._t("ui.card.unassignedSectionHeader",{n:n.length})}
                      </div>
                      ${this._renderPlanButton()}
                    </div>
                    <div class="wine-list" style="border-top: 1px solid var(--wc-border)">
                      ${n.map(e=>this._renderUnassignedRow(e,this._unassignedPlaces(n).get(e.id),!1))}
                    </div>
                  `:U}
            `:U}

        <!-- Buy List view -->
        ${o?O`
              <div class="buy-list-view">
                ${0===this._buyList.length?O`
                      <div class="empty-state">
                        <div class="empty-state-icon">🛒</div>
                        <div style="font-weight: 500; margin-bottom: 4px">
                          ${this._t("ui.card.buyListEmpty")}
                        </div>
                        <div style="font-size: 0.9em">
                          ${this._t("ui.card.buyListEmptyHint")}
                        </div>
                      </div>
                    `:this._buyList.map(e=>{const t=Le[e.type]||Le.red;return O`
                        <div class="buy-list-card" @click=${()=>this._showBuyListDetail(e)} style="cursor:pointer">
                          ${e.image_url?O`<img class="wine-list-thumb" src="${e.image_url}" alt="" />`:O`<div class="wine-list-dot" style="background: ${t}"></div>`}
                          <div class="bl-info">
                            <div class="bl-name">${e.name}</div>
                            <div class="bl-meta">
                              ${e.winery}${e.vintage?` · ${e.vintage}`:""}${this._sizeTag(e)}
                              ${e.rating?` · ★${e.rating.toFixed(1)}`:""}
                              ${e.retail_price?` · ${this._money(e.retail_price)}`:""}
                            </div>
                          </div>
                          <div class="bl-actions">
                            <button
                              class="bl-cellar-btn"
                              @click=${t=>{t.stopPropagation(),this._startMoveBuyListItem(e)}}
                              title="${this._t("ui.card.moveToCellar")}"
                            >
                              ${this._t("ui.card.addToCellarBtn")}
                            </button>
                            <button
                              class="bl-remove-btn"
                              @click=${t=>{t.stopPropagation(),this._removeBuyListItem(e.id)}}
                              title="${this._t("ui.card.removeFromBuyList")}"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      `})}
              </div>
            `:U}

        <!-- Unassigned wines view -->
        ${r?O`
              <div class="wine-list">
                <div style="padding: 12px 16px 4px; font-size: 0.85em; color: var(--wc-text-secondary)">
                  ${this._t("ui.card.unassignedHint")}
                </div>
                ${this._renderPlanButton()}
                ${n.map(e=>this._renderUnassignedRow(e,this._unassignedPlaces(n).get(e.id),!0))}
              </div>
            `:U}

        <!-- Filtered wine list (shown when searching or filtering) -->
        ${i?O`
              <div class="wine-list">
                ${0===t.length?O`
                      <div class="empty-state">
                        <div>${this._t("ui.card.noSearchResults")}</div>
                      </div>
                    `:t.map(e=>{const t=this._cabinets.find(t=>t.id===e.cabinet_id)?.name||this._t("wineLocation.unassigned");return O`
                        <div
                          class="wine-list-item"
                          @click=${()=>{this._selectedWine=e,this._detailMode="cellar",this._showDetail=!0}}
                        >
                          ${e.image_url?O`<img class="wine-list-thumb" src="${e.image_url}" alt="" />`:O`<div
                                class="wine-list-dot"
                                style="background: ${Le[e.type]||Le.red}"
                              ></div>`}
                          <div class="wine-list-info">
                            <div class="wine-list-name">${e.name}</div>
                            <div class="wine-list-meta">
                              ${e.winery}${e.vintage?` · ${e.vintage}`:""}${this._sizeTag(e)}
                              ${e.rating?` · ★${e.rating}`:""}
                              ${e.price?O` · ${this._money(e.price)}`:U}
                              ${e.disposition?O` · <span style="color: ${"D"===e.disposition?"#2e7d32":"H"===e.disposition?"#1565c0":"P"===e.disposition?"#c62828":"inherit"}">${"D"===e.disposition?this._t("ui.disposition.drink"):"H"===e.disposition?this._t("ui.disposition.hold"):"P"===e.disposition?this._t("ui.disposition.pastPeak"):""}</span>`:U}
                            </div>
                          </div>
                          <div class="wine-list-location">${t}</div>
                        </div>
                      `})}
              </div>
            `:U}

        <!-- Empty state -->
        ${0===this._wines.length?O`
              <div class="empty-state">
                <div class="empty-state-icon">🍾</div>
                <div style="font-weight: 500; margin-bottom: 4px">
                  ${this._t("ui.card.cellarEmpty")}
                </div>
                <div style="font-size: 0.9em">
                  ${this._t("ui.card.cellarEmptyHint")}
                </div>
              </div>
            `:U}

      </ha-card>

      <!-- Everything below floats over the page, so it lives outside
           the ha-card: a glass theme gives the card a backdrop-filter, which
           turns it into the containing block for position: fixed children —
           with its overflow: hidden, pop-ups were trapped and clipped inside
           the card instead of covering the screen. -->
        <!-- Batch Vivino Photo Mode Confirm -->
        ${this._removalConfirmWine?O`
          <div class="dialog-overlay" @click=${()=>this._removalConfirmWine=null}>
            <div class="dialog" style="max-width:340px;padding:24px;text-align:center" @click=${e=>e.stopPropagation()}>
              <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${this._t("ui.card.removeThisBottleTitle")}</h3>
              <p style="margin:0 0 4px;font-size:0.9em;color:var(--wc-text)">
                ${this._removalConfirmWine.winery?`${this._removalConfirmWine.winery} — `:""}${this._removalConfirmWine.name}${this._removalConfirmWine.vintage?` (${this._removalConfirmWine.vintage})`:""}
              </p>
              <p style="margin:0 0 16px;font-size:0.8em;color:var(--wc-text-secondary)">
                ${this._bottlePosition(this._removalConfirmWine)} · ${this._t("ui.card.removeThisBottleHint")}
              </p>
              <div style="display:flex;flex-direction:column;gap:8px">
                <button class="btn btn-primary" style="background:#e65100" @click=${this._confirmRemovalChoice}>
                  ${this._t("ui.card.removeThisBottleBtn")}
                </button>
                <button
                  style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em"
                  @click=${()=>this._removalConfirmWine=null}
                >${this._t("ui.common.cancel")}</button>
              </div>
            </div>
          </div>
        `:U}
        ${this._conflictConfirmVid?O`
          <div class="dialog-overlay" @click=${()=>this._conflictConfirmVid=null}>
            <div class="dialog" style="max-width:360px;padding:24px;text-align:center" @click=${e=>e.stopPropagation()}>
              <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${this._t("ui.card.syncCountConfirmTitle")}</h3>
              <p style="margin:0 0 4px;font-size:0.9em;color:var(--wc-text)">
                ${this._conflictLabel(this._conflictConfirmVid)}
              </p>
              <p style="margin:0 0 16px;font-size:0.8em;color:var(--wc-text-secondary)">
                ${1===this._removalCandidates(this._conflictConfirmVid).length?this._t("ui.card.syncCountConfirmBodyOne",{n:this._removalCandidates(this._conflictConfirmVid).length}):this._t("ui.card.syncCountConfirmBodyMany",{n:this._removalCandidates(this._conflictConfirmVid).length})}
              </p>
              <div style="display:flex;flex-direction:column;gap:8px">
                <button class="btn btn-primary" style="background:#e65100" @click=${this._confirmConflictResolution}>
                  ${this._t("ui.card.syncCountConfirmBtn")}
                </button>
                <button
                  style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em"
                  @click=${()=>this._conflictConfirmVid=null}
                >${this._t("ui.common.cancel")}</button>
              </div>
            </div>
          </div>
        `:U}

        <!-- Wine Detail Dialog -->
        <wine-detail-dialog
          .wine=${this._selectedWine}
          .wines=${this._wines}
          .hass=${this.hass}
          .cabinets=${this._cabinets}
          .open=${this._showDetail}
          .hasGemini=${this._hasGemini}
          .aiFallbackAlways=${this._aiFallbackAlways}
          .showVivinoAwards=${this._showVivinoAwards}
          .enableWhisky=${this._enableWhisky}
          .enableCider=${this._enableCider}
          .bottleSizes=${this._bottleSizes}
          .currency=${this._metadataCurrency}
          .mode=${this._detailMode}
          .chamberingRoomSensor=${this._chamberingRoomSensor}
          .chamberingTimeConstantMinutes=${this._chamberingTimeConstantMinutes}
          .chamberingEquilibrationHours=${this._chamberingEquilibrationHours}
          @close=${()=>this._showDetail=!1}
          @remove-wine=${this._onRemoveWine}
          @remove-buy-list-item=${e=>{this._removeBuyListItem(e.detail.item_id)}}
          @wine-updated=${()=>this._loadData()}
          @buy-list-updated=${()=>this._loadData()}
          @copy-wine=${e=>this._copyWine(e.detail.wine)}
          @locate-wine=${e=>this._locateWine(e.detail.wine)}
          @set-ai-fallback-always=${e=>this._setAiFallbackAlways(e.detail.value)}
          @move-wine=${e=>{this._showDetail=!1,this._pickUpWine(e.detail.wine)}}
        ></wine-detail-dialog>

        <!-- Add Wine Dialog -->
        <add-wine-dialog
          .open=${this._showAddDialog}
          .hass=${this.hass}
          .cabinets=${this._cabinets}
          .wines=${this._wines}
          .preselectedCabinet=${this._addPreselect.cabinet}
          .preselectedRow=${this._addPreselect.row}
          .preselectedCol=${this._addPreselect.col}
          .preselectedZone=${this._addPreselect.zone}
          .preselectedDepth=${this._addPreselect.depth||0}
          .buyListMode=${this._addToBuyListMode}
          .quickAdd=${this._quickAdd&&this._addFromHeader}
          .enableWhisky=${this._enableWhisky}
          .enableCider=${this._enableCider}
          .bottleSizes=${this._bottleSizes}
          .defaultWineType=${this._defaultWineType}
          @close=${()=>{this._showAddDialog=!1,this._addToBuyListMode=!1,this._addFromHeader=!1}}
          @scan-list=${()=>this._showWineList=!0}
          @wine-added=${this._onWineAdded}
          @buy-list-updated=${()=>this._loadData()}
        ></add-wine-dialog>

        <!-- Wine List Scanner Dialog -->
        <wine-list-dialog
          .open=${this._showWineList}
          .hass=${this.hass}
          .hasGemini=${this._hasGemini}
          .cellarWines=${this._wines}
          @close=${()=>this._showWineList=!1}
          @wine-added=${this._onWineAdded}
          @buy-list-updated=${()=>this._loadData()}
        ></wine-list-dialog>

        <!-- AI plan for the unassigned bottles -->
        <placement-plan-dialog
          .bottleSizes=${this._bottleSizes}
          .open=${this._showPlacementPlan}
          .hass=${this.hass}
          .wines=${this._wines}
          .cabinets=${this._cabinets}
          @close=${()=>this._showPlacementPlan=!1}
          @moves-applied=${()=>this._loadData()}
        ></placement-plan-dialog>

        <!-- Arrangement report -->
        <arrangement-dialog
          .bottleSizes=${this._bottleSizes}
          .open=${this._showArrangement}
          .hass=${this.hass}
          .wines=${this._wines}
          .cabinets=${this._cabinets}
          .dismissed=${this._dismissedArrangements}
          @close=${()=>this._showArrangement=!1}
          @moves-applied=${()=>this._loadData()}
          @dismiss-finding=${e=>this._dismissArrangement(e.detail.id)}
        ></arrangement-dialog>

        <!-- Inventory Dialog -->
        <inventory-dialog
          .open=${this._showInventory}
          .hass=${this.hass}
          .wines=${this._wines}
          .cabinets=${this._cabinets}
          .hasGemini=${this._hasGemini}
          .showVivinoAwards=${this._showVivinoAwards}
          .enableWhisky=${this._enableWhisky}
          .enableCider=${this._enableCider}
          .bottleSizes=${this._bottleSizes}
          .currency=${this._metadataCurrency}
          .metadataLanguage=${this._metadataLanguage}
          .chamberingRoomSensor=${this._chamberingRoomSensor}
          .chamberingTimeConstantMinutes=${this._chamberingTimeConstantMinutes}
          .chamberingEquilibrationHours=${this._chamberingEquilibrationHours}
          .aiFallbackAlways=${this._aiFallbackAlways}
          @set-ai-fallback-always=${e=>this._setAiFallbackAlways(e.detail.value)}
          .analyzing=${this._analyzing}
          .batchVivino=${this._batchVivino}
          .pairingMode=${this._inventoryPairing}
          @close=${()=>this._showInventory=!1}
          @wine-updated=${()=>this._loadData()}
          @locate-wine=${e=>{this._showInventory=!1,this._locateWine(e.detail.wine)}}
          @copy-wine=${e=>{this._showInventory=!1,this._copyWine(e.detail.wine)}}
          @move-wine=${e=>{this._showInventory=!1,this._pickUpWine(e.detail.wine)}}
          @remove-wine=${this._onRemoveWine}
          @batch-ai-scan=${this._batchAnalyzeWines}
          @batch-vivino-scan=${this._batchRefreshVivino}
        ></inventory-dialog>

        <!-- Batch analysis chooser (same choice as the Inventory dialog's button) -->
        ${this._showBatchChooser?O`
          <div class="dialog-overlay" @click=${()=>this._showBatchChooser=!1}>
            <div class="dialog" style="max-width:360px;padding:24px" @click=${e=>e.stopPropagation()}>
              <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${this._t("ui.inventory.reviewTitle")}</h3>
              <p style="margin:0 0 16px;font-size:0.85em;color:var(--wc-text-secondary)">${this._t("ui.inventory.reviewIntro")}</p>
              <div style="display:flex;flex-direction:column;gap:8px">
                ${this._hasGemini?O`
                  <button class="batch-choice" style="background:#1565c0" @click=${()=>{this._showBatchChooser=!1,this._batchAnalyzeWines()}}>
                    <span>${this._t("ui.card.aiBatchScanBtn")}</span>
                    <small>${this._t("ui.card.fullAiAnalysisTitle")}</small>
                  </button>
                `:U}
                <button class="batch-choice" style="background:#8e24aa" @click=${()=>{this._showBatchChooser=!1,this._batchRefreshVivino()}}>
                  <span>${this._t("ui.card.vivinoBatchScanBtn")}</span>
                  <small>${this._t("ui.card.refreshVivinoTitle")}</small>
                </button>
                <button
                  style="margin-top:4px;padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.8em"
                  @click=${()=>this._showBatchChooser=!1}
                >${this._t("ui.common.cancel")}</button>
              </div>
            </div>
          </div>
        `:U}

        <!-- Batch scan confirms: after the inventory dialog, which launches them, so they stack above it -->
        ${this._showBatchVivinoConfirm?O`
          <div class="dialog-overlay" @click=${()=>this._showBatchVivinoConfirm=!1}>
            <div class="dialog" style="max-width:340px;padding:24px;text-align:center" @click=${e=>e.stopPropagation()}>
              <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${this._t("ui.card.vivinoBatchScanTitle")}</h3>
              <p style="margin:0 0 16px;font-size:0.85em;color:var(--wc-text-secondary)">
                ${this._t("ui.card.somePhotosQuestion")}
              </p>
              ${this._hasGemini?O`
                <label style="display:flex;align-items:center;gap:6px;justify-content:center;font-size:0.8em;color:var(--wc-text-secondary);margin-bottom:16px;cursor:pointer">
                  <input
                    type="checkbox"
                    .checked=${this._batchAiFallback}
                    @change=${e=>this._batchAiFallback=e.target.checked}
                  />
                  ${this._t("ui.card.tryAiNoMatch")}
                </label>
              `:U}
              <div style="display:flex;flex-direction:column;gap:8px">
                <button class="btn btn-primary" style="background:#8e24aa" @click=${()=>this._runBatchVivino("keep")}>
                  ${this._t("ui.card.keepExistingPhotos")}
                </button>
                <button
                  style="padding:8px 16px;border-radius:20px;border:1px solid var(--wc-border);background:transparent;color:var(--wc-text);cursor:pointer;font-size:0.85em"
                  @click=${()=>this._runBatchVivino("replace")}
                >${this._t("ui.card.replaceWithVivinoPhotos")}</button>
                <button
                  style="margin-top:4px;padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.8em"
                  @click=${()=>this._showBatchVivinoConfirm=!1}
                >${this._t("ui.common.cancel")}</button>
              </div>
            </div>
          </div>
        `:U}

        <!-- Batch AI Analysis Confirm -->
        ${this._showBatchAiConfirm?O`
          <div class="dialog-overlay" @click=${()=>this._showBatchAiConfirm=!1}>
            <div class="dialog" style="max-width:340px;padding:24px;text-align:center" @click=${e=>e.stopPropagation()}>
              <h3 style="margin:0 0 4px;font-size:1em;color:var(--wc-text)">${this._t("ui.card.runAiBatchTitle")}</h3>
              <p style="margin:0 0 16px;font-size:0.85em;color:var(--wc-text-secondary)">
                ${this._t("ui.card.runAiBatchBody",{n:this._wines.length,m:new Set(this._wines.map(e=>`${e.name}|${e.winery}|${e.vintage??""}`)).size})}
              </p>
              <p style="margin:0 0 16px;font-size:0.8em;color:var(--wc-text-secondary)">
                🔒 ${this._t("ui.card.priceLockNote",{n:this._wines.filter(e=>e.price_locked).length})}
              </p>
              <div style="display:flex;flex-direction:column;gap:8px">
                <button class="btn btn-primary" style="background:#1565c0" @click=${this._runBatchAnalyzeWines}>
                  ${this._t("ui.card.runOnNWines",{n:this._wines.length})}
                </button>
                <button
                  style="margin-top:4px;padding:6px 16px;border-radius:16px;border:none;background:var(--wc-hover);color:var(--wc-text-secondary);cursor:pointer;font-size:0.8em"
                  @click=${()=>this._showBatchAiConfirm=!1}
                >${this._t("ui.common.cancel")}</button>
              </div>
            </div>
          </div>
        `:U}

        <!-- Rack Settings Dialog -->
        <rack-settings-dialog
          .bottleSizes=${this._bottleSizes}
          .open=${this._showRackSettings}
          .enableWhisky=${this._enableWhisky}
          .enableCider=${this._enableCider}
          .hasGemini=${this._hasGemini}
          .hass=${this.hass}
          .cabinets=${this._cabinets}
          .wines=${this._wines}
          @close=${()=>this._showRackSettings=!1}
          @racks-updated=${()=>this._loadData()}
        ></rack-settings-dialog>

        <vivino-ai-settings-dialog
          .open=${this._showVivinoAiSettings}
          .hass=${this.hass}
          .aiFallbackAlways=${this._aiFallbackAlways}
          .vivinoKeepPhoto=${this._vivinoKeepPhoto}
          .showVivinoAwards=${this._showVivinoAwards}
          .enableWhisky=${this._enableWhisky}
          .enableCider=${this._enableCider}
          .bottleSizes=${this._bottleSizes}
          .defaultWineType=${this._defaultWineType}
          .dispositionDisplay=${this._dispositionDisplay}
          .showVintage=${this._showVintage}
          .quickAdd=${this._quickAdd}
          .metadataLanguage=${this._metadataLanguageSetting}
          .haLanguage=${this._haLanguage}
          .supportedLanguages=${this._supportedLanguages}
          .metadataCurrency=${this._metadataCurrencySetting}
          .haCurrency=${this._haCurrency}
          .supportedCurrencies=${this._supportedCurrencies}
          .cardBackground=${this._cardBackground}
          @close=${()=>this._showVivinoAiSettings=!1}
          @set-card-background=${e=>this._setCardBackground(e.detail.value)}
          @set-ai-fallback-always=${e=>this._setAiFallbackAlways(e.detail.value)}
          @set-vivino-keep-photo=${e=>this._setVivinoKeepPhoto(e.detail.value)}
          @set-enable-whisky=${e=>this._setEnableWhisky(e.detail.value)}
          @set-enable-cider=${e=>this._setEnableCider(e.detail.value)}
          @set-bottle-sizes=${e=>this._setBottleSizes(e.detail.updates)}
          @set-show-vivino-awards=${e=>this._setShowVivinoAwards(e.detail.value)}
          @set-default-wine-type=${e=>this._setDefaultWineType(e.detail.value)}
          @set-show-vintage=${e=>this._setShowVintage(e.detail.value)}
          @set-quick-add=${e=>this._setQuickAdd(e.detail.value)}
          @set-disposition-display=${e=>this._setDispositionDisplay(e.detail.value)}
          @set-metadata-language=${e=>this._setMetadataLanguage(e.detail.value)}
          @set-metadata-currency=${e=>this._setMetadataCurrency(e.detail.value)}
        ></vivino-ai-settings-dialog>

        <!-- Depth Side Panel -->
        ${this._depthPanelOpen?O`
              <div class="depth-panel-backdrop" @click=${this._closeDepthPanel}></div>
              <div class="depth-panel open">
                <div class="depth-panel-header">
                  <span class="depth-panel-title">
                    ${this._t("ui.card.depthPanelRowCol",{row:(this._depthPanelRow??0)+1,col:(this._depthPanelCol??0)+1})}
                    <span class="depth-panel-subtitle">
                      ${this._t("ui.card.depthPanelDeepCount",{n:this._depthPanelWines.length,max:this._depthPanelMaxDepth})}
                    </span>
                  </span>
                  <button class="depth-panel-close" title="${this._t("ui.common.close")}" aria-label="${this._t("ui.common.close")}" @click=${this._closeDepthPanel}>${ue}</button>
                </div>
                <div class="depth-panel-slots">
                  ${Array.from({length:this._depthPanelMaxDepth},(e,t)=>{const i=this._depthPanelWines.find(e=>(e.depth||0)===t),n=i?Le[i.type]||Le.red:"",a=i?.disposition||"",s="D"===a?"drink":"H"===a?"hold":"P"===a?"past":"";return O`
                      <div
                        class="depth-slot ${i?"filled":"empty"} ${this._dimmedSlot(i)}"
                        @click=${()=>this._onDepthSlotClick(t,i)}
                      >
                        <div class="depth-slot-label">${this._getDepthLabel(t)}</div>
                        ${i?O`
                              <div class="depth-slot-wine" style="border-left: 4px solid ${n}">
                                <div class="depth-slot-avatar">
                                  ${i.image_url?O`<img class="depth-slot-thumb" src="${i.image_url}" alt="" />`:O`<div class="depth-slot-dot" style="background: ${n}"></div>`}
                                  ${this._dispositionBadge(s,a)}
                                </div>
                                <div class="depth-slot-info">
                                  <div class="depth-slot-name">${i.name}</div>
                                  <div class="depth-slot-meta">
                                    ${i.vintage||this._t("ui.common.nonVintage")}${this._sizeTag(i)}
                                    ${i.rating?O` · ★${i.rating}`:U}
                                    ${i.price?O` · ${this._money(i.price)}`:U}
                                  </div>
                                </div>
                              </div>
                            `:O`
                              <div class="depth-slot-empty">
                                <span class="depth-slot-plus">+</span>
                                <span>${this._t("ui.common.empty")}</span>
                              </div>
                            `}
                      </div>
                    `})}
                </div>
              </div>
            `:U}

        <!-- Zone Side Panel (Boxes, Bulk Bins) -->
        ${this._zonePanelOpen?O`
              <div class="depth-panel-backdrop ${this._zonePanelDragWineId?"drag-through":""}" @click=${this._closeZonePanel}></div>
              <div class="depth-panel open">
                <div class="depth-panel-header">
                  <span class="depth-panel-title">
                    ${this._zonePanelCabinet?O`<span class="depth-panel-rack">${this._zonePanelCabinet.name}</span>`:U}
                    ${this._zonePanelName}
                    <span class="depth-panel-subtitle">
                      ${this._zonePanelWines.length}/${this._zonePanelCapacity}
                      ${"box"===this._zonePanelType||"shelf"===this._zonePanelType?this._t("ui.card.statBottles"):this._t("ui.card.panelStored")}
                    </span>
                  </span>
                  <span class="depth-panel-actions">
                    ${this._zonePanelWines.length>1?O`<button
                          class="depth-panel-sort"
                          ?disabled=${this._zoneSorting}
                          title="${this._t("ui.card.renumberTitle")}"
                          @click=${()=>this._confirmZoneSort=!0}
                        >
                          ${this._t(this._zoneSorting?"ui.card.sorting":"ui.card.sortByDate")}
                        </button>`:U}
                    <button class="depth-panel-close" title="${this._t("ui.common.close")}" aria-label="${this._t("ui.common.close")}" @click=${this._closeZonePanel}>${ue}</button>
                  </span>
                </div>
                ${this._confirmZoneSort?O`
                      <div class="depth-panel-confirm">
                        <strong>${this._t("ui.card.reorderByDateTitle")}</strong>
                        <span>
                          ${this._t("ui.card.reorderByDateBody",{zone:this._zonePanelName})}
                        </span>
                        <span class="depth-panel-confirm-btns">
                          <button @click=${()=>this._confirmZoneSort=!1}>${this._t("ui.common.cancel")}</button>
                          <button
                            title="${this._t("ui.card.oldestFirstTitle")}"
                            @click=${()=>this._sortZoneByDateAdded("oldest")}
                          >
                            ${this._t("ui.card.oldestFirst")}
                          </button>
                          <button
                            class="primary"
                            title="${this._t("ui.card.newestFirstTitle")}"
                            @click=${()=>this._sortZoneByDateAdded("newest")}
                          >
                            ${this._t("ui.card.newestFirst")}
                          </button>
                        </span>
                      </div>
                    `:U}
                <div class="depth-panel-slots">
                  ${"bulk"===this._zonePanelType?O`
                        <!-- Bulk mode: numbered slots, harmonized with Box mode -->
                        ${Array.from({length:this._zonePanelCapacity},(e,t)=>{const i=this._zonePanelWines[t],n=i?Le[i.type]||Le.red:"",a=i?.disposition||"",s="D"===a?"drink":"H"===a?"hold":"P"===a?"past":"",o=`bulk-${t}`,r=i?.id===this._highlightWineId;return O`
                            <div
                              id=${r?"highlight-slot":U}
                              class="depth-slot ${i?"filled":"empty"} ${this._dimmedSlot(i)} ${this._zonePanelDragOverKey===o?"drag-over":""} ${r?"highlight":""}"
                              draggable=${i?"true":"false"}
                              @click=${()=>this._onZonePanelSlotClick(t,i)}
                              @dragstart=${i?e=>this._onZonePanelDragStart(e,i):U}
                              @dragend=${i?()=>this._onZonePanelDragEnd():U}
                              @dragover=${e=>this._onZonePanelDragOver(e,o)}
                              @dragleave=${()=>this._zonePanelDragOverKey=null}
                              @drop=${e=>this._onZonePanelBulkReorder(e,t)}
                            >
                              <span
                                class="depth-slot-delete"
                                title="${this._t("ui.card.deleteThisSlot")}"
                                @click=${e=>{e.stopPropagation(),this._deleteZoneSlot(t)}}
                              >✕</span>
                              <div class="depth-slot-label">${this._t("ui.card.slot",{n:t+1})}</div>
                              ${i?O`
                                    <div class="depth-slot-wine" style="border-left: 4px solid ${n}">
                                      <div class="depth-slot-avatar">
                                        ${i.image_url?O`<img class="depth-slot-thumb" src="${i.image_url}" alt="" />`:O`<div class="depth-slot-dot" style="background: ${n}"></div>`}
                                        ${this._dispositionBadge(s,a)}
                                      </div>
                                      <div class="depth-slot-info">
                                        <div class="depth-slot-name">${i.name}</div>
                                        <div class="depth-slot-meta">
                                          ${i.vintage||this._t("ui.common.nonVintage")}${this._sizeTag(i)}
                                          ${i.rating?O` · ★${i.rating}`:U}
                                          ${i.price?O` · ${this._money(i.price)}`:U}
                                        </div>
                                      </div>
                                    </div>
                                  `:O`
                                    <div class="depth-slot-empty">
                                      <span class="depth-slot-plus">+</span>
                                      <span>${this._t("ui.common.empty")}</span>
                                    </div>
                                  `}
                            </div>
                          `})}
                        <div class="depth-panel-grow" @click=${this._addBulkSlot}>
                          <span class="depth-slot-plus">+</span> ${this._t("ui.card.addSlot")}
                        </div>
                      `:"shelf"===this._zonePanelType?O`
                        <!-- Shelf mode: slots grouped by (level, lane) — front/back per board -->
                        ${Be(this._zonePanelStorageRow?.shelf_levels).map(e=>O`
                          <div style="font-size:0.75em;font-weight:600;color:var(--wc-text-secondary);padding:8px 0 2px;${e.level>0||"back"===e.lane?"border-top:1px solid var(--wc-border);margin-top:4px;":""}">
                            ${this._t("ui.card.shelfGroupHeader",{n:e.level+1,lane:"front"===e.lane?this._t("ui.card.shelfFront"):this._t("ui.card.shelfBack")})}
                          </div>
                          ${Array.from({length:e.size},(t,i)=>{const n=e.start+i,a=this._zonePanelWines.find(e=>(e.depth||0)===n),s=a?Le[a.type]||Le.red:"",o=a?.disposition||"",r="D"===o?"drink":"H"===o?"hold":"P"===o?"past":"",l=`shelf-${n}`,d=a?.id===this._highlightWineId;return O`
                              <div
                                id=${d?"highlight-slot":U}
                                class="depth-slot ${a?"filled":"empty"} ${this._dimmedSlot(a)} ${this._zonePanelDragOverKey===l?"drag-over":""} ${d?"highlight":""}"
                                draggable=${a?"true":"false"}
                                @click=${()=>this._onZonePanelSlotClick(n,a)}
                                @dragstart=${a?e=>this._onZonePanelDragStart(e,a):U}
                                @dragend=${a?()=>this._onZonePanelDragEnd():U}
                                @dragover=${e=>this._onZonePanelDragOver(e,l)}
                                @dragleave=${()=>this._zonePanelDragOverKey=null}
                                @drop=${e=>this._onZonePanelBoxReorder(e,n,a)}
                              >
                                <span
                                  class="depth-slot-delete"
                                  title="${this._t("ui.card.deleteThisSlot")}"
                                  @click=${e=>{e.stopPropagation(),this._deleteZoneSlot(n)}}
                                >✕</span>
                                <div class="depth-slot-label">${this._t("ui.card.slot",{n:i+1})}</div>
                                ${a?O`
                                      <div class="depth-slot-wine" style="border-left: 4px solid ${s}">
                                        <div class="depth-slot-avatar">
                                          ${a.image_url?O`<img class="depth-slot-thumb" src="${a.image_url}" alt="" />`:O`<div class="depth-slot-dot" style="background: ${s}"></div>`}
                                          ${this._dispositionBadge(r,o)}
                                        </div>
                                        <div class="depth-slot-info">
                                          <div class="depth-slot-name">${a.name}</div>
                                          <div class="depth-slot-meta">
                                            ${a.vintage||this._t("ui.common.nonVintage")}${this._sizeTag(a)}
                                            ${a.rating?O` · ★${a.rating}`:U}
                                            ${a.price?O` · ${this._money(a.price)}`:U}
                                          </div>
                                        </div>
                                      </div>
                                    `:O`
                                      <div class="depth-slot-empty">
                                        <span class="depth-slot-plus">+</span>
                                        <span>${this._t("ui.common.empty")}</span>
                                      </div>
                                    `}
                              </div>
                            `})}
                        `)}
                      `:"stepped"===this._zonePanelType?O`
                        <!-- Compressor-shelf mode: slots grouped by row, bottom to top -->
                        ${Fe(this._zonePanelStorageRow?.stepped_levels).map(e=>O`
                          <div style="font-size:0.75em;font-weight:600;color:var(--wc-text-secondary);padding:8px 0 2px;${e.level>0?"border-top:1px solid var(--wc-border);margin-top:4px;":""}">
                            ${this._t("ui.card.steppedGroupHeader",{n:e.level+1})}
                          </div>
                          ${Array.from({length:e.size},(t,i)=>{const n=e.start+i,a=this._zonePanelWines.find(e=>(e.depth||0)===n),s=a?Le[a.type]||Le.red:"",o=a?.disposition||"",r="D"===o?"drink":"H"===o?"hold":"P"===o?"past":"",l=`stepped-${n}`,d=a?.id===this._highlightWineId;return O`
                              <div
                                id=${d?"highlight-slot":U}
                                class="depth-slot ${a?"filled":"empty"} ${this._dimmedSlot(a)} ${this._zonePanelDragOverKey===l?"drag-over":""} ${d?"highlight":""}"
                                draggable=${a?"true":"false"}
                                @click=${()=>this._onZonePanelSlotClick(n,a)}
                                @dragstart=${a?e=>this._onZonePanelDragStart(e,a):U}
                                @dragend=${a?()=>this._onZonePanelDragEnd():U}
                                @dragover=${e=>this._onZonePanelDragOver(e,l)}
                                @dragleave=${()=>this._zonePanelDragOverKey=null}
                                @drop=${e=>this._onZonePanelBoxReorder(e,n,a)}
                              >
                                <span
                                  class="depth-slot-delete"
                                  title="${this._t("ui.card.deleteThisSlot")}"
                                  @click=${e=>{e.stopPropagation(),this._deleteZoneSlot(n)}}
                                >✕</span>
                                <div class="depth-slot-label">${this._t("ui.card.slot",{n:i+1})}</div>
                                ${a?O`
                                      <div class="depth-slot-wine" style="border-left: 4px solid ${s}">
                                        <div class="depth-slot-avatar">
                                          ${a.image_url?O`<img class="depth-slot-thumb" src="${a.image_url}" alt="" />`:O`<div class="depth-slot-dot" style="background: ${s}"></div>`}
                                          ${this._dispositionBadge(r,o)}
                                        </div>
                                        <div class="depth-slot-info">
                                          <div class="depth-slot-name">${a.name}</div>
                                          <div class="depth-slot-meta">
                                            ${a.vintage||this._t("ui.common.nonVintage")}${this._sizeTag(a)}
                                            ${a.rating?O` · ★${a.rating}`:U}
                                            ${a.price?O` · ${this._money(a.price)}`:U}
                                          </div>
                                        </div>
                                      </div>
                                    `:O`
                                      <div class="depth-slot-empty">
                                        <span class="depth-slot-plus">+</span>
                                        <span>${this._t("ui.common.empty")}</span>
                                      </div>
                                    `}
                              </div>
                            `})}
                        `)}
                      `:O`
                        <!-- Box mode: slots grouped by box -->
                        ${(()=>{const e=this._zonePanelStorageRow?.boxes||[this._zonePanelCapacity];let t=0;return e.map((i,n)=>{const a=t;return t+=i,O`
                              ${e.length>1?O`<div style="font-size:0.75em;font-weight:600;color:var(--wc-text-secondary);padding:8px 0 2px;${n>0?"border-top:1px solid var(--wc-border);margin-top:4px;":""}">
                                    ${this._t("ui.card.boxHeader",{n:n+1,size:i})}
                                  </div>`:U}
                              ${Array.from({length:i},(e,t)=>{const i=a+t,n=this._zonePanelWines.find(e=>(e.depth||0)===i),s=n?Le[n.type]||Le.red:"",o=n?.disposition||"",r="D"===o?"drink":"H"===o?"hold":"P"===o?"past":"",l=`box-${i}`,d=n?.id===this._highlightWineId;return O`
                                  <div
                                    id=${d?"highlight-slot":U}
                                    class="depth-slot ${n?"filled":"empty"} ${this._dimmedSlot(n)} ${this._zonePanelDragOverKey===l?"drag-over":""} ${d?"highlight":""}"
                                    draggable=${n?"true":"false"}
                                    @click=${()=>this._onZonePanelSlotClick(i,n)}
                                    @dragstart=${n?e=>this._onZonePanelDragStart(e,n):U}
                                    @dragend=${n?()=>this._onZonePanelDragEnd():U}
                                    @dragover=${e=>this._onZonePanelDragOver(e,l)}
                                    @dragleave=${()=>this._zonePanelDragOverKey=null}
                                    @drop=${e=>this._onZonePanelBoxReorder(e,i,n)}
                                  >
                                    <span
                                      class="depth-slot-delete"
                                      title="${this._t("ui.card.deleteThisSlot")}"
                                      @click=${e=>{e.stopPropagation(),this._deleteZoneSlot(i)}}
                                    >✕</span>
                                    <div class="depth-slot-label">${this._t("ui.card.slot",{n:t+1})}</div>
                                    ${n?O`
                                          <div class="depth-slot-wine" style="border-left: 4px solid ${s}">
                                            <div class="depth-slot-avatar">
                                              ${n.image_url?O`<img class="depth-slot-thumb" src="${n.image_url}" alt="" />`:O`<div class="depth-slot-dot" style="background: ${s}"></div>`}
                                              ${this._dispositionBadge(r,o)}
                                            </div>
                                            <div class="depth-slot-info">
                                              <div class="depth-slot-name">${n.name}</div>
                                              <div class="depth-slot-meta">
                                                ${n.vintage||this._t("ui.common.nonVintage")}${this._sizeTag(n)}
                                                ${n.rating?O` · ★${n.rating}`:U}
                                                ${n.price?O` · ${this._money(n.price)}`:U}
                                              </div>
                                            </div>
                                          </div>
                                        `:O`
                                          <div class="depth-slot-empty">
                                            <span class="depth-slot-plus">+</span>
                                            <span>${this._t("ui.common.empty")}</span>
                                          </div>
                                        `}
                                  </div>
                                `})}
                            `})})()}
                        <div class="depth-panel-add-box">
                          <select
                            .value=${String(this._zonePanelNewBoxSize)}
                            @change=${e=>this._zonePanelNewBoxSize=parseInt(e.target.value,10)}
                          >
                            ${Ce.map(e=>O`<option value=${e} ?selected=${e===this._zonePanelNewBoxSize}>${this._t("ui.rack.boxSizeOption",{s:e})}</option>`)}
                          </select>
                          <div class="depth-panel-grow" @click=${this._addBoxSlot}>
                            <span class="depth-slot-plus">+</span> ${this._t("ui.card.addBox")}
                          </div>
                        </div>
                      `}
                </div>
              </div>
            `:U}

        <!-- Rack Panel (grid-slot cabinets: list + reorder), harmonized with Bulk/Box -->
        ${this._rackPanelOpen?O`
              <div class="depth-panel-backdrop ${this._rackPanelDragWineId?"drag-through":""}" @click=${this._closeRackPanel}></div>
              <div class="depth-panel open">
                <div class="depth-panel-header">
                  <span class="depth-panel-title">
                    ${this._rackPanelCabinet?.name}
                    <span class="depth-panel-subtitle">
                      ${this._t("ui.card.rackPanelBottlesCount",{n:this._rackPanelWines.length,max:this._getRackSlots().length})}
                    </span>
                  </span>
                  <button class="depth-panel-close" title="${this._t("ui.common.close")}" aria-label="${this._t("ui.common.close")}" @click=${this._closeRackPanel}>${ue}</button>
                </div>
                <div class="depth-panel-slots">
                  ${this._getRackSlots().map(({row:e,col:t},i)=>{const n=this._rackPanelWines.filter(i=>i.row===e&&i.col===t),a=n.length>0?n.sort((e,t)=>(e.depth||0)-(t.depth||0))[0]:void 0,s=a?Le[a.type]||Le.red:"",o=a?.disposition||"",r="D"===o?"drink":"H"===o?"hold":"P"===o?"past":"",l=`rack-${e}-${t}`,d=n.some(e=>e.id===this._highlightWineId);return O`
                      <div
                        id=${d?"highlight-slot":U}
                        class="depth-slot ${a?"filled":"empty"} ${this._dimmedSlot(a)} ${this._rackPanelDragOverKey===l?"drag-over":""} ${d?"highlight":""}"
                        draggable=${a?"true":"false"}
                        @click=${()=>this._onRackPanelSlotClick(e,t,a)}
                        @dragstart=${a?e=>this._onRackPanelDragStart(e,a):U}
                        @dragend=${a?()=>this._onRackPanelDragEnd():U}
                        @dragover=${e=>this._onRackPanelDragOver(e,l)}
                        @dragleave=${()=>this._rackPanelDragOverKey=null}
                        @drop=${i=>this._onRackPanelReorder(i,e,t,a)}
                      >
                        ${this._isLastRackSlot(e,t)?O`
                              <span
                                class="depth-slot-delete"
                                title="${this._t("ui.card.deleteThisSlot")}"
                                @click=${i=>{i.stopPropagation(),this._deleteRackSlot(e,t)}}
                              >✕</span>
                            `:U}
                        <div class="depth-slot-label">${this._t("ui.card.slot",{n:i+1})}</div>
                        ${a?O`
                              <div class="depth-slot-wine" style="border-left: 4px solid ${s}">
                                <div class="depth-slot-avatar">
                                  ${a.image_url?O`<img class="depth-slot-thumb" src="${a.image_url}" alt="" />`:O`<div class="depth-slot-dot" style="background: ${s}"></div>`}
                                  ${this._dispositionBadge(r,o)}
                                </div>
                                <div class="depth-slot-info">
                                  <div class="depth-slot-name">${a.name}</div>
                                  <div class="depth-slot-meta">
                                    ${a.vintage||this._t("ui.common.nonVintage")}${this._sizeTag(a)}
                                    ${a.rating?O` · ★${a.rating}`:U}
                                    ${n.length>1?O` · ${this._t("ui.card.deepSuffix",{n:n.length})}`:U}
                                  </div>
                                </div>
                              </div>
                            `:O`
                              <div class="depth-slot-empty">
                                <span class="depth-slot-plus">+</span>
                                <span>${this._t("ui.common.empty")}</span>
                              </div>
                            `}
                      </div>
                    `})}
                  <div class="depth-panel-grow" @click=${this._addRackSlot}>
                    <span class="depth-slot-plus">+</span> ${this._t("ui.card.addSlot")}
                  </div>
                </div>
              </div>
            `:U}

        <!-- Shelf Panel (shelf-style cabinets: every board/lane, list + reorder) -->
        ${this._shelfPanelOpen?O`
              <div class="depth-panel-backdrop ${this._shelfPanelDragWineId?"drag-through":""}" @click=${this._closeShelfPanel}></div>
              <div class="depth-panel open">
                <div class="depth-panel-header">
                  <span class="depth-panel-title">
                    ${this._shelfPanelCabinet?.name}
                    <span class="depth-panel-subtitle">
                      ${this._t("ui.card.rackPanelBottlesCount",{n:this._shelfPanelWines.length,max:this._getShelfPanelRows().reduce((e,t)=>e+(t.capacity||0),0)})}
                    </span>
                  </span>
                  <button class="depth-panel-close" title="${this._t("ui.common.close")}" aria-label="${this._t("ui.common.close")}" @click=${this._closeShelfPanel}>${ue}</button>
                </div>
                <div class="depth-panel-slots">
                  ${this._getShelfPanelRows().map(e=>{const t=`storage-${e.row}`,i=Be(e.shelf_levels);return O`
                      ${this._getShelfPanelRows().length>1?O`<div style="font-size:0.8em;font-weight:700;color:var(--wc-text-secondary);padding:8px 0 2px;">
                            ${e.name||this._t("wineLocation.storage")}
                          </div>`:U}
                      ${i.map(e=>O`
                        <div style="font-size:0.75em;font-weight:600;color:var(--wc-text-secondary);padding:8px 0 2px;${e.level>0||"back"===e.lane?"border-top:1px solid var(--wc-border);margin-top:4px;":""}">
                          ${this._t("ui.card.shelfGroupHeader",{n:e.level+1,lane:"front"===e.lane?this._t("ui.card.shelfFront"):this._t("ui.card.shelfBack")})}
                        </div>
                        ${Array.from({length:e.size},(i,n)=>{const a=e.start+n,s=this._shelfPanelWines.find(e=>e.zone===t&&(e.depth||0)===a),o=s?Le[s.type]||Le.red:"",r=s?.disposition||"",l="D"===r?"drink":"H"===r?"hold":"P"===r?"past":"",d=`${t}-${a}`,c=s?.id===this._highlightWineId;return O`
                            <div
                              id=${c?"highlight-slot":U}
                              class="depth-slot ${s?"filled":"empty"} ${this._dimmedSlot(s)} ${this._shelfPanelDragOverKey===d?"drag-over":""} ${c?"highlight":""}"
                              draggable=${s?"true":"false"}
                              @click=${()=>this._onShelfPanelSlotClick(t,a,s)}
                              @dragstart=${s?e=>this._onShelfPanelDragStart(e,s):U}
                              @dragend=${s?()=>this._onShelfPanelDragEnd():U}
                              @dragover=${e=>this._onShelfPanelDragOver(e,d)}
                              @dragleave=${()=>this._shelfPanelDragOverKey=null}
                              @drop=${e=>this._onShelfPanelDrop(e,t,a,s)}
                            >
                              <div class="depth-slot-label">${this._t("ui.card.slot",{n:n+1})}</div>
                              ${s?O`
                                    <div class="depth-slot-wine" style="border-left: 4px solid ${o}">
                                      <div class="depth-slot-avatar">
                                        ${s.image_url?O`<img class="depth-slot-thumb" src="${s.image_url}" alt="" />`:O`<div class="depth-slot-dot" style="background: ${o}"></div>`}
                                        ${this._dispositionBadge(l,r)}
                                      </div>
                                      <div class="depth-slot-info">
                                        <div class="depth-slot-name">${s.name}</div>
                                        <div class="depth-slot-meta">
                                          ${s.vintage||this._t("ui.common.nonVintage")}${this._sizeTag(s)}
                                          ${s.rating?O` · ★${s.rating}`:U}
                                          ${s.price?O` · ${this._money(s.price)}`:U}
                                        </div>
                                      </div>
                                    </div>
                                  `:O`
                                    <div class="depth-slot-empty">
                                      <span class="depth-slot-plus">+</span>
                                      <span>${this._t("ui.common.empty")}</span>
                                    </div>
                                  `}
                            </div>
                          `})}
                      `)}
                    `})}
                </div>
              </div>
            `:U}

        <!-- Toast -->
        ${this._toast?O`<div class="toast ${this._copiedWine||this._movingWine||this._movingBuyListItem?"above-banner":""}">${this._toast}</div>`:U}
    `}_cabinetColumnsStyle(){const e=this._config?.cabinets_per_row;return null==e?"":`--wc-cabinet-columns: repeat(${e}, minmax(0, 1fr));`}getCardSize(){return 6}};Ra.styles=[ve,o`
      /* Glass palette, declared here only (not in sharedStyles) so every
         dialog inherits it from the card instead of resetting it.
         glass-dark is set by _syncGlassMode() from the theme's text colour. */
      :host {
        display: block;
        --wc-glass-scrim: linear-gradient(rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.3));
        --wc-glass-surface: rgba(250, 248, 247, 0.84);
        --wc-glass-solid: #faf8f7;
        --wc-glass-field: rgba(255, 255, 255, 0.6);
        --wc-glass-line: rgba(0, 0, 0, 0.1);
        --wc-glass-edge: rgba(255, 255, 255, 0.7);
        --wc-glass-sheen: inset 0 1px 0 rgba(255, 255, 255, 0.75);
      }

      :host([glass-dark]) {
        --wc-glass-scrim: linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35));
        --wc-glass-surface: rgba(32, 28, 32, 0.82);
        --wc-glass-solid: #201c20;
        --wc-glass-field: rgba(0, 0, 0, 0.28);
        --wc-glass-line: rgba(255, 255, 255, 0.12);
        --wc-glass-edge: rgba(255, 255, 255, 0.14);
        --wc-glass-sheen: inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }

      /* clip, not hidden: hidden would make the card a scroll container and
         pin .card-bg's sticky positioning to the card instead of the page. */
      ha-card {
        overflow: clip;
        isolation: isolate;
      }

      /* Room for the floating copy/move banner, so it never sits on top of
         the last row of cells. */
      ha-card.mode-armed {
        padding-bottom: calc(72px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));
      }

      /* The card paints its own background, one screen tall, sticking to
         the viewport while the card scrolls past. A glass theme otherwise
         shows the dashboard wallpaper through a transparent card, and how
         that wallpaper lands depends on how tall the card is — so All
         Sections (tall) and a single rack (short) looked different.
         Default: the theme's own wallpaper, blurred like the theme's frosted
         cards; with no wallpaper this is empty and nothing changes. A
         background uploaded in Settings replaces it (.custom). */
      .card-bg {
        position: sticky;
        top: 0;
        height: 100vh;
        margin-bottom: -100vh;
        z-index: -1;
        pointer-events: none;
        overflow: hidden;
        border-radius: inherit;
      }

      .card-bg::before {
        content: "";
        position: absolute;
        inset: -24px;
        background: var(--lovelace-background, var(--background-image, none));
        background-size: cover;
        background-position: center;
        /* The theme's "fixed" would size the picture to the viewport on some
           browsers and to the whole page on others (iOS ignores fixed). */
        background-attachment: scroll;
        filter: blur(8px) saturate(1.25);
      }

      .card-bg.custom::before {
        inset: 0;
        background: var(--wc-glass-scrim), var(--wc-card-bg-image) center / cover no-repeat;
        filter: none;
      }

      /* The batch analysis chooser's two options (AI / Vivino). */
      .batch-choice {
        display: flex;
        flex-direction: column;
        gap: 2px;
        border: none;
        border-radius: 10px;
        padding: 10px 14px;
        color: #fff;
        cursor: pointer;
        text-align: left;
        font-size: 0.9em;
        font-weight: 500;
      }
      .batch-choice small {
        font-size: 0.8em;
        font-weight: 400;
        opacity: 0.85;
      }

      /* Pending Vivino removals: pick-a-bottle panel */
      .removal-panel {
        border: 1px solid #ff6d00;
        background: rgba(255, 109, 0, 0.08);
        border-radius: 8px;
        padding: 10px 12px;
        margin: 8px 16px;
      }

      .removal-panel-title {
        font-weight: 600;
        font-size: 0.85em;
        margin-bottom: 6px;
        color: var(--wc-text);
      }

      .removal-entry {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        padding: 6px 8px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.85em;
        color: var(--wc-text);
      }

      .removal-entry:hover {
        background: rgba(255, 109, 0, 0.15);
      }

      .removal-entry.active {
        background: rgba(255, 109, 0, 0.25);
        box-shadow: inset 0 0 0 1px #ff6d00;
      }

      .removal-count {
        color: #ff6d00;
        font-weight: 600;
        white-space: nowrap;
      }

      .removal-hint {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        margin-top: 6px;
      }

      .conflict-title {
        margin-top: 8px;
        color: #d32f2f;
      }

      .removal-entry.conflict.active {
        background: rgba(211, 47, 47, 0.15);
        box-shadow: inset 0 0 0 1px #d32f2f;
      }

      .conflict-confirm {
        background: #e65100;
        font-size: 0.8em;
        padding: 6px 12px;
        margin: 4px 0 6px;
      }

      .conflict-confirm:disabled {
        opacity: 0.6;
        cursor: wait;
      }

      .header-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px 16px;
        padding: 16px 16px 8px;
      }

      /* Cellar stats sit right beside the title, taking the free space so
         the action buttons stay pushed to the right edge. */
      .header-row .stats-bar {
        flex: 1 1 auto;
        flex-wrap: wrap;
        gap: 4px 16px;
        padding: 0;
        min-width: 0;
      }

      .title {
        font-size: 1.3em;
        font-weight: 600;
        color: var(--wc-text);
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .title-icon {
        font-size: 1.2em;
      }

      .title-text {
        display: flex;
        flex-direction: column;
        gap: 0;
      }

      .title-credit {
        font-size: 0.45em;
        font-weight: 400;
        color: var(--wc-text-secondary);
      }

      .header-actions {
        display: flex;
        margin-left: auto;
        gap: 4px;
        align-items: stretch;
        flex-wrap: wrap;
        justify-content: flex-end;
      }

      /* A label too long for its button goes onto a second line rather
         than running out of it. */
      .header-actions .btn {
        justify-content: center;
        text-align: center;
        line-height: 1.2;
      }

      .cabinets-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 12px;
        padding: 12px 16px 16px;
      }

      /* A wide rack scrolls inside its own frame instead of widening the
         whole column. */
      .cabinets-row > cabinet-grid {
        min-width: 0;
      }

      .wine-list {
        padding: 0 16px 16px;
      }

      .wine-list-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px;
        border-radius: 10px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .wine-list-item:hover {
        background: var(--wc-hover);
      }

      /* A held finger must neither select the text nor open the image menu. */
      .unassigned-row {
        flex-wrap: wrap;
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
      }

      .unassigned-row .wine-list-info {
        flex: 1;
        min-width: 0;
      }

      .unassigned-place {
        flex-basis: 100%;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 10px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .unassigned-place .btn {
        font-size: 1em;
        padding: 6px 12px;
      }

      cabinet-grid {
        scroll-margin-top: 72px; /* Home Assistant's own header */
      }

      .wine-list-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .wine-list-thumb {
        width: 36px;
        height: 48px;
        border-radius: 4px;
        object-fit: cover;
        flex-shrink: 0;
      }

      .wine-list-info {
        flex: 1;
        min-width: 0;
      }

      .wine-list-name {
        font-weight: 500;
        font-size: 0.95em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .wine-list-meta {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .wine-list-location {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        text-align: right;
      }

      .empty-state {
        text-align: center;
        padding: 40px 20px;
        color: var(--wc-text-secondary);
      }

      .empty-state-icon {
        font-size: 3em;
        margin-bottom: 8px;
      }

      .loading {
        text-align: center;
        padding: 40px;
        color: var(--wc-text-secondary);
      }

      /* Copy/move/place modes float at the bottom of the screen: they stay
         armed while you scroll the cellar, so the way out has to stay in view
         too (an inline banner at the top was easy to scroll past on mobile).
         Below the dialogs (999), above the grid. */
      .copy-banner,
      .buy-list-banner {
        position: fixed;
        left: 50%;
        bottom: calc(16px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));
        transform: translateX(-50%);
        z-index: 900;
        box-sizing: border-box;
        width: max-content;
        max-width: calc(100vw - 32px);
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 8px 8px 16px;
        border-radius: 999px;
        font-size: 0.9em;
        color: #fff;
        background: rgba(46, 125, 50, 0.92);
        border: 1px solid rgba(255, 255, 255, 0.18);
        -webkit-backdrop-filter: var(--wc-blur);
        backdrop-filter: var(--wc-blur);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        animation: fadeIn 0.2s ease;
      }

      .copy-banner span,
      .buy-list-banner span {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .copy-banner button,
      .buy-list-banner button {
        flex-shrink: 0;
        background: #fff;
        border: none;
        color: #2e7d32;
        border-radius: 999px;
        padding: 6px 14px;
        cursor: pointer;
        font-size: 0.9em;
        font-weight: 600;
        white-space: nowrap;
      }

      .buy-list-banner {
        background: rgba(230, 81, 0, 0.92);
      }

      .buy-list-banner button {
        color: #e65100;
      }

      /* Keep toasts clear of a floating mode banner. */
      .toast.above-banner {
        bottom: calc(80px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));
      }

      .toast {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(30, 26, 30, 0.82);
        -webkit-backdrop-filter: var(--wc-blur);
        backdrop-filter: var(--wc-blur);
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        color: #fff;
        padding: 10px 20px;
        border-radius: 999px;
        font-size: 0.9em;
        z-index: 1000;
        animation: fadeIn 0.2s;
        pointer-events: none;
      }

      .buy-list-view {
        padding: 0 16px 16px;
      }

      .buy-list-card {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        margin-bottom: 8px;
        transition: background 0.2s;
      }

      .buy-list-card:hover {
        background: rgba(255, 255, 255, 0.04);
      }

      .bl-info {
        flex: 1;
        min-width: 0;
      }

      .bl-name {
        font-weight: 600;
        font-size: 0.9em;
        color: var(--wc-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .bl-meta {
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        margin-top: 2px;
      }

      .bl-actions {
        display: flex;
        gap: 6px;
        flex-shrink: 0;
      }

      .bl-cellar-btn {
        background: #2e7d32;
        color: #fff;
        border: none;
        border-radius: 6px;
        font-size: 0.75em;
        padding: 4px 8px;
        cursor: pointer;
        white-space: nowrap;
      }

      .bl-cellar-btn:hover { background: #1b5e20; }

      .bl-remove-btn {
        background: #c62828;
        color: #fff;
        border: none;
        border-radius: 6px;
        font-size: 0.75em;
        padding: 4px 8px;
        cursor: pointer;
        white-space: nowrap;
      }

      .bl-remove-btn:hover { background: #b71c1c; }

      /* The arrangement count is the only stat you can act on, and it is only
         there at all when the cellar has something to say. */
      .stat-action {
        cursor: pointer;
        border-radius: 6px;
        padding: 2px 8px;
        margin: -2px 0;
        border: 1px solid var(--wc-border);
        transition: all 0.15s;
      }

      .stat-action:hover {
        border-color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.08);
      }

      /* Phone: stack cabinets vertically */
      @media (max-width: 599px) {
        .header-row {
          padding: 12px 12px 6px;
          flex-wrap: wrap;
          gap: 8px;
        }
        .title {
          font-size: 1.1em;
        }
        /* The header buttons get their own rows under the title, three to a
           row sharing it equally, instead of a stack beside it. The
           !important beats the buttons' inline padding/font-size. */
        .header-actions {
          flex: 1 1 100%;
          flex-wrap: wrap;
        }
        .header-actions .btn {
          flex: 1 1 calc((100% - 16px) / 3);
          min-width: 0;
          padding: 6px 4px !important;
          font-size: 0.8em !important;
          justify-content: center;
          text-align: center;
          white-space: normal;
          overflow-wrap: anywhere;
        }
        /* Phone: title, then the stats on their own row, then the buttons. */
        .header-row .stats-bar {
          flex: 1 1 100%;
          gap: 4px 12px;
          padding: 0;
          font-size: 0.8em;
        }
        .cabinets-row {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          padding: 8px 12px 12px;
        }
        .cabinets-row > cabinet-grid:not(.paired) {
          grid-column: 1 / -1 !important;
        }
        .wine-list-item {
          padding: 8px;
          gap: 8px;
        }
        .btn-primary {
          padding: 6px 12px;
          font-size: 0.85em;
        }
      }

      /* Tablet: 2 cabinets side by side */
      @media (min-width: 600px) and (max-width: 1023px) {
        .cabinets-row {
          grid-template-columns: var(--wc-cabinet-columns, repeat(2, 1fr));
          gap: 12px;
        }
      }

      /* Desktop: all cabinets side by side */
      @media (min-width: 1024px) {
        .cabinets-row {
          grid-template-columns: var(--wc-cabinet-columns, repeat(auto-fit, minmax(280px, 1fr)));
          gap: 16px;
        }
      }

      /* Touch: finger-sized header and list controls. Rack sizing is left
         to the width queries above — forcing wider cabinets here made every
         bottle far too large on a tablet. */
      @media (pointer: coarse) {
        .stat-action {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          padding: 0 12px;
          margin: 0;
        }
        .stats-bar {
          align-items: center;
        }
        .header-actions {
          gap: 8px;
        }
        .wine-list-item,
        .removal-entry {
          min-height: 52px;
        }
      }
    `,be],e([he({attribute:!1})],Ra.prototype,"hass",null),e([pe()],Ra.prototype,"_config",void 0),e([pe()],Ra.prototype,"_wines",void 0),e([pe()],Ra.prototype,"_cabinets",void 0),e([pe()],Ra.prototype,"_stats",void 0),e([pe()],Ra.prototype,"_activeTab",void 0),e([pe()],Ra.prototype,"_searchQuery",void 0),e([pe()],Ra.prototype,"_searchFilter",void 0),e([pe()],Ra.prototype,"_selectedWine",void 0),e([pe()],Ra.prototype,"_showDetail",void 0),e([pe()],Ra.prototype,"_detailMode",void 0),e([pe()],Ra.prototype,"_showAddDialog",void 0),e([pe()],Ra.prototype,"_addPreselect",void 0),e([pe()],Ra.prototype,"_loading",void 0),e([pe()],Ra.prototype,"_showRackSettings",void 0),e([pe()],Ra.prototype,"_copiedWine",void 0),e([pe()],Ra.prototype,"_movingWine",void 0),e([pe()],Ra.prototype,"_placingWineId",void 0),e([pe()],Ra.prototype,"_analyzing",void 0),e([pe()],Ra.prototype,"_batchVivino",void 0),e([pe()],Ra.prototype,"_showBatchVivinoConfirm",void 0),e([pe()],Ra.prototype,"_showBatchAiConfirm",void 0),e([pe()],Ra.prototype,"_showBatchChooser",void 0),e([pe()],Ra.prototype,"_batchAiFallback",void 0),e([pe()],Ra.prototype,"_vivinoSyncing",void 0),e([pe()],Ra.prototype,"_toast",void 0),e([pe()],Ra.prototype,"_hasGemini",void 0),e([pe()],Ra.prototype,"_hasVivinoAccount",void 0),e([pe()],Ra.prototype,"_vivinoMode",void 0),e([pe()],Ra.prototype,"_pendingRemovals",void 0),e([pe()],Ra.prototype,"_removalFocusVid",void 0),e([pe()],Ra.prototype,"_removalConfirmWine",void 0),e([pe()],Ra.prototype,"_vivinoConflicts",void 0),e([pe()],Ra.prototype,"_conflictFocusVid",void 0),e([pe()],Ra.prototype,"_conflictConfirmVid",void 0),e([pe()],Ra.prototype,"_conflictResolving",void 0),e([pe()],Ra.prototype,"_metadataLanguage",void 0),e([pe()],Ra.prototype,"_metadataLanguageSetting",void 0),e([pe()],Ra.prototype,"_haLanguage",void 0),e([pe()],Ra.prototype,"_metadataCurrencySetting",void 0),e([pe()],Ra.prototype,"_haCurrency",void 0),e([pe()],Ra.prototype,"_supportedLanguages",void 0),e([pe()],Ra.prototype,"_metadataCurrency",void 0),e([pe()],Ra.prototype,"_supportedCurrencies",void 0),e([pe()],Ra.prototype,"_aiFallbackAlways",void 0),e([pe()],Ra.prototype,"_vivinoKeepPhoto",void 0),e([pe()],Ra.prototype,"_enableWhisky",void 0),e([pe()],Ra.prototype,"_enableCider",void 0),e([pe()],Ra.prototype,"_bottleSizes",void 0),e([pe()],Ra.prototype,"_showVivinoAwards",void 0),e([pe()],Ra.prototype,"_defaultWineType",void 0),e([pe()],Ra.prototype,"_showVintage",void 0),e([pe()],Ra.prototype,"_quickAdd",void 0),e([pe()],Ra.prototype,"_addFromHeader",void 0),e([pe()],Ra.prototype,"_dispositionDisplay",void 0),e([pe()],Ra.prototype,"_drinkFilter",void 0),e([pe()],Ra.prototype,"_foodFilter",void 0),e([pe()],Ra.prototype,"_cardBackground",void 0),e([pe()],Ra.prototype,"_chamberingRoomSensor",void 0),e([pe()],Ra.prototype,"_chamberingTimeConstantMinutes",void 0),e([pe()],Ra.prototype,"_chamberingEquilibrationHours",void 0),e([pe()],Ra.prototype,"_showVivinoAiSettings",void 0),e([pe()],Ra.prototype,"_showWineList",void 0),e([pe()],Ra.prototype,"_showInventory",void 0),e([pe()],Ra.prototype,"_inventoryPairing",void 0),e([pe()],Ra.prototype,"_showArrangement",void 0),e([pe()],Ra.prototype,"_showPlacementPlan",void 0),e([pe()],Ra.prototype,"_dismissedArrangements",void 0),e([pe()],Ra.prototype,"_buyList",void 0),e([pe()],Ra.prototype,"_addToBuyListMode",void 0),e([pe()],Ra.prototype,"_movingBuyListItem",void 0),e([pe()],Ra.prototype,"_depthPanelOpen",void 0),e([pe()],Ra.prototype,"_depthPanelCabinet",void 0),e([pe()],Ra.prototype,"_depthPanelRow",void 0),e([pe()],Ra.prototype,"_depthPanelCol",void 0),e([pe()],Ra.prototype,"_depthPanelWines",void 0),e([pe()],Ra.prototype,"_depthPanelMaxDepth",void 0),e([pe()],Ra.prototype,"_zonePanelOpen",void 0),e([pe()],Ra.prototype,"_zonePanelCabinet",void 0),e([pe()],Ra.prototype,"_zonePanelZone",void 0),e([pe()],Ra.prototype,"_zonePanelType",void 0),e([pe()],Ra.prototype,"_zonePanelCapacity",void 0),e([pe()],Ra.prototype,"_zonePanelName",void 0),e([pe()],Ra.prototype,"_zonePanelWines",void 0),e([pe()],Ra.prototype,"_zonePanelStorageRow",void 0),e([pe()],Ra.prototype,"_zonePanelDragWineId",void 0),e([pe()],Ra.prototype,"_zonePanelDragOverKey",void 0),e([pe()],Ra.prototype,"_zonePanelNewBoxSize",void 0),e([pe()],Ra.prototype,"_rackPanelOpen",void 0),e([pe()],Ra.prototype,"_rackPanelCabinet",void 0),e([pe()],Ra.prototype,"_rackPanelWines",void 0),e([pe()],Ra.prototype,"_rackPanelDragWineId",void 0),e([pe()],Ra.prototype,"_rackPanelDragOverKey",void 0),e([pe()],Ra.prototype,"_shelfPanelOpen",void 0),e([pe()],Ra.prototype,"_shelfPanelCabinet",void 0),e([pe()],Ra.prototype,"_shelfPanelWines",void 0),e([pe()],Ra.prototype,"_shelfPanelDragWineId",void 0),e([pe()],Ra.prototype,"_shelfPanelDragOverKey",void 0),e([pe()],Ra.prototype,"_highlightWineId",void 0),e([pe()],Ra.prototype,"_confirmZoneSort",void 0),e([pe()],Ra.prototype,"_zoneSorting",void 0),Ra=e([le("wine-cellar-card")],Ra),window.customCards=window.customCards||[],window.customCards.push({type:"wine-cellar-card",name:"Cork Dork",description:"Track your wine collection with visual cabinet layout",preview:!0});export{Ra as WineCellarCard};
