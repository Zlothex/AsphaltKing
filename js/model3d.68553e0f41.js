(()=>{var Rh=0,Al=1,Ih=2;var F0=1,Ph=2,Hn=3,ci=0,en=1,jt=2,oi=0,as=1,El=2,Cl=3,Rl=4,Lh=5,Si=100,Dh=101,Uh=102,Nh=103,Fh=104,Oh=200,Bh=201,kh=202,zh=203,_a=204,ya=205,Vh=206,Hh=207,Gh=208,Wh=209,Xh=210,qh=211,Yh=212,Zh=213,Jh=214,va=0,Ma=1,ba=2,us=3,wa=4,Sa=5,Ta=6,Aa=7,O0=0,Kh=1,$h=2,ai=0,Qh=1,jh=2,tu=3,Gc=4,eu=5,nu=6,iu=7;var B0=300,fs=301,ds=302,Zs=303,Ea=304,fo=306,ps=1e3,Ei=1001,Ca=1002,ln=1003,su=1004;var dr=1005;var Rn=1006,Bo=1007;var Ci=1008;var Xn=1009,k0=1010,z0=1011,Js=1012,Wc=1013,Ri=1014,In=1015,ir=1016,Xc=1017,qc=1018,ms=1020,V0=35902,H0=1021,W0=1022,Sn=1023,X0=1024,q0=1025,cs=1026,gs=1027,Yc=1028,Zc=1029,Y0=1030,Jc=1031;var Kc=1033,kr=33776,zr=33777,Vr=33778,Hr=33779,Ra=35840,Ia=35841,Pa=35842,La=35843,Da=36196,Ua=37492,Na=37496,Fa=37808,Oa=37809,Ba=37810,ka=37811,za=37812,Va=37813,Ha=37814,Ga=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,Gr=36492,Ka=36494,$a=36495,Z0=36283,Qa=36284,ja=36285,tc=36286;var Wr=2300,ec=2301,ko=2302,Il=2400,Pl=2401,Ll=2402;var ru=3200,ou=3201;var J0=0,au=1,ri="",re="srgb",bs="srgb-linear",po="linear",ye="srgb";var Wi=7680;var Dl=519,cu=512,lu=513,hu=514,K0=515,uu=516,fu=517,du=518,pu=519,Ul=35044;var Nl="300 es",Gn=2e3,Xr=2001,li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zo=Math.PI/180,nc=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function mu(i,t){return(i%t+t)%t}function Vo(i,t,e){return(1-e)*i+e*t}function Ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],x=n[8],_=s[0],m=s[3],p=s[6],A=s[1],S=s[4],M=s[7],E=s[2],b=s[5],w=s[8];return r[0]=o*_+a*A+c*E,r[3]=o*m+a*S+c*b,r[6]=o*p+a*M+c*w,r[1]=l*_+h*A+f*E,r[4]=l*m+h*S+f*b,r[7]=l*p+h*M+f*w,r[2]=u*_+d*A+x*E,r[5]=u*m+d*S+x*b,r[8]=u*p+d*M+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,x=e*f+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ho.makeScale(t,e)),this}rotate(t){return this.premultiply(Ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ho=new Qt;function $0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gu(){let i=qr("canvas");return i.style.display="block",i}var Fl={};function Hs(i){i in Fl||(Fl[i]=!0,console.warn(i))}function xu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _u(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function yu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var he={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?po:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ol=[.64,.33,.3,.6,.15,.06],Bl=[.2126,.7152,.0722],kl=[.3127,.329],zl=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[bs]:{primaries:Ol,whitePoint:kl,transfer:po,toXYZ:zl,fromXYZ:Vl,luminanceCoefficients:Bl,workingColorSpaceConfig:{unpackColorSpace:re},outputColorSpaceConfig:{drawingBufferColorSpace:re}},[re]:{primaries:Ol,whitePoint:kl,transfer:ye,toXYZ:zl,fromXYZ:Vl,luminanceCoefficients:Bl,outputColorSpaceConfig:{drawingBufferColorSpace:re}}});var Xi,ic=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=qr("canvas")),Xi.width=t.width,Xi.height=t.height;let n=Xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vu=0,Yr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Go(s[o].image)):r.push(Go(s[o]))}else r=Go(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mu=0,nn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=Rn,o=Ci,a=Sn,c=Xn,l=i.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=ws(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==B0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ps:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ps:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=B0;nn.DEFAULT_ANISOTROPY=1;var De=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],x=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(d+1)/2,E=(p+1)/2,b=(h+u)/4,w=(f+_)/4,T=(x+m)/4;return S>M&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=w/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=w/r,s=T/r),this.set(n,s,r,e),this}let A=Math.sqrt((m-x)*(m-x)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-x)/A,this.y=(f-_)/A,this.z=(u-h)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Yr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=x,t[e+3]=_;return}if(f!==_||c!==u||l!==d||h!==x){let m=1-a,p=c*u+l*d+h*x+f*_,A=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let E=Math.sqrt(S),b=Math.atan2(E,p*A);m=Math.sin(m*b)/E,a=Math.sin(a*b)/E}let M=a*A;if(c=c*m+u*M,l=l*m+d*M,h=h*m+x*M,f=f*m+_*M,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*f+c*d-l*u,t[e+1]=c*x+h*u+l*f-a*d,t[e+2]=l*x+h*d+a*u-c*f,t[e+3]=h*x-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f+u*d*x;break;case"YZX":this._x=u*h*f+l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f-u*d*x;break;case"XZY":this._x=u*h*f-l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f+u*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wo.copy(this).projectOnVector(t),this.sub(Wo)}reflect(t){return this.sub(Wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wo=new G,Hl=new gn,Yn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),mr.subVectors(this.max,Fs),qi.subVectors(t.a,Fs),Yi.subVectors(t.b,Fs),Zi.subVectors(t.c,Fs),jn.subVectors(Yi,qi),ti.subVectors(Zi,Yi),xi.subVectors(qi,Zi);let e=[0,-jn.z,jn.y,0,-ti.z,ti.y,0,-xi.z,xi.y,jn.z,0,-jn.x,ti.z,0,-ti.x,xi.z,0,-xi.x,-jn.y,jn.x,0,-ti.y,ti.x,0,-xi.y,xi.x,0];return!Xo(e,qi,Yi,Zi,mr)||(e=[1,0,0,0,1,0,0,0,1],!Xo(e,qi,Yi,Zi,mr))?!1:(gr.crossVectors(jn,ti),e=[gr.x,gr.y,gr.z],Xo(e,qi,Yi,Zi,mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},On=[new G,new G,new G,new G,new G,new G,new G,new G],Mn=new G,pr=new Yn,qi=new G,Yi=new G,Zi=new G,jn=new G,ti=new G,xi=new G,Fs=new G,mr=new G,gr=new G,_i=new G;function Xo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_i.fromArray(i,r);let a=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),c=t.dot(_i),l=e.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var bu=new Yn,Os=new G,qo=new G,Ii=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(qo)),this.expandByPoint(Os.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new G,Yo=new G,xr=new G,ei=new G,Zo=new G,_r=new G,Jo=new G,Jr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yo.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(Yo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xr),a=ei.dot(this.direction),c=-ei.dot(xr),l=ei.lengthSq(),h=Math.abs(1-o*o),f,u,d,x;if(h>0)if(f=o*c-a,u=o*a-c,x=r*h,f>=0)if(u>=-x)if(u<=x){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=x?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yo).addScaledVector(xr,u),d}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){Zo.subVectors(e,t),_r.subVectors(n,t),Jo.crossVectors(Zo,_r);let o=this.direction.dot(Jo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,t);let c=a*this.direction.dot(_r.crossVectors(ei,_r));if(c<0)return null;let l=a*this.direction.dot(Zo.cross(ei));if(l<0||c+l>o)return null;let h=-a*ei.dot(Jo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,x,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,x,_,m)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,x,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),o=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,x=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+x*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,x=l*h,_=l*f;e[0]=u+_*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,x=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,x=a*h,_=a*f;e[0]=c*h,e[4]=x*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=x*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+x,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wu,t,Su)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ni.crossVectors(n,an),ni.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ni.crossVectors(n,an)),ni.normalize(),yr.crossVectors(an,ni),s[0]=ni.x,s[4]=yr.x,s[8]=an.x,s[1]=ni.y,s[5]=yr.y,s[9]=an.y,s[2]=ni.z,s[6]=yr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],x=n[2],_=n[6],m=n[10],p=n[14],A=n[3],S=n[7],M=n[11],E=n[15],b=s[0],w=s[4],T=s[8],y=s[12],g=s[1],v=s[5],R=s[9],I=s[13],D=s[2],H=s[6],V=s[10],$=s[14],U=s[3],N=s[7],O=s[11],k=s[15];return r[0]=o*b+a*g+c*D+l*U,r[4]=o*w+a*v+c*H+l*N,r[8]=o*T+a*R+c*V+l*O,r[12]=o*y+a*I+c*$+l*k,r[1]=h*b+f*g+u*D+d*U,r[5]=h*w+f*v+u*H+d*N,r[9]=h*T+f*R+u*V+d*O,r[13]=h*y+f*I+u*$+d*k,r[2]=x*b+_*g+m*D+p*U,r[6]=x*w+_*v+m*H+p*N,r[10]=x*T+_*R+m*V+p*O,r[14]=x*y+_*I+m*$+p*k,r[3]=A*b+S*g+M*D+E*U,r[7]=A*w+S*v+M*H+E*N,r[11]=A*T+S*R+M*V+E*O,r[15]=A*y+S*I+M*$+E*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],x=t[3],_=t[7],m=t[11],p=t[15];return x*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+_*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],x=t[12],_=t[13],m=t[14],p=t[15],A=f*m*l-_*u*l+_*c*d-a*m*d-f*c*p+a*u*p,S=x*u*l-h*m*l-x*c*d+o*m*d+h*c*p-o*u*p,M=h*_*l-x*f*l+x*a*d-o*_*d-h*a*p+o*f*p,E=x*f*c-h*_*c-x*a*u+o*_*u+h*a*m-o*f*m,b=e*A+n*S+s*M+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=A*w,t[1]=(_*u*r-f*m*r-_*s*d+n*m*d+f*s*p-n*u*p)*w,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*w,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*w,t[4]=S*w,t[5]=(h*m*r-x*u*r+x*s*d-e*m*d-h*s*p+e*u*p)*w,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*w,t[8]=M*w,t[9]=(x*f*r-h*_*r-x*n*d+e*_*d+h*n*p-e*f*p)*w,t[10]=(o*_*r-x*a*r+x*n*l-e*_*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*w,t[12]=E*w,t[13]=(h*_*s-x*f*s+x*n*u-e*_*u-h*n*m+e*f*m)*w,t[14]=(x*a*s-o*_*s-x*n*c+e*_*c+o*n*m-e*a*m)*w,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,x=r*f,_=o*h,m=o*f,p=a*f,A=c*l,S=c*h,M=c*f,E=n.x,b=n.y,w=n.z;return s[0]=(1-(_+p))*E,s[1]=(d+M)*E,s[2]=(x-S)*E,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(u+p))*b,s[6]=(m+A)*b,s[7]=0,s[8]=(x+S)*w,s[9]=(m-A)*w,s[10]=(1-(u+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ji.set(s[0],s[1],s[2]).length(),o=Ji.set(s[4],s[5],s[6]).length(),a=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let l=1/r,h=1/o,f=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,e.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Gn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,x;if(a===Gn)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Xr)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gn){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,d=(n+s)*h,x,_;if(a===Gn)x=(o+r)*f,_=-2*f;else if(a===Xr)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ji=new G,bn=new le,wu=new G(0,0,0),Su=new G(1,1,1),ni=new G,yr=new G,an=new G,Gl=new le,Wl=new gn,Pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tu=0,Xl=new G,Ki=new gn,kn=new le,vr=new G,Bs=new G,Au=new G,Eu=new gn,ql=new G(1,0,0),Yl=new G(0,1,0),Zl=new G(0,0,1),Jl={type:"added"},Cu={type:"removed"},$i={type:"childadded",child:null},Ko={type:"childremoved",child:null},$e=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Pn,n=new gn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Qt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis(Zl,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis(Zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vr.copy(t):vr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Bs,vr,this.up):kn.lookAt(vr,Bs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(kn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jl),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cu),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jl),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Eu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new G(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new G,zn=new G,$o=new G,Vn=new G,Qi=new G,ji=new G,Kl=new G,Qo=new G,jo=new G,ta=new G,ea=new De,na=new De,ia=new De,Ti=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),zn.subVectors(n,e),$o.subVectors(t,e);let o=wn.dot(wn),a=wn.dot(zn),c=wn.dot($o),l=zn.dot(zn),h=zn.dot($o),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ea.setScalar(0),na.setScalar(0),ia.setScalar(0),ea.fromBufferAttribute(t,e),na.fromBufferAttribute(t,n),ia.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ea,r.x),o.addScaledVector(na,r.y),o.addScaledVector(ia,r.z),o}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),zn.subVectors(t,e),wn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),wn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Qi.subVectors(s,n),ji.subVectors(r,n),Qo.subVectors(t,n);let c=Qi.dot(Qo),l=ji.dot(Qo);if(c<=0&&l<=0)return e.copy(n);jo.subVectors(t,s);let h=Qi.dot(jo),f=ji.dot(jo);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Qi,o);ta.subVectors(t,r);let d=Qi.dot(ta),x=ji.dot(ta);if(x>=0&&d<=x)return e.copy(r);let _=d*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(ji,a);let m=h*x-d*f;if(m<=0&&f-h>=0&&d-x>=0)return Kl.subVectors(r,s),a=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(Kl,a);let p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(Qi,o).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function sa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=mu(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sa(o,r,t+1/3),this.g=sa(o,r,t),this.b=sa(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=re){let n=Q0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=re){return he.fromWorkingColorSpace(Je.copy(this),t),Math.round(He(Je.r*255,0,255))*65536+Math.round(He(Je.g*255,0,255))*256+Math.round(He(Je.b*255,0,255))}getHexString(t=re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=re){he.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Mr);let n=Vo(ii.h,Mr.h,e),s=Vo(ii.s,Mr.s,e),r=Vo(ii.l,Mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Xt;Xt.NAMES=Q0;var Ru=0,Pi=class extends li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=ws(),this.name="",this.blending=as,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=ya,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==ya&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Li=class extends Pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=O0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new G,br=new ct,Jt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ul,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}};var Kr=class extends Jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $r=class extends Jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends Jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Iu=0,pn=new le,ra=new $e,ts=new G,cn=new Yn,ks=new Yn,ke=new G,ve=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($0(t)?$r:Kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return ra.lookAt(t),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ks.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(cn.min,ks.min),cn.expandByPoint(ke),ke.addVectors(cn.max,ks.max),cn.expandByPoint(ke)):(cn.expandByPoint(ks.min),cn.expandByPoint(ks.max))}cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ke.fromBufferAttribute(a,l),c&&(ts.fromBufferAttribute(t,l),ke.add(ts)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new G,c[T]=new G;let l=new G,h=new G,f=new G,u=new ct,d=new ct,x=new ct,_=new G,m=new G;function p(T,y,g){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,g),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),x.fromBufferAttribute(r,g),h.sub(l),f.sub(l),d.sub(u),x.sub(u);let v=1/(d.x*x.y-x.x*d.y);isFinite(v)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(v),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(v),a[T].add(_),a[y].add(_),a[g].add(_),c[T].add(m),c[y].add(m),c[g].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let T=0,y=A.length;T<y;++T){let g=A[T],v=g.start,R=g.count;for(let I=v,D=v+R;I<D;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new G,M=new G,E=new G,b=new G;function w(T){E.fromBufferAttribute(s,T),b.copy(E);let y=a[T];S.copy(y),S.sub(E.multiplyScalar(E.dot(y))).normalize(),M.crossVectors(b,y);let v=M.dot(c[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,v)}for(let T=0,y=A.length;T<y;++T){let g=A[T],v=g.start,R=g.count;for(let I=v,D=v+R;I<D;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,f=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,x=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)u[x++]=l[d++]}return new Jt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$l=new le,yi=new Jr,wr=new Ii,Ql=new G,Sr=new G,Tr=new G,Ar=new G,oa=new G,Er=new G,jl=new G,Cr=new G,Z=class extends $e{constructor(t=new ve,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(oa.fromBufferAttribute(f,t),o?Er.addScaledVector(oa,h):Er.addScaledVector(oa.sub(e),h))}e.add(Er)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(wr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(wr,Ql)===null||yi.origin.distanceToSquared(Ql)>(t.far-t.near)**2))&&($l.copy(r).invert(),yi.copy(t.ray).applyMatrix4($l),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let m=u[x],p=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=A,E=S;M<E;M+=3){let b=a.getX(M),w=a.getX(M+1),T=a.getX(M+2);s=Rr(this,p,t,n,l,h,f,b,w,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let A=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Rr(this,o,t,n,l,h,f,A,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let m=u[x],p=o[m.materialIndex],A=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=A,E=S;M<E;M+=3){let b=M,w=M+1,T=M+2;s=Rr(this,p,t,n,l,h,f,b,w,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let A=m,S=m+1,M=m+2;s=Rr(this,o,t,n,l,h,f,A,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pu(i,t,e,n,s,r,o,a){let c;if(t.side===en?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ci,a),c===null)return null;Cr.copy(a),Cr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Cr);return l<e.near||l>e.far?null:{distance:l,point:Cr.clone(),object:i}}function Rr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Sr),i.getVertexPosition(c,Tr),i.getVertexPosition(l,Ar);let h=Pu(i,t,e,n,Sr,Tr,Ar,jl);if(h){let f=new G;Ti.getBarycoord(jl,Sr,Tr,Ar,f),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,c,l,f,new ct)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,c,l,f,new ct)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,c,l,f,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new G,materialIndex:0};Ti.getNormal(Sr,Tr,Ar,u.normal),h.face=u,h.barycoord=f}return h}var Ne=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(f,2));function x(_,m,p,A,S,M,E,b,w,T,y){let g=M/w,v=E/T,R=M/2,I=E/2,D=b/2,H=w+1,V=T+1,$=0,U=0,N=new G;for(let O=0;O<V;O++){let k=O*v-I;for(let J=0;J<H;J++){let lt=J*g-R;N[_]=lt*A,N[m]=k*S,N[p]=D,l.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[p]=b>0?1:-1,h.push(N.x,N.y,N.z),f.push(J/w),f.push(1-O/T),$+=1}}for(let O=0;O<T;O++)for(let k=0;k<w;k++){let J=u+k+H*O,lt=u+k+H*(O+1),W=u+(k+1)+H*(O+1),j=u+(k+1)+H*O;c.push(J,lt,j),c.push(lt,W,j),U+=6}a.addGroup(d,U,y),d+=U,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Lu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function j0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Du={clone:xs,merge:Ke},Uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uu,this.fragmentShader=Nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Lu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qr=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new G,t0=new ct,e0=new ct,ze=class extends Qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,t0,e0),e.subVectors(e0,t0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},es=-90,ns=1,oc=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(es,ns,t,e);s.layers=this.layers,this.add(s);let r=new ze(es,ns,t,e);r.layers=this.layers,this.add(r);let o=new ze(es,ns,t,e);o.layers=this.layers,this.add(o);let a=new ze(es,ns,t,e);a.layers=this.layers,this.add(a);let c=new ze(es,ns,t,e);c.layers=this.layers,this.add(c);let l=new ze(es,ns,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},jr=class extends nn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ac=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ne(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:oi});r.uniforms.tEquirect.value=e;let o=new Z(s,r),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Rn),new oc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},aa=new G,Fu=new G,Ou=new Qt,mn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=aa.subVectors(n,e).cross(Fu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ou.getNormalMatrix(t),s=this.coplanarPoint(aa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vi=new Ii,Ir=new G,$s=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],x=s[9],_=s[10],m=s[11],p=s[12],A=s[13],S=s[14],M=s[15];if(n[0].setComponents(c-r,u-l,m-d,M-p).normalize(),n[1].setComponents(c+r,u+l,m+d,M+p).normalize(),n[2].setComponents(c+o,u+h,m+x,M+A).normalize(),n[3].setComponents(c-o,u-h,m-x,M-A).normalize(),n[4].setComponents(c-a,u-f,m-_,M-S).normalize(),e===Gn)n[5].setComponents(c+a,u+f,m+_,M+S).normalize();else if(e===Xr)n[5].setComponents(a,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ir.x=s.normal.x>0?t.max.x:t.min.x,Ir.y=s.normal.y>0?t.max.y:t.min.y,Ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function th(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bu(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<f.length;d++){let x=f[u],_=f[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,x=f.length;d<x;d++){let _=f[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Fe=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],x=[],_=[],m=[];for(let p=0;p<h;p++){let A=p*u-o;for(let S=0;S<l;S++){let M=S*f-r;x.push(M,-A,0),_.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){let S=A+l*p,M=A+l*(p+1),E=A+1+l*(p+1),b=A+1+l*p;d.push(S,M,b),d.push(M,E,b)}this.setIndex(d),this.setAttribute("position",new Se(x,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ju=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$u=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ju=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,lf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,uf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Lf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Of=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,kf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,td=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ed=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,nd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,id=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ad=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ld=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ud=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,md=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Md=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,bd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Td=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ad=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ed=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Rd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Id=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ld=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ud=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Zd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$d=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ep=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,np=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ip=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,op=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ap=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,up=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_p=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:ku,alphahash_pars_fragment:zu,alphamap_fragment:Vu,alphamap_pars_fragment:Hu,alphatest_fragment:Gu,alphatest_pars_fragment:Wu,aomap_fragment:Xu,aomap_pars_fragment:qu,batching_pars_vertex:Yu,batching_vertex:Zu,begin_vertex:Ju,beginnormal_vertex:Ku,bsdfs:$u,iridescence_fragment:Qu,bumpmap_pars_fragment:ju,clipping_planes_fragment:tf,clipping_planes_pars_fragment:ef,clipping_planes_pars_vertex:nf,clipping_planes_vertex:sf,color_fragment:rf,color_pars_fragment:of,color_pars_vertex:af,color_vertex:cf,common:lf,cube_uv_reflection_fragment:hf,defaultnormal_vertex:uf,displacementmap_pars_vertex:ff,displacementmap_vertex:df,emissivemap_fragment:pf,emissivemap_pars_fragment:mf,colorspace_fragment:gf,colorspace_pars_fragment:xf,envmap_fragment:_f,envmap_common_pars_fragment:yf,envmap_pars_fragment:vf,envmap_pars_vertex:Mf,envmap_physical_pars_fragment:Lf,envmap_vertex:bf,fog_vertex:wf,fog_pars_vertex:Sf,fog_fragment:Tf,fog_pars_fragment:Af,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Cf,lights_lambert_fragment:Rf,lights_lambert_pars_fragment:If,lights_pars_begin:Pf,lights_toon_fragment:Df,lights_toon_pars_fragment:Uf,lights_phong_fragment:Nf,lights_phong_pars_fragment:Ff,lights_physical_fragment:Of,lights_physical_pars_fragment:Bf,lights_fragment_begin:kf,lights_fragment_maps:zf,lights_fragment_end:Vf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Gf,logdepthbuf_pars_vertex:Wf,logdepthbuf_vertex:Xf,map_fragment:qf,map_pars_fragment:Yf,map_particle_fragment:Zf,map_particle_pars_fragment:Jf,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:$f,morphinstance_vertex:Qf,morphcolor_vertex:jf,morphnormal_vertex:td,morphtarget_pars_vertex:ed,morphtarget_vertex:nd,normal_fragment_begin:id,normal_fragment_maps:sd,normal_pars_fragment:rd,normal_pars_vertex:od,normal_vertex:ad,normalmap_pars_fragment:cd,clearcoat_normal_fragment_begin:ld,clearcoat_normal_fragment_maps:hd,clearcoat_pars_fragment:ud,iridescence_pars_fragment:fd,opaque_fragment:dd,packing:pd,premultiplied_alpha_fragment:md,project_vertex:gd,dithering_fragment:xd,dithering_pars_fragment:_d,roughnessmap_fragment:yd,roughnessmap_pars_fragment:vd,shadowmap_pars_fragment:Md,shadowmap_pars_vertex:bd,shadowmap_vertex:wd,shadowmask_pars_fragment:Sd,skinbase_vertex:Td,skinning_pars_vertex:Ad,skinning_vertex:Ed,skinnormal_vertex:Cd,specularmap_fragment:Rd,specularmap_pars_fragment:Id,tonemapping_fragment:Pd,tonemapping_pars_fragment:Ld,transmission_fragment:Dd,transmission_pars_fragment:Ud,uv_pars_fragment:Nd,uv_pars_vertex:Fd,uv_vertex:Od,worldpos_vertex:Bd,background_vert:kd,background_frag:zd,backgroundCube_vert:Vd,backgroundCube_frag:Hd,cube_vert:Gd,cube_frag:Wd,depth_vert:Xd,depth_frag:qd,distanceRGBA_vert:Yd,distanceRGBA_frag:Zd,equirect_vert:Jd,equirect_frag:Kd,linedashed_vert:$d,linedashed_frag:Qd,meshbasic_vert:jd,meshbasic_frag:tp,meshlambert_vert:ep,meshlambert_frag:np,meshmatcap_vert:ip,meshmatcap_frag:sp,meshnormal_vert:rp,meshnormal_frag:op,meshphong_vert:ap,meshphong_frag:cp,meshphysical_vert:lp,meshphysical_frag:hp,meshtoon_vert:up,meshtoon_frag:fp,points_vert:dp,points_frag:pp,shadow_vert:mp,shadow_frag:gp,sprite_vert:xp,sprite_frag:_p},St={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Cn={basic:{uniforms:Ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Xt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ke([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ke([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Xt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ke([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ke([St.points,St.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ke([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ke([St.common,St.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ke([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ke([St.sprite,St.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Ke([St.common,St.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Ke([St.lights,St.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Cn.physical={uniforms:Ke([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Pr={r:0,b:0,g:0},Mi=new Pn,yp=new le;function vp(i,t,e,n,s,r,o){let a=new Xt(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function x(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?e:t).get(S)),S}function _(A){let S=!1,M=x(A);M===null?p(a,c):M&&M.isColor&&(p(M,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,S){let M=x(S);M&&(M.isCubeTexture||M.mapping===fo)?(h===void 0&&(h=new Z(new Ne(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:xs(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(S.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yp.makeRotationFromEuler(Mi)),h.material.toneMapped=he.getTransfer(M.colorSpace)!==ye,(f!==M||u!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Z(new Fe(2,2),new Ln({name:"BackgroundMaterial",uniforms:xs(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=he.getTransfer(M.colorSpace)!==ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function p(A,S){A.getRGB(Pr,j0(i)),n.buffers.color.setClear(Pr.r,Pr.g,Pr.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,p(a,c)},render:_,addToRenderList:m}}function Mp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(g,v,R,I,D){let H=!1,V=f(I,R,v);r!==V&&(r=V,l(r.object)),H=d(g,I,R,D),H&&x(g,I,R,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(g,v,R,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function f(g,v,R){let I=R.wireframe===!0,D=n[g.id];D===void 0&&(D={},n[g.id]=D);let H=D[v.id];H===void 0&&(H={},D[v.id]=H);let V=H[I];return V===void 0&&(V=u(c()),H[I]=V),V}function u(g){let v=[],R=[],I=[];for(let D=0;D<e;D++)v[D]=0,R[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:R,attributeDivisors:I,object:g,attributes:{},index:null}}function d(g,v,R,I){let D=r.attributes,H=v.attributes,V=0,$=R.getAttributes();for(let U in $)if($[U].location>=0){let O=D[U],k=H[U];if(k===void 0&&(U==="instanceMatrix"&&g.instanceMatrix&&(k=g.instanceMatrix),U==="instanceColor"&&g.instanceColor&&(k=g.instanceColor)),O===void 0||O.attribute!==k||k&&O.data!==k.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function x(g,v,R,I){let D={},H=v.attributes,V=0,$=R.getAttributes();for(let U in $)if($[U].location>=0){let O=H[U];O===void 0&&(U==="instanceMatrix"&&g.instanceMatrix&&(O=g.instanceMatrix),U==="instanceColor"&&g.instanceColor&&(O=g.instanceColor));let k={};k.attribute=O,O&&O.data&&(k.data=O.data),D[U]=k,V++}r.attributes=D,r.attributesNum=V,r.index=I}function _(){let g=r.newAttributes;for(let v=0,R=g.length;v<R;v++)g[v]=0}function m(g){p(g,0)}function p(g,v){let R=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;R[g]=1,I[g]===0&&(i.enableVertexAttribArray(g),I[g]=1),D[g]!==v&&(i.vertexAttribDivisor(g,v),D[g]=v)}function A(){let g=r.newAttributes,v=r.enabledAttributes;for(let R=0,I=v.length;R<I;R++)v[R]!==g[R]&&(i.disableVertexAttribArray(R),v[R]=0)}function S(g,v,R,I,D,H,V){V===!0?i.vertexAttribIPointer(g,v,R,D,H):i.vertexAttribPointer(g,v,R,I,D,H)}function M(g,v,R,I){_();let D=I.attributes,H=R.getAttributes(),V=v.defaultAttributeValues;for(let $ in H){let U=H[$];if(U.location>=0){let N=D[$];if(N===void 0&&($==="instanceMatrix"&&g.instanceMatrix&&(N=g.instanceMatrix),$==="instanceColor"&&g.instanceColor&&(N=g.instanceColor)),N!==void 0){let O=N.normalized,k=N.itemSize,J=t.get(N);if(J===void 0)continue;let lt=J.buffer,W=J.type,j=J.bytesPerElement,it=W===i.INT||W===i.UNSIGNED_INT||N.gpuType===Wc;if(N.isInterleavedBufferAttribute){let tt=N.data,xt=tt.stride,vt=N.offset;if(tt.isInstancedInterleavedBuffer){for(let pt=0;pt<U.locationSize;pt++)p(U.location+pt,tt.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let pt=0;pt<U.locationSize;pt++)m(U.location+pt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let pt=0;pt<U.locationSize;pt++)S(U.location+pt,k/U.locationSize,W,O,xt*j,(vt+k/U.locationSize*pt)*j,it)}else{if(N.isInstancedBufferAttribute){for(let tt=0;tt<U.locationSize;tt++)p(U.location+tt,N.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let tt=0;tt<U.locationSize;tt++)m(U.location+tt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let tt=0;tt<U.locationSize;tt++)S(U.location+tt,k/U.locationSize,W,O,k*j,k/U.locationSize*tt*j,it)}}else if(V!==void 0){let O=V[$];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(U.location,O);break;case 3:i.vertexAttrib3fv(U.location,O);break;case 4:i.vertexAttrib4fv(U.location,O);break;default:i.vertexAttrib1fv(U.location,O)}}}}A()}function E(){T();for(let g in n){let v=n[g];for(let R in v){let I=v[R];for(let D in I)h(I[D].object),delete I[D];delete v[R]}delete n[g]}}function b(g){if(n[g.id]===void 0)return;let v=n[g.id];for(let R in v){let I=v[R];for(let D in I)h(I[D].object),delete I[D];delete v[R]}delete n[g.id]}function w(g){for(let v in n){let R=n[v];if(R[g.id]===void 0)continue;let I=R[g.id];for(let D in I)h(I[D].object),delete I[D];delete R[g.id]}}function T(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:A}}function bp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],u[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let x=0;for(let _=0;_<f;_++)x+=h[_]*u[_];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function wp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Sn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Xn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==In&&!T)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:E,maxSamples:b}}function Sp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mn,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let A=r?0:n,S=A*4,M=p.clippingState||null;c.value=M,M=h(x,u,S,d);for(let E=0;E!==S;++E)M[E]=e[E];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,x){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,x!==!0||m===null){let p=d+_*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=d;S!==_;++S,M+=4)o.copy(f[S]).applyMatrix4(A,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Tp(i){let t=new WeakMap;function e(o,a){return a===Zs?o.mapping=fs:a===Ea&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zs||a===Ea)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ac(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var to=class extends Qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rs=4,n0=[.125,.215,.35,.446,.526,.582],Ai=20,ca=new to,i0=new Xt,la=null,ha=0,ua=0,fa=!1,wi=(1+Math.sqrt(5))/2,is=1/wi,s0=[new G(-wi,is,0),new G(wi,is,0),new G(-is,0,wi),new G(is,0,wi),new G(0,wi,-is),new G(0,wi,is),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],_s=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){la=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(la,ha,ua),this._renderer.xr.enabled=fa,t.scissorTest=!1,Lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),la=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:ir,format:Sn,colorSpace:bs,depthBuffer:!1},s=r0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=r0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ap(r)),this._blurMaterial=Ep(r,t,e)}return s}_compileMaterial(t){let e=new Z(this._lodPlanes[0],t);this._renderer.compile(e,ca)}_sceneToCubeUV(t,e,n,s){let a=new ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(i0),h.toneMapping=ai,h.autoClear=!1;let d=new Li({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),x=new Z(new Ne,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(i0),_=!0);for(let p=0;p<6;p++){let A=p%3;A===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):A===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let S=this._cubeSize;Lr(s,A*S,p>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===fs||t.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Z(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Lr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ca)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=s0[(s-r-1)%s0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Z(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ai-1),_=r/x,m=isFinite(r)?1+Math.floor(h*_):Ai;m>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);let p=[],A=0;for(let w=0;w<Ai;++w){let T=w/_,y=Math.exp(-T*T/2);p.push(y),w===0?A+=y:w<m&&(A+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/A;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:S}=this;u.dTheta.value=x,u.mipInt.value=S-n;let M=this._sizeLods[s],E=3*M*(s>S-rs?s-S+rs:0),b=4*(this._cubeSize-M);Lr(e,E,b,3*M,2*M),c.setRenderTarget(e),c.render(f,ca)}};function Ap(i){let t=[],e=[],n=[],s=i,r=i-rs+1+n0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-rs?c=n0[o-i+rs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,x=6,_=3,m=2,p=1,A=new Float32Array(_*x*d),S=new Float32Array(m*x*d),M=new Float32Array(p*x*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,T=b>2?0:-1,y=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];A.set(y,_*x*b),S.set(u,m*x*b);let g=[b,b,b,b,b,b];M.set(g,p*x*b)}let E=new ve;E.setAttribute("position",new Jt(A,_)),E.setAttribute("uv",new Jt(S,m)),E.setAttribute("faceIndex",new Jt(M,p)),t.push(E),s>rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function r0(i,t,e){let n=new qn(i,t,e);return n.texture.mapping=fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ep(i,t,e){let n=new Float32Array(Ai),s=new G(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function o0(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function a0(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function $c(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Cp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Zs||c===Ea,h=c===fs||c===ds;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new _s(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new _s(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Rp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ip(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let _=u.morphAttributes[x];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let x in u)t.update(u[x],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let x in d){let _=d[x];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,x=f.attributes.position,_=0;if(d!==null){let A=d.array;_=d.version;for(let S=0,M=A.length;S<M;S+=3){let E=A[S+0],b=A[S+1],w=A[S+2];u.push(E,b,b,w,w,E)}}else if(x!==void 0){let A=x.array;_=x.version;for(let S=0,M=A.length/3-1;S<M;S+=3){let E=S+0,b=S+1,w=S+2;u.push(E,b,b,w,w,E)}}else return;let m=new($0(u)?$r:Kr)(u,1);m.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Pp(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,u*o,x),e.update(d,n,x))}function h(u,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,n,1)}function f(u,d,x,_){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,x);let p=0;for(let A=0;A<x;A++)p+=d[A]*_[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Lp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dp(i,t,e){let n=new WeakMap,s=new De;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],S=0;d===!0&&(S=1),x===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*E*4*f),w=new Zr(b,M,E,f);w.type=In,w.needsUpdate=!0;let T=S*4;for(let g=0;g<f;g++){let v=m[g],R=p[g],I=A[g],D=M*E*4*g;for(let H=0;H<v.count;H++){let V=H*T;d===!0&&(s.fromBufferAttribute(v,H),b[D+V+0]=s.x,b[D+V+1]=s.y,b[D+V+2]=s.z,b[D+V+3]=0),x===!0&&(s.fromBufferAttribute(R,H),b[D+V+4]=s.x,b[D+V+5]=s.y,b[D+V+6]=s.z,b[D+V+7]=0),_===!0&&(s.fromBufferAttribute(I,H),b[D+V+8]=s.x,b[D+V+9]=s.y,b[D+V+10]=s.z,b[D+V+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new ct(M,E)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Up(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var eo=class extends nn{constructor(t,e,n,s,r,o,a,c,l,h=cs){if(h!==cs&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Ri),n===void 0&&h===gs&&(n=ms),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},eh=new nn,c0=new eo(1,1),nh=new Zr,ih=new rc,sh=new jr,l0=[],h0=[],u0=new Float32Array(16),f0=new Float32Array(9),d0=new Float32Array(4);function Ss(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=l0[s];if(r===void 0&&(r=new Float32Array(s),l0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mo(i,t){let e=h0[t];e===void 0&&(e=new Int32Array(t),h0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Np(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function Op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function kp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;d0.set(n),i.uniformMatrix2fv(this.addr,!1,d0),Be(e,n)}}function zp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;f0.set(n),i.uniformMatrix3fv(this.addr,!1,f0),Be(e,n)}}function Vp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;u0.set(n),i.uniformMatrix4fv(this.addr,!1,u0),Be(e,n)}}function Hp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function Zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(c0.compareFunction=K0,r=c0):r=eh,e.setTexture2D(t||r,s)}function $p(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ih,s)}function Qp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sh,s)}function jp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nh,s)}function tm(i){switch(i){case 5126:return Np;case 35664:return Fp;case 35665:return Op;case 35666:return Bp;case 35674:return kp;case 35675:return zp;case 35676:return Vp;case 5124:case 35670:return Hp;case 35667:case 35671:return Gp;case 35668:case 35672:return Wp;case 35669:case 35673:return Xp;case 5125:return qp;case 36294:return Yp;case 36295:return Zp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return $p;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return jp}}function em(i,t){i.uniform1fv(this.addr,t)}function nm(i,t){let e=Ss(t,this.size,2);i.uniform2fv(this.addr,e)}function im(i,t){let e=Ss(t,this.size,3);i.uniform3fv(this.addr,e)}function sm(i,t){let e=Ss(t,this.size,4);i.uniform4fv(this.addr,e)}function rm(i,t){let e=Ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function om(i,t){let e=Ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function am(i,t){let e=Ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cm(i,t){i.uniform1iv(this.addr,t)}function lm(i,t){i.uniform2iv(this.addr,t)}function hm(i,t){i.uniform3iv(this.addr,t)}function um(i,t){i.uniform4iv(this.addr,t)}function fm(i,t){i.uniform1uiv(this.addr,t)}function dm(i,t){i.uniform2uiv(this.addr,t)}function pm(i,t){i.uniform3uiv(this.addr,t)}function mm(i,t){i.uniform4uiv(this.addr,t)}function gm(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||eh,r[o])}function xm(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ih,r[o])}function _m(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sh,r[o])}function ym(i,t,e){let n=this.cache,s=t.length,r=mo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nh,r[o])}function vm(i){switch(i){case 5126:return em;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return om;case 35676:return am;case 5124:case 35670:return cm;case 35667:case 35671:return lm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return fm;case 36294:return dm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return ym}}var cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tm(e.type)}},lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vm(e.type)}},hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},da=/(\w+)(\])?(\[|\.)?/g;function p0(i,t){i.seq.push(t),i.map[t.id]=t}function Mm(i,t,e){let n=i.name,s=n.length;for(da.lastIndex=0;;){let r=da.exec(n),o=da.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){p0(e,l===void 0?new cc(a,i,t):new lc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new hc(a),p0(e,f)),e=f}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Mm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function m0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var bm=37297,wm=0;function Sm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var g0=new Qt;function Tm(i){he._getMatrix(g0,he.workingColorSpace,i);let t=`mat3( ${g0.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case po:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function x0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Sm(i.getShaderSource(t),o)}else return s}function Am(i,t){let e=Tm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Em(i,t){let e;switch(t){case Qh:e="Linear";break;case jh:e="Reinhard";break;case tu:e="Cineon";break;case Gc:e="ACESFilmic";break;case nu:e="AgX";break;case iu:e="Neutral";break;case eu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dr=new G;function Cm(){he.getLuminanceCoefficients(Dr);let i=Dr.x.toFixed(4),t=Dr.y.toFixed(4),e=Dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Im(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Gs(i){return i!==""}function _0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function y0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(i){return i.replace(Lm,Um)}var Dm=new Map;function Um(i,t){let e=se[t];if(e===void 0){let n=Dm.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}var Nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v0(i){return i.replace(Nm,Fm)}function Fm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function M0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Om(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===F0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Bm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fs:case ds:t="ENVMAP_TYPE_CUBE";break;case fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function km(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ds&&(t="ENVMAP_MODE_REFRACTION"),t}function zm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case O0:t="ENVMAP_BLENDING_MULTIPLY";break;case Kh:t="ENVMAP_BLENDING_MIX";break;case $h:t="ENVMAP_BLENDING_ADD";break}return t}function Vm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Om(e),l=Bm(e),h=km(e),f=zm(e),u=Vm(e),d=Rm(e),x=Im(r),_=s.createProgram(),m,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Gs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Gs).join(`
`),p.length>0&&(p+=`
`)):(m=[M0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),p=[M0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?se.tonemapping_pars_fragment:"",e.toneMapping!==ai?Em("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Am("linearToOutputTexel",e.outputColorSpace),Cm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),o=uc(o),o=_0(o,e),o=y0(o,e),a=uc(a),a=_0(a,e),a=y0(a,e),o=v0(o),a=v0(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=A+m+o,M=A+p+a,E=m0(s,s.VERTEX_SHADER,S),b=m0(s,s.FRAGMENT_SHADER,M);s.attachShader(_,E),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(v){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(_).trim(),I=s.getShaderInfoLog(E).trim(),D=s.getShaderInfoLog(b).trim(),H=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,b);else{let $=x0(s,E,"vertex"),U=x0(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+R+`
`+$+`
`+U)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(I===""||D==="")&&(V=!1);V&&(v.diagnostics={runnable:H,programLog:R,vertexShader:{log:I,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(E),s.deleteShader(b),T=new hs(s,_),y=Pm(s,_)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(_,bm)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}var Gm=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dc(t),e.set(t,n)),n}},dc=class{constructor(t){this.id=Gm++,this.code=t,this.usedTimes=0}};function Wm(i,t,e,n,s,r,o){let a=new Ks,c=new fc,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,g,v,R,I){let D=R.fog,H=I.geometry,V=y.isMeshStandardMaterial?R.environment:null,$=(y.isMeshStandardMaterial?e:t).get(y.envMap||V),U=$&&$.mapping===fo?$.image.height:null,N=x[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let O=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,k=O!==void 0?O.length:0,J=0;H.morphAttributes.position!==void 0&&(J=1),H.morphAttributes.normal!==void 0&&(J=2),H.morphAttributes.color!==void 0&&(J=3);let lt,W,j,it;if(N){let me=Cn[N];lt=me.vertexShader,W=me.fragmentShader}else lt=y.vertexShader,W=y.fragmentShader,c.update(y),j=c.getVertexShaderID(y),it=c.getFragmentShaderID(y);let tt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),vt=I.isInstancedMesh===!0,pt=I.isBatchedMesh===!0,Dt=!!y.map,at=!!y.matcap,_t=!!$,z=!!y.aoMap,kt=!!y.lightMap,gt=!!y.bumpMap,Ft=!!y.normalMap,bt=!!y.displacementMap,Yt=!!y.emissiveMap,Ut=!!y.metalnessMap,F=!!y.roughnessMap,P=y.anisotropy>0,Q=y.clearcoat>0,rt=y.dispersion>0,ut=y.iridescence>0,ot=y.sheen>0,zt=y.transmission>0,Tt=P&&!!y.anisotropyMap,Nt=Q&&!!y.clearcoatMap,oe=Q&&!!y.clearcoatNormalMap,yt=Q&&!!y.clearcoatRoughnessMap,Ot=ut&&!!y.iridescenceMap,Zt=ut&&!!y.iridescenceThicknessMap,Kt=ot&&!!y.sheenColorMap,Bt=ot&&!!y.sheenRoughnessMap,ce=!!y.specularMap,ie=!!y.specularColorMap,be=!!y.specularIntensityMap,X=zt&&!!y.transmissionMap,At=zt&&!!y.thicknessMap,st=!!y.gradientMap,ht=!!y.alphaMap,Pt=y.alphaTest>0,Rt=!!y.alphaHash,ee=!!y.extensions,Le=ai;y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Le=i.toneMapping);let Ye={shaderID:N,shaderType:y.type,shaderName:y.name,vertexShader:lt,fragmentShader:W,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:it,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:pt,batchingColor:pt&&I._colorsTexture!==null,instancing:vt,instancingColor:vt&&I.instanceColor!==null,instancingMorph:vt&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:bs,alphaToCoverage:!!y.alphaToCoverage,map:Dt,matcap:at,envMap:_t,envMapMode:_t&&$.mapping,envMapCubeUVHeight:U,aoMap:z,lightMap:kt,bumpMap:gt,normalMap:Ft,displacementMap:u&&bt,emissiveMap:Yt,normalMapObjectSpace:Ft&&y.normalMapType===au,normalMapTangentSpace:Ft&&y.normalMapType===J0,metalnessMap:Ut,roughnessMap:F,anisotropy:P,anisotropyMap:Tt,clearcoat:Q,clearcoatMap:Nt,clearcoatNormalMap:oe,clearcoatRoughnessMap:yt,dispersion:rt,iridescence:ut,iridescenceMap:Ot,iridescenceThicknessMap:Zt,sheen:ot,sheenColorMap:Kt,sheenRoughnessMap:Bt,specularMap:ce,specularColorMap:ie,specularIntensityMap:be,transmission:zt,transmissionMap:X,thicknessMap:At,gradientMap:st,opaque:y.transparent===!1&&y.blending===as&&y.alphaToCoverage===!1,alphaMap:ht,alphaTest:Pt,alphaHash:Rt,combine:y.combine,mapUv:Dt&&_(y.map.channel),aoMapUv:z&&_(y.aoMap.channel),lightMapUv:kt&&_(y.lightMap.channel),bumpMapUv:gt&&_(y.bumpMap.channel),normalMapUv:Ft&&_(y.normalMap.channel),displacementMapUv:bt&&_(y.displacementMap.channel),emissiveMapUv:Yt&&_(y.emissiveMap.channel),metalnessMapUv:Ut&&_(y.metalnessMap.channel),roughnessMapUv:F&&_(y.roughnessMap.channel),anisotropyMapUv:Tt&&_(y.anisotropyMap.channel),clearcoatMapUv:Nt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&_(y.sheenRoughnessMap.channel),specularMapUv:ce&&_(y.specularMap.channel),specularColorMapUv:ie&&_(y.specularColorMap.channel),specularIntensityMapUv:be&&_(y.specularIntensityMap.channel),transmissionMapUv:X&&_(y.transmissionMap.channel),thicknessMapUv:At&&_(y.thicknessMap.channel),alphaMapUv:ht&&_(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ft||P),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(Dt||ht),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:J,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Dt&&y.map.isVideoTexture===!0&&he.getTransfer(y.map.colorSpace)===ye,decodeVideoTextureEmissive:Yt&&y.emissiveMap.isVideoTexture===!0&&he.getTransfer(y.emissiveMap.colorSpace)===ye,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===jt,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ee&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&y.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function p(y){let g=[];if(y.shaderID?g.push(y.shaderID):(g.push(y.customVertexShaderID),g.push(y.customFragmentShaderID)),y.defines!==void 0)for(let v in y.defines)g.push(v),g.push(y.defines[v]);return y.isRawShaderMaterial===!1&&(A(g,y),S(g,y),g.push(i.outputColorSpace)),g.push(y.customProgramCacheKey),g.join()}function A(y,g){y.push(g.precision),y.push(g.outputColorSpace),y.push(g.envMapMode),y.push(g.envMapCubeUVHeight),y.push(g.mapUv),y.push(g.alphaMapUv),y.push(g.lightMapUv),y.push(g.aoMapUv),y.push(g.bumpMapUv),y.push(g.normalMapUv),y.push(g.displacementMapUv),y.push(g.emissiveMapUv),y.push(g.metalnessMapUv),y.push(g.roughnessMapUv),y.push(g.anisotropyMapUv),y.push(g.clearcoatMapUv),y.push(g.clearcoatNormalMapUv),y.push(g.clearcoatRoughnessMapUv),y.push(g.iridescenceMapUv),y.push(g.iridescenceThicknessMapUv),y.push(g.sheenColorMapUv),y.push(g.sheenRoughnessMapUv),y.push(g.specularMapUv),y.push(g.specularColorMapUv),y.push(g.specularIntensityMapUv),y.push(g.transmissionMapUv),y.push(g.thicknessMapUv),y.push(g.combine),y.push(g.fogExp2),y.push(g.sizeAttenuation),y.push(g.morphTargetsCount),y.push(g.morphAttributeCount),y.push(g.numDirLights),y.push(g.numPointLights),y.push(g.numSpotLights),y.push(g.numSpotLightMaps),y.push(g.numHemiLights),y.push(g.numRectAreaLights),y.push(g.numDirLightShadows),y.push(g.numPointLightShadows),y.push(g.numSpotLightShadows),y.push(g.numSpotLightShadowsWithMaps),y.push(g.numLightProbes),y.push(g.shadowMapType),y.push(g.toneMapping),y.push(g.numClippingPlanes),y.push(g.numClipIntersection),y.push(g.depthPacking)}function S(y,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reverseDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let g=x[y.type],v;if(g){let R=Cn[g];v=Du.clone(R.uniforms)}else v=y.uniforms;return v}function E(y,g){let v;for(let R=0,I=h.length;R<I;R++){let D=h[R];if(D.cacheKey===g){v=D,++v.usedTimes;break}}return v===void 0&&(v=new Hm(i,g,y,r),h.push(v)),v}function b(y){if(--y.usedTimes===0){let g=h.indexOf(y);h[g]=h[h.length-1],h.pop(),y.destroy()}}function w(y){c.remove(y)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:T}}function Xm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function b0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function w0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,x,_,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:x,renderOrder:f.renderOrder,z:_,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=_,p.group=m),t++,p}function a(f,u,d,x,_,m){let p=o(f,u,d,x,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,u,d,x,_,m){let p=o(f,u,d,x,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||qm),n.length>1&&n.sort(u||b0),s.length>1&&s.sort(u||b0)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ym(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new w0,i.set(n,[o])):s>=r.length?(o=new w0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Xt};break;case"SpotLight":e={position:new G,direction:new G,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Jm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Km=0;function $m(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qm(i){let t=new Zm,e=Jm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new le,o=new le;function a(l){let h=0,f=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,x=0,_=0,m=0,p=0,A=0,S=0,M=0,E=0,b=0,w=0;l.sort($m);for(let y=0,g=l.length;y<g;y++){let v=l[y],R=v.color,I=v.intensity,D=v.distance,H=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)h+=R.r*I,f+=R.g*I,u+=R.b*I;else if(v.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(v.sh.coefficients[V],I);w++}else if(v.isDirectionalLight){let V=t.get(v);if(V.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let $=v.shadow,U=e.get(v);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=v.shadow.matrix,A++}n.directional[d]=V,d++}else if(v.isSpotLight){let V=t.get(v);V.position.setFromMatrixPosition(v.matrixWorld),V.color.copy(R).multiplyScalar(I),V.distance=D,V.coneCos=Math.cos(v.angle),V.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),V.decay=v.decay,n.spot[_]=V;let $=v.shadow;if(v.map&&(n.spotLightMap[E]=v.map,E++,$.updateMatrices(v),v.castShadow&&b++),n.spotLightMatrix[_]=$.matrix,v.castShadow){let U=e.get(v);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=H,M++}_++}else if(v.isRectAreaLight){let V=t.get(v);V.color.copy(R).multiplyScalar(I),V.halfWidth.set(v.width*.5,0,0),V.halfHeight.set(0,v.height*.5,0),n.rectArea[m]=V,m++}else if(v.isPointLight){let V=t.get(v);if(V.color.copy(v.color).multiplyScalar(v.intensity),V.distance=v.distance,V.decay=v.decay,v.castShadow){let $=v.shadow,U=e.get(v);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,U.shadowCameraNear=$.camera.near,U.shadowCameraFar=$.camera.far,n.pointShadow[x]=U,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=v.shadow.matrix,S++}n.point[x]=V,x++}else if(v.isHemisphereLight){let V=t.get(v);V.skyColor.copy(v.color).multiplyScalar(I),V.groundColor.copy(v.groundColor).multiplyScalar(I),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.directionalLength!==d||T.pointLength!==x||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==A||T.numPointShadows!==S||T.numSpotShadows!==M||T.numSpotMaps!==E||T.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,T.directionalLength=d,T.pointLength=x,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=A,T.numPointShadows=S,T.numSpotShadows=M,T.numSpotMaps=E,T.numLightProbes=w,n.version=Km++)}function c(l,h){let f=0,u=0,d=0,x=0,_=0,m=h.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let S=l[p];if(S.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(S.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function S0(i){let t=new Qm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function jm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new S0(i),t.set(s,[a])):r>=o.length?(a=new S0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var pc=class extends Pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mc=class extends Pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function n1(i,t,e){let n=new $s,s=new ct,r=new ct,o=new De,a=new pc({depthPacking:ou}),c=new mc,l={},h=e.maxTextureSize,f={[ci]:en,[en]:ci,[jt]:jt},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:t1,fragmentShader:e1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new ve;x.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Z(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=F0;let p=this.type;this.render=function(b,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let y=i.getRenderTarget(),g=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),R=i.state;R.setBlending(oi),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=p!==Hn&&this.type===Hn,D=p===Hn&&this.type!==Hn;for(let H=0,V=b.length;H<V;H++){let $=b[H],U=$.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let N=U.getFrameExtents();if(s.multiply(N),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,U.mapSize.y=r.y)),U.map===null||I===!0||D===!0){let k=this.type!==Hn?{minFilter:ln,magFilter:ln}:{};U.map!==null&&U.map.dispose(),U.map=new qn(s.x,s.y,k),U.map.texture.name=$.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let O=U.getViewportCount();for(let k=0;k<O;k++){let J=U.getViewport(k);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),R.viewport(o),U.updateMatrices($,k),n=U.getFrustum(),M(w,T,U.camera,$,this.type)}U.isPointLightShadow!==!0&&this.type===Hn&&A(U,T),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,g,v)};function A(b,w){let T=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new qn(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,T,u,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,T,d,_,null)}function S(b,w,T,y){let g=null,v=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(v!==void 0)g=v;else if(g=T.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let R=g.uuid,I=w.uuid,D=l[R];D===void 0&&(D={},l[R]=D);let H=D[I];H===void 0&&(H=g.clone(),D[I]=H,w.addEventListener("dispose",E)),g=H}if(g.visible=w.visible,g.wireframe=w.wireframe,y===Hn?g.side=w.shadowSide!==null?w.shadowSide:w.side:g.side=w.shadowSide!==null?w.shadowSide:f[w.side],g.alphaMap=w.alphaMap,g.alphaTest=w.alphaTest,g.map=w.map,g.clipShadows=w.clipShadows,g.clippingPlanes=w.clippingPlanes,g.clipIntersection=w.clipIntersection,g.displacementMap=w.displacementMap,g.displacementScale=w.displacementScale,g.displacementBias=w.displacementBias,g.wireframeLinewidth=w.wireframeLinewidth,g.linewidth=w.linewidth,T.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let R=i.properties.get(g);R.light=T}return g}function M(b,w,T,y,g){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&g===Hn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let I=t.update(b),D=b.material;if(Array.isArray(D)){let H=I.groups;for(let V=0,$=H.length;V<$;V++){let U=H[V],N=D[U.materialIndex];if(N&&N.visible){let O=S(b,N,y,g);b.onBeforeShadow(i,b,w,T,I,O,U),i.renderBufferDirect(T,null,I,O,b,U),b.onAfterShadow(i,b,w,T,I,O,U)}}}else if(D.visible){let H=S(b,D,y,g);b.onBeforeShadow(i,b,w,T,I,H,null),i.renderBufferDirect(T,null,I,H,b,null),b.onAfterShadow(i,b,w,T,I,H,null)}}let R=b.children;for(let I=0,D=R.length;I<D;I++)M(R[I],w,T,y,g)}function E(b){b.target.removeEventListener("dispose",E);for(let T in l){let y=l[T],g=b.target.uuid;g in y&&(y[g].dispose(),delete y[g])}}}var i1={[va]:Ma,[ba]:Ta,[wa]:Aa,[us]:Sa,[Ma]:va,[Ta]:ba,[Aa]:wa,[Sa]:us};function s1(i,t){function e(){let X=!1,At=new De,st=null,ht=new De(0,0,0,0);return{setMask:function(Pt){st!==Pt&&!X&&(i.colorMask(Pt,Pt,Pt,Pt),st=Pt)},setLocked:function(Pt){X=Pt},setClear:function(Pt,Rt,ee,Le,Ye){Ye===!0&&(Pt*=Le,Rt*=Le,ee*=Le),At.set(Pt,Rt,ee,Le),ht.equals(At)===!1&&(i.clearColor(Pt,Rt,ee,Le),ht.copy(At))},reset:function(){X=!1,st=null,ht.set(-1,0,0,0)}}}function n(){let X=!1,At=!1,st=null,ht=null,Pt=null;return{setReversed:function(Rt){if(At!==Rt){let ee=t.get("EXT_clip_control");At?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let Le=Pt;Pt=null,this.setClear(Le)}At=Rt},getReversed:function(){return At},setTest:function(Rt){Rt?tt(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Rt){st!==Rt&&!X&&(i.depthMask(Rt),st=Rt)},setFunc:function(Rt){if(At&&(Rt=i1[Rt]),ht!==Rt){switch(Rt){case va:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Rt}},setLocked:function(Rt){X=Rt},setClear:function(Rt){Pt!==Rt&&(At&&(Rt=1-Rt),i.clearDepth(Rt),Pt=Rt)},reset:function(){X=!1,st=null,ht=null,Pt=null,At=!1}}}function s(){let X=!1,At=null,st=null,ht=null,Pt=null,Rt=null,ee=null,Le=null,Ye=null;return{setTest:function(me){X||(me?tt(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(me){At!==me&&!X&&(i.stencilMask(me),At=me)},setFunc:function(me,yn,Nn){(st!==me||ht!==yn||Pt!==Nn)&&(i.stencilFunc(me,yn,Nn),st=me,ht=yn,Pt=Nn)},setOp:function(me,yn,Nn){(Rt!==me||ee!==yn||Le!==Nn)&&(i.stencilOp(me,yn,Nn),Rt=me,ee=yn,Le=Nn)},setLocked:function(me){X=me},setClear:function(me){Ye!==me&&(i.clearStencil(me),Ye=me)},reset:function(){X=!1,At=null,st=null,ht=null,Pt=null,Rt=null,ee=null,Le=null,Ye=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],x=null,_=!1,m=null,p=null,A=null,S=null,M=null,E=null,b=null,w=new Xt(0,0,0),T=0,y=!1,g=null,v=null,R=null,I=null,D=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(U)[1]),V=$>=1):U.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),V=$>=2);let N=null,O={},k=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),lt=new De().fromArray(k),W=new De().fromArray(J);function j(X,At,st,ht){let Pt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(X,Rt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<st;ee++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(At+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Rt}let it={};it[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(us),gt(!1),Ft(Al),tt(i.CULL_FACE),z(oi);function tt(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function xt(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function vt(X,At){return f[X]!==At?(i.bindFramebuffer(X,At),f[X]=At,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=At),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=At),!0):!1}function pt(X,At){let st=d,ht=!1;if(X){st=u.get(At),st===void 0&&(st=[],u.set(At,st));let Pt=X.textures;if(st.length!==Pt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,ee=Pt.length;Rt<ee;Rt++)st[Rt]=i.COLOR_ATTACHMENT0+Rt;st.length=Pt.length,ht=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ht=!0);ht&&i.drawBuffers(st)}function Dt(X){return x!==X?(i.useProgram(X),x=X,!0):!1}let at={[Si]:i.FUNC_ADD,[Dh]:i.FUNC_SUBTRACT,[Uh]:i.FUNC_REVERSE_SUBTRACT};at[Nh]=i.MIN,at[Fh]=i.MAX;let _t={[Oh]:i.ZERO,[Bh]:i.ONE,[kh]:i.SRC_COLOR,[_a]:i.SRC_ALPHA,[Xh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[ya]:i.ONE_MINUS_SRC_ALPHA,[Wh]:i.ONE_MINUS_DST_COLOR,[Hh]:i.ONE_MINUS_DST_ALPHA,[qh]:i.CONSTANT_COLOR,[Yh]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function z(X,At,st,ht,Pt,Rt,ee,Le,Ye,me){if(X===oi){_===!0&&(xt(i.BLEND),_=!1);return}if(_===!1&&(tt(i.BLEND),_=!0),X!==Lh){if(X!==m||me!==y){if((p!==Si||M!==Si)&&(i.blendEquation(i.FUNC_ADD),p=Si,M=Si),me)switch(X){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case El:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}A=null,S=null,E=null,b=null,w.set(0,0,0),T=0,m=X,y=me}return}Pt=Pt||At,Rt=Rt||st,ee=ee||ht,(At!==p||Pt!==M)&&(i.blendEquationSeparate(at[At],at[Pt]),p=At,M=Pt),(st!==A||ht!==S||Rt!==E||ee!==b)&&(i.blendFuncSeparate(_t[st],_t[ht],_t[Rt],_t[ee]),A=st,S=ht,E=Rt,b=ee),(Le.equals(w)===!1||Ye!==T)&&(i.blendColor(Le.r,Le.g,Le.b,Ye),w.copy(Le),T=Ye),m=X,y=!1}function kt(X,At){X.side===jt?xt(i.CULL_FACE):tt(i.CULL_FACE);let st=X.side===en;At&&(st=!st),gt(st),X.blending===as&&X.transparent===!1?z(oi):z(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let ht=X.stencilWrite;a.setTest(ht),ht&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Yt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(X){g!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),g=X)}function Ft(X){X!==Rh?(tt(i.CULL_FACE),X!==v&&(X===Al?i.cullFace(i.BACK):X===Ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),v=X}function bt(X){X!==R&&(V&&i.lineWidth(X),R=X)}function Yt(X,At,st){X?(tt(i.POLYGON_OFFSET_FILL),(I!==At||D!==st)&&(i.polygonOffset(At,st),I=At,D=st)):xt(i.POLYGON_OFFSET_FILL)}function Ut(X){X?tt(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function F(X){X===void 0&&(X=i.TEXTURE0+H-1),N!==X&&(i.activeTexture(X),N=X)}function P(X,At,st){st===void 0&&(N===null?st=i.TEXTURE0+H-1:st=N);let ht=O[st];ht===void 0&&(ht={type:void 0,texture:void 0},O[st]=ht),(ht.type!==X||ht.texture!==At)&&(N!==st&&(i.activeTexture(st),N=st),i.bindTexture(X,At||it[X]),ht.type=X,ht.texture=At)}function Q(){let X=O[N];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Tt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Kt(X){lt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),lt.copy(X))}function Bt(X){W.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),W.copy(X))}function ce(X,At){let st=l.get(At);st===void 0&&(st=new WeakMap,l.set(At,st));let ht=st.get(X);ht===void 0&&(ht=i.getUniformBlockIndex(At,X.name),st.set(X,ht))}function ie(X,At){let ht=l.get(At).get(X);c.get(At)!==ht&&(i.uniformBlockBinding(At,ht,X.__bindingPointIndex),c.set(At,ht))}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},N=null,O={},f={},u=new WeakMap,d=[],x=null,_=!1,m=null,p=null,A=null,S=null,M=null,E=null,b=null,w=new Xt(0,0,0),T=0,y=!1,g=null,v=null,R=null,I=null,D=null,lt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:xt,bindFramebuffer:vt,drawBuffers:pt,useProgram:Dt,setBlending:z,setMaterial:kt,setFlipSided:gt,setCullFace:Ft,setLineWidth:bt,setPolygonOffset:Yt,setScissorTest:Ut,activeTexture:F,bindTexture:P,unbindTexture:Q,compressedTexImage2D:rt,compressedTexImage3D:ut,texImage2D:Ot,texImage3D:Zt,updateUBOMapping:ce,uniformBlockBinding:ie,texStorage2D:oe,texStorage3D:yt,texSubImage2D:ot,texSubImage3D:zt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Nt,scissor:Kt,viewport:Bt,reset:be}}function T0(i,t,e,n){let s=r1(n);switch(e){case H0:return i*t;case X0:return i*t;case q0:return i*t*2;case Yc:return i*t/s.components*s.byteLength;case Zc:return i*t/s.components*s.byteLength;case Y0:return i*t*2/s.components*s.byteLength;case Jc:return i*t*2/s.components*s.byteLength;case W0:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case Kc:return i*t*4/s.components*s.byteLength;case kr:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:case La:return Math.max(i,16)*Math.max(t,8)/4;case Ra:case Pa:return Math.max(i,8)*Math.max(t,8)/2;case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gr:case Ka:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Z0:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ja:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function r1(i){switch(i){case Xn:case k0:return{byteLength:1,components:1};case Js:case z0:case ir:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case Ri:case Wc:case In:return{byteLength:4,components:1};case V0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function o1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,P){return d?new OffscreenCanvas(F,P):qr("canvas")}function _(F,P,Q){let rt=1,ut=Ut(F);if((ut.width>Q||ut.height>Q)&&(rt=Q/Math.max(ut.width,ut.height)),rt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ot=Math.floor(rt*ut.width),zt=Math.floor(rt*ut.height);f===void 0&&(f=x(ot,zt));let Tt=P?x(ot,zt):f;return Tt.width=ot,Tt.height=zt,Tt.getContext("2d").drawImage(F,0,0,ot,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+ot+"x"+zt+")."),Tt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function A(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(F,P,Q,rt,ut=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ot=P;if(P===i.RED&&(Q===i.FLOAT&&(ot=i.R32F),Q===i.HALF_FLOAT&&(ot=i.R16F),Q===i.UNSIGNED_BYTE&&(ot=i.R8)),P===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.R8UI),Q===i.UNSIGNED_SHORT&&(ot=i.R16UI),Q===i.UNSIGNED_INT&&(ot=i.R32UI),Q===i.BYTE&&(ot=i.R8I),Q===i.SHORT&&(ot=i.R16I),Q===i.INT&&(ot=i.R32I)),P===i.RG&&(Q===i.FLOAT&&(ot=i.RG32F),Q===i.HALF_FLOAT&&(ot=i.RG16F),Q===i.UNSIGNED_BYTE&&(ot=i.RG8)),P===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RG16UI),Q===i.UNSIGNED_INT&&(ot=i.RG32UI),Q===i.BYTE&&(ot=i.RG8I),Q===i.SHORT&&(ot=i.RG16I),Q===i.INT&&(ot=i.RG32I)),P===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),Q===i.UNSIGNED_INT&&(ot=i.RGB32UI),Q===i.BYTE&&(ot=i.RGB8I),Q===i.SHORT&&(ot=i.RGB16I),Q===i.INT&&(ot=i.RGB32I)),P===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ot=i.RGBA32UI),Q===i.BYTE&&(ot=i.RGBA8I),Q===i.SHORT&&(ot=i.RGBA16I),Q===i.INT&&(ot=i.RGBA32I)),P===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),P===i.RGBA){let zt=ut?po:he.getTransfer(rt);Q===i.FLOAT&&(ot=i.RGBA32F),Q===i.HALF_FLOAT&&(ot=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ot=zt===ye?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function M(F,P){let Q;return F?P===null||P===Ri||P===ms?Q=i.DEPTH24_STENCIL8:P===In?Q=i.DEPTH32F_STENCIL8:P===Js&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ri||P===ms?Q=i.DEPTH_COMPONENT24:P===In?Q=i.DEPTH_COMPONENT32F:P===Js&&(Q=i.DEPTH_COMPONENT16),Q}function E(F,P){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==ln&&F.minFilter!==Rn?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function b(F){let P=F.target;P.removeEventListener("dispose",b),T(P),P.isVideoTexture&&h.delete(P)}function w(F){let P=F.target;P.removeEventListener("dispose",w),g(P)}function T(F){let P=n.get(F);if(P.__webglInit===void 0)return;let Q=F.source,rt=u.get(Q);if(rt){let ut=rt[P.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&y(F),Object.keys(rt).length===0&&u.delete(Q)}n.remove(F)}function y(F){let P=n.get(F);i.deleteTexture(P.__webglTexture);let Q=F.source,rt=u.get(Q);delete rt[P.__cacheKey],o.memory.textures--}function g(F){let P=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(P.__webglFramebuffer[rt]))for(let ut=0;ut<P.__webglFramebuffer[rt].length;ut++)i.deleteFramebuffer(P.__webglFramebuffer[rt][ut]);else i.deleteFramebuffer(P.__webglFramebuffer[rt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[rt])}else{if(Array.isArray(P.__webglFramebuffer))for(let rt=0;rt<P.__webglFramebuffer.length;rt++)i.deleteFramebuffer(P.__webglFramebuffer[rt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let rt=0;rt<P.__webglColorRenderbuffer.length;rt++)P.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[rt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Q=F.textures;for(let rt=0,ut=Q.length;rt<ut;rt++){let ot=n.get(Q[rt]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(Q[rt])}n.remove(F)}let v=0;function R(){v=0}function I(){let F=v;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),v+=1,F}function D(F){let P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function H(F,P){let Q=n.get(F);if(F.isVideoTexture&&bt(F),F.isRenderTargetTexture===!1&&F.version>0&&Q.__version!==F.version){let rt=F.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Q,F,P);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+P)}function V(F,P){let Q=n.get(F);if(F.version>0&&Q.__version!==F.version){W(Q,F,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+P)}function $(F,P){let Q=n.get(F);if(F.version>0&&Q.__version!==F.version){W(Q,F,P);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+P)}function U(F,P){let Q=n.get(F);if(F.version>0&&Q.__version!==F.version){j(Q,F,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+P)}let N={[ps]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},O={[ln]:i.NEAREST,[su]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Bo]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},k={[cu]:i.NEVER,[pu]:i.ALWAYS,[lu]:i.LESS,[K0]:i.LEQUAL,[hu]:i.EQUAL,[du]:i.GEQUAL,[uu]:i.GREATER,[fu]:i.NOTEQUAL};function J(F,P){if(P.type===In&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Rn||P.magFilter===Bo||P.magFilter===dr||P.magFilter===Ci||P.minFilter===Rn||P.minFilter===Bo||P.minFilter===dr||P.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,N[P.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,N[P.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,N[P.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,O[P.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,O[P.minFilter]),P.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,k[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ln||P.minFilter!==dr&&P.minFilter!==Ci||P.type===In&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function lt(F,P){let Q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",b));let rt=P.source,ut=u.get(rt);ut===void 0&&(ut={},u.set(rt,ut));let ot=D(P);if(ot!==F.__cacheKey){ut[ot]===void 0&&(ut[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ut[ot].usedTimes++;let zt=ut[F.__cacheKey];zt!==void 0&&(ut[F.__cacheKey].usedTimes--,zt.usedTimes===0&&y(P)),F.__cacheKey=ot,F.__webglTexture=ut[ot].texture}return Q}function W(F,P,Q){let rt=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(rt=i.TEXTURE_3D);let ut=lt(F,P),ot=P.source;e.bindTexture(rt,F.__webglTexture,i.TEXTURE0+Q);let zt=n.get(ot);if(ot.version!==zt.__version||ut===!0){e.activeTexture(i.TEXTURE0+Q);let Tt=he.getPrimaries(he.workingColorSpace),Nt=P.colorSpace===ri?null:he.getPrimaries(P.colorSpace),oe=P.colorSpace===ri||Tt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let yt=_(P.image,!1,s.maxTextureSize);yt=Yt(P,yt);let Ot=r.convert(P.format,P.colorSpace),Zt=r.convert(P.type),Kt=S(P.internalFormat,Ot,Zt,P.colorSpace,P.isVideoTexture);J(rt,P);let Bt,ce=P.mipmaps,ie=P.isVideoTexture!==!0,be=zt.__version===void 0||ut===!0,X=ot.dataReady,At=E(P,yt);if(P.isDepthTexture)Kt=M(P.format===gs,P.type),be&&(ie?e.texStorage2D(i.TEXTURE_2D,1,Kt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,Kt,yt.width,yt.height,0,Ot,Zt,null));else if(P.isDataTexture)if(ce.length>0){ie&&be&&e.texStorage2D(i.TEXTURE_2D,At,Kt,ce[0].width,ce[0].height);for(let st=0,ht=ce.length;st<ht;st++)Bt=ce[st],ie?X&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Bt.width,Bt.height,Ot,Zt,Bt.data):e.texImage2D(i.TEXTURE_2D,st,Kt,Bt.width,Bt.height,0,Ot,Zt,Bt.data);P.generateMipmaps=!1}else ie?(be&&e.texStorage2D(i.TEXTURE_2D,At,Kt,yt.width,yt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Ot,Zt,yt.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,yt.width,yt.height,0,Ot,Zt,yt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ie&&be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Kt,ce[0].width,ce[0].height,yt.depth);for(let st=0,ht=ce.length;st<ht;st++)if(Bt=ce[st],P.format!==Sn)if(Ot!==null)if(ie){if(X)if(P.layerUpdates.size>0){let Pt=T0(Bt.width,Bt.height,P.format,P.type);for(let Rt of P.layerUpdates){let ee=Bt.data.subarray(Rt*Pt/Bt.data.BYTES_PER_ELEMENT,(Rt+1)*Pt/Bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Rt,Bt.width,Bt.height,1,Ot,ee)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Bt.width,Bt.height,yt.depth,Ot,Bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Kt,Bt.width,Bt.height,yt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Bt.width,Bt.height,yt.depth,Ot,Zt,Bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Kt,Bt.width,Bt.height,yt.depth,0,Ot,Zt,Bt.data)}else{ie&&be&&e.texStorage2D(i.TEXTURE_2D,At,Kt,ce[0].width,ce[0].height);for(let st=0,ht=ce.length;st<ht;st++)Bt=ce[st],P.format!==Sn?Ot!==null?ie?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Bt.width,Bt.height,Ot,Bt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Kt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?X&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Bt.width,Bt.height,Ot,Zt,Bt.data):e.texImage2D(i.TEXTURE_2D,st,Kt,Bt.width,Bt.height,0,Ot,Zt,Bt.data)}else if(P.isDataArrayTexture)if(ie){if(be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Kt,yt.width,yt.height,yt.depth),X)if(P.layerUpdates.size>0){let st=T0(yt.width,yt.height,P.format,P.type);for(let ht of P.layerUpdates){let Pt=yt.data.subarray(ht*st/yt.data.BYTES_PER_ELEMENT,(ht+1)*st/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,yt.width,yt.height,1,Ot,Zt,Pt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Ot,Zt,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,yt.width,yt.height,yt.depth,0,Ot,Zt,yt.data);else if(P.isData3DTexture)ie?(be&&e.texStorage3D(i.TEXTURE_3D,At,Kt,yt.width,yt.height,yt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Ot,Zt,yt.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,yt.width,yt.height,yt.depth,0,Ot,Zt,yt.data);else if(P.isFramebufferTexture){if(be)if(ie)e.texStorage2D(i.TEXTURE_2D,At,Kt,yt.width,yt.height);else{let st=yt.width,ht=yt.height;for(let Pt=0;Pt<At;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Kt,st,ht,0,Ot,Zt,null),st>>=1,ht>>=1}}else if(ce.length>0){if(ie&&be){let st=Ut(ce[0]);e.texStorage2D(i.TEXTURE_2D,At,Kt,st.width,st.height)}for(let st=0,ht=ce.length;st<ht;st++)Bt=ce[st],ie?X&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Ot,Zt,Bt):e.texImage2D(i.TEXTURE_2D,st,Kt,Ot,Zt,Bt);P.generateMipmaps=!1}else if(ie){if(be){let st=Ut(yt);e.texStorage2D(i.TEXTURE_2D,At,Kt,st.width,st.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,Zt,yt)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Ot,Zt,yt);m(P)&&p(rt),zt.__version=ot.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function j(F,P,Q){if(P.image.length!==6)return;let rt=lt(F,P),ut=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Q);let ot=n.get(ut);if(ut.version!==ot.__version||rt===!0){e.activeTexture(i.TEXTURE0+Q);let zt=he.getPrimaries(he.workingColorSpace),Tt=P.colorSpace===ri?null:he.getPrimaries(P.colorSpace),Nt=P.colorSpace===ri||zt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let oe=P.isCompressedTexture||P.image[0].isCompressedTexture,yt=P.image[0]&&P.image[0].isDataTexture,Ot=[];for(let ht=0;ht<6;ht++)!oe&&!yt?Ot[ht]=_(P.image[ht],!0,s.maxCubemapSize):Ot[ht]=yt?P.image[ht].image:P.image[ht],Ot[ht]=Yt(P,Ot[ht]);let Zt=Ot[0],Kt=r.convert(P.format,P.colorSpace),Bt=r.convert(P.type),ce=S(P.internalFormat,Kt,Bt,P.colorSpace),ie=P.isVideoTexture!==!0,be=ot.__version===void 0||rt===!0,X=ut.dataReady,At=E(P,Zt);J(i.TEXTURE_CUBE_MAP,P);let st;if(oe){ie&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ce,Zt.width,Zt.height);for(let ht=0;ht<6;ht++){st=Ot[ht].mipmaps;for(let Pt=0;Pt<st.length;Pt++){let Rt=st[Pt];P.format!==Sn?Kt!==null?ie?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt,0,0,Rt.width,Rt.height,Kt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt,ce,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt,0,0,Rt.width,Rt.height,Kt,Bt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt,ce,Rt.width,Rt.height,0,Kt,Bt,Rt.data)}}}else{if(st=P.mipmaps,ie&&be){st.length>0&&At++;let ht=Ut(Ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ce,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(yt){ie?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ot[ht].width,Ot[ht].height,Kt,Bt,Ot[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ce,Ot[ht].width,Ot[ht].height,0,Kt,Bt,Ot[ht].data);for(let Pt=0;Pt<st.length;Pt++){let ee=st[Pt].image[ht].image;ie?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt+1,0,0,ee.width,ee.height,Kt,Bt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt+1,ce,ee.width,ee.height,0,Kt,Bt,ee.data)}}else{ie?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Kt,Bt,Ot[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ce,Kt,Bt,Ot[ht]);for(let Pt=0;Pt<st.length;Pt++){let Rt=st[Pt];ie?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt+1,0,0,Kt,Bt,Rt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt+1,ce,Kt,Bt,Rt.image[ht])}}}m(P)&&p(i.TEXTURE_CUBE_MAP),ot.__version=ut.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function it(F,P,Q,rt,ut,ot){let zt=r.convert(Q.format,Q.colorSpace),Tt=r.convert(Q.type),Nt=S(Q.internalFormat,zt,Tt,Q.colorSpace),oe=n.get(P),yt=n.get(Q);if(yt.__renderTarget=P,!oe.__hasExternalTextures){let Ot=Math.max(1,P.width>>ot),Zt=Math.max(1,P.height>>ot);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,ot,Nt,Ot,Zt,P.depth,0,zt,Tt,null):e.texImage2D(ut,ot,Nt,Ot,Zt,0,zt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Ft(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,ut,yt.__webglTexture,0,gt(P)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,ut,yt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(F,P,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,F),P.depthBuffer){let rt=P.depthTexture,ut=rt&&rt.isDepthTexture?rt.type:null,ot=M(P.stencilBuffer,ut),zt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=gt(P);Ft(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,ot,P.width,P.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,ot,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ot,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,F)}else{let rt=P.textures;for(let ut=0;ut<rt.length;ut++){let ot=rt[ut],zt=r.convert(ot.format,ot.colorSpace),Tt=r.convert(ot.type),Nt=S(ot.internalFormat,zt,Tt,ot.colorSpace),oe=gt(P);Q&&Ft(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Nt,P.width,P.height):Ft(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Nt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(F,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(P.depthTexture);rt.__renderTarget=P,(!rt.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),H(P.depthTexture,0);let ut=rt.__webglTexture,ot=gt(P);if(P.depthTexture.format===cs)Ft(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(P.depthTexture.format===gs)Ft(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function vt(F){let P=n.get(F),Q=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){let rt=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),rt){let ut=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,rt.removeEventListener("dispose",ut)};rt.addEventListener("dispose",ut),P.__depthDisposeCallback=ut}P.__boundDepthTexture=rt}if(F.depthTexture&&!P.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");xt(P.__webglFramebuffer,F)}else if(Q){P.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[rt]),P.__webglDepthbuffer[rt]===void 0)P.__webglDepthbuffer[rt]=i.createRenderbuffer(),tt(P.__webglDepthbuffer[rt],F,!1);else{let ut=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=P.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),tt(P.__webglDepthbuffer,F,!1);else{let rt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(F,P,Q){let rt=n.get(F);P!==void 0&&it(rt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&vt(F)}function Dt(F){let P=F.texture,Q=n.get(F),rt=n.get(P);F.addEventListener("dispose",w);let ut=F.textures,ot=F.isWebGLCubeRenderTarget===!0,zt=ut.length>1;if(zt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=P.version,o.memory.textures++),ot){Q.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(P.mipmaps&&P.mipmaps.length>0){Q.__webglFramebuffer[Tt]=[];for(let Nt=0;Nt<P.mipmaps.length;Nt++)Q.__webglFramebuffer[Tt][Nt]=i.createFramebuffer()}else Q.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Tt=0;Tt<P.mipmaps.length;Tt++)Q.__webglFramebuffer[Tt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(zt)for(let Tt=0,Nt=ut.length;Tt<Nt;Tt++){let oe=n.get(ut[Tt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Ft(F)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ut.length;Tt++){let Nt=ut[Tt];Q.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Tt]);let oe=r.convert(Nt.format,Nt.colorSpace),yt=r.convert(Nt.type),Ot=S(Nt.internalFormat,oe,yt,Nt.colorSpace,F.isXRRenderTarget===!0),Zt=gt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Ot,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(Q.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),J(i.TEXTURE_CUBE_MAP,P);for(let Tt=0;Tt<6;Tt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Nt=0;Nt<P.mipmaps.length;Nt++)it(Q.__webglFramebuffer[Tt][Nt],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Nt);else it(Q.__webglFramebuffer[Tt],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(P)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let Tt=0,Nt=ut.length;Tt<Nt;Tt++){let oe=ut[Tt],yt=n.get(oe);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),J(i.TEXTURE_2D,oe),it(Q.__webglFramebuffer,F,oe,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),m(oe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Tt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,rt.__webglTexture),J(Tt,P),P.mipmaps&&P.mipmaps.length>0)for(let Nt=0;Nt<P.mipmaps.length;Nt++)it(Q.__webglFramebuffer[Nt],F,P,i.COLOR_ATTACHMENT0,Tt,Nt);else it(Q.__webglFramebuffer,F,P,i.COLOR_ATTACHMENT0,Tt,0);m(P)&&p(Tt),e.unbindTexture()}F.depthBuffer&&vt(F)}function at(F){let P=F.textures;for(let Q=0,rt=P.length;Q<rt;Q++){let ut=P[Q];if(m(ut)){let ot=A(F),zt=n.get(ut).__webglTexture;e.bindTexture(ot,zt),p(ot),e.unbindTexture()}}}let _t=[],z=[];function kt(F){if(F.samples>0){if(Ft(F)===!1){let P=F.textures,Q=F.width,rt=F.height,ut=i.COLOR_BUFFER_BIT,ot=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(F),Tt=P.length>1;if(Tt)for(let Nt=0;Nt<P.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Nt=0;Nt<P.length;Nt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);let oe=n.get(P[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,Q,rt,0,0,Q,rt,ut,i.NEAREST),c===!0&&(_t.length=0,z.length=0,_t.push(i.COLOR_ATTACHMENT0+Nt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(_t.push(ot),z.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Nt=0;Nt<P.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);let oe=n.get(P[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let P=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function gt(F){return Math.min(s.maxSamples,F.samples)}function Ft(F){let P=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function bt(F){let P=o.render.frame;h.get(F)!==P&&(h.set(F,P),F.update())}function Yt(F,P){let Q=F.colorSpace,rt=F.format,ut=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Q!==bs&&Q!==ri&&(he.getTransfer(Q)===ye?(rt!==Sn||ut!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),P}function Ut(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=U,this.rebindTextures=pt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Ft}function a1(i,t){function e(n,s=ri){let r,o=he.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===V0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===k0)return i.BYTE;if(n===z0)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Wc)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===ir)return i.HALF_FLOAT;if(n===H0)return i.ALPHA;if(n===W0)return i.RGB;if(n===Sn)return i.RGBA;if(n===X0)return i.LUMINANCE;if(n===q0)return i.LUMINANCE_ALPHA;if(n===cs)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===Y0)return i.RG;if(n===Jc)return i.RG_INTEGER;if(n===Kc)return i.RGBA_INTEGER;if(n===kr||n===zr||n===Vr||n===Hr)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ia||n===Pa||n===La)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===Ua)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===ka||n===za||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gr||n===Ka||n===$a)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gr)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Z0||n===Qa||n===ja||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gc=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Et=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},c1={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;l.inputState.pinching&&u>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ln({vertexShader:l1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,x=null,_=new xc,m=e.getContextAttributes(),p=null,A=null,S=[],M=[],E=new ct,b=null,w=new ze;w.viewport=new De;let T=new ze;T.viewport=new De;let y=[w,T],g=new gc,v=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=S[W];return j===void 0&&(j=new Ws,S[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=S[W];return j===void 0&&(j=new Ws,S[W]=j),j.getGripSpace()},this.getHand=function(W){let j=S[W];return j===void 0&&(j=new Ws,S[W]=j),j.getHandSpace()};function I(W){let j=M.indexOf(W.inputSource);if(j===-1)return;let it=S[j];it!==void 0&&(it.update(W.inputSource,W.frame,l||o),it.dispatchEvent({type:W.type,data:W.inputSource}))}function D(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",H);for(let W=0;W<S.length;W++){let j=M[W];j!==null&&(M[W]=null,S[W].disconnect(j))}v=null,R=null,_.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,A=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",D),s.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new qn(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,it=null,tt=null;m.depth&&(tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?gs:cs,it=m.stencil?ms:Ri);let xt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new qn(u.textureWidth,u.textureHeight,{format:Sn,type:Xn,depthTexture:new eo(u.textureWidth,u.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(W){for(let j=0;j<W.removed.length;j++){let it=W.removed[j],tt=M.indexOf(it);tt>=0&&(M[tt]=null,S[tt].disconnect(it))}for(let j=0;j<W.added.length;j++){let it=W.added[j],tt=M.indexOf(it);if(tt===-1){for(let vt=0;vt<S.length;vt++)if(vt>=M.length){M.push(it),tt=vt;break}else if(M[vt]===null){M[vt]=it,tt=vt;break}if(tt===-1)break}let xt=S[tt];xt&&xt.connect(it)}}let V=new G,$=new G;function U(W,j,it){V.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(it.matrixWorld);let tt=V.distanceTo($),xt=j.projectionMatrix.elements,vt=it.projectionMatrix.elements,pt=xt[14]/(xt[10]-1),Dt=xt[14]/(xt[10]+1),at=(xt[9]+1)/xt[5],_t=(xt[9]-1)/xt[5],z=(xt[8]-1)/xt[0],kt=(vt[8]+1)/vt[0],gt=pt*z,Ft=pt*kt,bt=tt/(-z+kt),Yt=bt*-z;if(j.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Yt),W.translateZ(bt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),xt[10]===-1)W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ut=pt+bt,F=Dt+bt,P=gt-Yt,Q=Ft+(tt-Yt),rt=at*Dt/F*Ut,ut=_t*Dt/F*Ut;W.projectionMatrix.makePerspective(P,Q,rt,ut,Ut,F),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function N(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let j=W.near,it=W.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(it=_.depthFar)),g.near=T.near=w.near=j,g.far=T.far=w.far=it,(v!==g.near||R!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),v=g.near,R=g.far),w.layers.mask=W.layers.mask|2,T.layers.mask=W.layers.mask|4,g.layers.mask=w.layers.mask|T.layers.mask;let tt=W.parent,xt=g.cameras;N(g,tt);for(let vt=0;vt<xt.length;vt++)N(xt[vt],tt);xt.length===2?U(g,w,T):g.projectionMatrix.copy(w.projectionMatrix),O(W,g,tt)};function O(W,j,it){it===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(it.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=nc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(g)};let k=null;function J(W,j){if(h=j.getViewerPose(l||o),x=j,h!==null){let it=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let tt=!1;it.length!==g.cameras.length&&(g.cameras.length=0,tt=!0);for(let vt=0;vt<it.length;vt++){let pt=it[vt],Dt=null;if(d!==null)Dt=d.getViewport(pt);else{let _t=f.getViewSubImage(u,pt);Dt=_t.viewport,vt===0&&(t.setRenderTargetTextures(A,_t.colorTexture,u.ignoreDepthValues?void 0:_t.depthStencilTexture),t.setRenderTarget(A))}let at=y[vt];at===void 0&&(at=new ze,at.layers.enable(vt),at.viewport=new De,y[vt]=at),at.matrix.fromArray(pt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(pt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),vt===0&&(g.matrix.copy(at.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),tt===!0&&g.cameras.push(at)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")){let vt=f.getDepthInformation(it[0]);vt&&vt.isValid&&vt.texture&&_.init(t,vt,s.renderState)}}for(let it=0;it<S.length;it++){let tt=M[it],xt=S[it];tt!==null&&xt!==void 0&&xt.update(tt,j,l||o)}k&&k(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),x=null}let lt=new th;lt.setAnimationLoop(J),this.setAnimationLoop=function(W){k=W},this.dispose=function(){}}},bi=new Pn,u1=new le;function f1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,j0(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,A,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=t.get(p),S=A.envMap,M=A.envMapRotation;S&&(m.envMap.value=S,bi.copy(M),bi.x*=-1,bi.y*=-1,bi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),m.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(bi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,A,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,S){let M=S.program;n.uniformBlockBinding(A,M)}function l(A,S){let M=s[A.id];M===void 0&&(x(A),M=h(A),s[A.id]=M,A.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(A,E);let b=t.render.frame;r[A.id]!==b&&(u(A),r[A.id]=b)}function h(A){let S=f();A.__bindingPointIndex=S;let M=i.createBuffer(),E=A.__size,b=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function f(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let S=s[A.id],M=A.uniforms,E=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,w=M.length;b<w;b++){let T=Array.isArray(M[b])?M[b]:[M[b]];for(let y=0,g=T.length;y<g;y++){let v=T[y];if(d(v,b,y,E)===!0){let R=v.__offset,I=Array.isArray(v.value)?v.value:[v.value],D=0;for(let H=0;H<I.length;H++){let V=I[H],$=_(V);typeof V=="number"||typeof V=="boolean"?(v.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,R+D,v.__data)):V.isMatrix3?(v.__data[0]=V.elements[0],v.__data[1]=V.elements[1],v.__data[2]=V.elements[2],v.__data[3]=0,v.__data[4]=V.elements[3],v.__data[5]=V.elements[4],v.__data[6]=V.elements[5],v.__data[7]=0,v.__data[8]=V.elements[6],v.__data[9]=V.elements[7],v.__data[10]=V.elements[8],v.__data[11]=0):(V.toArray(v.__data,D),D+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,S,M,E){let b=A.value,w=S+"_"+M;if(E[w]===void 0)return typeof b=="number"||typeof b=="boolean"?E[w]=b:E[w]=b.clone(),!0;{let T=E[w];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[w]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function x(A){let S=A.uniforms,M=0,E=16;for(let w=0,T=S.length;w<T;w++){let y=Array.isArray(S[w])?S[w]:[S[w]];for(let g=0,v=y.length;g<v;g++){let R=y[g],I=Array.isArray(R.value)?R.value:[R.value];for(let D=0,H=I.length;D<H;D++){let V=I[D],$=_(V),U=M%E,N=U%$.boundary,O=U+N;M+=N,O!==0&&E-O<$.storage&&(M+=E-O),R.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=M,M+=$.storage}}}let b=M%E;return b>0&&(M+=E-b),A.__size=M,A.__cache={},this}function _(A){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function m(A){let S=A.target;S.removeEventListener("dispose",m);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var no=class{constructor(t={}){let{canvas:e=gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,A=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=re,this.toneMapping=ai,this.toneMappingExposure=1;let M=this,E=!1,b=0,w=0,T=null,y=-1,g=null,v=new De,R=new De,I=null,D=new Xt(0),H=0,V=e.width,$=e.height,U=1,N=null,O=null,k=new De(0,0,V,$),J=new De(0,0,V,$),lt=!1,W=new $s,j=!1,it=!1,tt=new le,xt=new le,vt=new G,pt=new De,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function _t(){return T===null?U:1}let z=n;function kt(L,q){return e.getContext(L,q)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),z===null){let q="webgl2";if(z=kt(q,L),z===null)throw kt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let gt,Ft,bt,Yt,Ut,F,P,Q,rt,ut,ot,zt,Tt,Nt,oe,yt,Ot,Zt,Kt,Bt,ce,ie,be,X;function At(){gt=new Rp(z),gt.init(),ie=new a1(z,gt),Ft=new wp(z,gt,t,ie),bt=new s1(z,gt),Ft.reverseDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),Yt=new Lp(z),Ut=new Xm,F=new o1(z,gt,bt,Ut,Ft,ie,Yt),P=new Tp(M),Q=new Cp(M),rt=new Bu(z),be=new Mp(z,rt),ut=new Ip(z,rt,Yt,be),ot=new Up(z,ut,rt,Yt),Kt=new Dp(z,Ft,F),yt=new Sp(Ut),zt=new Wm(M,P,Q,gt,Ft,be,yt),Tt=new f1(M,Ut),Nt=new Ym,oe=new jm(gt),Zt=new vp(M,P,Q,bt,ot,d,c),Ot=new n1(M,ot,Ft),X=new d1(z,Yt,Ft,bt),Bt=new bp(z,gt,Yt),ce=new Pp(z,gt,Yt),Yt.programs=zt.programs,M.capabilities=Ft,M.extensions=gt,M.properties=Ut,M.renderLists=Nt,M.shadowMap=Ot,M.state=bt,M.info=Yt}At();let st=new _c(M,z);this.xr=st,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let L=gt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=gt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(L){L!==void 0&&(U=L,this.setSize(V,$,!1))},this.getSize=function(L){return L.set(V,$)},this.setSize=function(L,q,et=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=L,$=q,e.width=Math.floor(L*U),e.height=Math.floor(q*U),et===!0&&(e.style.width=L+"px",e.style.height=q+"px"),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(V*U,$*U).floor()},this.setDrawingBufferSize=function(L,q,et){V=L,$=q,U=et,e.width=Math.floor(L*et),e.height=Math.floor(q*et),this.setViewport(0,0,L,q)},this.getCurrentViewport=function(L){return L.copy(v)},this.getViewport=function(L){return L.copy(k)},this.setViewport=function(L,q,et,nt){L.isVector4?k.set(L.x,L.y,L.z,L.w):k.set(L,q,et,nt),bt.viewport(v.copy(k).multiplyScalar(U).round())},this.getScissor=function(L){return L.copy(J)},this.setScissor=function(L,q,et,nt){L.isVector4?J.set(L.x,L.y,L.z,L.w):J.set(L,q,et,nt),bt.scissor(R.copy(J).multiplyScalar(U).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(L){bt.setScissorTest(lt=L)},this.setOpaqueSort=function(L){N=L},this.setTransparentSort=function(L){O=L},this.getClearColor=function(L){return L.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(L=!0,q=!0,et=!0){let nt=0;if(L){let Y=!1;if(T!==null){let Mt=T.texture.format;Y=Mt===Kc||Mt===Jc||Mt===Zc}if(Y){let Mt=T.texture.type,It=Mt===Xn||Mt===Ri||Mt===Js||Mt===ms||Mt===Xc||Mt===qc,Vt=Zt.getClearColor(),Ht=Zt.getClearAlpha(),$t=Vt.r,ne=Vt.g,Gt=Vt.b;It?(x[0]=$t,x[1]=ne,x[2]=Gt,x[3]=Ht,z.clearBufferuiv(z.COLOR,0,x)):(_[0]=$t,_[1]=ne,_[2]=Gt,_[3]=Ht,z.clearBufferiv(z.COLOR,0,_))}else nt|=z.COLOR_BUFFER_BIT}q&&(nt|=z.DEPTH_BUFFER_BIT),et&&(nt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Nt.dispose(),oe.dispose(),Ut.dispose(),P.dispose(),Q.dispose(),ot.dispose(),be.dispose(),X.dispose(),zt.dispose(),st.dispose(),st.removeEventListener("sessionstart",_l),st.removeEventListener("sessionend",yl),gi.stop()};function ht(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let L=Yt.autoReset,q=Ot.enabled,et=Ot.autoUpdate,nt=Ot.needsUpdate,Y=Ot.type;At(),Yt.autoReset=L,Ot.enabled=q,Ot.autoUpdate=et,Ot.needsUpdate=nt,Ot.type=Y}function Rt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ee(L){let q=L.target;q.removeEventListener("dispose",ee),Le(q)}function Le(L){Ye(L),Ut.remove(L)}function Ye(L){let q=Ut.get(L).programs;q!==void 0&&(q.forEach(function(et){zt.releaseProgram(et)}),L.isShaderMaterial&&zt.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,et,nt,Y,Mt){q===null&&(q=Dt);let It=Y.isMesh&&Y.matrixWorld.determinant()<0,Vt=Ah(L,q,et,nt,Y);bt.setMaterial(nt,It);let Ht=et.index,$t=1;if(nt.wireframe===!0){if(Ht=ut.getWireframeAttribute(et),Ht===void 0)return;$t=2}let ne=et.drawRange,Gt=et.attributes.position,ue=ne.start*$t,we=(ne.start+ne.count)*$t;Mt!==null&&(ue=Math.max(ue,Mt.start*$t),we=Math.min(we,(Mt.start+Mt.count)*$t)),Ht!==null?(ue=Math.max(ue,0),we=Math.min(we,Ht.count)):Gt!=null&&(ue=Math.max(ue,0),we=Math.min(we,Gt.count));let Ae=we-ue;if(Ae<0||Ae===1/0)return;be.setup(Y,nt,Vt,et,Ht);let je,de=Bt;if(Ht!==null&&(je=rt.get(Ht),de=ce,de.setIndex(je)),Y.isMesh)nt.wireframe===!0?(bt.setLineWidth(nt.wireframeLinewidth*_t()),de.setMode(z.LINES)):de.setMode(z.TRIANGLES);else if(Y.isLine){let Wt=nt.linewidth;Wt===void 0&&(Wt=1),bt.setLineWidth(Wt*_t()),Y.isLineSegments?de.setMode(z.LINES):Y.isLineLoop?de.setMode(z.LINE_LOOP):de.setMode(z.LINE_STRIP)}else Y.isPoints?de.setMode(z.POINTS):Y.isSprite&&de.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)de.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))de.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Wt=Y._multiDrawStarts,Fn=Y._multiDrawCounts,pe=Y._multiDrawCount,vn=Ht?rt.get(Ht).bytesPerElement:1,Gi=Ut.get(nt).currentProgram.getUniforms();for(let on=0;on<pe;on++)Gi.setValue(z,"_gl_DrawID",on),de.render(Wt[on]/vn,Fn[on])}else if(Y.isInstancedMesh)de.renderInstances(ue,Ae,Y.count);else if(et.isInstancedBufferGeometry){let Wt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Fn=Math.min(et.instanceCount,Wt);de.renderInstances(ue,Ae,Fn)}else de.render(ue,Ae)};function me(L,q,et){L.transparent===!0&&L.side===jt&&L.forceSinglePass===!1?(L.side=en,L.needsUpdate=!0,fr(L,q,et),L.side=ci,L.needsUpdate=!0,fr(L,q,et),L.side=jt):fr(L,q,et)}this.compile=function(L,q,et=null){et===null&&(et=L),p=oe.get(et),p.init(q),S.push(p),et.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),L!==et&&L.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let nt=new Set;return L.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let It=0;It<Mt.length;It++){let Vt=Mt[It];me(Vt,et,Y),nt.add(Vt)}else me(Mt,et,Y),nt.add(Mt)}),S.pop(),p=null,nt},this.compileAsync=function(L,q,et=null){let nt=this.compile(L,q,et);return new Promise(Y=>{function Mt(){if(nt.forEach(function(It){Ut.get(It).currentProgram.isReady()&&nt.delete(It)}),nt.size===0){Y(L);return}setTimeout(Mt,10)}gt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let yn=null;function Nn(L){yn&&yn(L)}function _l(){gi.stop()}function yl(){gi.start()}let gi=new th;gi.setAnimationLoop(Nn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(L){yn=L,st.setAnimationLoop(L),L===null?gi.stop():gi.start()},st.addEventListener("sessionstart",_l),st.addEventListener("sessionend",yl),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(q),q=st.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,q,T),p=oe.get(L,S.length),p.init(q),S.push(p),xt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),W.setFromProjectionMatrix(xt),it=this.localClippingEnabled,j=yt.init(this.clippingPlanes,it),m=Nt.get(L,A.length),m.init(),A.push(m),st.enabled===!0&&st.isPresenting===!0){let Mt=M.xr.getDepthSensingMesh();Mt!==null&&Oo(Mt,q,-1/0,M.sortObjects)}Oo(L,q,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(N,O),at=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,at&&Zt.addToRenderList(m,L),this.info.render.frame++,j===!0&&yt.beginShadows();let et=p.state.shadowsArray;Ot.render(et,L,q),j===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=m.opaque,Y=m.transmissive;if(p.setupLights(),q.isArrayCamera){let Mt=q.cameras;if(Y.length>0)for(let It=0,Vt=Mt.length;It<Vt;It++){let Ht=Mt[It];Ml(nt,Y,L,Ht)}at&&Zt.render(L);for(let It=0,Vt=Mt.length;It<Vt;It++){let Ht=Mt[It];vl(m,L,Ht,Ht.viewport)}}else Y.length>0&&Ml(nt,Y,L,q),at&&Zt.render(L),vl(m,L,q);T!==null&&(F.updateMultisampleRenderTarget(T),F.updateRenderTargetMipmap(T)),L.isScene===!0&&L.onAfterRender(M,L,q),be.resetDefaultState(),y=-1,g=null,S.pop(),S.length>0?(p=S[S.length-1],j===!0&&yt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Oo(L,q,et,nt){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||W.intersectsSprite(L)){nt&&pt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(xt);let It=ot.update(L),Vt=L.material;Vt.visible&&m.push(L,It,Vt,et,pt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||W.intersectsObject(L))){let It=ot.update(L),Vt=L.material;if(nt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),pt.copy(L.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),pt.copy(It.boundingSphere.center)),pt.applyMatrix4(L.matrixWorld).applyMatrix4(xt)),Array.isArray(Vt)){let Ht=It.groups;for(let $t=0,ne=Ht.length;$t<ne;$t++){let Gt=Ht[$t],ue=Vt[Gt.materialIndex];ue&&ue.visible&&m.push(L,It,ue,et,pt.z,Gt)}}else Vt.visible&&m.push(L,It,Vt,et,pt.z,null)}}let Mt=L.children;for(let It=0,Vt=Mt.length;It<Vt;It++)Oo(Mt[It],q,et,nt)}function vl(L,q,et,nt){let Y=L.opaque,Mt=L.transmissive,It=L.transparent;p.setupLightsView(et),j===!0&&yt.setGlobalState(M.clippingPlanes,et),nt&&bt.viewport(v.copy(nt)),Y.length>0&&ur(Y,q,et),Mt.length>0&&ur(Mt,q,et),It.length>0&&ur(It,q,et),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Ml(L,q,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new qn(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?ir:Xn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[nt.id],It=nt.viewport||v;Mt.setSize(It.z,It.w);let Vt=M.getRenderTarget();M.setRenderTarget(Mt),M.getClearColor(D),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),at&&Zt.render(et);let Ht=M.toneMapping;M.toneMapping=ai;let $t=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),j===!0&&yt.setGlobalState(M.clippingPlanes,nt),ur(L,et,nt),F.updateMultisampleRenderTarget(Mt),F.updateRenderTargetMipmap(Mt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Gt=0,ue=q.length;Gt<ue;Gt++){let we=q[Gt],Ae=we.object,je=we.geometry,de=we.material,Wt=we.group;if(de.side===jt&&Ae.layers.test(nt.layers)){let Fn=de.side;de.side=en,de.needsUpdate=!0,bl(Ae,et,nt,je,de,Wt),de.side=Fn,de.needsUpdate=!0,ne=!0}}ne===!0&&(F.updateMultisampleRenderTarget(Mt),F.updateRenderTargetMipmap(Mt))}M.setRenderTarget(Vt),M.setClearColor(D,H),$t!==void 0&&(nt.viewport=$t),M.toneMapping=Ht}function ur(L,q,et){let nt=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Mt=L.length;Y<Mt;Y++){let It=L[Y],Vt=It.object,Ht=It.geometry,$t=nt===null?It.material:nt,ne=It.group;Vt.layers.test(et.layers)&&bl(Vt,q,et,Ht,$t,ne)}}function bl(L,q,et,nt,Y,Mt){L.onBeforeRender(M,q,et,nt,Y,Mt),L.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Y.onBeforeRender(M,q,et,nt,L,Mt),Y.transparent===!0&&Y.side===jt&&Y.forceSinglePass===!1?(Y.side=en,Y.needsUpdate=!0,M.renderBufferDirect(et,q,nt,Y,L,Mt),Y.side=ci,Y.needsUpdate=!0,M.renderBufferDirect(et,q,nt,Y,L,Mt),Y.side=jt):M.renderBufferDirect(et,q,nt,Y,L,Mt),L.onAfterRender(M,q,et,nt,Y,Mt)}function fr(L,q,et){q.isScene!==!0&&(q=Dt);let nt=Ut.get(L),Y=p.state.lights,Mt=p.state.shadowsArray,It=Y.state.version,Vt=zt.getParameters(L,Y.state,Mt,q,et),Ht=zt.getProgramCacheKey(Vt),$t=nt.programs;nt.environment=L.isMeshStandardMaterial?q.environment:null,nt.fog=q.fog,nt.envMap=(L.isMeshStandardMaterial?Q:P).get(L.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,$t===void 0&&(L.addEventListener("dispose",ee),$t=new Map,nt.programs=$t);let ne=$t.get(Ht);if(ne!==void 0){if(nt.currentProgram===ne&&nt.lightsStateVersion===It)return Sl(L,Vt),ne}else Vt.uniforms=zt.getUniforms(L),L.onBeforeCompile(Vt,M),ne=zt.acquireProgram(Vt,Ht),$t.set(Ht,ne),nt.uniforms=Vt.uniforms;let Gt=nt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Gt.clippingPlanes=yt.uniform),Sl(L,Vt),nt.needsLights=Ch(L),nt.lightsStateVersion=It,nt.needsLights&&(Gt.ambientLightColor.value=Y.state.ambient,Gt.lightProbe.value=Y.state.probe,Gt.directionalLights.value=Y.state.directional,Gt.directionalLightShadows.value=Y.state.directionalShadow,Gt.spotLights.value=Y.state.spot,Gt.spotLightShadows.value=Y.state.spotShadow,Gt.rectAreaLights.value=Y.state.rectArea,Gt.ltc_1.value=Y.state.rectAreaLTC1,Gt.ltc_2.value=Y.state.rectAreaLTC2,Gt.pointLights.value=Y.state.point,Gt.pointLightShadows.value=Y.state.pointShadow,Gt.hemisphereLights.value=Y.state.hemi,Gt.directionalShadowMap.value=Y.state.directionalShadowMap,Gt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Gt.spotShadowMap.value=Y.state.spotShadowMap,Gt.spotLightMatrix.value=Y.state.spotLightMatrix,Gt.spotLightMap.value=Y.state.spotLightMap,Gt.pointShadowMap.value=Y.state.pointShadowMap,Gt.pointShadowMatrix.value=Y.state.pointShadowMatrix),nt.currentProgram=ne,nt.uniformsList=null,ne}function wl(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=hs.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function Sl(L,q){let et=Ut.get(L);et.outputColorSpace=q.outputColorSpace,et.batching=q.batching,et.batchingColor=q.batchingColor,et.instancing=q.instancing,et.instancingColor=q.instancingColor,et.instancingMorph=q.instancingMorph,et.skinning=q.skinning,et.morphTargets=q.morphTargets,et.morphNormals=q.morphNormals,et.morphColors=q.morphColors,et.morphTargetsCount=q.morphTargetsCount,et.numClippingPlanes=q.numClippingPlanes,et.numIntersection=q.numClipIntersection,et.vertexAlphas=q.vertexAlphas,et.vertexTangents=q.vertexTangents,et.toneMapping=q.toneMapping}function Ah(L,q,et,nt,Y){q.isScene!==!0&&(q=Dt),F.resetTextureUnits();let Mt=q.fog,It=nt.isMeshStandardMaterial?q.environment:null,Vt=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:bs,Ht=(nt.isMeshStandardMaterial?Q:P).get(nt.envMap||It),$t=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ne=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Gt=!!et.morphAttributes.position,ue=!!et.morphAttributes.normal,we=!!et.morphAttributes.color,Ae=ai;nt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ae=M.toneMapping);let je=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,de=je!==void 0?je.length:0,Wt=Ut.get(nt),Fn=p.state.lights;if(j===!0&&(it===!0||L!==g)){let dn=L===g&&nt.id===y;yt.setState(nt,L,dn)}let pe=!1;nt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Fn.state.version||Wt.outputColorSpace!==Vt||Y.isBatchedMesh&&Wt.batching===!1||!Y.isBatchedMesh&&Wt.batching===!0||Y.isBatchedMesh&&Wt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Wt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Wt.instancing===!1||!Y.isInstancedMesh&&Wt.instancing===!0||Y.isSkinnedMesh&&Wt.skinning===!1||!Y.isSkinnedMesh&&Wt.skinning===!0||Y.isInstancedMesh&&Wt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Wt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Wt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Wt.instancingMorph===!1&&Y.morphTexture!==null||Wt.envMap!==Ht||nt.fog===!0&&Wt.fog!==Mt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==yt.numPlanes||Wt.numIntersection!==yt.numIntersection)||Wt.vertexAlphas!==$t||Wt.vertexTangents!==ne||Wt.morphTargets!==Gt||Wt.morphNormals!==ue||Wt.morphColors!==we||Wt.toneMapping!==Ae||Wt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Wt.__version=nt.version);let vn=Wt.currentProgram;pe===!0&&(vn=fr(nt,q,Y));let Gi=!1,on=!1,Ds=!1,Ee=vn.getUniforms(),En=Wt.uniforms;if(bt.useProgram(vn.program)&&(Gi=!0,on=!0,Ds=!0),nt.id!==y&&(y=nt.id,on=!0),Gi||g!==L){bt.buffers.depth.getReversed()?(tt.copy(L.projectionMatrix),_u(tt),yu(tt),Ee.setValue(z,"projectionMatrix",tt)):Ee.setValue(z,"projectionMatrix",L.projectionMatrix),Ee.setValue(z,"viewMatrix",L.matrixWorldInverse);let $n=Ee.map.cameraPosition;$n!==void 0&&$n.setValue(z,vt.setFromMatrixPosition(L.matrixWorld)),Ft.logarithmicDepthBuffer&&Ee.setValue(z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ee.setValue(z,"isOrthographic",L.isOrthographicCamera===!0),g!==L&&(g=L,on=!0,Ds=!0)}if(Y.isSkinnedMesh){Ee.setOptional(z,Y,"bindMatrix"),Ee.setOptional(z,Y,"bindMatrixInverse");let dn=Y.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ee.setValue(z,"boneTexture",dn.boneTexture,F))}Y.isBatchedMesh&&(Ee.setOptional(z,Y,"batchingTexture"),Ee.setValue(z,"batchingTexture",Y._matricesTexture,F),Ee.setOptional(z,Y,"batchingIdTexture"),Ee.setValue(z,"batchingIdTexture",Y._indirectTexture,F),Ee.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ee.setValue(z,"batchingColorTexture",Y._colorsTexture,F));let Us=et.morphAttributes;if((Us.position!==void 0||Us.normal!==void 0||Us.color!==void 0)&&Kt.update(Y,et,vn),(on||Wt.receiveShadow!==Y.receiveShadow)&&(Wt.receiveShadow=Y.receiveShadow,Ee.setValue(z,"receiveShadow",Y.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(En.envMap.value=Ht,En.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&q.environment!==null&&(En.envMapIntensity.value=q.environmentIntensity),on&&(Ee.setValue(z,"toneMappingExposure",M.toneMappingExposure),Wt.needsLights&&Eh(En,Ds),Mt&&nt.fog===!0&&Tt.refreshFogUniforms(En,Mt),Tt.refreshMaterialUniforms(En,nt,U,$,p.state.transmissionRenderTarget[L.id]),hs.upload(z,wl(Wt),En,F)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(hs.upload(z,wl(Wt),En,F),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ee.setValue(z,"center",Y.center),Ee.setValue(z,"modelViewMatrix",Y.modelViewMatrix),Ee.setValue(z,"normalMatrix",Y.normalMatrix),Ee.setValue(z,"modelMatrix",Y.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let dn=nt.uniformsGroups;for(let $n=0,Qn=dn.length;$n<Qn;$n++){let Tl=dn[$n];X.update(Tl,vn),X.bind(Tl,vn)}}return vn}function Eh(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function Ch(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(L,q,et){Ut.get(L.texture).__webglTexture=q,Ut.get(L.depthTexture).__webglTexture=et;let nt=Ut.get(L);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=et===void 0,nt.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,q){let et=Ut.get(L);et.__webglFramebuffer=q,et.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,et=0){T=L,b=q,w=et;let nt=!0,Y=null,Mt=!1,It=!1;if(L){let Ht=Ut.get(L);if(Ht.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(z.FRAMEBUFFER,null),nt=!1;else if(Ht.__webglFramebuffer===void 0)F.setupRenderTarget(L);else if(Ht.__hasExternalTextures)F.rebindTextures(L,Ut.get(L.texture).__webglTexture,Ut.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Gt=L.depthTexture;if(Ht.__boundDepthTexture!==Gt){if(Gt!==null&&Ut.has(Gt)&&(L.width!==Gt.image.width||L.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(L)}}let $t=L.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(It=!0);let ne=Ut.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ne[q])?Y=ne[q][et]:Y=ne[q],Mt=!0):L.samples>0&&F.useMultisampledRTT(L)===!1?Y=Ut.get(L).__webglMultisampledFramebuffer:Array.isArray(ne)?Y=ne[et]:Y=ne,v.copy(L.viewport),R.copy(L.scissor),I=L.scissorTest}else v.copy(k).multiplyScalar(U).floor(),R.copy(J).multiplyScalar(U).floor(),I=lt;if(bt.bindFramebuffer(z.FRAMEBUFFER,Y)&&nt&&bt.drawBuffers(L,Y),bt.viewport(v),bt.scissor(R),bt.setScissorTest(I),Mt){let Ht=Ut.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ht.__webglTexture,et)}else if(It){let Ht=Ut.get(L.texture),$t=q||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.__webglTexture,et||0,$t)}y=-1},this.readRenderTargetPixels=function(L,q,et,nt,Y,Mt,It){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ut.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&It!==void 0&&(Vt=Vt[It]),Vt){bt.bindFramebuffer(z.FRAMEBUFFER,Vt);try{let Ht=L.texture,$t=Ht.format,ne=Ht.type;if(!Ft.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-nt&&et>=0&&et<=L.height-Y&&z.readPixels(q,et,nt,Y,ie.convert($t),ie.convert(ne),Mt)}finally{let Ht=T!==null?Ut.get(T).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(L,q,et,nt,Y,Mt,It){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Ut.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&It!==void 0&&(Vt=Vt[It]),Vt){let Ht=L.texture,$t=Ht.format,ne=Ht.type;if(!Ft.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=L.width-nt&&et>=0&&et<=L.height-Y){bt.bindFramebuffer(z.FRAMEBUFFER,Vt);let Gt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Gt),z.bufferData(z.PIXEL_PACK_BUFFER,Mt.byteLength,z.STREAM_READ),z.readPixels(q,et,nt,Y,ie.convert($t),ie.convert(ne),0);let ue=T!==null?Ut.get(T).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,ue);let we=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await xu(z,we,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Gt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Mt),z.deleteBuffer(Gt),z.deleteSync(we),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,q=null,et=0){L.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,L=arguments[1]);let nt=Math.pow(2,-et),Y=Math.floor(L.image.width*nt),Mt=Math.floor(L.image.height*nt),It=q!==null?q.x:0,Vt=q!==null?q.y:0;F.setTexture2D(L,0),z.copyTexSubImage2D(z.TEXTURE_2D,et,0,0,It,Vt,Y,Mt),bt.unbindTexture()},this.copyTextureToTexture=function(L,q,et=null,nt=null,Y=0){L.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,L=arguments[1],q=arguments[2],Y=arguments[3]||0,et=null);let Mt,It,Vt,Ht,$t,ne,Gt,ue,we,Ae=L.isCompressedTexture?L.mipmaps[Y]:L.image;et!==null?(Mt=et.max.x-et.min.x,It=et.max.y-et.min.y,Vt=et.isBox3?et.max.z-et.min.z:1,Ht=et.min.x,$t=et.min.y,ne=et.isBox3?et.min.z:0):(Mt=Ae.width,It=Ae.height,Vt=Ae.depth||1,Ht=0,$t=0,ne=0),nt!==null?(Gt=nt.x,ue=nt.y,we=nt.z):(Gt=0,ue=0,we=0);let je=ie.convert(q.format),de=ie.convert(q.type),Wt;q.isData3DTexture?(F.setTexture3D(q,0),Wt=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(F.setTexture2DArray(q,0),Wt=z.TEXTURE_2D_ARRAY):(F.setTexture2D(q,0),Wt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);let Fn=z.getParameter(z.UNPACK_ROW_LENGTH),pe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),vn=z.getParameter(z.UNPACK_SKIP_PIXELS),Gi=z.getParameter(z.UNPACK_SKIP_ROWS),on=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ae.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ae.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ht),z.pixelStorei(z.UNPACK_SKIP_ROWS,$t),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ne);let Ds=L.isDataArrayTexture||L.isData3DTexture,Ee=q.isDataArrayTexture||q.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let En=Ut.get(L),Us=Ut.get(q),dn=Ut.get(En.__renderTarget),$n=Ut.get(Us.__renderTarget);bt.bindFramebuffer(z.READ_FRAMEBUFFER,dn.__webglFramebuffer),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Qn=0;Qn<Vt;Qn++)Ds&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.get(L).__webglTexture,Y,ne+Qn),L.isDepthTexture?(Ee&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.get(q).__webglTexture,Y,we+Qn),z.blitFramebuffer(Ht,$t,Mt,It,Gt,ue,Mt,It,z.DEPTH_BUFFER_BIT,z.NEAREST)):Ee?z.copyTexSubImage3D(Wt,Y,Gt,ue,we+Qn,Ht,$t,Mt,It):z.copyTexSubImage2D(Wt,Y,Gt,ue,we+Qn,Ht,$t,Mt,It);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ee?L.isDataTexture||L.isData3DTexture?z.texSubImage3D(Wt,Y,Gt,ue,we,Mt,It,Vt,je,de,Ae.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Wt,Y,Gt,ue,we,Mt,It,Vt,je,Ae.data):z.texSubImage3D(Wt,Y,Gt,ue,we,Mt,It,Vt,je,de,Ae):L.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Y,Gt,ue,Mt,It,je,de,Ae.data):L.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Y,Gt,ue,Ae.width,Ae.height,je,Ae.data):z.texSubImage2D(z.TEXTURE_2D,Y,Gt,ue,Mt,It,je,de,Ae);z.pixelStorei(z.UNPACK_ROW_LENGTH,Fn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,vn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Gi),z.pixelStorei(z.UNPACK_SKIP_IMAGES,on),Y===0&&q.generateMipmaps&&z.generateMipmap(Wt),bt.unbindTexture()},this.copyTextureToTexture3D=function(L,q,et=null,nt=null,Y=0){return L.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,nt=arguments[1]||null,L=arguments[2],q=arguments[3],Y=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,q,et,nt,Y)},this.initRenderTarget=function(L){Ut.get(L).__webglFramebuffer===void 0&&F.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?F.setTextureCube(L,0):L.isData3DTexture?F.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?F.setTexture2DArray(L,0):F.setTexture2D(L,0),bt.unbindTexture()},this.resetState=function(){b=0,w=0,T=null,bt.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Di=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var yc=class extends nn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ln,h=ln,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var io=class extends Jt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ss=new le,A0=new le,Ur=[],E0=new Yn,p1=new le,zs=new Z,Vs=new Ii,ys=class extends Z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),E0.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(E0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Vs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),A0.multiplyMatrices(n,ss),zs.matrixWorld=A0,zs.raycast(t,Ur);for(let o=0,a=Ur.length;o<a;o++){let c=Ur[o];c.instanceId=r,c.object=this,e.push(c)}Ur.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(s*this.count),s,this.count,Yc,In));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ge=class extends nn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ct:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new G,s=[],r=[],o=[],a=new G,c=new le;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(He(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(He(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qs=class extends xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vc=class extends Qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Nr=new G,pa=new Qc,ma=new Qc,ga=new Qc,Mc=class extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Nr.subVectors(s[0],s[1]).add(s[0]),l=Nr);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),pa.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,x,_,m),ma.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,x,_,m),ga.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,x,_,m)}else this.curveType==="catmullrom"&&(pa.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ma.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),ga.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(pa.calc(c),ma.calc(c),ga.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function C0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function m1(i,t){let e=1-i;return e*e*t}function g1(i,t){return 2*(1-i)*i*t}function x1(i,t){return i*i*t}function Xs(i,t,e,n){return m1(i,t)+g1(i,e)+x1(i,n)}function _1(i,t){let e=1-i;return e*e*e*t}function y1(i,t){let e=1-i;return 3*e*e*i*t}function v1(i,t){return 3*(1-i)*i*i*t}function M1(i,t){return i*i*i*t}function qs(i,t,e,n,s){return _1(i,t)+y1(i,e)+v1(i,n)+M1(i,s)}var so=class extends xn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qs(t,s.x,r.x,o.x,a.x),qs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bc=class extends xn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qs(t,s.x,r.x,o.x,a.x),qs(t,s.y,r.y,o.y,a.y),qs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ro=class extends xn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends xn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends xn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xs(t,s.x,r.x,o.x),Xs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sc=class extends xn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xs(t,s.x,r.x,o.x),Xs(t,s.y,r.y,o.y),Xs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(C0(a,c.x,l.x,h.x,f.x),C0(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:Mc,CubicBezierCurve:so,CubicBezierCurve3:bc,EllipseCurve:Qs,LineCurve:ro,LineCurve3:wc,QuadraticBezierCurve:oo,QuadraticBezierCurve3:Sc,SplineCurve:ao}),Ac=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Tc[s.type]().fromJSON(s))}return this}},vs=class extends Ac{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ro(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new oo(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new so(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ao(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Qs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Dn=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new G,h=new ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ae=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,_=[],m=n/2,p=0;A(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Se(f,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(d,2));function A(){let M=new G,E=new G,b=0,w=(e-t)/n;for(let T=0;T<=r;T++){let y=[],g=T/r,v=g*(e-t)+t;for(let R=0;R<=s;R++){let I=R/s,D=I*c+a,H=Math.sin(D),V=Math.cos(D);E.x=v*H,E.y=-g*n+m,E.z=v*V,f.push(E.x,E.y,E.z),M.set(H,w,V).normalize(),u.push(M.x,M.y,M.z),d.push(I,1-g),y.push(x++)}_.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){let g=_[y][T],v=_[y+1][T],R=_[y+1][T+1],I=_[y][T+1];(t>0||y!==0)&&(h.push(g,v,I),b+=3),(e>0||y!==r-1)&&(h.push(v,R,I),b+=3)}l.addGroup(p,b,0),p+=b}function S(M){let E=x,b=new ct,w=new G,T=0,y=M===!0?t:e,g=M===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*g,0),u.push(0,g,0),d.push(.5,.5),x++;let v=x;for(let R=0;R<=s;R++){let D=R/s*c+a,H=Math.cos(D),V=Math.sin(D);w.x=y*V,w.y=m*g,w.z=y*H,f.push(w.x,w.y,w.z),u.push(0,g,0),b.x=H*.5+.5,b.y=V*.5*g+.5,d.push(b.x,b.y),x++}for(let R=0;R<s;R++){let I=E+R,D=v+R;M===!0?h.push(D,D+1,I):h.push(D+1,D,I),T+=3}l.addGroup(p,T,M===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},js=class i extends ae{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ec=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let S=new G,M=new G,E=new G;for(let b=0;b<e.length;b+=3)d(e[b+0],S),d(e[b+1],M),d(e[b+2],E),c(S,M,E,A)}function c(A,S,M,E){let b=E+1,w=[];for(let T=0;T<=b;T++){w[T]=[];let y=A.clone().lerp(M,T/b),g=S.clone().lerp(M,T/b),v=b-T;for(let R=0;R<=v;R++)R===0&&T===b?w[T][R]=y:w[T][R]=y.clone().lerp(g,R/v)}for(let T=0;T<b;T++)for(let y=0;y<2*(b-T)-1;y++){let g=Math.floor(y/2);y%2===0?(u(w[T][g+1]),u(w[T+1][g]),u(w[T][g])):(u(w[T][g+1]),u(w[T+1][g+1]),u(w[T+1][g]))}}function l(A){let S=new G;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(A),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let A=new G;for(let S=0;S<r.length;S+=3){A.x=r[S+0],A.y=r[S+1],A.z=r[S+2];let M=m(A)/2/Math.PI+.5,E=p(A)/Math.PI+.5;o.push(M,1-E)}x(),f()}function f(){for(let A=0;A<o.length;A+=6){let S=o[A+0],M=o[A+2],E=o[A+4],b=Math.max(S,M,E),w=Math.min(S,M,E);b>.9&&w<.1&&(S<.2&&(o[A+0]+=1),M<.2&&(o[A+2]+=1),E<.2&&(o[A+4]+=1))}}function u(A){r.push(A.x,A.y,A.z)}function d(A,S){let M=A*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function x(){let A=new G,S=new G,M=new G,E=new G,b=new ct,w=new ct,T=new ct;for(let y=0,g=0;y<r.length;y+=9,g+=6){A.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),b.set(o[g+0],o[g+1]),w.set(o[g+2],o[g+3]),T.set(o[g+4],o[g+5]),E.copy(A).add(S).add(M).divideScalar(3);let v=m(E);_(b,g+0,A,v),_(w,g+2,S,v),_(T,g+4,M,v)}}function _(A,S,M,E){E<0&&A.x===1&&(o[S]=A.x-1),M.x===0&&M.z===0&&(o[S]=E/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var xe=class extends vs{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vs().fromJSON(s))}return this}},b1={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,d;if(n&&(r=E1(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let x=e;x<s;x+=e)f=i[x],u=i[x+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return tr(r,o,e,a,c,d,0),o}};function rh(i,t,e,n,s){let r,o;if(s===B1(i,t,e,n)>0)for(r=t;r<e;r+=n)o=R0(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=R0(r,i[r],i[r+1],o);return o&&go(o,o.next)&&(nr(o),o=o.next),o}function Ui(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(go(e,e.next)||Pe(e.prev,e,e.next)===0)){if(nr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function tr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&L1(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?S1(i,n,s,r):w1(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),nr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=T1(Ui(i),t,e),tr(i,t,e,n,s,r,2)):o===2&&A1(i,t,e,n,s,r):tr(Ui(i),t,e,n,s,r,1);break}}}function w1(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=d&&os(s,a,r,c,o,l,x.x,x.y)&&Pe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function S1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,x=h<f?h<u?h:u:f<u?f:u,_=a>c?a>l?a:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,p=Cc(d,x,t,e,n),A=Cc(_,m,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=A;){if(S.x>=d&&S.x<=_&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&os(a,h,c,f,l,u,S.x,S.y)&&Pe(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=_&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&os(a,h,c,f,l,u,M.x,M.y)&&Pe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=_&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&os(a,h,c,f,l,u,S.x,S.y)&&Pe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=A;){if(M.x>=d&&M.x<=_&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&os(a,h,c,f,l,u,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function T1(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!go(s,r)&&oh(s,n,n.next,r)&&er(s,r)&&er(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),nr(n),nr(n.next),n=i=r),n=n.next}while(n!==i);return Ui(n)}function A1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&N1(o,a)){let c=ah(o,a);o=Ui(o,o.next),c=Ui(c,c.next),tr(o,t,e,n,s,r,0),tr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function E1(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=rh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(U1(l));for(s.sort(C1),r=0;r<s.length;r++)e=R1(s[r],e);return e}function C1(i,t){return i.x-t.x}function R1(i,t){let e=I1(i,t);if(!e)return t;let n=ah(e,i);return Ui(n,n.next),Ui(e,e.next)}function I1(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&os(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),er(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&P1(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function P1(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function L1(i,t,e,n){let s=i;do s.z===0&&(s.z=Cc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,D1(s)}function D1(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Cc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function U1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function os(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function N1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!F1(i,t)&&(er(i,t)&&er(t,i)&&O1(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||go(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function go(i,t){return i.x===t.x&&i.y===t.y}function oh(i,t,e,n){let s=Or(Pe(i,t,e)),r=Or(Pe(i,t,n)),o=Or(Pe(e,n,i)),a=Or(Pe(e,n,t));return!!(s!==r&&o!==a||s===0&&Fr(i,e,t)||r===0&&Fr(i,n,t)||o===0&&Fr(e,i,n)||a===0&&Fr(e,t,n))}function Fr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Or(i){return i>0?1:i<0?-1:0}function F1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&oh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function er(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function O1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ah(i,t){let e=new Rc(i.i,i.x,i.y),n=new Rc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function R0(i,t,e,n){let s=new Rc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function B1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];I0(t),P0(n,t);let o=t.length;e.forEach(I0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,P0(n,e[c]);let a=b1.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function I0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function P0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ge=class i extends ve{constructor(t=new xe([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:k1,S,M=!1,E,b,w,T;p&&(S=p.getSpacedPoints(h),M=!0,u=!1,E=p.computeFrenetFrames(h,!1),b=new G,w=new G,T=new G),u||(m=0,d=0,x=0,_=0);let y=a.extractPoints(l),g=y.shape,v=y.holes;if(!Ys.isClockWise(g)){g=g.reverse();for(let at=0,_t=v.length;at<_t;at++){let z=v[at];Ys.isClockWise(z)&&(v[at]=z.reverse())}}let I=Ys.triangulateShape(g,v),D=g;for(let at=0,_t=v.length;at<_t;at++){let z=v[at];g=g.concat(z)}function H(at,_t,z){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(_t,z)}let V=g.length,$=I.length;function U(at,_t,z){let kt,gt,Ft,bt=at.x-_t.x,Yt=at.y-_t.y,Ut=z.x-at.x,F=z.y-at.y,P=bt*bt+Yt*Yt,Q=bt*F-Yt*Ut;if(Math.abs(Q)>Number.EPSILON){let rt=Math.sqrt(P),ut=Math.sqrt(Ut*Ut+F*F),ot=_t.x-Yt/rt,zt=_t.y+bt/rt,Tt=z.x-F/ut,Nt=z.y+Ut/ut,oe=((Tt-ot)*F-(Nt-zt)*Ut)/(bt*F-Yt*Ut);kt=ot+bt*oe-at.x,gt=zt+Yt*oe-at.y;let yt=kt*kt+gt*gt;if(yt<=2)return new ct(kt,gt);Ft=Math.sqrt(yt/2)}else{let rt=!1;bt>Number.EPSILON?Ut>Number.EPSILON&&(rt=!0):bt<-Number.EPSILON?Ut<-Number.EPSILON&&(rt=!0):Math.sign(Yt)===Math.sign(F)&&(rt=!0),rt?(kt=-Yt,gt=bt,Ft=Math.sqrt(P)):(kt=bt,gt=Yt,Ft=Math.sqrt(P/2))}return new ct(kt/Ft,gt/Ft)}let N=[];for(let at=0,_t=D.length,z=_t-1,kt=at+1;at<_t;at++,z++,kt++)z===_t&&(z=0),kt===_t&&(kt=0),N[at]=U(D[at],D[z],D[kt]);let O=[],k,J=N.concat();for(let at=0,_t=v.length;at<_t;at++){let z=v[at];k=[];for(let kt=0,gt=z.length,Ft=gt-1,bt=kt+1;kt<gt;kt++,Ft++,bt++)Ft===gt&&(Ft=0),bt===gt&&(bt=0),k[kt]=U(z[kt],z[Ft],z[bt]);O.push(k),J=J.concat(k)}for(let at=0;at<m;at++){let _t=at/m,z=d*Math.cos(_t*Math.PI/2),kt=x*Math.sin(_t*Math.PI/2)+_;for(let gt=0,Ft=D.length;gt<Ft;gt++){let bt=H(D[gt],N[gt],kt);tt(bt.x,bt.y,-z)}for(let gt=0,Ft=v.length;gt<Ft;gt++){let bt=v[gt];k=O[gt];for(let Yt=0,Ut=bt.length;Yt<Ut;Yt++){let F=H(bt[Yt],k[Yt],kt);tt(F.x,F.y,-z)}}}let lt=x+_;for(let at=0;at<V;at++){let _t=u?H(g[at],J[at],lt):g[at];M?(w.copy(E.normals[0]).multiplyScalar(_t.x),b.copy(E.binormals[0]).multiplyScalar(_t.y),T.copy(S[0]).add(w).add(b),tt(T.x,T.y,T.z)):tt(_t.x,_t.y,0)}for(let at=1;at<=h;at++)for(let _t=0;_t<V;_t++){let z=u?H(g[_t],J[_t],lt):g[_t];M?(w.copy(E.normals[at]).multiplyScalar(z.x),b.copy(E.binormals[at]).multiplyScalar(z.y),T.copy(S[at]).add(w).add(b),tt(T.x,T.y,T.z)):tt(z.x,z.y,f/h*at)}for(let at=m-1;at>=0;at--){let _t=at/m,z=d*Math.cos(_t*Math.PI/2),kt=x*Math.sin(_t*Math.PI/2)+_;for(let gt=0,Ft=D.length;gt<Ft;gt++){let bt=H(D[gt],N[gt],kt);tt(bt.x,bt.y,f+z)}for(let gt=0,Ft=v.length;gt<Ft;gt++){let bt=v[gt];k=O[gt];for(let Yt=0,Ut=bt.length;Yt<Ut;Yt++){let F=H(bt[Yt],k[Yt],kt);M?tt(F.x,F.y+S[h-1].y,S[h-1].x+z):tt(F.x,F.y,f+z)}}}W(),j();function W(){let at=s.length/3;if(u){let _t=0,z=V*_t;for(let kt=0;kt<$;kt++){let gt=I[kt];xt(gt[2]+z,gt[1]+z,gt[0]+z)}_t=h+m*2,z=V*_t;for(let kt=0;kt<$;kt++){let gt=I[kt];xt(gt[0]+z,gt[1]+z,gt[2]+z)}}else{for(let _t=0;_t<$;_t++){let z=I[_t];xt(z[2],z[1],z[0])}for(let _t=0;_t<$;_t++){let z=I[_t];xt(z[0]+V*h,z[1]+V*h,z[2]+V*h)}}n.addGroup(at,s.length/3-at,0)}function j(){let at=s.length/3,_t=0;it(D,_t),_t+=D.length;for(let z=0,kt=v.length;z<kt;z++){let gt=v[z];it(gt,_t),_t+=gt.length}n.addGroup(at,s.length/3-at,1)}function it(at,_t){let z=at.length;for(;--z>=0;){let kt=z,gt=z-1;gt<0&&(gt=at.length-1);for(let Ft=0,bt=h+m*2;Ft<bt;Ft++){let Yt=V*Ft,Ut=V*(Ft+1),F=_t+kt+Yt,P=_t+gt+Yt,Q=_t+gt+Ut,rt=_t+kt+Ut;vt(F,P,Q,rt)}}}function tt(at,_t,z){c.push(at),c.push(_t),c.push(z)}function xt(at,_t,z){pt(at),pt(_t),pt(z);let kt=s.length/3,gt=A.generateTopUV(n,s,kt-3,kt-2,kt-1);Dt(gt[0]),Dt(gt[1]),Dt(gt[2])}function vt(at,_t,z,kt){pt(at),pt(_t),pt(kt),pt(_t),pt(z),pt(kt);let gt=s.length/3,Ft=A.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);Dt(Ft[0]),Dt(Ft[1]),Dt(Ft[3]),Dt(Ft[1]),Dt(Ft[2]),Dt(Ft[3])}function pt(at){s.push(c[at*3+0]),s.push(c[at*3+1]),s.push(c[at*3+2])}function Dt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return z1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Tc[s.type]().fromJSON(s)),new i(n,t.options)}},k1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,c),new ct(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],x=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ct(o,1-c),new ct(l,1-f),new ct(u,1-x),new ct(_,1-p)]:[new ct(a,1-c),new ct(h,1-f),new ct(d,1-x),new ct(m,1-p)]}};function z1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var co=class i extends Ec{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Me=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new G,u=new G,d=[],x=[],_=[],m=[];for(let p=0;p<=n;p++){let A=[],S=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let b=E/e;f.x=-t*Math.cos(s+b*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+b*r)*Math.sin(o+S*a),x.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(b+M,1-S),A.push(l++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){let S=h[p][A+1],M=h[p][A],E=h[p+1][A],b=h[p+1][A+1];(p!==0||o>0)&&d.push(S,M,b),(p!==n-1||c<Math.PI)&&d.push(M,E,b)}this.setIndex(d),this.setAttribute("position",new Se(x,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _e=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new G,f=new G,u=new G;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let _=x/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let _=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,A=(s+1)*d+x;o.push(_,m,A),o.push(m,p,A)}this.setIndex(o),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qt=class extends Pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=J0,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},We=class extends qt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Br(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function V1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ic=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pl:r=t,a=2*e-n;break;case Ll:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pl:o=t,c=2*n-e;break;case Ll:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),_=x*x,m=_*x,p=-u*m+2*u*_-u*x,A=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*x+1,S=(-1-d)*m+(1.5+d)*_+.5*x,M=d*m-d*_;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+A*o[l+E]+S*o[c+E]+M*o[f+E];return r}},Pc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Lc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ic(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case ec:e=this.InterpolantFactoryMethodLinear;break;case ko:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&V1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let x=0;x!==n;++x){let _=e[f+x];if(_!==e[u+x]||_!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=ec;var Ni=class extends Tn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Wr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Tn{};Dc.prototype.ValueTypeName="color";var Uc=class extends Tn{};Uc.prototype.ValueTypeName="number";var Nc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)gn.slerpFlat(r,0,o,l-a,o,l,c);return r}},lo=class extends Tn{InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Wr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends Tn{};Fc.prototype.ValueTypeName="vector";var Oc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],x=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null}}},H1=new Oc,Bc=class{constructor(t){this.manager=t!==void 0?t:H1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Oi=class extends ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xa=new le,L0=new G,D0=new G,kc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;L0.setFromMatrixPosition(t.matrixWorld),e.position.copy(L0),D0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(D0),e.updateMatrixWorld(),xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zc=class extends kc{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hi=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new zc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jc="\\[\\]\\.:\\/",G1=new RegExp("["+jc+"]","g"),tl="[^"+jc+"]",W1="[^"+jc.replace("\\.","")+"]",X1=/((?:WC+[\/:])*)/.source.replace("WC",tl),q1=/(WCOD+)?/.source.replace("WCOD",W1),Y1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tl),Z1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tl),J1=new RegExp("^"+X1+q1+Y1+Z1+"$"),K1=["material","materials","bones","map"],Vc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G1,"")}static parseTrackName(t){let e=J1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);K1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Vc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dg=new Float32Array(1);var U0=new le,uo=class{constructor(t,e,n=0,s=1/0){this.ray=new Jr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return U0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(U0),this}intersectObject(t,e=!0,n=[]){return Hc(t,this,n,e),n.sort(N0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Hc(t[s],this,n,e);return n.sort(N0),n}};function N0(i,t){return i.distance-t.distance}function Hc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Hc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ie=null,Jn,An,or,ll,lr,Kn=!1,Re=i=>{let t=i>>>0||1;return()=>(t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296)},te=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t||i,e};function un(i,t,e){let n=Re(t),s=new Float32Array(i*i),r=1,o=0;for(let a=0,c=4;a<e;a++,c*=2,r*=.55){let l=new Float32Array(c*c).map(()=>n());o+=r;for(let h=0;h<i;h++)for(let f=0;f<i;f++){let u=f/i*c,d=h/i*c,x=u|0,_=d|0,m=u-x,p=d-_,A=m*m*(3-2*m),S=p*p*(3-2*p),M=(E,b)=>l[(_+b)%c*c+(x+E)%c];s[h*i+f]+=r*((M(0,0)*(1-A)+M(1,0)*A)*(1-S)+(M(0,1)*(1-A)+M(1,1)*A)*S)}}return s.map(a=>a/o)}function Zn(i,t,e){let n=te(t),s=n.getContext("2d"),r=s.createImageData(t,t),o=r.data;for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=i[a*t+(c+t-1)%t],h=i[a*t+(c+1)%t],f=i[(a+t-1)%t*t+c],u=i[(a+1)%t*t+c],d=(l-h)*e,x=(u-f)*e,_=1,m=Math.hypot(d,x,_),p=(a*t+c)*4;o[p]=(d/m*.5+.5)*255,o[p+1]=(x/m*.5+.5)*255,o[p+2]=(_/m*.5+.5)*255,o[p+3]=255}return s.putImageData(r,0,0),n}var zi=(i,t)=>{let e=new Float32Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++)e[n*i+s]=t(s/i,n/i,s,n);return e},mt=(i,t,e,n)=>{let s=new ge(i);return s.wrapS=s.wrapT=ps,s.repeat.set(t||1,e||1),n&&(s.colorSpace=re),s.anisotropy=4,s},mi=(i,t)=>{let e=te(i),n=e.getContext("2d"),s=n.createImageData(i,i);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=t(o/i,r/i,o,r),c=(r*i+o)*4;s.data[c]=a[0],s.data[c+1]=a[1],s.data[c+2]=a[2],s.data[c+3]=a[3]==null?255:a[3]}return n.putImageData(s,0,0),e},dt={};function $1(){let i=un(128,7,5),t=un(128,21,4);dt.corr=Zn(zi(128,n=>{let s=n*8%1;return Math.min(1,Math.max(0,Math.min(s*5,(.62-s)*5+1e-4)))}),128,2.6),dt.tile=Zn(zi(128,(n,s)=>{let r=Math.floor(s*8),o=(n*8+r%2*.5)%1;return Math.sin(o*Math.PI)*.7+s*8%1*.6}),128,3.2),dt.plas=Zn(un(128,7,7),128,1.6),dt.bark=Zn(t,128,8),dt.leaf=Zn(un(128,33,7),128,6),dt.tread=Zn(zi(64,(n,s)=>(n*8+Math.abs(s-.5)*3)%1<.28||Math.abs(s-.5)<.05?0:1),64,2),dt.flake=Zn(un(128,91,7),128,.5),dt.grille=Zn(zi(64,(n,s)=>s*8%1<.5?1:0),64,3);let e=un(128,5,5);dt.tileC=mi(128,(n,s,r,o)=>{let a=.72+e[o*128+r]*.5-(s*8%1<.12?.25:0);return[255*a,255*a,255*a]}),dt.plasC=mi(128,(n,s,r,o)=>{let a=.93+i[o*128+r]*.1;return[255*a,255*a,255*a]}),dt.wallC=mi(256,(n,s,r,o)=>{let a=i[o%128*128+r%128],c=e[(o>>4)%128*128+r*3%128],l=Math.max(0,s-.82)*1.7,h=.97+a*.09-Math.max(0,c-.62)*.42*(1-s*.5)-l*(.3+a*.5);return[255*h,253*h,247*h]}),dt.mudR=mi(256,(n,s,r,o)=>{let a=e[o%128*128+r%128],c=i[o*2%128*128+r*2%128],l=.55+a*.35+c*.25;return[255,255*Math.min(1,l),255]}),dt.leafC=mi(128,(n,s,r,o)=>{let a=.55+e[o*128+r]*.8;return[235*a,255*a,215*a]})}function Q1(){try{let i=te(512,512);Ie=new no({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"}),Ie.outputColorSpace=re,Ie.toneMapping=Gc,Ie.toneMappingExposure=1.12,Ie.localClippingEnabled=!0,Ie.setPixelRatio(1),i.addEventListener("webglcontextlost",()=>{Kn=!0}),Jn=new Di,An=new ze(30,1,.5,60);let t=te(512,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#5d8fce"),n.addColorStop(.36,"#bcd6ee"),n.addColorStop(.49,"#fdf8ea"),n.addColorStop(.5,"#6a6a62"),n.addColorStop(.62,"#45464a"),n.addColorStop(1,"#2b2c30"),e.fillStyle=n,e.fillRect(0,0,512,256);let s=Re(4);e.fillStyle="rgba(255,255,255,.75)";for(let a=0;a<26;a++)e.beginPath(),e.ellipse(s()*512,40+s()*60,20+s()*46,5+s()*8,0,0,7),e.fill();e.fillStyle="rgba(255,255,255,.5)";for(let a=0;a<9;a++)e.fillRect(a*60+s()*20,70+s()*22,26+s()*40,3);for(let a=0;a<34;a++){let c=6+s()*26;e.fillStyle=["#8b8377","#a79a88","#6f7a80","#94705c"][a%4],e.fillRect(s()*512,126-c,7+s()*12,c)}e.fillStyle="#4d5a45";for(let a=0;a<60;a++)e.fillRect(s()*512,116+s()*6,8+s()*18,14);e.fillStyle="#fff",e.beginPath(),e.arc(330,62,13,0,7),e.fill();let r=new ge(t);return r.colorSpace=re,r.mapping=Zs,lr=new _s(Ie).fromEquirectangular(r).texture,Jn.environment=lr,Jn.environmentIntensity=.95,or=new hi(16773850,2.6),or.position.set(5,9,7),Jn.add(or),ll=new Oi(12376319,5591114,.55),Jn.add(ll),$1(),og(),window.AKCAN&&Object.values(AKCAN.im).forEach(a=>Do(a)),!0}catch{return Kn=!0,!1}}var Lo={},hl=i=>Lo[i]||(Lo[i]=vh[i]()),xo=(i,t)=>mi(i,(e,n,s,r)=>{let o=t(s,r);return[255,255*o[0],255*o[1]]}),_o=(i,t,e,n)=>mt(Zn(i,t,e/(n/t)*.5),1,1),vh={tugla(){let e=un(256,61,7),n=un(256,17,5),s=(l,h,f)=>l[(f&255)*256+(h&255)],r=(l,h)=>{let f=Math.sin(l*127.1+h*311.7)*43758.5;return f-Math.floor(f)},o=(l,h)=>{let f=h/512*20,u=Math.floor(f),d=l/512*6+u%2*.5,x=Math.floor(d)%6,_=(d-Math.floor(d))*.2,m=(f-u)*.06,p=.0025*s(n,l*3,h*3),A=Math.min(_,.2-_,m,.06-m)-.005-p;return[x,u,A]},a=zi(512,(l,h,f,u)=>{let[d,x,_]=o(f,u),m=Math.max(0,Math.min(1,_/.0025+.5));return m*(.82+r(d,x)*.18)+s(e,f,u)*(.12+.1*(1-m))}),c=mi(512,(l,h,f,u)=>{let[d,x,_]=o(f,u),m=Math.max(0,Math.min(1,_/.0025+.5)),p=r(d+7,x),A=s(e,f,u),S=r(d,x+31)>.88?.62:1,M=(.74+p*.34+(A-.5)*.55)*S,E=.86+(A-.5)*.5-s(n,f,u)*.14;return[m*178*M+(1-m)*196*E,m*(92+p*14)*M+(1-m)*186*E,m*(68+p*8)*M+(1-m)*170*E]});return{map:mt(c,1,1,!0),orm:mt(xo(512,(l,h)=>[o(l,h)[2]>0?.8+s(e,l,h)*.12:.97,0]),1,1),nor:_o(a,512,.008,1.2),S:1.2}},siva(){let e=un(256,71,7),n=un(256,72,6),s=(o,a,c)=>o[(c&255)*256+(a&255)],r=zi(512,(o,a,c,l)=>s(e,c*2,l*2)*.7+s(n,c,l)*.5-(Math.abs(s(n,c>>1,l>>1)-.5)<.006?.35:0));return{orm:mt(xo(512,(o,a)=>[.84+s(n,o,a)*.16,0]),1,1),nor:_o(r,512,.0035,1),S:1}},pas(i){let e=i?1.6:1,n=un(512,81,8),s=un(256,82,7),r=(h,f,u,d)=>h[(d%f+f)%f*f+(u%f+f)%f],o=i?.5:.6,a=new Float32Array(512*512);for(let h=0;h<512;h++){let f=0;for(let u=0;u<2;u++)for(let d=0;d<512;d++){let x=r(n,512,h,d)+(r(s,256,h*2,d*2)-.5)*.12,_=Math.max(0,Math.min(1,(x-o)*16));f=Math.max(_,f-.012-r(s,256,h*3,5)*.02),u&&(a[d*512+h]=Math.max(_,f*.62*(r(s,256,h*4,d>>2)>.5?1:.35)))}}let c=zi(512,(h,f,u,d)=>{let x=a[d*512+u];return x>.05?.55+r(s,256,u*2,d*2)*.9*x:.5}),l=mi(512,(h,f,u,d)=>{let x=a[d*512+u],_=r(s,256,u,d),m=r(s,256,u*3,d*3),p=x>.75?1:0;return[p?96+_*74+m*26:158+_*34,p?44+_*44:88+_*24,p?22+_*20:42+_*12,255*Math.min(1,x*1.05)]});return{over:mt(l,1,1,!0),orm:mt(xo(512,(h,f)=>[.86+r(s,256,h,f)*.14,.06]),1,1),nor:_o(c,512,.0011,e),S:e}},pas2:()=>vh.pas(!0),cizik(){let e=682.6666666666666,n=Re(4177),s=te(1024),r=s.getContext("2d"),o=te(1024),a=o.getContext("2d"),c=te(1024),l=c.getContext("2d");a.fillStyle="#808080",a.fillRect(0,0,1024,1024),l.fillStyle="#ff9a00",l.fillRect(0,0,1024,1024);let h=(d,x,_,m,p,A,S)=>{let M=Math.cos(m)*_*e,E=Math.sin(m)*_*e,b=(n()-.5)*_*e*.09,w=(n()-.5)*_*e*.09;for(let T of[-1024,0,1024])for(let y of[-1024,0,1024]){let g=d+T,v=x+y;if(Math.max(g,g+M)<-20||Math.min(g,g+M)>1044||Math.max(v,v+E)<-20||Math.min(v,v+E)>1044)continue;let R=(D,H,V)=>{D.strokeStyle=H,D.lineWidth=V,D.lineCap="round",D.beginPath(),D.moveTo(g,v),D.quadraticCurveTo(g+M/2+b,v+E/2+w,g+M,v+E),D.stroke()},I=p*e;S?(R(r,"rgba(92,52,30,"+A*.75+")",I*1.9),R(r,"rgba(196,188,176,"+A+")",I)):R(r,"rgba(226,224,216,"+A+")",I),R(a,S?"#303030":"#6a6a6a",Math.max(1,I))}};for(let d=0;d<150;d++)h(n()*1024,n()*1024,.03+Math.pow(n(),2)*.32,(n()-.5)*.5+(n()<.18?1.2:0),.0011+n()*.001,.3+n()*.34);for(let d=0;d<9;d++){let x=n()*1024,_=n()*1024,m=(n()-.5)*.22,p=.14+n()*.3,A=3+(n()*5|0);for(let S=0;S<A;S++)h(x+n()*26,_+S*(4+n()*5),p*(.6+n()*.5),m+(n()-.5)*.05,.0012+n()*.001,.42+n()*.34)}for(let d=0;d<16;d++)h(n()*1024,n()*1024,.06+n()*.36,(n()-.5)*.3,.0019+n()*.0014,.75+n()*.25,!0);for(let d=0;d<90;d++){let x=n()*1024,_=n()*1024,m=(9e-4+n()*.0016)*e;r.fillStyle="rgba(188,178,164,.75)",r.beginPath(),r.arc(x,_,m,0,7),r.fill(),a.fillStyle="#383838",a.beginPath(),a.arc(x,_,m,0,7),a.fill()}let f=a.getImageData(0,0,1024,1024).data,u=new Float32Array(1024*1024);for(let d=0;d<u.length;d++)u[d]=f[d*4]/255;return{over:mt(s,1,1,!0),orm:mt(xo(256,()=>[.74,.1]),1,1),nor:_o(u,1024,9e-4,1.5),S:1.5}}};function Vi(i,t,e){e=e||{};let n=hl(t);i.normalMap=n.nor;let s=e.n||1;i.normalScale=new ct(s,s),e.map&&(i.map=n.map,i.roughnessMap=n.orm,i.roughness=1),e.rough&&(i.roughnessMap=n.orm,i.roughness=1);let r=(e.map?`#define vMapUv kUV
`:"")+(e.map||e.rough?`#define vRoughnessMapUv kUV
`:"")+`#define vNormalMapUv kUV
`+(e.over?`#define KOVER
`:"");return i.onBeforeCompile=o=>{o.uniforms.kS={value:1/n.S},e.over&&(o.uniforms.kC={value:n.over},o.uniforms.kR={value:n.orm},o.uniforms.kA={value:e.a||1}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 kP; varying vec3 kN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      kP = position; kN = normal;
      #ifdef USE_INSTANCING
      { vec3 ks = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); kP = position * ks; ${e.cyl?"kP = vec3(uv.x * 3.1416 * ks.x, uv.y * ks.y, 0.0); kN = vec3(0.0, 0.0, 1.0);":""} if (abs(instanceMatrix[0].x) > ks.x * 0.999 && abs(instanceMatrix[1].y) > ks.y * 0.999) kP += instanceMatrix[3].xyz; else kP += instanceMatrix[3].yzx * 0.37; }
      #endif`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 kP; varying vec3 kN; uniform float kS;`+(e.over?"uniform sampler2D kC; uniform sampler2D kR; uniform float kA;":"")).replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
`+r).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      vec3 kn = abs(kN); vec2 kUV = (kn.z >= kn.x && kn.z >= kn.y ? kP.xy : kn.x >= kn.y ? kP.zy : ${e.rot?"kP.zx":"kP.xz"}) * kS;`).replace("#include <color_fragment>",`#include <color_fragment>
`+(e.over?"vec4 kc = texture2D(kC, kUV); kc.a *= kA; diffuseColor.rgb = mix(diffuseColor.rgb, kc.rgb, kc.a);":"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(e.over?"{ vec4 kr = texture2D(kR, kUV); roughnessFactor = mix(roughnessFactor, kr.g, kc.a); metalnessFactor = mix(metalnessFactor, kr.b, kc.a); }":"")).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+(e.over?`#ifdef USE_CLEARCOAT
material.clearcoat *= 1.0 - kc.a * 0.85; material.clearcoatRoughness = mix(material.clearcoatRoughness, 0.6, kc.a);
#endif`:""))},i.customProgramCacheKey=()=>"kat"+(e.map?1:0)+(e.rough?1:0)+(e.over?1:0)+(e.cyl?1:0)+(e.rot?1:0),i}var fe={},K=(i,t)=>fe[i]||(fe[i]=new qt(t)),B={glass:()=>fe.glass||(fe.glass=new We({color:791579,roughness:.06,metalness:.1,clearcoat:1,envMapIntensity:1.5})),black:()=>K("black",{color:1513498,roughness:.75}),trim:()=>K("trim",{color:2500651,roughness:.55}),steel:()=>K("steel",{color:12172738,roughness:.28,metalness:.95}),dark:()=>K("dark",{color:3816769,roughness:.5,metalness:.6}),tyre:()=>K("tyre",{color:1710619,roughness:.92,normalMap:mt(dt.tread,6,1),normalScale:new ct(1,1)}),tail:()=>K("tail",{color:10685709,emissive:16718352,emissiveIntensity:.55,roughness:.2}),amber:()=>K("amber",{color:14252544,emissive:16747008,emissiveIntensity:.25,roughness:.25}),head:()=>K("head",{color:16777215,emissive:16774096,emissiveIntensity:1.1,roughness:.1}),plate:()=>K("plate",{color:16053226,roughness:.5}),grille:()=>K("grille",{color:1842720,roughness:.4,metalness:.6,normalMap:mt(dt.grille,1,1),normalScale:new ct(2,2)}),red:()=>K("red",{color:13180703,roughness:.4}),white:()=>K("white",{color:15921902,roughness:.4}),blue:()=>K("blue",{color:1527728,roughness:.35}),yellow:()=>K("yellow",{color:16761358,emissive:8016384,emissiveIntensity:.5,roughness:.4}),lbR:()=>K("lbR",{color:13635616,emissive:16715824,emissiveIntensity:1.1,roughness:.2}),lbB:()=>K("lbB",{color:1065168,emissive:1593599,emissiveIntensity:1.3,roughness:.2})};function Ps(i,t,e,n){let s=new ys(t,e,n.length),r=new le,o=new gn,a=new G,c=new G,l=new G(0,1,0);return n.forEach((h,f)=>{c.set(h[0],h[1],h[2]),o.setFromAxisAngle(l,h[3]||0);let u=h[4]||1;a.set(u,h[5]||u,u),s.setMatrixAt(f,r.compose(c,o,a))}),s.instanceMatrix.needsUpdate=!0,s.frustumCulled=!1,i.add(s),s}var Ao=null;function Mh(i){Ao=Ao||new Ne(1,1,1);let t=new le,e=new Map;i.updateMatrixWorld(!0),t.copy(i.matrixWorld).invert(),i.traverse(s=>{s.isMesh&&!s.isInstancedMesh&&s.geometry.type==="BoxGeometry"&&!Array.isArray(s.material)&&!s.children.length&&(e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(s))});let n=new le;for(let[s,r]of e){if(r.length<3)continue;let o=new ys(Ao,s,r.length);r.forEach((a,c)=>{let l=a.geometry.parameters;n.makeScale(l.width,l.height,l.depth),o.setMatrixAt(c,new le().multiplyMatrices(t,a.matrixWorld).multiply(n)),a.geometry.dispose(),a.parent.remove(a)}),o.frustumCulled=!1,i.add(o)}return i}var el={};function bh(i,t){if(el[i])return el[i];if(!t)return null;let e=atob(t.b),n=new Uint8Array(e.length);for(let m=0;m<e.length;m++)n[m]=e.charCodeAt(m);let s=t.n,r=n.buffer,o=0,a=new Int16Array(r,0,s*3),c=new Float32Array(s*3);for(let m=0;m<s*3;m++)c[m]=a[m]/6e3;o=s*6;let l=new Int8Array(r,o,s*3);o+=s*3;let h=new Uint8Array(r,o,s),f=new Float32Array(s*3);for(let m=0;m<s;m++){let p=c[m*3+1],A=.3+.7*Math.pow(h[m]/255,.8),S=Math.max(0,1-p/.42)*.38;f[m*3]=A*(1-S*.72),f[m*3+1]=A*(1-S*.8),f[m*3+2]=A*(1-S*.92)}o+=s,o+=o%2;let u={position:new Jt(c,3),normal:new Jt(l,3,!0),color:new Jt(f,3)};t.uv&&(u.uv=new Jt(new Uint16Array(r,o,s*2),2,!0),o+=s*4);let d;t.w?(o+=(4-o%4)%4,d=new Uint32Array(r,o)):d=new Uint16Array(r,o);let x=0,_=t.g.map(m=>{let[p,A,S,M]=m.length>2?m:[m[0],m[0],m[1],0],E=new ve;for(let b in u)E.setAttribute(b,u[b]);return E.setIndex(new Jt(d.subarray(x,x+S),1)),x+=S,{name:p,mat:A,wh:M,g:E}});return el[i]=_}var nl={},Do=(i,t)=>{if(nl[i])return nl[i];let e=te(4),n=new ge(e),s=new Image;return n.colorSpace=re,s.onload=()=>{n.rdy=1;let r=te(s.width,s.height);r.getContext("2d").drawImage(s,0,0),n.dispose(),n.image=r,n.needsUpdate=!0},s.src=i,n.anisotropy=4,nl[i]=n},wh=i=>{let t=te(512,112),e=t.getContext("2d");e.fillStyle="#f6f5ee",e.fillRect(0,0,512,112),e.fillStyle="#0b3f9c",e.fillRect(0,0,52,112),e.fillStyle="#fff",e.font="700 26px AK,Arial,sans-serif",e.textAlign="center",e.fillText("TR",26,98),e.fillStyle="#111",e.font="700 88px AK,Arial,sans-serif",e.textBaseline="middle",e.fillText(i,284,60,430);let n=new ge(t);return n.colorSpace=re,n.anisotropy=4,n},ch={siyah:[1776670,.62,0],krom:[15133164,.12,1],stop:[10685709,.16,0,16718352,.5],sinyal:[14252544,.2,0,16747008,.25],far:[16777215,.08,0,16774096,.9],plaka:[16053226,.5,0],geri:[15263972,.15,0],dos:[3811868,.9,0],disk:[5593437,.42,.9],jant:[12172995,.24,.95],lastik:[1710619,.88,0]},ul=i=>{if(i==="cam")return fe.vcam||(fe.vcam=new We({color:791579,roughness:.05,metalness:.1,clearcoat:1,envMapIntensity:1.6,side:jt}));let t=ch[i]||ch.siyah;return K("vm"+i,{color:t[0],roughness:t[1],metalness:t[2],emissive:t[3]||0,emissiveIntensity:t[4]||1,vertexColors:!0,side:jt,envMapIntensity:1.1})},qe=(i,t)=>new We(Object.assign({color:new Xt(i),roughness:.42,metalness:.28,clearcoat:1,clearcoatRoughness:.09,clearcoatRoughnessMap:mt(dt.mudR,1,1),normalMap:mt(dt.flake,1,1),normalScale:new ct(.25,.25),envMapIntensity:1.1},t)),C=(i,t,e,n,s,r,o,a)=>{let c=new Z(new Ne(e,n,s),t);return c.position.set(r,o,a),i.add(c),c},_n=(i,t,e,n)=>{let s=new Ge(i,{depth:t-e*2,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:n||4,curveSegments:14});return s.translate(0,0,-(t-e*2)/2),s.rotateY(Math.PI/2),s};function Uo(i,t,e,n){i.lineTo(t-e,n),i.absarc(t,n+.02,e,Math.PI,0,!0),i.lineTo(t+e,n)}function Hi(i,t,e,n,s,r){for(let o of[-1,1]){let a=new Z(new ae(n,n,s,28),[B.tyre(),B.black(),B.black()]);a.rotation.z=Math.PI/2,a.position.set(o*(t-s/2),n,e),i.add(a);let c=new Z(new ae(n*.62,n*.62,s+.03,20),B.steel());c.rotation.z=Math.PI/2,c.position.copy(a.position),i.add(c);let l=new Z(new ae(n*.17,n*.2,s+.075,16),B.steel());l.rotation.z=Math.PI/2,l.position.copy(a.position),i.add(l);let h=o*(t+.012);for(let u=0;u<10;u++){let d=u/10*6.283,x=new Z(new ae(n*.07,n*.07,.012,10),B.black());x.rotation.z=Math.PI/2,x.position.set(h,n+Math.sin(d)*n*.42,e+Math.cos(d)*n*.42),i.add(x)}let f=new Z(new _e(n*.62,n*.045,8,30),B.steel());if(f.rotation.y=Math.PI/2,f.position.set(h,n,e),i.add(f),r){let u=a.clone();u.position.x=o*(t-s*1.65),i.add(u)}}}function j1(i){let t=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]],e=[];for(let s of t)for(let r of[0,1,2,0,2,3])e.push(...i[s[r]]);let n=new ve;return n.setAttribute("position",new Jt(new Float32Array(e),3)),n.computeVertexNormals(),n}function Ct(i,t,e,n,s){let r=new G(...e),o=new G(...n),a=o.clone().sub(r),c=new Z(new ae(s,s,a.length()+s,8),t);c.position.copy(r).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new G(0,1,0),a.normalize()),i.add(c)}function tg(i,t,e,n,s,r,o,a,c,l,h){let f=e/2-.06,u=e/2-l,d=[[-f,n,-r],[f,n,-r],[f,n,-c],[-f,n,-c],[-u,s,-o],[u,s,-o],[u,s,-a],[-u,s,-a]];i.add(new Z(j1(d),B.glass()));for(let S=0;S<4;S++)Ct(i,t,d[S],d[S+4],.045);let x=(S,M,E)=>S.map((b,w)=>b+(M[w]-b)*E);Ct(i,t,x(d[1],d[2],.46),x(d[5],d[6],.44),.04),Ct(i,t,x(d[0],d[3],.46),x(d[4],d[7],.44),.04);let _=new xe;_.moveTo(o-.06,s-.03),_.lineTo(a+.06,s-.03),_.quadraticCurveTo(a-.1,s+.06,(o+a)/2,s+.075),_.quadraticCurveTo(o+.1,s+.06,o-.06,s-.03),i.add(new Z(_n(_,u*2+.06,.03,4),h||t));let m=K("chr",{color:15133164,roughness:.12,metalness:1}),p=B.black(),A=(S,M,E,b)=>x(x(d[S],d[S+1],E),x(d[M],d[M+1],E),b);for(let S of[0,1]){let M=S?d[1]:d[0],E=S?d[2]:d[3];Ct(i,m,[M[0],M[1]+.012,M[2]],[E[0],E[1]+.012,E[2]],.011)}{let S=[d[0],d[1],d[5],d[4]],M=S.reduce((b,w)=>b.map((T,y)=>T+w[y]/4),[0,0,0]),E=S.map(b=>x(M,b,.93));for(let b=0;b<4;b++)Ct(i,p,[E[b][0],E[b][1],E[b][2]+.012],[E[(b+1)%4][0],E[(b+1)%4][1],E[(b+1)%4][2]+.012],.014)}{let S=d[3],M=d[2];for(let E of[.22,.58]){let b=x(S,M,E);Ct(i,p,[b[0],b[1]+.03,b[2]-.03],[b[0]+.42,b[1]+.12,b[2]+.03],.009)}}}function ml(i,t,e,n){n=n||{};let s=n.w||.34,r=n.h||.14,o=n.z==null?.035:n.z;for(let a of[-1,1])C(i,B.tail(),s,r,.09,a*(t/2-s/2-.05),e,o-.02),C(i,B.amber(),s*.34,r*.42,.1,a*(t/2-s*.2-.05),e-r*.15,o-.017);i.userData.tl=[t/2-s/2-.05,e,o]}function eg(i,t,e,n){let{W:s,L:r,r:o,xr:a,xf:c,y0:l,yb:h,yd:f,yh:u}=n,d=s/2,x=o+.055,_=[];for(let U=0;U<=96;U++)_.push(U/96*r);for(let U of[a,c])for(let N of[-1,1])_.push(U+N*x*.999,U+N*x*1.001);_.push(.015,.05,r-.015,r-.05),_.sort((U,N)=>U-N);let m=(U,N,O)=>{let k=Math.max(0,Math.min(1,(O-U)/(N-U)));return k*k*(3-2*k)},p=(U,N)=>U>=N?1:Math.sqrt(Math.max(0,1-Math.pow(1-U/N,2))),A=e.rb||.5,S=e.cb||r*.7,M=U=>{let N=U<A?f+(h-f)*m(A*.5,A,U):U<S?h:h-.02-(h-.02-u)*Math.pow((U-S)/(r-S),1.25);return N-=.1*(1-p(U,.12))+.17*(1-p(r-U,.32)),N},E=U=>d*(1-.07*(1-p(U,.5))-.1*(1-p(r-U,.75))),b=U=>{let N=l+.02+.1*(1-p(U,.2))+.06*(1-p(r-U,.2)),O=0;for(let k of[a,c]){let J=Math.abs(U-k);J<x&&(N=Math.max(N,o+Math.sqrt(x*x-J*J)),O=1)}return N},w=26,T=[],y=[],g=[],v=(U,N)=>{let O=M(U),k=E(U),J=Math.min(b(U),O-.12),lt=O-.085,W=[],j=pt=>{let Dt=(pt-l)/(lt-l);return k*(.955+.045*Math.sin(Math.PI*Math.min(1,Math.max(0,Dt*.95+.12)))-(Dt>.7&&Dt<.78?.006:0)-.03*m(.75,1,Dt))};for(let pt=0;pt<=14;pt++){let Dt=J+(lt-J)*(pt/14);W.push([j(Dt),Dt])}let it=j(lt);for(let pt=1;pt<=6;pt++){let Dt=pt/6*Math.PI/2;W.push([it-.1*(1-Math.cos(Dt)),lt+.085*Math.sin(Dt)*.86])}let tt=W[W.length-1][0],xt=W[W.length-1][1];for(let pt=1;pt<=5;pt++){let Dt=pt/5;W.push([tt*(1-Dt),xt+.014*Math.sin(Dt*1.57)])}let vt=W.map(pt=>pt.slice()).concat(W.slice(0,-1).reverse().map(pt=>[-pt[0],pt[1]]));if(N!=null){let pt=(J+O)/2;for(let Dt of vt)Dt[0]*=N,Dt[1]=pt+(Dt[1]-pt)*N}return vt},R=(U,N)=>{let O=v(U,N);for(let k=0;k<O.length;k++)T.push(O[k][0],O[k][1],-U),g.push(U/2,k/O.length);return O.length},I=0,D=0;for(let U of[0,.5,.985])I=R(0,U),D++;for(let U of _)R(U),D++;for(let U of[.985,.5,0])R(r,U),D++;for(let U=0;U<D-1;U++)for(let N=0;N<I-1;N++){let O=U*I+N,k=O+I;y.push(O,k,O+1,k,k+1,O+1)}let H=new ve;H.setAttribute("position",new Jt(new Float32Array(T),3)),H.setAttribute("uv",new Jt(new Float32Array(g),2)),H.setIndex(y),H.computeVertexNormals();let V=t.clone();V.side=jt,i.add(new Z(H,V));let $=K("chr",{color:15133164,roughness:.12,metalness:1});for(let U of[a,c]){let N=new Z(new ae(x,x,s-.16,28,1,!0,0,6.3),K("wellb",{color:723724,roughness:1,side:jt}));N.rotation.z=Math.PI/2,N.position.set(0,o,-U),N.scale.set(1,1,1),i.add(N);for(let O of[-1,1]){let k=new Z(new _e(x+.012,.014,8,30,Math.PI),V);k.rotation.y=Math.PI/2,k.position.set(O*(E(U)*.985),o,-U),i.add(k)}}for(let U of[-1,1]){let N=U*(d*.992+.004);C(i,B.black(),.02,.035,r-1.5,N,l+(h-l)*.42,-r/2),C(i,$,.024,.01,r-1.5,N,l+(h-l)*.42+.02,-r/2);for(let O of[(A+S)/2-.12,S-.92])O>A&&C(i,$,.03,.028,.15,N-U*.01,h-.17,-O);C(i,B.amber(),.02,.045,.1,N-U*.012,h-.24,-(c-x-.12)),C(i,B.black(),.03,.09,c-a-x*2-.04,U*(d*.955),l+.05,-(a+c)/2)}}function As(i,t,e){let n=new Et,s=i.W||1.8,r=i.L,o=i.r||.34,a=i.xr||.86,c=r-(i.xo||.86),l=i.y0||.24,h=i.yb,f=i.yd||h,u=i.yh||h-.1,d=qe(t,i.mat),x=new xe;if(x.moveTo(.12,l+.06),Uo(x,a,o+.06,l),Uo(x,c,o+.06,l),x.lineTo(r-.14,l+.02),x.quadraticCurveTo(r,l+.08,r,l+.24),x.lineTo(r-.02,u-.2),x.quadraticCurveTo(r-.06,u-.05,r-.4,u),x.lineTo(i.cb,h),x.lineTo(i.rb,f+.01),x.lineTo(.16,f),x.quadraticCurveTo(.02,f-.01,.02,f-.12),x.lineTo(0,l+.2),x.quadraticCurveTo(0,l+.08,.12,l+.06),eg(n,d,i,{W:s,L:r,r:o,xr:a,xf:c,y0:l,yb:h,yd:f,yh:u}),e===1)for(let _ of[-.2,.2]){let m=_n(x,.2,.07,3);m.scale(1,1.006,1.002),m.translate(_,0,.005),n.add(new Z(m,B.white()))}if(e===2||e===3||e===4){let _=e===2?.2:f-.26,m=e===2?f-.28:f-.17,p=qe(e===4?"#ff7a00":e===3?"#f4f4f4":"#1b1c1f",{side:jt});p.clippingPlanes=[new mn(new G(0,1,0),-_),new mn(new G(0,-1,0),m)];let A=G0.clone();A.scale(1.004,1,1.002),n.add(new Z(A,p))}C(n,B.black(),s-.16,.3,r-.5,0,l+.14,-r/2),Hi(n,s/2+.005,-a,o,.22),Hi(n,s/2+.005,-c,o,.22),i.roof!==0&&tg(n,d,s,h-.02,i.H,i.rb,i.rt,i.ft,i.cb,i.inT||.27,i.roofM&&i.roofM()),C(n,B.trim(),s-.1,.13,.1,0,l+.17,0),ml(n,s,i.ty||f-.17,i.tl),C(n,B.plate(),.5,.12,.05,0,i.py||l+.34,.02),n.userData.pl=[0,i.py||l+.34,.05];for(let _ of i.ex||[.5]){let m=new Z(new ae(.035,.035,.16,10),B.steel());m.rotation.x=Math.PI/2,m.position.set(_,l+.06,.02),n.add(m)}n.userData.ex=[(i.ex||[.5])[0],l+.06,.1];for(let _ of[-1,1]){C(n,B.head(),.36,.13,.1,_*(s/2-.26),u-.2,-r+.01);let m=new Z(new Me(.1,10,8),d);m.scale.set(1.1,.75,.6),m.position.set(_*(s/2+.05),h+.08,-i.cb+.28),n.add(m)}C(n,B.grille(),s*.46,.14,.08,0,u-.22,-r+.01),C(n,B.trim(),s-.12,.16,.08,0,l+.14,-r+.02),C(n,B.plate(),.5,.11,.04,0,l+.26,-r-.03);for(let _ of[-1,1])for(let m of[i.rb+.55,(i.rb+i.cb)/2+.2,i.cb-.05])C(n,B.black(),.004,h-l-.22,.014,_*(s/2+.0015),(h+l)/2+.06,-m);return i.extra&&i.extra(n,s,d),n.userData.W=s,n}function sr(i,t,e){let n=new Et,s=i.W,r=i.L,o=i.H,a=i.r,c=i.xr,l=r-i.xo,h=i.y0,f=qe(t),u=new xe;if(u.moveTo(.06,h),Uo(u,c,a+.07,h),Uo(u,l,a+.07,h),u.lineTo(r-.05,h),u.lineTo(r,h+.35),u.lineTo(r-(i.nose||.05),i.wb||o*.45),u.lineTo(r-(i.nose||.05)-i.rake,o-.12),u.quadraticCurveTo(r-(i.nose||.05)-i.rake-.06,o,r-(i.nose||.05)-i.rake-.3,o),u.lineTo(.16,o),u.quadraticCurveTo(0,o,0,o-.16),u.lineTo(0,h+.08),u.lineTo(.06,h),n.add(new Z(_n(u,s,.09,4),f)),e===1)for(let _ of[-.22,.22]){let m=_n(u,.2,.09,2);m.scale(1,1.004,1.001),m.translate(_,0,.005),n.add(new Z(m,B.white()))}C(n,B.black(),s-.2,.3,r-.6,0,h+.05,-r/2),Hi(n,s/2+.005,-c,a,i.ww||.24,i.dual),Hi(n,s/2+.005,-l,a,i.ww||.24);let d=(i.w0+i.w1)/2,x=i.w1-i.w0;if(i.side){let _=i.side,m=.45,p=r-(i.nose||0)-i.rake-.55,A=(p-m)/_;for(let S=0;S<_;S++)for(let M of[-1,1])C(n,B.glass(),.02,x,A-.1,M*(s/2+.002),d,-(m+A*(S+.5)))}else for(let _ of[-1,1])C(n,B.glass(),.02,x,.85,_*(s/2+.002),d,-(r-(i.nose||0)-i.rake-.75));i.rw!==0&&C(n,B.glass(),s-.36,x*(i.rwh||1),.03,0,i.rwy||d,.005);{let _=i.wb||o*.45,m=r-(i.nose||.05),p=m-i.rake,A=o-.16,S=Math.atan2(m-p,A-_),M=Math.hypot(m-p,A-_),E=new Z(new Ne(s-.26,M*.9,.03),B.glass());E.position.set(0,(_+A)/2,-(m+p)/2-.02),E.rotation.x=S,n.add(E)}C(n,B.black(),.012,o*.62,.02,0,o*.52,.004),C(n,B.trim(),s-.06,.2,.12,0,h+.1,0),ml(n,s,i.ty,{w:i.tw||.18,h:i.th||.36,z:.03}),C(n,B.plate(),.5,.12,.04,0,h+.32,.015),n.userData.pl=[0,h+.32,.045];for(let _ of[-1,1])C(n,B.head(),.34,.18,.08,_*(s/2-.28),h+.5,-r+0),C(n,B.trim(),.1,.28,.12,_*(s/2+.12),i.w0+.2,-r+i.rake*.5+.2);return C(n,B.grille(),s*.5,.2,.06,0,h+.5,-r),C(n,B.trim(),s-.08,.2,.1,0,h+.12,-r+.03),C(n,B.plate(),.5,.11,.04,0,h+.2,-r-.04),n.userData.ex=[-s*.3,h,.05],i.extra&&i.extra(n,s,f),n.userData.W=s,n}function ng(i,t,e,n,s){let r=new xe,o=n-2.1;r.moveTo(o,.75),r.lineTo(n-.05,.5),r.lineTo(n,.8),r.lineTo(n-.06,s*.52),r.lineTo(n-.32,s-.2),r.quadraticCurveTo(n-.4,s,n-.8,s),r.lineTo(o,s),r.lineTo(o,.75),i.add(new Z(_n(r,e-.05,.1,4),t));let a=new Z(new Ne(e-.4,s*.34,.12),B.glass());a.position.set(0,s*.7,-(n-.13)),a.rotation.x=.21,i.add(a);for(let c of[-1,1])C(i,B.glass(),.02,s*.26,.9,c*(e/2-.018),s*.7,-(n-1.05)),C(i,B.head(),.4,.18,.06,c*(e/2-.36),.85,-n),C(i,B.trim(),.12,.5,.12,c*(e/2+.16),s*.7,-(n-.3));C(i,B.grille(),e*.6,.6,.06,0,1.25,-n+.02),C(i,B.trim(),e,.32,.12,0,.55,-n+.03)}function yo(i,t,e){let n=new Et,s=2.5;C(n,B.dark(),1,.25,t-1,0,.8,-t/2),Hi(n,s/2,-1.1,.5,.3,1),Hi(n,s/2,-2.25,.5,.3,1),Hi(n,s/2,-(t-1.3),.5,.3),ng(n,qe(e||i),s,t,3),n.userData.W=s,C(n,B.steel(),s-.1,.12,.08,0,.52,.02);for(let r=0;r<10;r++)C(n,r%2?B.white():B.red(),(s-.1)/10,.1,.02,-s/2+.05+(r+.5)*(s-.1)/10,.52,.07);for(let r of[-1,1])C(n,B.black(),.5,.45,.03,r*(s/2-.32),.42,-.45);return ml(n,s,.74,{w:.46,h:.15,z:.05}),C(n,B.plate(),.52,.12,.04,0,.74,.03),n.userData.pl=[0,.74,.06],n.userData.ex=[-.9,.5,.1],n}var il=(i,t)=>(e,n)=>{C(e,B.trim(),1.2,.05,.28,0,i,t),C(e,B.lbR(),.54,.13,.24,-.31,i+.08,t),C(e,B.lbB(),.54,.13,.24,.31,i+.08,t),e.userData.lb=[.31,i+.08,t+.1]},vo=(i,t,e,n)=>(s,r)=>{for(let o of[-1,1])C(s,i,.012,e,n-.7,o*(r/2+.003),t,-n/2)},ig={L:4.5,H:1.45,yb:.94,yd:.98,yh:.86,rb:.72,rt:1.35,ft:2.45,cb:3.2};function Rs(i,t,e,n){let s=[],r=[],o=[];for(let c=0;c<=t;c++)for(let l=0;l<=i;l++)s.push(...e(l/i,c/t)),r.push(c/t,l/i);for(let c=0;c<t;c++)for(let l=0;l<i;l++){let h=c*(i+1)+l,f=h+i+1;o.push(h,f,h+1,f,f+1,h+1)}let a=new ve;return a.setAttribute("position",new Jt(new Float32Array(s),3)),a.setAttribute("uv",new Jt(new Float32Array(r),2)),a.setIndex(o),a.computeVertexNormals(),new Z(a,n)}var Mo=(i,t)=>Math.sign(i)*Math.pow(Math.abs(i),t);function lh(i){let t=new Et,e=K("chr",{color:15133164,roughness:.12,metalness:1}),n=fe.enam||(fe.enam=new We({color:797522,roughness:.18,metalness:.35,clearcoat:1,clearcoatRoughness:.03})),s=(h,f)=>{let u=new xe;for(let d=0;d<6;d++){let x=d*Math.PI/3,_=x+Math.PI/3,m=[Math.cos(x)*h,Math.sin(x)*h*f],p=[Math.cos(_)*h,Math.sin(_)*h*f],A=.16,S=[m[0]+(p[0]-m[0])*A,m[1]+(p[1]-m[1])*A],M=[p[0]-(p[0]-m[0])*A,p[1]-(p[1]-m[1])*A],E=(d+1)*Math.PI/3+Math.PI/3,b=[Math.cos(E)*h,Math.sin(E)*h*f];d||u.moveTo(...S),u.lineTo(...M),u.quadraticCurveTo(...p,p[0]+(b[0]-p[0])*A,p[1]+(b[1]-p[1])*A)}return u},r=(h,f,u,d,x)=>{let _=new Z(new Ge(h,{depth:f,bevelEnabled:!0,bevelSize:u,bevelThickness:u,bevelSegments:4,curveSegments:10}),d);_.position.z=x,t.add(_)},o=s(1,.96);o.holes.push(s(.84,.96)),r(o,.1,.035,e,0),r(s(.86,.96),.03,.01,n,0);let a=(h,f,u,d,x)=>{let _=Math.atan2(d-f,u-h),m=-Math.sin(_)*x,p=Math.cos(_)*x,A=new xe;A.moveTo(h+m,f+p),A.lineTo(u+m,d+p),A.lineTo(u-m,d-p),A.lineTo(h-m,f-p),A.closePath(),r(A,.05,.018,l,.045)},c=.05,l=K("ylt",{color:16054008,roughness:.22,metalness:.55,emissive:9278618,emissiveIntensity:.35});for(let h of[-1,1])a(h*.68,.36,h*.48,.02,c),a(h*.31,.36,h*.48,.02,c),a(h*.48,.02,h*.48,-.4,c),a(h*.21,-.4,h*.21,.36,c),a(h*.21,.36,0,-.06,c);return t.scale.setScalar(i),t}function sg(i,t,e,n,s){let r=K("chr",{color:15133164,roughness:.12,metalness:1}),o=new Et;o.position.set(t,e,n),i.add(o);let a=(h,f,u,d,x)=>{let _=new Z(new ae(h,f,u,36),x);_.rotation.x=-Math.PI/2,_.position.z=d,o.add(_)};a(s*1.08,s*1.2,s*.9,s*.35,r),a(s*.96,s*.96,.01,-s*.1,K("refl",{color:15922422,metalness:1,roughness:.18})),ft(o,K("bulb",{color:16777215,emissive:16771504,emissiveIntensity:2.4}),s*.26,0,0,-s*.12);let c=new Z(new Me(s*.96,30,14,0,6.3,0,1.57),fe.lens||(fe.lens=new We({color:16055295,emissive:16773320,emissiveIntensity:.28,transparent:!0,opacity:.5,roughness:.04,clearcoat:1,envMapIntensity:1.8})));c.rotation.x=-Math.PI/2,c.scale.y=.42,c.position.z=-s*.1,o.add(c);let l=new Z(new _e(s*1.02,s*.1,10,44),r);l.position.z=-s*.1,o.add(l)}function rg(i,t){let e={};try{e=typeof t=="string"?JSON.parse(t):{}}catch{}let n=b=>(e.x||"").includes(b),s=new Et,r=3.75,o=Vi(qe(i,{side:jt}),"cizik",{over:1,rot:1}),a=K("chr",{color:15133164,roughness:.12,metalness:1}),c=K("rub",{color:1316118,roughness:.85}),l=b=>.5+.37*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*b-1),3.4)),.55)*(1-.1*b),h=b=>.63*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*b-1),4.5)),.42);s.add(Rs(48,60,(b,w)=>{let T=.5-.5*Math.cos(w*Math.PI),y=b*6.2832,g=l(T),v=.27+.2*Math.pow(Math.abs(2*T-1),5);return[Math.max(.001,h(T))*Mo(Math.cos(y),.72),(g+v)/2+(g-v)/2*Mo(Math.sin(y),.72),-r*T]},o)),C(s,B.black(),1.1,.16,2.9,0,.27,-r/2);let f=te(1024),u=f.getContext("2d"),d=te(512),x=d.getContext("2d");u.fillStyle=i,u.fillRect(0,0,1024,1024),x.fillStyle="rgb(0,95,30)",x.fillRect(0,0,512,512);let _=b=>{let w=(y,g)=>{y.beginPath();let v=b.length;for(let R=0;R<v;R++){let I=b[R],D=b[(R+1)%v],H=[(I[0]+D[0])/2,(I[1]+D[1])/2],V=b[(R+v-1)%v],$=[(I[0]*1.7+V[0]*.3)/2,(I[1]*1.7+V[1]*.3)/2],U=[(I[0]*1.7+D[0]*.3)/2,(I[1]*1.7+D[1]*.3)/2];R?y.lineTo($[0]*g,$[1]*g):y.moveTo($[0]*g,$[1]*g),y.quadraticCurveTo(I[0]*g,I[1]*g,U[0]*g,U[1]*g)}y.closePath()};u.lineJoin="round",w(u,1024),u.strokeStyle="#0f1011",u.lineWidth=26,u.stroke(),u.strokeStyle="#dfe3e6",u.lineWidth=9,u.stroke();let T=u.createLinearGradient(0,0,1024,0);T.addColorStop(0,"#1a2730"),T.addColorStop(1,"#2b3d49"),u.fillStyle=T,u.fill(),w(x,512),x.fillStyle="rgb(0,12,0)",x.fill()},m=b=>b.map(w=>[w[0],1-w[1]]),p=[[.3,.09],[.3,.2],[.36,.3],[.5,.315],[.5,.075]],A=[[.535,.075],[.535,.315],[.7,.3],[.8,.12],[.8,.075]];for(let b of[p,A])_(b),_(m(b));_([[.84,.15],[.765,.34],[.765,.66],[.84,.85],[.945,.88],[.955,.5],[.945,.12]]),_([[.11,.25],[.095,.5],[.11,.75],[.225,.71],[.25,.5],[.225,.29]]),u.strokeStyle="rgba(0,0,0,.35)",u.lineWidth=3;let S=74;for(let[b,w]of[[.44,.5],[.6,.5],[.52,.42],[.52,.58]]){u.beginPath();for(let T=0;T<=6;T++){let y=T*Math.PI/3;u.lineTo(b*1024+Math.cos(y)*S*.75,w*1024+Math.sin(y)*S*.55)}u.stroke()}let M=new ge(f),E=new ge(d);M.colorSpace=re,M.flipY=E.flipY=!1,M.anisotropy=4,s.add(Rs(56,64,(b,w)=>{let T=.5-.5*Math.cos(w*Math.PI)*1,y=b*Math.PI,g=.68*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(T,1.22))),.72),v=.58*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(T,1.05))),.3),R=Math.pow(Math.sin(y),.7);return[v*Mo(Math.cos(y),.62)*(1-.2*R*R),.8+g*R,-(.34+2.36*T)]},new We({map:M,roughnessMap:E,metalnessMap:E,roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1,side:jt})));for(let b of[-1,1]){for(let[y,g,v]of[[-.78,.56,0],[-2.98,.58,1]]){let R=new Me(1,40,26),I=R.attributes.position;for(let $=0;$<I.count;$++){let U=I.getX($),N=I.getY($),O=I.getZ($),k=v?-O:O;U=Mo(U,.7)*.19;let J=k<0?1.28:.92;N=N>0?Math.pow(N,.85)*.37:N*.2,I.setXYZ($,U,N,O*g*J)}R.computeVertexNormals();let D=new Z(R,o);D.position.set(b*.625,.39,y),s.add(D);let H=wt(s,c,.325,.325,.02,b*.808,.31,y,36);H.rotation.z=Math.PI/2;let V=new Z(new _e(.33,.014,8,40,Math.PI),o);V.rotation.y=Math.PI/2,V.position.set(b*.81,.31,y),s.add(V),gl(s,b,b*.765,.3,y,.3,D.r?D.r:1)}C(s,c,.17,.035,1.45,b*.69,.27,-1.88),C(s,a,.012,.03,1.45,b*.778,.275,-1.88),C(s,a,.01,.014,2.5,b*.632,.69,-1.85);for(let y of[-1.42,-2.42])C(s,c,.006,.42,.008,b*.629,.55,y);let w=C(s,a,.025,.022,.13,b*.645,.74,-1.56);if(!(n(b>0?"lampR":"lampL")&&Ls(b,1)))sg(s,b*.625,.62,-3.47,.115);else{let y=wt(s,B.black(),.12,.12,.08,b*.625,.62,-3.46,28);y.rotation.x=Math.PI/2}{let y=ft(s,B.amber(),.04,b*.625,.79,-3.2,.7);y.scale.z=1.6}if(!(n(b>0?"lampR":"lampL")&&Ls(b,0))){let y=new Et;y.position.set(b*.64,.58,-.2),s.add(y);let g=(v,R,I,D,H)=>{let V=new Z(new ae(1,1,.06,32),v);V.rotation.x=Math.PI/2,V.scale.set(R,1,I),V.position.set(0,H||0,D),y.add(V)};g(a,.078,.125,0),g(B.tail(),.062,.062,.012,-.045),g(B.amber(),.055,.045,.013,.06)}if(b<0&&n("mirror"))continue;let T=new Z(new Me(.075,18,12),a);T.scale.z=.45,T.position.set(b*.76,1,-2.36),s.add(T),Ct(s,a,[b*.57,.88,-2.3],[b*.75,.98,-2.35],.01)}if(!n("bumper"))for(let[b,w]of[[.06,1],[-r-.06,-1]]){let T=(y,g,v)=>{Ct(s,a,y,g,v),ft(s,a,v,...y),ft(s,a,v,...g)};for(let y of[.35,.4]){T([-.62,y,b],[.62,y,b],.032);for(let g of[-1,1])T([g*.62,y,b],[g*.8,y,b-w*.16],.032)}for(let y of[-.34,.34])T([y,.3,b+w*.02],[y,.47,b+w*.02],.03)}for(let b=0;b<7;b++)C(s,c,.42,.01,.03,0,.845-b*.004,-.3-b*.03).rotation.x=-.3;if(C(s,c,.5,.13,.03,0,.55,0),C(s,B.plate(),.46,.105,.035,0,.55,.004),e.p){let b=te(512,112),w=b.getContext("2d");w.fillStyle="#f6f5ee",w.fillRect(0,0,512,112),w.fillStyle="#0b3f9c",w.fillRect(0,0,52,112),w.fillStyle="#111",w.font="700 88px AK,Arial,sans-serif",w.textAlign="center",w.textBaseline="middle",w.fillText(e.p,284,60,430);let T=new ge(b);T.colorSpace=re;let y=new qt({map:T,roughness:.5}),g=new Z(new Fe(.46,.105),y);g.position.set(0,.55,.0225),s.add(g);let v=g.clone();v.position.set(0,.47,-r-.03),v.rotation.y=Math.PI,s.add(v)}if(e.f!==0&&e.p&&(Ct(s,a,[.62,.76,-3.05],[.62,1.26,-3.05],.008),ft(s,a,.018,.62,1.27,-3.05),s.userData.fl=[.62,1.25,-3.05]),e.h){let b=[0,-.05,-.09,.07][e.h]||0;for(let w of s.children)w.type==="Group"&&Math.abs(w.position.y-.3)<.01||(w.position.y+=b)}{let b=lh(.12);b.position.set(0,.73,-.085),b.rotation.x=-.62,s.add(b);let w=lh(.15);w.position.set(0,.68,-r+.045),w.rotation.set(.32,Math.PI,0,"YXZ"),s.add(w)}C(s,a,.018,.012,.8,0,.845,-3.1).rotation.x=.06;for(let b of[-.28,.12])Ct(s,c,[b,.93,-2.66],[b+.3,1.02,-2.6],.008);return s.userData.pl=[0,.55,.04],s.userData.tl=[.64,.535,-.15],s.userData.ex=[.3,.25,.05],s.userData.W=1.62,s}var Un={ax:[-1.24,1.24]};function og(){let i=window.AKCAR;if(!i)return;let t=atob(i.b),e=new Uint8Array(t.length);for(let d=0;d<t.length;d++)e[d]=t.charCodeAt(d);let n=new DataView(e.buffer),s=n.getUint32(0,!0),r=n.getUint32(4,!0),o=new Float32Array(s*3),a=new Float32Array(s*2),c=new Float32Array(s*3),l=new Uint16Array(r),h=8;for(let d=0;d<s*3;d++,h+=2)o[d]=n.getInt16(h,!0)/32767*2.4;for(let d=0;d<s*2;d++,h+=2)a[d]=n.getUint16(h,!0)/65535;for(let d=0;d<s;d++,h+=4)for(let x=0;x<3;x++)c[d*3+x]=(x===1?-1:1)*(n.getInt8(h+x)/127);for(let d=0;d<r;d++,h+=2)l[d]=n.getUint16(h,!0);for(let d=0;d<s;d++)o[d*3]*=-1,o[d*3+2]*=-1;for(let d=0;d<r;d+=3){let x=l[d]*3,_=l[d+1]*3,m=l[d+2]*3,p=[0,1,2].map(S=>o[_+S]-o[x+S]),A=[0,1,2].map(S=>o[m+S]-o[x+S]);if((p[1]*A[2]-p[2]*A[1])*(c[x]+c[_]+c[m])+(p[2]*A[0]-p[0]*A[2])*(c[x+1]+c[_+1]+c[m+1])+(p[0]*A[1]-p[1]*A[0])*(c[x+2]+c[_+2]+c[m+2])<0){let S=l[d+1];l[d+1]=l[d+2],l[d+2]=S}}let f=new ve;f.setAttribute("position",new Jt(o,3)),f.setAttribute("normal",new Jt(c,3)),f.setAttribute("uv",new Jt(a,2)),f.setIndex(new Jt(l,1)),Un.geo=f;let u=new Image;u.onload=()=>{Un.img=u},u.src=i.t}function ag(i,t,e,n,s){let r=s||Math.min(Un.img.width,2048),o=te(r),a=o.getContext("2d",{willReadFrequently:!0});a.drawImage(Un.img,0,0,r,r);let c=a.getImageData(0,0,r,r),l=c.data,h=te(r),f=h.getContext("2d"),u=f.createImageData(r,r),d=u.data,x=parseInt(i.slice(1),16),_=x>>16,m=x>>8&255,p=x&255,A=[[74,92,102],[34,42,48],[9,10,12]][e|0];for(let E=0;E<r;E++)for(let b=0;b<r;b++){let w=(E*r+b)*4,T=l[w],y=l[w+1],g=l[w+2],v=Math.max(T,y,g),R=Math.min(T,y,g),I=.4,D=E/r,H=b/r%.5;if(v<90&&(D>.783&&D<.868&&H>.087&&H<.146||D>.781&&D<.947&&H<.08||D>.868&&D<.947&&H>.25&&H<.37)){l[w]=_,l[w+1]=m,l[w+2]=p,d[w+1]=105,d[w+3]=255;continue}if(v<62)if(E>r*.6&&E<r*.782){let V=.8+.4*((E/r-.6)/.18);l[w]=A[0]*V,l[w+1]=A[1]*V,l[w+2]=A[2]*V,I=.06}else I=.8;else if(R>158)I=.2;else if(T>y+14&&T>g+24)t?(l[w]=_,l[w+1]=m,l[w+2]=p):I=.95;else{let V=(T*.3+y*.59+g*.11)/141;t&&(V=1+(V-1)*.25),l[w]=Math.min(255,_*V),l[w+1]=Math.min(255,m*V),l[w+2]=Math.min(255,p*V),t||(I=.5)}d[w]=0,d[w+1]=I*255,d[w+2]=0,d[w+3]=255}if(n)for(let E=Math.round(r*.338);E<r*.503;E++)for(let b=Math.round(r*.352);b<r*.636;b++){let w=(E*r+b)*4,T=16+14*Math.sin(E*.07);l[w]=T+8,l[w+1]=T+3,l[w+2]=T,d[w+1]=235}a.putImageData(c,0,0),f.putImageData(u,0,0),a.fillStyle=i,a.fillRect(0,r*.94,r*.215,r*.06);let S=new ge(o),M=new ge(h);return S.colorSpace=re,S.flipY=M.flipY=!1,S.anisotropy=4,[S,M]}var cg=()=>K("gold",{color:13210927,roughness:.3,metalness:.9}),Eo=()=>K("gun",{color:2829875,roughness:.32,metalness:.9}),rr=()=>K("chr",{color:15133164,roughness:.12,metalness:1});function gl(i,t,e,n,s,r,o){let a=new Et,c=.2,l=new Z(new _e(r-.075,.078,12,40),B.tyre());l.scale.z=1.25,a.add(l);let h=new Z(new ae(r,r,c*.72,40,1,!0),B.tyre());h.rotation.x=Math.PI/2,a.add(h);let f=r-.115,u=[B.steel(),rr(),K("alu",{color:12896718,roughness:.25,metalness:.9}),cg(),Eo(),B.white()][o]||B.steel(),d=.07,x=new Z(new Dn(f,32),B.black());x.position.z=.02,a.add(x);let _=new Z(new _e(f,.014,8,40),o===3?rr():u);_.position.z=d+.012,a.add(_);let m=new Z(new ae(f,f*.96,.09,40,1,!0),new qt({color:o===4?2435116:10133670,metalness:.9,roughness:.35,side:jt}));m.rotation.x=Math.PI/2,m.position.z=.045,a.add(m);let p=(A,S,M,E)=>{let b=new Z(new ae(A,S,M,28),E);b.rotation.x=Math.PI/2,b.position.z=d+M/2-.02,a.add(b)};if(o<2){let A=new Z(new Dn(f,40),o?rr():K("jt",{color:9278104,roughness:.45,metalness:.7}));A.position.z=d-.01,a.add(A);for(let M=0;M<(o?24:10);M++){let E=M/(o?24:10)*6.283,b=C(a,B.black(),o?.008:.034,o?.05:.026,.006,Math.cos(E)*f*.82,Math.sin(E)*f*.82,d-.004);b.rotation.z=E-Math.PI/2}let S=new Z(new Me(f*.52,28,14,0,6.3,0,1.57),rr());S.rotation.x=Math.PI/2,S.scale.y=.4,S.position.z=d,a.add(S)}else{let A=o===2||o===5?5:o===4?10:14;for(let S=0;S<A;S++){let M=S/A*6.283;if(o===3)for(let E of[-1,1]){let b=C(a,u,.012,f*.98,.022,Math.cos(M)*f*.52,Math.sin(M)*f*.52,d);b.rotation.z=M-Math.PI/2+E*.32}else{let E=C(a,u,o===4?.022:.052,f*.98,.03,Math.cos(M)*f*.5,Math.sin(M)*f*.5,d);E.rotation.z=M-Math.PI/2}}p(f*.24,f*.28,.045,u),p(f*.12,f*.12,.055,B.dark())}a.rotation.y=t*Math.PI/2,a.position.set(e,n,s),i.add(a),a.traverse(A=>A.userData.wh=1)}function lg(i,t){let e={};try{e=typeof t=="string"?JSON.parse(t):{}}catch{}let n=new Et,s=new Et;s.rotation.y=Math.PI,s.position.z=-2.19,n.add(s);let r=Un.l=Un.l||[];for(;r.length>(e.q?5:3);)r.shift().forEach(g=>g.dispose());let o=[0,-.05,-.1,.07][e.h|0]||0,[a,c]=ag(i,e.w,e.t,(e.x||"").includes("door"),e.q),l=(r.push([a,c]),0||Vi(new We({map:a,roughnessMap:c,roughness:1,metalness:.08,clearcoat:e.w?1:.35,clearcoatRoughness:e.w?.05:.3,envMapIntensity:1.1}),"cizik",{over:1,rot:1})),h=g=>(e.x||"").includes(g),f=Un.geo.clone();if(h("mirror")){let g=f.index.array,v=f.attributes.position,R=[];for(let I=0;I<g.length;I+=3)[0,1,2].every(D=>v.getX(g[I+D])>.7&&v.getY(g[I+D])>.88&&v.getZ(g[I+D])>.1)||R.push(g[I],g[I+1],g[I+2]);f.setIndex(R)}let u=new Et;u.position.y=o,s.add(u);let d=new Z(f,l);u.add(d),d.updateMatrixWorld(!0);let x=new uo,_=(g,v)=>(x.set(new G(g[0],g[1]+o,g[2]),new G(...v)),d.raycast(x,_.h=[]),_.h.sort((R,I)=>R.distance-I.distance),_.h[0]&&_.h[0].point);u.updateMatrix(),d.matrixWorld.makeTranslation(0,o,0);let m=rr(),p=qe(i),A=.6,S=.645,M=_([A,S,4],[0,0,-1]),E=M?M.z:2.08;for(let g of[-1,1]){if(h(g>0?"lampL":"lampR")&&Ls(-g,1)){let $=wt(u,B.black(),.13,.11,.05,g*A,S,E+.004,30);$.rotation.x=Math.PI/2,Ct(u,B.red(),[g*A,S,E+.02],[g*A-.04,S-.12,E+.06],.006);continue}let v=new Et;v.position.set(g*A,S,E),u.add(v);let R=($,U,N,O,k)=>{let J=new Z(new ae($,U,N,40),k);return J.rotation.x=Math.PI/2,J.position.z=O,v.add(J),J};R(.135,.15,.13,-.03,m),R(.118,.118,.02,.028,K("refl",{color:15922422,metalness:1,roughness:.18}));let I=new Z(new Me(.034,16,12),K("bulb",{color:16777215,emissive:16771504,emissiveIntensity:2.4}));I.position.z=.04,v.add(I);let D=new Z(new Me(.118,32,16,0,6.3,0,1.57),fe.lens||(fe.lens=new We({color:16055295,emissive:16773320,emissiveIntensity:.28,transparent:!0,opacity:.5,roughness:.04,clearcoat:1,envMapIntensity:1.8})));D.rotation.x=Math.PI/2,D.scale.y=.42,D.position.z=.034,v.add(D);for(let $=-4;$<=4;$++)C(v,B.white(),.003,2*Math.sqrt(.0125-$*$*6e-4),.004,$*.024,0,.036);let H=new Z(new _e(.127,.014,10,48),m);H.position.z=.036,v.add(H);let V=_([g*.62,.44,4],[0,0,-1]);V&&(C(u,m,.2,.062,.03,g*.6,.462,V.z+.004),C(u,B.amber(),.18,.045,.04,g*.6,.462,V.z+.008))}{let g=_([0,S,4],[0,0,-1]),v=Math.max(E,g?g.z:0)+.02;C(u,B.black(),.92,.2,.05,0,S,v-.02);for(let D=0;D<6;D++)C(u,m,.9,.009,.02,0,S-.085+D*.034,v+.008);for(let D of[-.104,.104])C(u,m,.94,.016,.04,0,S+D,v);for(let D of[-.465,.465])C(u,m,.014,.22,.04,D,S,v);let R=new Z(new ae(.045,.045,.02,24),B.red());R.rotation.x=Math.PI/2,R.position.set(0,S,v+.02),u.add(R);let I=new Z(new _e(.047,.007,8,28),m);I.position.set(0,S,v+.03),u.add(I)}let b=.735,w=_([.52,b,-4],[0,0,1]),T=w?w.z:-2.12;for(let g of[-1,1]){let v=new Et,R=_([g*.48,b,-4],[0,0,1]),I=_([g*.7,b,-4],[0,0,1]);if(v.position.set(g*.6,b,R&&I?(R.z+I.z)/2-.008:T),v.rotation.y=R&&I?-Math.atan2((I.z-R.z)*g,.22):0,u.add(v),h(g>0?"lampL":"lampR")&&Ls(-g,0)){C(v,B.black(),.3,.24,.03,0,0,.004),Ct(v,B.red(),[.02,0,-.01],[.06,-.15,-.05],.006),Ct(v,B.yellow(),[-.03,.02,-.01],[-.05,-.12,-.04],.006);continue}let D=K("tlb",{color:1052947,roughness:.35}),H=.32,V=.262,$=(U,N,O,k,J)=>{let lt=new xe,W=.022;lt.moveTo(-U/2+W,-N/2),lt.lineTo(U/2-W,-N/2),lt.quadraticCurveTo(U/2,-N/2,U/2,-N/2+W),lt.lineTo(U/2,N/2-W),lt.quadraticCurveTo(U/2,N/2,U/2-W,N/2),lt.lineTo(-U/2+W,N/2),lt.quadraticCurveTo(-U/2,N/2,-U/2,N/2-W),lt.lineTo(-U/2,-N/2+W),lt.quadraticCurveTo(-U/2,-N/2,-U/2+W,-N/2);let j=new Z(new Ge(lt,{depth:O,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:3}),k);j.position.z=J-O,v.add(j)};$(H,V,.06,m,.012),$(H-.022,V-.022,.07,D,.012),C(v,m,H-.03,.012,.02,0,.002,-.066);for(let[U,N]of[[1,K("am2",{color:14707208,emissive:16738816,emissiveIntensity:.32,roughness:.14})],[-1,K("rd3",{color:11603218,emissive:14685200,emissiveIntensity:.4,roughness:.14})]]){let O=U*.0605,k=H-.04,J=.1;C(v,N,k,J,.03,0,O,-.064);for(let W=1;W<7;W++)C(v,N,k,.004,.007,0,O-J/2+W*J/7,-.081);let lt=ft(v,new qt({color:U>0?16756832:16734794,emissive:U>0?16751152:16724e3,emissiveIntensity:.5,roughness:.3}),.032,g*-.02,O,-.066);lt.scale.z=.5;for(let W of[-1,1]){let j=wt(v,m,.006,.006,.01,W*k/2-W*.014,O,-.082,10);j.rotation.x=Math.PI/2}}}{let g=_([0,.82,-4],[0,0,1]);g&&C(u,m,.62,.018,.02,0,.83,g.z-.004)}{let g=_([0,.62,-4],[0,0,1]),v=(g?g.z:T)-.012;C(u,m,.54,.132,.014,0,.62,v);let R=te(512,112),I=R.getContext("2d");I.fillStyle="#f6f5ee",I.fillRect(0,0,512,112),I.fillStyle="#0b3f9c",I.fillRect(0,0,52,112),I.fillStyle="#fff",I.font="700 26px sans-serif",I.textAlign="center",I.fillText("TR",26,98),I.fillStyle="#111",I.font="700 88px AK,Arial,sans-serif",I.textBaseline="middle",I.fillText(e.p||"34 QS 124",284,60,430);let D=new ge(R);D.colorSpace=re,D.anisotropy=8;let H=new qt({map:D,roughness:.5});{let V=new Z(new Fe(.52,.114),H);V.position.set(0,.62,v-.018),V.rotation.y=Math.PI,u.add(V);let $=_([0,.5,4],[0,0,-1]),U=new Z(new Fe(.5,.11),H);U.position.set(0,.475,Math.max(2.24,($?$.z:2.1)+.03)),u.add(U)}Un.pz=-v-0,n.userData.pl=[0,.62+o,-2.19-v+.02],n.userData.tl=[.6,b-.06+o,-2.19-T+.03],n.userData.ta=[.6,b+.06+o,-2.19-T+.03]}if(!e.b&&!h("bumper"))for(let[g,v]of[[2.19,1],[-2.2,-1]]){let R=(I,D,H)=>{Ct(u,m,I,D,H);for(let V of[I,D])ft(u,m,H,...V)};for(let I of[.35,.405]){R([-.74,I,g],[.74,I,g],.034);for(let D of[-1,1])R([D*.74,I,g],[D*.845,I,g-v*.09],.034),R([D*.845,I,g-v*.09],[D*.86,I,g-v*.36],.032)}C(u,B.black(),1.46,.016,.02,0,.378,g+v*.028);for(let I of[-.36,.36])R([I,.31,g+v*.02],[I,.47,g+v*.02],.032)}if(e.b===1&&!h("bumper"))for(let[g,v]of[[2.17,1],[-2.18,-1]])C(u,p,1.66,.2,.13,0,.37,g),C(u,B.black(),1.1,.075,.14,0,.36,g+v*.004),C(u,p,1.72,.03,.24,0,.255,g+v*.04);if(e.b===2&&!h("bumper"))for(let[g,v]of[[2.17,1],[-2.18,-1]]){for(let R of[.34,.5])Ct(u,Eo(),[-.62,R,g+v*.05],[.62,R,g+v*.05],.03);for(let R of[-.55,-.2,.2,.55])Ct(u,Eo(),[R,.3,g+v*.05],[R,v>0?.62:.52,g+v*.05],.022)}{let g=e.e>=2?[-.5,-.4,.4,.5]:e.e===1?[.4,.5]:[.45],v=e.e?.045:.028;for(let R of g){let I=new Z(new ae(v,v,.22,20,1,!0),new qt({color:13817562,metalness:1,roughness:.2,side:jt}));I.rotation.x=Math.PI/2,I.position.set(-R,.235,-2.2),u.add(I);let D=new Z(new Dn(v*.9,18),B.black());D.rotation.y=Math.PI,D.position.set(-R,.235,-2.28),u.add(D)}n.userData.ex=[g[g.length-1],.235+o,.12]}if(e.s===1){let g=C(u,p,1.34,.035,.2,0,.985,-2.03);g.rotation.x=.28}if(e.s===2){let g=C(u,p,1.5,.035,.3,0,1.2,-2);g.rotation.x=.12;for(let v of[-.52,.52])C(u,Eo(),.03,.26,.16,v,1.07,-1.97);for(let v of[-.76,.76])C(u,p,.025,.14,.32,v,1.2,-2)}if(e.o){C(u,B.black(),1.2,.03,.95,0,.9+.02,.98+.47),C(u,B.dark(),.5,.12,.6,.05,.9+.06,.98+.45),C(u,B.red(),.32,.06,.4,.05,.9+.14,.98+.42);let R=wt(u,B.trim(),.13,.13,.07,-.05,.9+.2,.98+.45,24);C(u,B.blue(),.2,.13,.16,-.42,.9+.07,.98+.25),Ct(u,B.black(),[.25,.9+.1,.98+.2],[.45,.9+.08,.98+.8],.022);let I=new Et;I.position.set(0,.9+.03,.98),I.rotation.x=-.95,u.add(I),C(I,p,1.24,.03,1,0,0,.5),C(I,B.black(),1.12,.01,.88,0,-.022,.5),Ct(u,B.steel(),[.5,.9,.98+.75],[.5,.9+.62,.98+.5],.01)}let y=1.41;if(e.k){let g=B.steel();for(let v of[-.5,.5]){C(u,g,.03,.03,1.15,v,y+.09,.15);for(let R of[-.35,.65])C(u,g,.03,.12,.03,v,y+.03,R)}for(let v=0;v<6;v++)C(u,g,1,.02,.03,0,y+.09,-.4+v*.22)}if(e.k===2){let g=B.steel();C(u,K("suit1",{color:8011554,roughness:.6,normalMap:mt(dt.plas,2,1)}),.62,.24,.42,.14,y+.22,-.1);for(let R of[-.04,.32])C(u,g,.026,.25,.44,R,y+.22,-.1);C(u,K("suit2",{color:3104099,roughness:.6}),.46,.18,.36,.1,y+.43,-.1);let v=new Z(new ae(.11,.11,.8,18),K("mat",{color:13209391,roughness:.9}));v.rotation.z=Math.PI/2,v.position.set(0,y+.21,.36),u.add(v)}if(e.f!==0){let v=.86,R=.66,I=new G;x.set(new G(R,3,1.72),new G(0,-1,0)),_.h=[],d.raycast(x,_.h),_.h.sort((D,H)=>D.distance-H.distance),_.h[0]&&(v=_.h[0].point.y-o);for(let D of[-1])Ct(u,m,[D*R,v-.02,1.72],[D*R,v+.5,1.72],.008),ft(u,m,.018,D*R,v+.51,1.72),wt(u,m,.02,.028,.03,D*R,v+.01,1.72);n.userData.fl=[R,v+o+.49,-2.19-1.72]}for(let g of[-1,1])for(let v of Un.ax)gl(s,g,g*.735,.3,v,.3,e.r|0);{let g=new Z(new Ne(1.45,.12,3.6),B.black());g.position.set(0,.28,0),u.add(g)}return n.userData.W=1.72,n}function Co(i,t,e){let n=bh("sed",window.AKSED);if(!n)return As(ig,i,t);let s=new Et,r=1.72,o=qe(i,{vertexColors:!0,side:jt});for(let f of n)s.add(new Z(f.g,f.mat==="boya"?o:ul(f.mat)));let a=7;for(let f of i)a=(a*31+f.charCodeAt(0))%99991;let c=["34","06","35","16","07","32","09"][a%7]+" "+"ABDEFGHKLMN"[a%11]+"AKRTZ"[a%5]+" "+(100+a%890),l=new Z(new Fe(.5,.11),new qt({map:wh(c),roughness:.5}));l.position.set(0,.62,.034),s.add(l);let h=l.clone();if(h.rotation.y=Math.PI,h.position.set(0,.4,-4.452),s.add(h),t===1)for(let f of[-.2,.2])C(s,B.white(),.16,.004,.62,f,.862,-.4);return e&&e(s,r),s.userData.tl=[.555,.665,.05],s.userData.ta=[.685,.665,.05],s.userData.pl=[0,.62,.04],s.userData.ex=[.46,.235,.12],s.userData.W=r,s}function hg(i,t){let e=window.AKCAN,n=bh("can",e);if(!n)return Co(i);let s={};try{s=typeof t=="string"?JSON.parse(t):{}}catch{}let r=x=>(s.x||"").includes(x),o=new Et,a=new Et,c=1.76,l=Vi(qe(i,{vertexColors:!0,side:jt,clearcoatRoughness:.04}),"cizik",{over:1,rot:1});o.add(a),a.position.y=[0,-.05,-.08,.07][s.h|0]||0;let h=[.725,.725,.715,.715],f=[[1,-.83],[-1,-.83],[1,-3.24],[-1,-3.24]],u=f.map(([x,_],m)=>[x*h[m],.315,_,x>0?0:Math.PI]),d=(x,_)=>fe["ci"+x]||(fe["ci"+x]=new qt(Object.assign({map:Do(e.im[x]),roughness:.3,side:jt,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:!1},_)));for(let x of n){let _=x.name;if(x.wh){s.r|0||(Ps(o,x.g,ul(x.mat),u).userData.wh=1);continue}if(r("bumper")&&_.startsWith("tampon")||r("mirror")&&/^ayna.*L$/.test(_)||r("lampL")&&/^(stop|far_cam)L$/.test(_)&&Ls(-1,_[0]==="f")||r("lampR")&&/^(stop|far_cam)R$/.test(_)&&Ls(1,_[0]==="f")||r("door")&&_==="kapi_sol")continue;let m=x.mat==="boya"?l:x.mat==="numara"||x.mat==="serit"?d(x.mat):x.mat==="plaka"?new qt({map:s.p?wh(s.p):Do(e.im.plaka),roughness:.4,side:jt}):ul(x.mat);a.add(new Z(x.g,m))}if(s.r|0)for(let[x,_]of f)gl(o,x,x*.725,.315,_,.315,s.r|0);if(s.f!==0&&s.p){let x=K("chr",{color:15133164,roughness:.12,metalness:1});Ct(a,x,[.66,.76,-3.2],[.66,1.26,-3.2],.008),ft(a,x,.018,.66,1.27,-3.2),o.userData.fl=[.66,1.25+a.position.y,-3.2]}return o.userData.tl=[.44,.69,-.03],o.userData.pl=[0,.475,.03],o.userData.ex=[.48,.275,.02],o.userData.W=c,o}var ug={sedan:(i,t)=>Co(i,t),canavar:(i,t)=>hg(i,t),emektar:(i,t)=>lg(i,t),tosba:(i,t)=>rg(i,t),taxi:(i,t)=>Co(i,t,e=>{let n=te(256,80),s=n.getContext("2d");s.fillStyle="#ffc20e",s.fillRect(0,0,256,80),s.fillStyle="#111",s.font="700 64px AK,Arial,sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("TAKS\u0130",128,44);let r=new ge(n);r.colorSpace=re;let o=new qt({map:r,emissive:16777215,emissiveMap:r,emissiveIntensity:.55});C(e,B.black(),.6,.03,.2,0,1.44,-1.85);let a=C(e,o,.54,.17,.14,0,1.54,-1.85),c=[],l=[],h=[];for(let f=0;f<40;f++)for(let u of[-1,1])for(let d of[0,1])((f+d)%2?l:h).push([u*.845,.565+d*.05,-1.32-f*.0425]);Ps(e,new Ne(.012,.05,.0425),B.black(),l),Ps(e,new Ne(.012,.05,.0425),B.yellow(),h)}),police:(i,t)=>Co(i,t,e=>{il(1.46,-1.9)(e,1.7);for(let n of[-1,1])C(e,B.blue(),.012,.13,1.66,n*.845,.61,-2.16);C(e,B.blue(),.6,.004,.62,0,.862,-.4)}),hatch:(i,t)=>As({L:3.9,W:1.72,H:1.47,yb:.94,yd:.96,yh:.88,rb:.16,rt:.55,ft:2,cb:2.8,xr:.68,xo:.76,ty:.86,tl:{w:.24,h:.24}},i,t),sport:(i,t)=>As({L:4.4,W:1.9,H:1.2,y0:.2,yb:.8,yd:.86,yh:.68,rb:.5,rt:1.55,ft:2.2,cb:3.05,r:.35,inT:.34,ty:.72,tl:{w:.6,h:.07},ex:[-.42,-.3,.3,.42],extra:(e,n,s)=>{C(e,s,n-.16,.04,.26,0,1.03,-.14);for(let r of[-.6,.6])C(e,B.black(),.05,.16,.12,r,.94,-.16);C(e,B.black(),n-.4,.12,.12,0,.27,.03)}},i,t),cabrio:(i,t)=>As({L:4.3,W:1.86,H:1.25,y0:.21,yb:.84,yd:.88,yh:.74,rb:1.2,rt:1,ft:1,cb:3,roof:0,ty:.74,tl:{w:.5,h:.09},ex:[-.45,.45],extra:(e,n)=>{C(e,B.black(),n-.3,.06,1.75,0,.86,-2.05);for(let r of[-.4,.4]){let o=K("seat",{color:9067062,roughness:.6});C(e,o,.52,.42,.16,r,1.03,-1.6),C(e,o,.28,.16,.12,r,1.3,-1.58)}let s=new Z(new Ne(n-.3,.42,.03),new We({color:10469588,transparent:!0,opacity:.45,roughness:.05}));s.position.set(0,1.03,-2.95),s.rotation.x=-.55,e.add(s)}},i,t),suv:(i,t)=>As({L:4.7,W:1.92,H:1.82,y0:.36,yb:1.12,yd:1.14,yh:1.06,rb:.12,rt:.35,ft:2.45,cb:3.25,r:.4,xr:.9,xo:.92,inT:.2,ty:1,tl:{w:.2,h:.4},extra:(e,n)=>{for(let r of[-.62,.62])C(e,B.steel(),.05,.05,1.9,r,1.95,-1.4);let s=new Z(new ae(.34,.34,.2,24),[B.tyre(),B.dark(),B.dark()]);s.rotation.x=Math.PI/2,s.position.set(0,.98,.12),e.add(s)}},i,t),pickup:(i,t)=>As({L:5.2,W:1.9,H:1.78,y0:.36,yb:1.08,yd:1.1,yh:1.02,rb:1.95,rt:2.05,ft:3,cb:3.75,r:.4,xr:1.05,xo:.95,inT:.2,ty:.92,tl:{w:.18,h:.32},extra:(e,n)=>{C(e,B.black(),n-.3,.05,1.6,0,1.11,-1.02);let s=K("cargo",{color:10119996,roughness:.8,normalMap:mt(dt.bark,1,1)});C(e,s,.8,.45,.7,-.3,1.32,-1.4),C(e,s,.55,.3,.55,.5,1.25,-1)}},i,t),van:(i,t)=>sr({L:5,W:2,H:2.3,r:.36,xr:.95,xo:.95,y0:.32,rake:.75,nose:.65,wb:1.2,w0:1.35,w1:1.92,ty:1.15,th:.5},i,t),minibus:(i,t)=>sr({L:5.8,W:2.05,H:2.5,r:.38,xr:1.2,xo:1,y0:.34,rake:.7,nose:.4,wb:1.25,w0:1.4,w1:2.1,side:4,ty:1.1,th:.5,extra:(e,n)=>{vo(B.blue(),1,.1,5.8)(e,n),C(e,B.yellow(),.9,.18,.1,0,2.56,-5)}},i,t),ambulance:(i,t)=>sr({L:5.8,W:2.1,H:2.6,r:.38,xr:1.1,xo:1,y0:.34,rake:.7,nose:.55,wb:1.25,w0:1.45,w1:2.05,ty:1.2,th:.5,extra:(e,n)=>{vo(B.red(),1.12,.22,5.8)(e,n),C(e,B.red(),n-.5,.16,.02,0,1.12,.012),C(e,B.red(),.36,.12,.02,.55,.86,.013),C(e,B.red(),.12,.36,.02,.55,.86,.013),il(2.62,-.35)(e,n)}},i,t),bus:(i,t)=>sr({L:10,W:2.5,H:3.1,r:.5,xr:2.6,xo:2.4,y0:.36,rake:.2,nose:.05,wb:1.2,w0:1.35,w1:2.5,side:7,ww:.3,dual:1,ty:1,tw:.22,th:.5,rwh:.7,rwy:2.1,extra:(e,n)=>{C(e,B.grille(),1.5,.6,.03,0,1.1,.01),C(e,B.black(),1.4,.22,.03,0,2.78,.006),C(e,B.yellow(),.7,.12,.035,0,2.78,.008)}},i,t),coach:(i,t)=>sr({L:10.5,W:2.5,H:3.55,r:.5,xr:2.8,xo:2.5,y0:.36,rake:.5,nose:.05,wb:1.4,w0:1.75,w1:2.95,side:6,ww:.3,dual:1,ty:1.05,tw:.24,th:.62,rwh:.8,rwy:2.5,extra:(e,n)=>{vo(B.white(),1.2,.2,10)(e,n),C(e,B.grille(),1.6,.55,.03,0,1,.01)}},i,t),truck:(i,t)=>{let e=yo(i,9),n=2.5,s=qe(i,{roughness:.55,clearcoat:.3,normalMap:mt(dt.corr,5,1),normalScale:new ct(1.2,1.2)}),r=qe(i,{roughness:.5,clearcoat:.4});C(e,s,n,2.85,6.6,0,2.38,-3.32),C(e,r,n-.06,2.75,.05,0,2.38,0);for(let o of[-.72,-.32,.32,.72])Ct(e,B.steel(),[o,1.05,.05],[o,3.7,.05],.022),C(e,B.dark(),.2,.06,.05,o+(o<0?.08:-.08),1.75,.05);C(e,B.black(),.02,2.7,.02,0,2.38,.03);for(let o of[-1.2,1.2])C(e,B.steel(),.07,2.85,.07,o,2.38,0);C(e,B.steel(),n,.08,.07,0,3.78,0);for(let o of[-1,0,1])C(e,B.amber(),.14,.05,.05,o,3.84,0);if(t===1)for(let o of[-.5,.5])C(e,B.white(),.3,2.7,.02,o,2.38,.028);return t===2&&C(e,B.trim(),n-.06,1.1,.02,0,1.6,.028),e},tanker:i=>{let t=yo(i,9),e=new Z(new ae(1.2,1.2,6.4,40),K("tank",{color:13948890,metalness:.85,roughness:.25,normalMap:mt(dt.flake,3,1)}));e.rotation.x=Math.PI/2,e.position.set(0,2.2,-3.25),t.add(e);let n=new Z(new Me(1.2,32,16),e.material);n.scale.z=.25,n.position.set(0,2.2,-.05),t.add(n);let s=new Z(new _e(1.2,.05,8,40),qe(i));s.position.set(0,2.2,-.05),t.add(s),C(t,qe("#e8590c"),.6,.4,.03,0,1.7,.26);for(let r of[-.22,.22])Ct(t,B.steel(),[r+.7,1,.3],[r+.5,3.3,.1],.025);return t},garbage:i=>{let t=yo(i,7.5),e=qe(i,{roughness:.55,clearcoat:.3});C(t,e,2.45,2.3,4.6,0,2.2,-2.8);let n=new xe;n.moveTo(-.15,.8),n.lineTo(.75,.8),n.lineTo(.75,3.35),n.lineTo(.35,3.35),n.quadraticCurveTo(-.15,2.8,-.15,1.9),n.lineTo(-.15,.8),t.add(new Z(_n(n,2.45,.05,2),e)),C(t,B.black(),1.9,.9,.1,0,1.35,.14);for(let s of[-1.05,1.05])C(t,B.yellow(),.1,1.5,.06,s,1.6,.17);return t},fire:i=>{let t=yo(i,8),e=qe(i);C(t,e,2.48,2,5.3,0,2,-2.75),C(t,B.steel(),2.1,1.3,.04,0,1.9,0);for(let n=0;n<6;n++)C(t,B.dark(),2.05,.02,.05,0,1.4+n*.2,.01);for(let n of[-.35,.35])C(t,B.steel(),.07,.09,5,n,3.15,-2.6);for(let n=0;n<10;n++)C(t,B.steel(),.7,.05,.05,0,3.15,-.3-n*.5);vo(B.white(),1.4,.16,5.6)(t,2.48),il(3.05,-7)(t,2.5),t.userData.lb=[.95,2.85,.02];for(let n of[-1,1])C(t,n<0?B.lbR():B.lbB(),.26,.16,.1,n*.95,2.85,0);return t}};function Ve(i,t,e,n,s,r,o,a){let c=new co(e,3),l=c.attributes.position,h=new G,f=Re(o),u=[f()*6,f()*6,f()*6];for(let x=0;x<l.count;x++){h.fromBufferAttribute(l,x);let _=1+.13*Math.sin(h.x*7/e+u[0])*Math.sin(h.y*6/e+u[1])+.1*Math.sin(h.z*9/e+u[2]);h.multiplyScalar(_),l.setXYZ(x,h.x,h.y*(a||1),h.z)}c.computeVertexNormals();let d=new Z(c,t);d.position.set(n,s,r),i.add(d)}var di=i=>new qt({color:i,roughness:.95,map:mt(dt.leafC,3,3,!0),normalMap:mt(dt.leaf,3,3),normalScale:new ct(1.6,1.6),envMapIntensity:.5}),hn=()=>K("bark",{color:7031862,roughness:.95,normalMap:mt(dt.bark,1,2),normalScale:new ct(1.5,1.5)}),sl={},bo=new G;function fg(i){if(sl[i])return sl[i];let t=256,e=te(t),n=e.getContext("2d"),s=Re(i==="n"?5:77);if(n.lineCap="round",i==="n")for(let o=0;o<5;o++){let a=24+o*50,c=o%2?1:-1;n.strokeStyle="#5b4a35",n.lineWidth=4,n.beginPath(),n.moveTo(8,a),n.quadraticCurveTo(128,a+10*c,248,a+6),n.stroke();for(let l=0;l<95;l++){let h=l/95,f=10+h*236,u=a+9*c*Math.sin(h*3),d=24*(1-h*.45)*(.8+s()*.4),x=.62+s()*.5;for(let _ of[-1,1])n.strokeStyle=`rgb(${205*x},${235*x},${200*x})`,n.lineWidth=2.6,n.beginPath(),n.moveTo(f,u),n.lineTo(f+d*.55,u+_*d*.85),n.stroke()}}else{for(let o=0;o<9;o++)n.strokeStyle="#6a5338",n.lineWidth=3,n.beginPath(),n.moveTo(128,128),n.quadraticCurveTo(128+(s()-.5)*120,128+(s()-.5)*120,128+Math.cos(o*.7)*105,128+Math.sin(o*.7)*105),n.stroke();for(let o=0;o<120;o++){let a=s()*6.3,c=Math.sqrt(s())*108,l=128+Math.cos(a)*c,h=128+Math.sin(a)*c,f=15+s()*11,u=.55+s()*.55,d=a+(s()-.5)*2;n.save(),n.translate(l,h),n.rotate(d),n.fillStyle=`rgb(${232*u},${250*u},${205*u})`,n.beginPath(),n.moveTo(-f,0),n.quadraticCurveTo(-f*.2,-f*.62,f,0),n.quadraticCurveTo(-f*.2,f*.62,-f,0),n.fill(),n.strokeStyle="rgba(60,75,40,.35)",n.lineWidth=1.2,n.beginPath(),n.moveTo(-f,0),n.lineTo(f*.8,0),n.stroke(),n.restore()}}let r=new ge(e);return r.colorSpace=re,r.anisotropy=4,sl[i]=r}var Is=(i,t)=>K("lf"+i+(t||""),{map:fg(t||"b"),color:i,alphaTest:.42,side:jt,roughness:.85,envMapIntensity:.45,vertexColors:!0});function ar(i,t,e,n,s,r){let o=[],a=[],c=[],l=[],h=[],f=Re(r),u=new G,d=new G,x=new G,_=new G,m=0,p=0,A=1e9,S=-1e9;for(let w of e)m+=w[0]/e.length,p+=w[1]/e.length,A=Math.min(A,w[1]-w[4]),S=Math.max(S,w[1]+w[4]);let M=e.map(w=>w[3]*w[4]),E=M.reduce((w,T)=>w+T,0);for(let w=0;w<n;w++){let T=0,y=f()*E;for(;y>M[T]&&T<e.length-1;)y-=M[T++];let g=e[T],v=f()*6.283,R=Math.acos(2*f()-1),I=.62+.42*Math.sqrt(f());x.set(Math.sin(R)*Math.cos(v),Math.cos(R),Math.sin(R)*Math.sin(v));let D=g[0]+x.x*g[3]*I,H=g[1]+x.y*g[4]*I,V=g[2]+x.z*g[5]*I;_.set(x.x+(f()-.5)*1.5,x.y+(f()-.5)*1.5,x.z+(f()-.5)*1.5+.35).normalize(),u.set(0,1,0).cross(_),u.lengthSq()<.01&&u.set(1,0,0),u.normalize(),d.crossVectors(_,u);let $=f()*6.3,U=Math.cos($),N=Math.sin($),O=s*(.7+f()*.6),k=o.length/3,J=D-m*.6-g[0]*.4,lt=H-p+.35*(S-A)*.5,W=V-g[2]*.4;x.set(J,lt,W).normalize();let j=.5+.5*Math.min(1,(I-.55)*2)*(.62+.38*(H-A)/(S-A))+(f()-.5)*.14;for(let[it,tt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let xt=(it*U-tt*N)*O,vt=(it*N+tt*U)*O;o.push(D+u.x*xt+d.x*vt,H+u.y*xt+d.y*vt,V+u.z*xt+d.z*vt),a.push(x.x,x.y,x.z),c.push((it+1)/2,(tt+1)/2),l.push(j,j,j*.96)}h.push(k,k+1,k+2,k,k+2,k+3)}let b=new ve;b.setAttribute("position",new Jt(new Float32Array(o),3)),b.setAttribute("normal",new Jt(new Float32Array(a),3)),b.setAttribute("uv",new Jt(new Float32Array(c),2)),b.setAttribute("color",new Jt(new Float32Array(l),3)),b.setIndex(h),i.add(new Z(b,t))}function Bi(i,t,e,n,s,r){let o=new G(...e),a=new G(...n).sub(o),c=new Z(new ae(r,s,a.length(),10),t);c.position.copy(o).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new G(0,1,0),a.normalize()),i.add(c)}var wo=(i,t,e)=>K("f"+i,{color:t,roughness:e});function cr(i,t,e,n,s){let r=K("dish",{color:15001316,roughness:.5,side:jt}),o=new Z(new Me(s*1.5,20,8,0,6.3,0,.72),r);o.rotation.set(-1.15,.5,0,"YXZ"),o.position.set(t,e-.1,n-s*.7);let a=new Et;a.position.set(t,e,n);let c=new Z(new ae(s,s*.35,.1,22,1,!1),r);c.rotation.set(1.05,.5,0,"YXZ"),a.add(c),Ct(a,B.dark(),[0,0,.02],[.12,.13,.26],.012),ft(a,B.dark(),.035,.12,.13,.26),Ct(a,B.steel(),[0,0,0],[0,-.22,-.15],.02),i.add(a)}function fl(i,t,e,n){let s=K("acu",{color:14869212,roughness:.55});C(i,s,.72,.48,.3,t,e,n+.17);let r=new Z(new ae(.18,.18,.02,22),B.dark());r.rotation.x=Math.PI/2,r.position.set(t-.1,e,n+.325),i.add(r);for(let o=0;o<4;o++){let a=new Z(new _e(.045*(o+1),.006,5,20),s);a.position.set(t-.1,e,n+.34),i.add(a)}C(i,B.dark(),.12,.36,.01,t+.25,e,n+.323)}function Ro(i,t,e,n,s){let r=K("solp",{color:1385532,roughness:.12,metalness:.4});for(let a of[0,1.05*s]){let c=C(i,r,.95*s,.05,1.5*s,t+a,e+.5*s,n);c.rotation.x=.6;let l=C(i,B.steel(),1*s,.03,1.55*s,t+a,e+.48*s,n);l.rotation.x=.6}let o=new Z(new ae(.24*s,.24*s,2*s,18),B.white());o.rotation.z=Math.PI/2,o.position.set(t+.5*s,e+1.12*s,n-.75*s),i.add(o);for(let a of[-.3,1.3])Ct(i,B.steel(),[t+a*s,e,n-.75*s],[t+a*s,e+1*s,n-.75*s],.025)}var rn={tree:i=>{let t=new Et,e=Re(i+11),n=hn();if(i%4===3)return Bi(t,n,[0,0,0],[.03,3.1,0],.13,.03),ar(t,Is(8362565),[[0,1.35,0,.5,.75,.5],[0,2.2,0,.46,.8,.46],[.02,2.95,0,.27,.55,.27]],620,.17,i+3),t;let s=(e()-.5)*.25;Bi(t,n,[0,0,0],[s,1.15,0],.17,.12);for(let o=0;o<4;o++)Bi(t,n,[o*.11-.17,0,.05],[0,.35,0],.05,.08);let r=[[s,2.25,0,.85,.72,.8]];for(let o=0;o<6;o++){let a=o/6*6.283+e()*.6,c=.62+e()*.2,l=1.75+e()*.85,h=[s+Math.cos(a)*c,l,Math.sin(a)*c*.85];Bi(t,n,[s,1.05+e()*.15,0],h,.075,.025),r.push([...h,.46+e()*.18,.38+e()*.14,.45])}return ar(t,Is([8366160,9612620,7182930][i%4]),r,1050,.2,i+2),t},pine:i=>{let t=new Et,e=i>=4,n=Re(i+40),s=hn(),r=Is(e?8824218:[6064732,6590554,5210216,7049304][i%4],"n");Bi(t,s,[0,0,0],[0,3.55,0],.13,.02);let o=[],a=[],c=[],l=[],h=[],f=15;for(let d=0;d<f;d++){let x=d/(f-1),_=.62+x*2.85,m=1.08*Math.pow(1-x,.85)+.1,p=Math.max(5,Math.round(15-x*8));for(let A=0;A<p;A++){let S=A/p*6.283+d*.7+n()*.35,M=m*(.82+n()*.3),E=.17+M*.17,b=-.1-M*.3,w=Math.cos(S),T=Math.sin(S);for(let y of[0,1]){let g=o.length/3;for(let[v,R]of[[0,-1],[1,-1],[1,1],[0,1]]){let I=v*M,D=_+v*b+v*v*M*.1+(y?R*E*.75:-Math.abs(R)*E*.25),H=y?0:R*E;o.push(I*w-H*T,D,I*T+H*w),bo.set(w*(.35+v*.5)-(y?0:R*T*.25),.62+v*.12,T*(.35+v*.5)+(y?0:R*w*.25)).normalize(),a.push(bo.x,bo.y,bo.z),c.push(.02+v*.96,.005+A%5*.2+(R+1)/2*.185);let V=.42+v*.62+n()*.06;l.push(V,V,V)}h.push(g,g+1,g+2,g,g+2,g+3)}if(e){let y=ft(t,B.white(),.1+M*.12,w*M*.66,_+b*.6+.05,T*M*.66,.35);y.scale.x=1.5}}}let u=new ve;return u.setAttribute("position",new Jt(new Float32Array(o),3)),u.setAttribute("normal",new Jt(new Float32Array(a),3)),u.setAttribute("uv",new Jt(new Float32Array(c),2)),u.setAttribute("color",new Jt(new Float32Array(l),3)),u.setIndex(h),t.add(new Z(u,r)),t},palm:i=>{let t=new Et,e=di(5016636),n=(i%3-1)*.25,s=[0,0,0];for(let r=0;r<6;r++){let o=[n*Math.pow((r+1)/6,2)*1.6,(r+1)*.55,0];Ct(t,hn(),s,o,.12-r*.008),s=o}for(let r=0;r<11;r++){let o=r/11*6.283+i,a=[],c=.17;for(let u=0;u<=7;u++){let d=u/7,x=d*1.5,_=Math.sin(d*1.9)*.45-d*d*.85,m=c*Math.sin(Math.PI*(.12+d*.86));a.push([x,_,m])}let l=[];for(let u=0;u<7;u++){let d=a[u],x=a[u+1];for(let _ of[-1,1])l.push(d[0],d[1],0,x[0],x[1],0,x[0],x[1]-x[2]*.6,_*x[2],d[0],d[1],0,x[0],x[1]-x[2]*.6,_*x[2],d[0],d[1]-d[2]*.6,_*d[2])}let h=new ve;h.setAttribute("position",new Jt(new Float32Array(l),3)),h.computeVertexNormals();let f=new Z(h,rn._pm||(rn._pm=new qt({color:5214013,roughness:.7,side:jt})));f.position.set(...s),f.rotation.y=o,t.add(f)}return t},house:(i,t)=>{let e=new Et,n=5,s=5,r=2.9,o=Re(i*7+3),a=new qt({color:new Xt(t.w),roughness:.94,map:mt(dt.wallC,1,1,!0),normalMap:mt(dt.plas,3,2),normalScale:new ct(1.1,1.1),side:jt}),c=new qt({color:new Xt(t.r),roughness:.78,map:mt(dt.tileC,3,2,!0),normalMap:mt(dt.tile,3,2),normalScale:new ct(1.8,1.8)}),l=K("plinth",{color:10129278,roughness:.95,normalMap:mt(dt.bark,3,1),normalScale:new ct(1.6,1.6)}),h=B.white(),f=K("eave",{color:6965808,roughness:.8}),u=K("shut"+i%4,{color:[3107690,8011562,4155973,3496576][i%4],roughness:.7,normalMap:mt(dt.grille,1,2),normalScale:new ct(1.4,1.4)});C(e,a,n,r,s,0,r/2,-s/2),C(e,l,n+.12,.48,s+.12,0,.24,-s/2);for(let E of[-1,1])C(e,l,.2,r,.2,E*(n/2-.05),r/2,-.05);if(t.k==="tile"||t.k==="steep"){let E=t.k==="steep"?3.2:1.5,b=.5,w=Math.hypot(s/2+b,E*(1+b/(s/2))),T=Math.atan2(E,s/2);for(let D of[-1,1]){let H=new Z(new Ne(n+.9,.13,w),c);H.position.set(0,r+E-Math.sin(T)*w/2+.06,-s/2+D*Math.cos(T)*w/2),H.rotation.x=D*T,e.add(H)}let y=[];for(let D of[-1,1])y.push(D*n/2,r,0,D*n/2,r,-s,D*n/2,r+E*.98,-s/2);let g=new ve;g.setAttribute("position",new Jt(new Float32Array(y),3)),g.setAttribute("uv",new Jt(new Float32Array([0,0,1,0,.5,.5,0,0,1,0,.5,.5]),2)),g.computeVertexNormals(),e.add(new Z(g,a));let v=new Z(new ae(.12,.12,n+.95,12),c);v.rotation.z=Math.PI/2,v.position.set(0,r+E+.1,-s/2),e.add(v),C(e,f,n+.95,.12,.08,0,r-E*.18,.5);let R=new Z(new ae(.06,.06,n+.9,10),B.steel());R.rotation.z=Math.PI/2,R.position.set(0,r-E*.13,.58),e.add(R),Ct(e,B.steel(),[n/2+.06,r-.3,.12],[n/2+.06,.1,.12],.04);let I=K("brick",{color:10116936,roughness:.9,normalMap:mt(dt.tile,2,2)});C(e,I,.5,1.25,.5,1.35,r+E*.85,-s*.62),C(e,l,.64,.1,.64,1.35,r+E*.85+.65,-s*.62);for(let D of[-.12,.12])wt(e,I,.07,.08,.22,1.35+D,r+E*.85+.78,-s*.62);t.k==="steep"&&C(e,K("wood2",{color:6242857,roughness:.85,normalMap:mt(dt.corr,6,1)}),n+.03,r-1.5,.04,0,r-.72,.02)}else if(t.k==="dome"){C(e,a,n+.1,.4,s+.1,0,r+.15,-s/2);for(let E of[-1.2,1.2]){let b=new Z(new Me(1.05,28,16,0,6.3,0,1.6),a);b.position.set(E,r+.3,-s/2),b.scale.y=.85,e.add(b)}}else{C(e,a,n+.25,.14,s+.35,0,r+.05,-s/2+.05);for(let[E,b,w,T]of[[n+.2,.14,0,.1],[.14,s+.2,-n/2,-s/2],[.14,s+.2,n/2,-s/2]])C(e,a,E,.46,b,w,r+.33,T),C(e,c,E+.08,.08,b+.08,w,r+.6,T);Ro(e,-.9,r+.15,-2.2,1);for(let E=0;E<3;E++)Ct(e,B.dark(),[1.2+E*.35,r,-3.6],[1.2+E*.35,r+.9+o()*.3,-3.6],.018)}let d=Re(i*31+9),x=K("winL",{color:16767370,emissive:16762206,emissiveIntensity:1.6}),_=K("winD",{color:2505288,roughness:.08,metalness:.3,envMapIntensity:1.4}),m=()=>t.lit&&d()<.55?x:_,p=K("curt"+(t.lit?1:0),t.lit?{color:16773324,emissive:15251560,emissiveIntensity:.9}:{color:13223094,roughness:.9}),A=(E,b,w,T)=>{C(e,h,b+.18,w+.18,.1,E,T,.02);let y=m();if(C(e,y,b,w,.08,E,T,.045),!(t.lit&&y===_))for(let g of[-1,1])C(e,p,b*.2,w*.94,.01,E+g*b*.38,T,.09);C(e,h,.05,w,.05,E,T,.085),C(e,h,b,.045,.05,E,T+w*.18,.085),C(e,l,b+.34,.09,.26,E,T-w/2-.12,.1)};for(let E of[-1.55,1.55]){if(A(E,.98,1.1,1.7),i%2===0||t.k==="steep")for(let b of[-1,1])C(e,u,.4,1.24,.06,E+b*.79,1.7,.05);if((i+(E>0?1:0))%3!==1){C(e,K("pot",{color:11031598,roughness:.8}),.95,.15,.2,E,1.11,.2);let b=Re(i*5+E*3),w=[],T=[];for(let g=0;g<46;g++)(g%3?w:T).push([E-.44+b()*.88,1.2+b()*.15,.14+b()*.17,0,(g%3?.05:.032)*(.8+b()*.5)]);let y=new Me(1,8,6);Ps(e,y,K("grn",{color:6064702,roughness:.9}),w),Ps(e,y,Lt("flw"+i%3,[14169674,15239848,15909424][i%3],.7),T)}}for(let E of[-1.4,-3.6])for(let b of[-1,1])C(e,h,.1,1.26,1.16,b*n/2,1.7,E),C(e,m(),.13,1.08,.98,b*n/2,1.7,E),C(e,h,.15,1.1,.045,b*n/2,1.7,E),C(e,l,.3,.08,1.3,b*n/2,1.04,E);let S=K("door"+i%3,{color:[7028517,3104099,8007458][i%3],roughness:.5,normalMap:mt(dt.corr,.4,1)});C(e,h,1.16,2.2,.12,0,1.12,.02),C(e,S,.95,2.02,.08,0,1.06,.07);for(let E of[.62,1.5])C(e,S,.62,.68,.05,0,E,.115);C(e,m(),.5,.24,.05,0,1.92,.115),ft(e,K("gold2",{color:14725194,metalness:1,roughness:.2}),.045,.36,1.06,.15);for(let E=0;E<2;E++)C(e,l,1.7-E*.3,.13,.8-E*.34,0,.065+E*.13,.4-E*.16);for(let E of[-.85,.85])Ct(e,f,[E,.1,.95],[E,2.35,.95],.055);let M=C(e,c,2.15,.1,1.25,0,2.52,.52);return M.rotation.x=.24,C(e,f,2.1,.1,.08,0,2.35,1),cr(e,n/2-.35,t.k==="flat"?r+.8:2.62,.18,.3),i%2&&fl(e,.95,2.42,.02),e.userData.W=n,e},apt:(i,t)=>{let e=new Et,n=4+i%5,s=7,r=6,o=2.8,a=n*o,c=Re(i*13+5),l=[["#e0d3bb","#b98a62"],["#d3ab92","#f0e6d6"],["#c3cdd3","#6d8492"],["#ece4cc","#a9583f"],["#c98f74","#efe2cb"],["#d8dccb","#6f8a64"]][i%6],h=(y,g,v)=>new qt({color:new Xt(y),roughness:.93,map:mt(dt.wallC,g>1?1:.4,1,!0),normalMap:mt(dt.plas,g*1.5,v*2),normalScale:new ct(.75,.75)}),f=h(l[0],2,n/2),u=h(l[1],1,n/2),d=K("roofc",{color:9144193,roughness:.92});C(e,f,s,a,r,0,a/2,-r/2),C(e,u,1.75,a-o,.22,0,o+(a-o)/2,.08);for(let y of[-1,1])C(e,u,.3,a-o,.12,y*(s/2-.13),o+(a-o)/2,.04);for(let y=1;y<=n;y++)C(e,d,s+.08,.13,r+.08,0,y*o-.03,-r/2);for(let[y,g,v,R]of[[s+.2,.16,0,0],[.16,r,-s/2,-r/2],[.16,r,s/2,-r/2]])C(e,f,y,.7,g,v,a+.35,R),C(e,d,y+.1,.08,g+.1,v,a+.72,R);C(e,u,2,2.1,2,1.7,a+1.05,-3.8),C(e,d,2.2,.12,2.2,1.7,a+2.15,-3.8),Ro(e,-2.7,a+.35,-1.6,.95),i%2&&Ro(e,-.4,a+.35,-1.6,.95),cr(e,2.9,a+1.1,-.1,.42),Ct(e,B.dark(),[.8,a,-3],[.8,a+2.6,-3],.03);for(let y=0;y<4;y++)Ct(e,B.dark(),[.35+y*.05,a+2.5-y*.2,-3],[1.25-y*.05,a+2.5-y*.2,-3],.014);let x=K("winL",{color:16767370,emissive:16762206,emissiveIntensity:1.6}),_=K("winD",{color:2505288,roughness:.08,metalness:.3,envMapIntensity:1.4}),m=K("slab",{color:15262938,roughness:.85}),p=B.white(),A=[K("cua",{color:14209214,roughness:.95}),K("cub",{color:12101002,roughness:.95}),K("cuc",{color:9413544,roughness:.95})],S=K("cul",{color:16773324,emissive:14196816,emissiveIntensity:.8}),M=i%3===1,E=[],b=(y,g,v,R,I)=>{C(e,p,v+.14,R+.14,.12,y,g,.02),C(e,I?x:_,v,R,.1,y,g,.045);let D=c();if(D<.75)for(let H of[-1,1])C(e,I?S:A[Math.floor(D*4)],v*(.16+c()*.12),R*.95,.01,y+H*v*.37,g,.1);C(e,p,.05,R,.04,y,g,.1)};for(let y=1;y<n;y++){let g=y*o+1.42;for(let v=0;v<3;v++){let R=-2.35+v*2.35,I=t.lit&&c()<.5;if(v===1){b(R,g+.05,.95,1.15,I),C(e,m,1.2,.07,.34,R,g-.6,.22);continue}b(R-.35,g-.02,.85,1.95*.85,I),b(R+.52,g+.12,.72,1.3,I),C(e,m,2.05,.14,1.1,R,g-1.36,.55);let D=B.dark();if(M){C(e,u,2.05,.82,.08,R,g-.9,1.06);for(let V of[-1,1])C(e,u,.08,.82,1.05,R+V*.99,g-.9,.55);C(e,m,2.1,.07,.14,R,g-.47,1.06)}else{C(e,D,2.05,.05,.05,R,g-.42,1.06),C(e,D,2.05,.03,.03,R,g-1.2,1.06);for(let V=0;V<14;V++)E.push([R-.98+V*.151,g-.82,1.06]);for(let V of[-1,1])for(let $ of[0,1])C(e,D,.03,$?.03:.05,1,R+V*1,g-($?1.2:.42),.55)}let H=c();if(H<.28){Ct(e,B.steel(),[R-.9,g-.3,1.2],[R+.9,g-.3,1.2],.01);for(let V=0;V<5;V++)C(e,wo("cam"+(V+i)%5,[15328991,11876396,4157338,14725690,9071258][(V+i)%5],.95),.27,.42+c()*.3,.012,R-.68+V*.33,g-.55-c()*.05,1.2)}else if(H<.5)fl(e,R+.45,g-1,M?1.08:.05);else if(H<.68)cr(e,R-.75,g-.15,1.12,.32);else if(H<.86)for(let V=0;V<3;V++)wt(e,wo("pot2",11031598,.85),.1,.08,.18,R-.6+V*.5,g-1.18,.88,12),ft(e,wo("grn2",6262594,.9),.15,R-.6+V*.5,g-.98,.88);if(c()<.22){let V=C(e,K("tente"+i%3,{color:[13072174,4160106,10107444][i%3],roughness:.9,normalMap:mt(dt.corr,2,1)}),2,.05,1.15,R,g+1,.6);V.rotation.x=.35}}for(let v of[-1,1])for(let R of[-1.5,-4.2])C(e,p,.1,1.36,1.26,v*s/2,g,R),C(e,t.lit&&c()<.45?x:_,.13,1.2,1.1,v*s/2,g,R),C(e,p,.15,1.2,.05,v*s/2,g,R)}E.length&&Ps(e,new Ne(.022,.8,.022),B.dark(),E);let w=[["BAKKAL","BERBER"],["FIRIN","ECZANE"],["TERZ\u0130","KASAP"],["MANAV","KIRTAS\u0130YE"],["\xC7AY OCA\u011EI","T\xDCP\xC7\xDC"]][i%5],T=["#b5342c","#1f6e8c","#2f7d4f","#d08a1e","#5a3a6a"];C(e,K("gran",{color:5986130,roughness:.5}),s+.04,.35,.1,0,.17,.03);for(let y of[-1,1]){let g=y*2.25;C(e,B.dark(),2.3,1.95,.1,g,1.15,.02),C(e,t.lit?x:_,1.42,1.72,.08,g-.4,1.14,.055),C(e,t.lit?x:_,.66,1.78,.08,g+.75,1.1,.055);for(let U=0;U<6;U++)C(e,wo("mal"+(U+i)%5,[14195258,11876396,6262594,15328991,4157338][(U+i)%5],.8),.18,.2+U*7%3*.08,.02,g-.98+U*.23,.5,.1);C(e,B.steel(),.03,.4,.05,g+.5,1.1,.12);let v=T[(i+(y>0?2:0))%5],R=te(256,56),I=R.getContext("2d");I.fillStyle=v,I.fillRect(0,0,256,56),I.strokeStyle="rgba(255,255,255,.8)",I.lineWidth=3,I.strokeRect(5,5,246,46),I.fillStyle="#fff8e6",I.font="700 38px AK,Arial,sans-serif",I.textAlign="center",I.textBaseline="middle",I.fillText(w[y>0?1:0],128,31,232);let D=new ge(R);D.colorSpace=re;let H=new qt({map:D,roughness:.6,emissive:t.lit?16777215:0,emissiveMap:t.lit?D:null,emissiveIntensity:.7}),V=new Z(new Fe(2.3,.5),H);V.position.set(g,2.42,.17),e.add(V),C(e,B.dark(),2.36,.56,.12,g,2.42,.1);let $=C(e,K("aw"+i%3+y,{color:new Xt(v),roughness:.85,normalMap:mt(dt.corr,3,1),normalScale:new ct(1.5,1.5)}),2.3,.05,1.1,g,2,.6);$.rotation.x=.35}return C(e,B.dark(),1.15,2.2,.1,0,1.1,.03),C(e,t.lit?x:_,.95,1.95,.08,0,1.05,.07),C(e,B.steel(),.04,1.95,.05,0,1.05,.12),C(e,m,1.5,.1,.9,0,2.4,.45),C(e,d,1.4,.14,.6,0,.07,.3),e.userData.W=s,e},rock:i=>{let t=new Et,e=new qt({color:[9402984,10119762,8354418][i%3],roughness:.95,normalMap:mt(dt.bark,2,2),normalScale:new ct(2,2),flatShading:!0});return Ve(t,e,.7,0,.3,0,i+3,.75),Ve(t,e,.42,.7,.16,.2,i+8,.7),t},obs:(i,t)=>{let e=new Et,n=t.k,s=K("ocone",{color:15750671,roughness:.55,emissive:3805696,emissiveIntensity:.5}),r=K("orefl",{color:16053488,roughness:.3,emissive:7829360,emissiveIntensity:.25}),o=K("ored",{color:13637656,roughness:.35,emissive:4195332,emissiveIntensity:.4}),a=K("conc",{color:12170667,roughness:.95,map:mt(dt.plasC,1,1,!0),normalMap:mt(dt.plas,3,2),normalScale:new ct(1.4,1.4)}),c=K("oyel",{color:16761856,roughness:.4});if(n==="cone"){C(e,B.black(),.42,.05,.42,0,.025,0);let h=(f,u,d)=>{let x=_=>.16-_*.17;wt(e,d,x(u),x(f),u-f,0,(f+u)/2,0,24)};h(.05,.28,s),h(.28,.42,r),h(.42,.53,s),h(.53,.63,r),h(.63,.76,s)}if(n==="drum"&&([s,r,s,r,s].forEach((h,f)=>wt(e,h,.27-f%2*.008,.27-f%2*.008,.19,0,.12+f*.19,0,28)),wt(e,B.black(),.33,.33,.05,0,.025,0,28),ft(e,B.amber(),.085,0,1.08,0)),n==="barr"){for(let h of[-.72,.72])Ct(e,B.dark(),[h,1.15,0],[h,.03,.34],.022),Ct(e,B.dark(),[h,1.15,0],[h,.03,-.34],.022);for(let h of[1,.62]){let f=te(512,64),u=f.getContext("2d");u.fillStyle="#f3f3ee",u.fillRect(0,0,512,64),u.fillStyle="#cf1717";for(let _=-1;_<9;_++)u.beginPath(),u.moveTo(_*64,64),u.lineTo(_*64+32,64),u.lineTo(_*64+64,0),u.lineTo(_*64+32,0),u.fill();let d=new ge(f);d.colorSpace=re;let x=new Z(new Ne(1.9,.25,.04),[B.white(),B.white(),B.white(),B.white(),new qt({map:d,roughness:.35}),B.white()]);x.position.set(0,h,.02),e.add(x)}for(let h of[-.8,.8])wt(e,B.black(),.03,.03,.08,h,1.17,0),ft(e,B.amber(),.085,h,1.27,0);for(let h of[-.72,.72])C(e,K("sandb",{color:12032611,roughness:.95,normalMap:mt(dt.plas,1,1)}),.36,.14,.26,h,.08,.32)}if(n==="jers"){let h=new xe;h.moveTo(-.3,0),h.lineTo(.3,0),h.lineTo(.3,.08),h.lineTo(.15,.32),h.lineTo(.085,.86),h.lineTo(-.085,.86),h.lineTo(-.15,.32),h.lineTo(-.3,.08),h.lineTo(-.3,0);let f=new Ge(h,{depth:2.9,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2});f.translate(0,0,-2.9);let u=new Z(f,a);e.add(u);for(let d=0;d<4;d++)C(e,d%2?r:o,.012,.16,.5,-.12,.62,-.5-d*.62).rotation.z=.12;C(e,o,.15,.12,.02,0,.7,.015)}if(n==="rsign"){Ct(e,B.steel(),[0,0,0],[0,2.1,0],.03);let h=(f,u,d)=>{let x=new xe;for(let m=0;m<3;m++){let p=Math.PI/2+m*2*Math.PI/3;m?x.lineTo(Math.cos(p)*f,Math.sin(p)*f):x.moveTo(Math.cos(p)*f,Math.sin(p)*f)}let _=new Z(new Ge(x,{depth:.02,bevelEnabled:!0,bevelSize:.05,bevelThickness:.005}),u);_.position.set(0,1.85,d),e.add(_)};if(i===0){h(.52,o,.03),h(.37,c,.05);let f=B.black();ft(e,f,.05,-.03,2.03,.1),Ct(e,f,[-.03,1.97,.1],[.02,1.83,.1],.035),Ct(e,f,[.02,1.83,.1],[-.07,1.68,.1],.022),Ct(e,f,[.02,1.83,.1],[.08,1.68,.1],.022),Ct(e,f,[-.02,1.95,.1],[.16,1.74,.1],.013),ft(e,f,.07,.19,1.69,.08,.6)}else{let f=wt(e,o,.42,.42,.03,0,1.85,.04,40);f.rotation.x=Math.PI/2;let u=te(128),d=u.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,128,128),d.fillStyle="#111",d.font="700 84px AK,Arial,sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText("50",64,70);let x=new ge(u);x.colorSpace=re;let _=new Z(new Dn(.33,36),new qt({map:x,roughness:.4}));_.position.set(0,1.85,.062),e.add(_)}}function l(h){return h}return e},animal:(i,t)=>{let e=[{h:1.38,leg:.68,L:1.62,r:[.2,.34,.37,.4,.38,.33,.22],w:.72,nk:[.5,.12,.2,.13],hd:.5,hr:.125,c:"#f0ece2",p:"#2a2320",mz:13605771,lr:.07,hn:1,tl:.62,ta:1},{h:.82,leg:.36,L:.98,r:[.16,.27,.29,.29,.28,.25,.17],w:.86,nk:[.22,.17,.14,.09],hd:.27,hr:.075,c:"#e6dfcd",p:"#2b2523",mz:2827555,lr:.04,wl:1,tl:.12,ta:1},{h:.62,leg:.34,L:.72,r:[.08,.125,.115,.13,.15,.14,.09],w:.74,nk:[.16,.18,.085,.07],hd:.24,hr:.066,c:"#b5854c",p:"#3b2a1c",mz:2365972,lr:.034,tl:.34,ta:-1},{h:1.2,leg:.74,L:1.12,r:[.12,.2,.19,.2,.21,.19,.12],w:.7,nk:[.28,.44,.12,.075],hd:.33,hr:.075,c:"#9a6638",p:"#5a3a20",mz:2759957,lr:.04,an:1,tl:.12,ta:1},{h:.78,leg:.42,L:.86,r:[.11,.19,.2,.2,.19,.17,.1],w:.74,nk:[.2,.26,.1,.07],hd:.26,hr:.064,c:"#d8cdb9",p:"#594a3c",mz:7165770,lr:.035,hn:2,bd:1,tl:.12,ta:-1}][i%5],n=new Et,s=(w,T)=>K(T,{color:new Xt(w),roughness:.92,normalMap:mt(dt.plas,5,5),normalScale:new ct(.9,.9)}),r=s(e.p,"ad"+i),o=t.w||0,a=e.h-e.r[3]*.98,c=fe["ab"+i];if(!c){let w=te(512,256),T=w.getContext("2d"),y=Re(i*31+7);if(T.fillStyle=e.c,T.fillRect(0,0,512,256),i===0){T.fillStyle=e.p;for(let v=0;v<9;v++){let R=y()*512,I=y()*256;T.beginPath();for(let D=0;D<=14;D++){let H=D/14*6.283,V=(26+y()*30)*(1+.25*Math.sin(H*3+v));T.lineTo(R+Math.cos(H)*V*1.25,I+Math.sin(H)*V)}T.fill()}}else{let v=T.createLinearGradient(0,0,0,256);v.addColorStop(0,"rgba(255,250,235,.45)"),v.addColorStop(.25,"rgba(255,250,235,0)"),v.addColorStop(.5,"rgba(40,22,10,.32)"),v.addColorStop(.75,"rgba(255,250,235,0)"),v.addColorStop(1,"rgba(255,250,235,.45)"),T.fillStyle=v,T.fillRect(0,0,512,256)}for(let v=0;v<2600;v++){T.strokeStyle=y()<.5?"rgba(30,18,10,.10)":"rgba(255,248,232,.12)";let R=y()*512,I=y()*256;T.beginPath(),T.moveTo(R,I),T.lineTo(R-5-y()*7,I+y()*3),T.stroke()}let g=new ge(w);g.colorSpace=re,g.wrapS=g.wrapT=ps,c=fe["ab"+i]=new qt({map:g,roughness:.94,side:jt,normalMap:e.wl?mt(dt.leaf,3,3):mt(dt.plas,6,6),normalScale:new ct(e.wl?2.4:.7,e.wl?2.4:.7)})}let l=(w,T)=>{let y=T*(w.length-1),g=Math.min(w.length-2,Math.floor(y)),v=y-g,R=v*v*(3-2*v);return w[g]+(w[g+1]-w[g])*R},h=(w,T)=>e.wl?1+.07*Math.sin(w*9+T*23)*Math.sin(T*31+w*4):1;{let w=Rs(30,34,(g,v)=>{let R=.5-.5*Math.cos(v*Math.PI),I=g*6.283-Math.PI/2,D=l(e.r,R)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*R-1),9)),.5)*h(I,R),H=Math.sin(R*3.1)*-.02+(R<.12?-.03:0);return[Math.cos(I)*D*e.w,a+H+Math.sin(I)*D,(.5-R)*e.L]},c),T=new Et;w.rotation.y=-Math.PI/2,T.add(w),T.scale.x=-1;let y=new Et;y.add(T),y.rotation.y=0,n.add(y),w.geometry.computeBoundingBox()}let f=(w,T,y,g,v)=>{let R=new G(...T),I=new G(...y),D=I.clone().sub(R),H=new Z(new ae(v,g,D.length(),16),w);H.position.copy(R).addScaledVector(D,.5),H.quaternion.setFromUnitVectors(new G(0,1,0),D.normalize()),n.add(H),ft(n,w,g,...T),ft(n,w,v,...y)},u=e.L*.5;[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([w,T],y)=>{let g=t.w?Math.sin(o+(y===0||y===3?0:3.14)):0,v=w*u*.74,R=T*e.r[3]*e.w*.52,I=a-e.r[3]*.35,D=e.leg*.5,H=w<0?-.05*e.h:.01,V=s(i===1?e.p:e.c,(i===1?"ad":"al")+i),$=v+g*e.leg*.26+H*.4,U=v+g*e.leg*.42+H;ft(n,c,e.lr*2.5,v,I+.02,R).scale.set(w<0?1.25:1,1.5,.62),f(V,[v,I,R],[$,D,R],e.lr*1.55,e.lr*.86),f(V,[$,D,R],[U,.09*e.h,R],e.lr*.8,e.lr*.66),f(r,[U,.07*e.h,R],[U+e.lr*.4,e.lr*.55,R],e.lr*.78,e.lr*.95)});let d=[u*.78,a+e.r[5]*.35,0],x=[u*.8+e.nk[0],a+e.r[5]*.4+e.nk[1],0];{let w=Rs(20,12,(T,y)=>{let g=T*6.283,v=e.nk[2]*1.35+(e.nk[3]*1.05-e.nk[2]*1.35)*Math.pow(y,.7),R=d[0]+(x[0]-d[0])*y,I=d[1]+(x[1]-d[1])*(y*y*.35+y*.65),D=x[0]-d[0],H=x[1]-d[1],V=Math.hypot(D,H);return[R-H/V*Math.sin(g)*v,I+D/V*Math.sin(g)*v,Math.cos(g)*v*.72]},c);n.add(w)}let _=i===1?r:i===0?s(e.c,"al0"):c,m=i===0?-.62:i===2?-.18:-.42,p=new Et;p.position.set(...x),p.rotation.z=m,n.add(p);{let w=i===0?[.7,1.05,1,.84,.76,.8,.66]:i===2?[.7,1.1,1,.66,.52,.46,.3]:[.7,1.05,.98,.78,.62,.54,.38],T=Rs(20,22,(v,R)=>{let I=.5-.5*Math.cos(R*Math.PI),D=v*6.283,H=e.hr*l(w,I)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*I-1),7)),.5);return[-e.hd*.22+I*e.hd,Math.sin(D)*H*1.12,Math.cos(D)*H*.82]},_);p.add(T);let y=K("mz"+i,{color:e.mz,roughness:.55});ft(p,y,e.hr*(i===0?.72:.36),e.hd*.71,i===0?-.01:e.hr*.14,0).scale.set(.55,.85,1);for(let v of[-1,1]){ft(p,B.black(),e.hr*.13,e.hd*.8,e.hr*.12,v*e.hr*.3);let R=ft(p,K("eye",{color:1182728,roughness:.08}),e.hr*.2,e.hd*.2,e.hr*.42,v*e.hr*.72),I=ft(p,_,e.hr*.62,-e.hd*.13,e.hr*.72,v*e.hr*(i===2?.75:1.35));I.scale.set(.4,i===2?1.2:.55,i===2?.5:1.25),i===2&&(I.position.y+=e.hr*.3)}}let A=(w,T,y,g)=>{for(let v=0;v<w.length-1;v++){let R=T+(y-T)*v/(w.length-1),I=T+(y-T)*(v+1)/(w.length-1),D=new G(...w[v]),H=new G(...w[v+1]),V=H.clone().sub(D),$=new Z(new ae(I,R,V.length()*1.04,10),g);$.position.copy(D).addScaledVector(V,.5),$.quaternion.setFromUnitVectors(new G(0,1,0),V.normalize()),n.add($)}},S=K("hornc",{color:13615522,roughness:.45}),[M,E]=[x[0],x[1]+e.hr*.8];for(let w of[-1,1])e.hn===1&&A([[M-.03,E,w*.07],[M,E+.06,w*.17],[M+.05,E+.15,w*.2]],.026,.007,S),e.hn===2&&A([[M-.02,E,w*.03],[M-.06,E+.12,w*.05],[M-.16,E+.2,w*.08],[M-.25,E+.2,w*.1]],.02,.006,S),e.an&&(A([[M-.02,E,w*.04],[M-.1,E+.18,w*.13],[M-.1,E+.36,w*.22],[M+.02,E+.52,w*.24]],.02,.007,S),A([[M-.06,E+.1,w*.09],[M+.08,E+.2,w*.1]],.013,.005,S),A([[M-.1,E+.33,w*.2],[M-.24,E+.46,w*.24]],.012,.005,S));e.bd&&A([[x[0]+e.hd*.45,x[1]-e.hd*.28,0],[x[0]+e.hd*.4,x[1]-e.hd*.62,0]],.03,.006,_);{let w=-u*.93,T=a+e.r[1]*.55;if(e.ta>0){if(A([[w,T,0],[w-.07,T-e.tl*.4,0],[w-.06,T-e.tl,0]],e.lr*.42,e.lr*.28,i===1?c:s(e.c,"al"+i)),i===0){let y=ft(n,r,.05,w-.06,T-e.tl-.06,0);y.scale.y=2}}else A([[w,T,0],[w-e.tl*.45,T+e.tl*.3,0],[w-e.tl*.6,T+e.tl*.75,0]],e.lr*.8,e.lr*.35,c)}i===0&&ft(n,K("udd",{color:14263702,roughness:.7}),.13,-u*.42,a-e.r[2]*.92,0).scale.set(1.2,.8,.9);let b=new Et;if(t.f){let w=new Et;w.add(n),n.position.y=-a,w.rotation.x=t.d<0?1.45:-1.45,w.position.y=e.r[3]*e.w*.95;let T=new Et;return T.add(w),T.rotation.y=t.d<0?Math.PI+.3:.3,b.add(T),b}return n.rotation.y=t.d<0?Math.PI-.35:.35,b.add(n),b},wc:()=>{let i=new Et,t=K("wcw",{color:9067062,roughness:.9,normalMap:mt(dt.bark,3,1)}),e=K("wcd",{color:7029286,roughness:.9,normalMap:mt(dt.bark,1,3)});for(let h=0;h<7;h++)C(i,h%2?t:e,.21,2.2,.06,-.63+h*.21,1.15,0);for(let h of[-1,1])C(i,e,.07,2.2,1.3,h*.74,1.15,-.65);let n=C(i,K("wcr",{color:8138530,roughness:.7,normalMap:mt(dt.corr,3,1)}),1.8,.08,1.7,0,2.42,-.55);n.rotation.x=.16,C(i,K("wcf",{color:10185282,roughness:.85,normalMap:mt(dt.bark,1,3)}),.82,1.85,.05,0,1,.045);let s=new Z(new _e(.09,.012,8,24),B.steel());s.position.set(0,1.62,.075),i.add(s),ft(i,B.steel(),.035,.32,1,.09);let r=te(128,64),o=r.getContext("2d");o.fillStyle="#f3e4c3",o.fillRect(0,0,128,64),o.fillStyle="#1f4e9c",o.font="700 46px AK,Arial,sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("WC",64,34);let a=new ge(r);a.colorSpace=re;let c=new Z(new Fe(.44,.22),new qt({map:a,roughness:.6}));c.position.set(0,2.08,.04),i.add(c),i.rotation.y=-.3;let l=new Et;return l.add(i),l},part:(i,t)=>{let e=new Et,n=t.k,s=K("chr",{color:15133164,roughness:.12,metalness:1}),r=qe(t.c||"#9aa27e",{side:jt}),o=new Et,a=.1;if(n==="bumper"){a=.075;let c=(l,h,f)=>{Ct(o,s,l,h,f),ft(o,s,f,...l),ft(o,s,f,...h)};for(let l of[-.028,.028])c([-.74,l,0],[-.1,l-.02,.03],.034),c([-.1,l-.02,.03],[.74,l+.03,0],.034),c([.74,l+.03,0],[.86,l+.03,-.12],.034),c([-.74,l,0],[-.88,l,-.05],.034);for(let l of[-.36,.36])c([l,-.08,.04],[l,.09,.04],.03);for(let l of[-.5,.5])C(o,B.dark(),.05,.05,.16,l,0,-.1);for(let l=0;l<5;l++)C(o,B.black(),.05,.004,.002,-.3+l*.13,.03,.064).rotation.z=.5}if(n==="lampL"||n==="lampR"){a=.12;let c=new Et;c.rotation.x=-.9,c.position.y=.05,o.add(c),C(c,s,.33,.27,.05,0,0,0),C(c,B.black(),.31,.25,.07,0,0,.005);let l=K("am2",{color:14707208,emissive:16738816,emissiveIntensity:.32,roughness:.14}),h=K("rd3",{color:11603218,emissive:14685200,emissiveIntensity:.4,roughness:.14});C(c,l,.28,.1,.03,0,.062,.05),C(c,h,.28,.1,.03,0,-.062,.05),C(c,s,.29,.012,.035,0,0,.05);for(let u of[-1,0,1])Ct(c,u?B.red():B.black(),[u*.04,0,-.03],[u*.1+.05,.05,-.22],.007);let f=Re(4);for(let u=0;u<14;u++){let d=C(o,u%2?l:h,.02+f()*.03,.006,.02+f()*.02,(f()-.5)*.9,-a+.012,(f()-.3)*.5);d.rotation.y=f()*3}}if(n==="mirror"){a=.09,ft(o,r,.12,0,0,0).scale.set(1.15,.75,.55);let l=new Z(new Dn(.095,28),K("mgl",{color:12571358,metalness:1,roughness:.04}));l.scale.y=.68,l.position.z=.067,o.add(l);for(let h=0;h<4;h++)C(o,B.black(),.11,.003,.002,.01,(h-1.5)*.02,.069).rotation.z=h*.8;Ct(o,s,[-.12,-.03,0],[-.25,-.08,-.03],.014)}if(n==="door"){a=.07;let c=new xe;c.moveTo(-.5,-.42),c.lineTo(.5,-.42),c.lineTo(.52,.12),c.lineTo(.3,.52),c.lineTo(-.46,.52),c.lineTo(-.5,.12),c.lineTo(-.5,-.42);let l=new vs;l.moveTo(-.42,.15),l.lineTo(.42,.15),l.lineTo(.25,.46),l.lineTo(-.4,.46),l.lineTo(-.42,.15),c.holes.push(l);let h=new Z(new Ge(c,{depth:.07,bevelEnabled:!0,bevelSize:.015,bevelThickness:.02,bevelSegments:3}),r),f=new Et;f.add(h),f.rotation.x=-1.5,o.add(f),C(f,s,.9,.018,.01,0,.02,.098),C(f,s,.14,.028,.03,.36,-.02,.11),C(f,B.black(),.86,.008,.004,0,-.3,.093)}return o.rotation.set(t.r?t.r*.785:0,.55,t.r?t.r*.3:.03),o.position.y=t.r?.45:a,e.add(o),e},wcs:(i,t)=>{let e=new Et,n=(t.o||0)/8,s=K("wcs1",{color:15328211,roughness:.85,normalMap:mt(dt.plas,3,2)}),r=K("wcs2",{map:(()=>{let x=te(256),_=x.getContext("2d");_.fillStyle="#cfd8d6",_.fillRect(0,0,256,256);let m=Re(4);for(let p=0;p<8;p++)for(let A=0;A<8;A++)_.fillStyle=m()<.14?"#2f7f86":m()<.3?"#dfe8e4":"#eef3ef",_.fillRect(p*32+1,A*32+1,30,30);return mt(x,2,1,!0)})(),roughness:.18}),o=K("wcs3",{color:9410460,metalness:.7,roughness:.35}),a=K("wcs4",{color:2056074,roughness:.4}),c=.47;C(e,s,1,2.7,1.6,-1.02,1.35,-.8),C(e,s,.9,2.7,1.6,.97,1.35,-.8),C(e,s,1.05,.55,1.6,0,2.42,-.8),C(e,r,1.02,1.1,.03,-1.02,.55,.012),C(e,r,.92,1.1,.03,.97,.55,.012),C(e,r,1.02,2.15,.03,0,1.08,-1.55);for(let x of[-1,1])C(e,r,.02,2.15,1.5,x*.51,1.08,-.8);C(e,K("wcs5",{color:11092780,roughness:.6,normalMap:mt(dt.corr,5,1)}),3.3,.12,2.1,-.02,2.78,-.65);for(let x of[-1,1])C(e,o,.05,2.15,.1,x*.5,1.08,0);C(e,o,1.05,.05,.1,0,2.15,0);let l=K("porc",{color:16514040,roughness:.1});{ft(e,l,.2,0,.36,-1.05).scale.set(.95,.75,1.25),wt(e,l,.11,.14,.3,0,.15,-1.1,20),C(e,l,.4,.34,.16,0,.72,-1.42);let _=new Z(new _e(.17,.03,10,30),l);_.rotation.x=Math.PI/2,_.scale.y=1.25,_.position.set(0,.5,-1.05),e.add(_)}let h=new Et;h.position.set(-c,0,.02),h.rotation.y=-n*1.75,e.add(h),C(h,a,.93,2.08,.045,.47,1.06,0);for(let x of[.55,1.5])C(h,K("wcs6",{color:2980524,roughness:.4}),.68,.7,.055,.47,x,0);ft(h,o,.035,.85,1.02,.06);let f=Lt(t.d?"dolu":"bos",t.d?12986908:3054154,.4);C(h,f,.1,.045,.02,.83,1.14,.03);let u=(x,_,m,p,A,S,M,E)=>{let b=te(256,Math.round(256*m/_)),w=b.getContext("2d");w.fillStyle=S,w.fillRect(0,0,256,b.height),w.strokeStyle=M,w.lineWidth=6,w.strokeRect(7,7,242,b.height-14),w.fillStyle=M,w.font="700 "+E+"px AK,Arial,sans-serif",w.textAlign="center",w.textBaseline="middle",w.fillText(x,128,b.height/2+4,226);let T=new ge(b);T.colorSpace=re;let y=new Z(new Fe(_,m),new qt({map:T,roughness:.5}));y.position.set(p,A,.03),e.add(y)};u("WC",.62,.32,0,2.43,"#1f4e9c","#ffffff",104),u("10 \u20BA",.42,.24,.98,1.6,"#f3e4c3","#3a2416",92),e.rotation.y=-.22;let d=new Et;return d.add(e),d},pump:()=>{let i=new Et,t=K("pmp1",{color:12727327,roughness:.35}),e=K("pmp2",{color:15983811,roughness:.4}),n=B.steel();C(i,Lt("pmpb",9145743,.9),1.3,.14,.8,0,.07,0),C(i,t,.78,.85,.46,0,.56,0),C(i,e,.78,.72,.46,0,1.33,0),C(i,t,.84,.16,.5,0,1.76,0),C(i,K("pmps",{color:1451036,roughness:.15,emissive:1853994,emissiveIntensity:.7}),.56,.32,.02,0,1.42,.235);let s=te(256,128),r=s.getContext("2d");r.fillStyle="#12241a",r.fillRect(0,0,256,128),r.fillStyle="#9df5a8",r.font="700 46px monospace",r.textAlign="right",r.fillText("0.00 \u20BA",240,52),r.fillText("0.00 L",240,108);let o=new ge(s);o.colorSpace=re;let a=new Z(new Fe(.52,.28),new qt({map:o,roughness:.4}));a.position.set(0,1.42,.248),i.add(a);let c=new Z(new _e(.34,.022,10,30,3.3),B.black());c.position.set(.42,.95,.1),c.rotation.z=-1.65,i.add(c),C(i,B.black(),.07,.24,.1,.43,1.32,.12),i.rotation.y=-.3;let l=new Et;return l.add(i),l},man:(i,t)=>{let e=new Et,n=!!t.f,s=K("sk"+t.sk,{color:new Xt(t.sk||"#e0ac7e").multiplyScalar(.8),roughness:.6}),r=K("st"+t.c,{color:new Xt(t.c||"#2f6fb0"),roughness:.92,normalMap:mt(dt.plas,7,7),normalScale:new ct(.8,.8),side:jt}),o=K("pn"+(t.p||0),{color:new Xt(t.p||"#2c3a52"),roughness:.95,normalMap:mt(dt.plas,9,9),normalScale:new ct(1.1,1.1)}),a=K("hr"+t.h,{color:new Xt(t.h||"#2e211a"),roughness:.6,normalMap:mt(dt.bark,5,1),normalScale:new ct(1.3,1.3),side:jt}),c=Lt("sole",15328989,.8),l=Lt("shoe"+(n?1:0),n?11879214:2762276,.55),h=(b,w,T,y,g,v)=>{let R=new G(...T),I=new G(...y),D=I.clone().sub(R),H=new Z(new ae(v,g,D.length(),18),w);H.position.copy(R).addScaledVector(D,.5),H.quaternion.setFromUnitVectors(new G(0,1,0),D.normalize()),b.add(H),ft(b,w,g,...T),ft(b,w,v,...y)},f=(b,w)=>{let T=Math.max(0,Math.min(.9999,w))*(b.length-1),y=Math.floor(T),g=T-y,v=b[y],R=b[y+1],I=y?b[y-1]:v,D=y+2<b.length?b[y+2]:R;return .5*(2*v+(R-I)*g+(2*I-5*v+4*R-D)*g*g+(3*v-I-3*R+D)*g*g*g)},u=(b,w,T,y,g,v,R,I)=>{let D=Rs(28,I||26,(H,V)=>{let $=H*6.2832;return[Math.cos($)*f(T,V),v+(R-v)*V,f(g,V)+Math.sin($)*f(y,V)]},w);return D.material.side=jt,b.add(D),D},d=t.w||0,x=t.sq||0,_=.92-x*.46,m=n?.92:1;for(let b of[-1,1]){let w=t.rn?1:0,T=t.w?Math.sin(d)*(w?.85:.5)*b+w*.18:0,y=t.w?Math.max(w*.2,-Math.cos(d)*b)*(w?1.5:.7):0,g,v;x?(g=[b*.17,.46,.33],v=[b*.13,.07,.06]):(g=[b*.095,_-.42*Math.cos(T),.42*Math.sin(T)+(t.cr||0)*.3+.012],v=[b*.1,g[1]-.42*Math.cos(T-y),g[2]+.42*Math.sin(T-y)-(t.cr||0)*.3-.012]),h(e,o,[b*.076,_-.02,-x*.12],g,.084*m,.064*m),h(e,o,g,[v[0],v[1]+.03,v[2]],.064*m,.052*m);let R=wt(e,o,.06,.062,.05,v[0],v[1]+.055,v[2],18),I=new Et;I.position.set(v[0],v[1]-.03,v[2]+.055),I.rotation.x=t.w?(y-T)*.5:0,e.add(I),ft(I,l,.056,0,.022,.03,.72).scale.set(.86,.72,2.1);let H=ft(I,l,.055,0,.045,-.035,.9);ft(I,c,.058,0,-.008,.028,.3).scale.set(.92,.28,2.15)}let p=new Et;if(p.position.set(0,_,-x*.12),p.rotation.x=(t.b||0)+x*.42,e.add(p),u(p,o,n?[.07,.17,.178,.15]:[.07,.158,.165,.158],n?[.07,.125,.128,.1]:[.07,.112,.115,.105],n?[0,-.012,-.012,0]:[0,-.008,-.004,0],-.09,.09,12),u(p,r,n?[.172,.158,.132,.142,.166,.172,.15,.052]:[.168,.16,.158,.175,.2,.208,.18,.058],n?[.122,.106,.092,.112,.128,.108,.082,.05]:[.114,.108,.106,.118,.126,.114,.086,.054],n?[-.006,0,.004,.012,.016,.004,-.008,-.008]:[-.002,.002,.004,.006,.006,0,-.008,-.008],.03,.545),!t.u){let b=new Z(new _e(.062,.011,8,26),r);b.rotation.x=Math.PI/2+.18,b.position.set(0,.54,-.004),p.add(b),C(p,Lt("belt",3810326,.6),.001,.001,.001,0,0,0)}if(t.u){let b=K("vest",{color:15886866,roughness:.8,emissive:5906432,emissiveIntensity:.5,side:jt}),w=K("refl2",{color:15265007,roughness:.3,side:jt});u(p,b,[.176,.17,.17,.186,.21,.214,.19],[.124,.118,.116,.128,.137,.124,.096],[0,.002,.004,.006,.006,0,-.008],.07,.5);for(let T of[.17,.32]){let y=(T-.07)/.43,g=f([.176,.17,.17,.186,.21,.214,.19],y)+.012,v=f([.124,.118,.116,.128,.137,.124,.096],y)+.012;u(p,w,[g,g],[v,v],[.005,.005],T,T+.042,2)}}let A=n?.142:.172,S=n?.86:1;for(let b of[-1,1]){let w=b<0?t.l||0:t.r||0,T=b<0?t.le==null?.25:t.le:t.re==null?.25:t.re,y=(b<0?t.lo:t.ro)||.16,g=[b*A,.462,-.004],v=[g[0]+b*Math.sin(y)*.27,g[1]-Math.cos(w)*Math.cos(y)*.27,Math.sin(w)*.27],R=[v[0]+b*Math.sin(y)*.1,v[1]-Math.cos(w+T)*.235,v[2]+Math.sin(w+T)*.235],I=[g[0]+(v[0]-g[0])*.72,g[1]+(v[1]-g[1])*.72,g[2]+(v[2]-g[2])*.72];h(p,t.u?r:s,g,v,.05*S,.043*S),h(p,r,g,I,.063*S,.057*S),h(p,t.u?r:s,v,R,.042*S,.029*S);let D=t.u?Lt("glv",3817285,.8):s,H=new Et,V=new G(R[0]-v[0],R[1]-v[1],R[2]-v[2]).normalize();H.position.set(...R),H.quaternion.setFromUnitVectors(new G(0,-1,0),V),p.add(H),ft(H,D,.04,0,-.035,0).scale.set(.58,1.12,1);for(let U=0;U<4;U++){let N=(U-1.5)*.018;h(H,D,[0,-.066,N],[b*-.008,-.108+Math.abs(U-1.3)*.006,N],.0105,.0085)}if(h(H,D,[0,-.03,.034],[b*-.008,-.066,.048],.0115,.0095),t.u&&b>0&&t.tool){let U=C(H,B.steel(),.02,.02,.26,0,-.085,.07)}}h(p,s,[0,.5,-.012],[0,.6,.004],n?.044:.054,n?.043:.052);let M=new Et;M.position.set(0,.6,.004),M.rotation.set(t.hp||0,t.hy||0,0,"YXZ"),p.add(M);{let b=n?[.008,.034,.056,.068,.073,.0745,.07,.05,.004]:[.008,.046,.066,.074,.077,.078,.073,.053,.004],w=[.008,.045,.076,.089,.094,.097,.092,.068,.004],T=[.055,.045,.02,.01,.006,0,-.006,-.01,-.012],y=u(M,s,b,w,T,0,.252,34);y.material=s,s.side=jt}{let b=new Z(new Me(1,14,10),s);b.scale.set(n?.0105:.0135,.026,.016),b.position.set(0,.112,.1),b.rotation.x=-.25,M.add(b);let w=ft(M,s,n?.0125:.0155,0,.094,.107,.78);for(let y of[-1,1]){ft(M,s,.008,y*.011,.093,.1,.8);let g=ft(M,K("eyw",{color:16052714,roughness:.18}),.0145,y*.031,.136,.082,.62);g.scale.x=1.12;let v=ft(M,K("iris",{color:4927260,roughness:.12}),.0072,y*.031,.1355,.0925);v.scale.z=.5;let R=ft(M,Lt("pup",525829,.08),.0038,y*.031,.1355,.0958);R.scale.z=.4;let I=new Z(new Me(.0168,16,8,0,6.3,0,1.18),s);if(I.position.set(y*.031,.1375,.0815),I.rotation.x=.42,I.scale.set(1.12,.72,1),M.add(I),n){let H=new Z(new _e(.0152,.0016,6,16,2.4),B.black());H.position.set(y*.031,.1375,.0885),H.rotation.z=.37,M.add(H)}for(let H=0;H<4;H++)C(M,a,.0125,n?.0042:.0072,.006,y*(.0155+H*.0102),.1585+Math.sin(H*.9+.4)*.0042-(t.u?(3-H)*.0022:0),.0945-H*H*.0011).rotation.set(-.15,y*H*.13,y*(H<2?.16:-.22));ft(M,s,.022,y*(n?.074:.078),.122,-.004,1.25).scale.set(.38,1.25,.8),n&&ft(M,K("gold2",{color:14725194,metalness:1,roughness:.2}),.005,y*.077,.093,.002)}let T=K(n?"lipf":"lipm",{color:n?12076351:11034702,roughness:n?.3:.55});for(let[y,g,v]of[[.0635,.0045,.0935],[.0565,.0056,.0925]])ft(M,T,1,0,y,v).scale.set(n?.0215:.0235,g,.0065);if(C(M,Lt("mth",4857882,.8),n?.036:.041,.0015,.004,0,.0602,.0975),t.bl)for(let y of[-1,1]){let g=ft(M,K("blush",{color:14698556,transparent:!0,opacity:.42,roughness:.8}),.021,y*.046,.098,.073);g.scale.z=.5}}if(t.u){for(let g of[-1,1]){let v=ft(M,a,1,g*.0155,.0735,.098);v.scale.set(.0185,.0075,.009),v.rotation.z=-g*.22}let b=K("capu",{color:2047331,roughness:.85,side:jt}),w=new Z(new Me(.1,28,14,0,6.3,0,1.5),b);w.scale.set(.88,.92,1.08),w.position.set(0,.168,-.006),M.add(w);let T=wt(M,b,.075,.08,.008,0,.176,.085,28);T.rotation.x=.14,T.scale.z=.92;let y=new Z(new Me(.094,24,12,0,6.3,.9,1.1),a);y.scale.set(.86,1,1.04),y.position.set(0,.14,-.018),y.rotation.x=-.32,M.add(y)}else if(t.hs!=="b"){let b=new Z(new Me(.1,34,20,0,6.3,0,1.62),a);b.scale.set(.875,.98,1.07),b.position.set(0,.156,-.014),b.rotation.x=-.52,M.add(b);let w=Re(12);for(let T=0;T<(n?16:22);T++){let y=-1.05+T/(n?15:21)*2.1,g=Math.sin(y)*.068,v=Math.cos(y)*.076+.003,R=.202-Math.abs(y)*.017+w()*.006;h(M,a,[g*.8,.236-Math.abs(y)*.012,v*.52],[g*1.05,R-(n?.002:0),v],.0135,.0075)}for(let T of[-1,1])h(M,a,[T*.074,.175,.012],[T*.077,t.hs==="l"?.1:.118,.008],.013,.006);if(t.hs==="l"){let T=u(M,a,[.045,.075,.088,.094,.092,.086],[.018,.03,.036,.045,.062,.075],[-.085,-.082,-.074,-.062,-.045,-.028],-.13,.2,18);for(let y of[-1,1])h(M,a,[y*.076,.18,0],[y*.09,.05,.006],.021,.02),h(M,a,[y*.09,.05,.006],[y*.084,-.1,.022],.02,.009)}}else{let b=new Z(new Me(.096,24,12,0,6.3,1.05,.62),K("stub",{color:new Xt(t.h||"#2e211a"),roughness:.95,transparent:!0,opacity:.28}));b.scale.set(.84,1,1.03),b.position.set(0,.146,-.012),b.rotation.x=-.5,M.add(b)}e.rotation.y=t.y||0;let E=new Et;return E.add(e),E},bush:i=>{let t=new Et,e=Re(i+60),n=[[0,.24,0,.42,.28,.38],[.36,.17,.1,.28,.2,.28],[-.33,.16,.06,.26,.19,.26]];ar(t,Is([10726754,11577189,8364118][i%3]),n,330,.115,i+9);for(let s=0;s<5;s++)Bi(t,hn(),[0,0,0],[(e()-.5)*.7,.35,(e()-.5)*.4],.018,.008);return t}},Lt=(i,t,e,n)=>K("f"+i,Object.assign({color:t,roughness:e??.8},n)),wt=(i,t,e,n,s,r,o,a,c)=>{let l=new Z(new ae(e,n,s,c||18),t);return l.position.set(r,o,a),i.add(l),l},ft=(i,t,e,n,s,r,o)=>{let a=new Z(new Me(e,16,12),t);return a.scale.y=o||1,a.position.set(n,s,r),i.add(a),a},Te=(i,t,e,n,s,r,o,a)=>{let c=new Z(new js(e,n,a||18),t);return c.position.set(s,r,o),i.add(c),c},Qe=()=>K("stone",{color:13087887,roughness:.92,normalMap:mt(dt.tile,2,2),normalScale:new ct(1,1),map:mt(dt.plasC,1,1,!0)}),ui=()=>K("greyst",{color:10130570,roughness:.95,normalMap:mt(dt.bark,1,1),normalScale:new ct(1.2,1.2)}),rl=()=>Lt("snow",16120060,.7),So=()=>K("water",{color:3116981,roughness:.08,metalness:.2,normalMap:mt(dt.plas,3,3),normalScale:new ct(1.5,1.5),envMapIntensity:1.4}),ol=(i,t,e)=>{C(i,K("gp"+t,{color:t,roughness:.95,normalMap:mt(dt.leaf,4,3)}),e||6,.12,4.4,0,0,-2.1)},Ts=(i,t,e,n)=>{C(i,K("wood",{color:10843711,roughness:.85,normalMap:mt(dt.bark,1,1)}),.9,.38,.62,t,.25,e);let s=Lt("fr"+n,n,.45),r=Re(9);for(let o=0;o<16;o++)ft(i,s,.1,t-.34+o%4*.23,.47+(o>11?.1:0),e-.2+(o>>2)%3*.2+r()*.03)},xl={garden(i,t){ol(i,5077557,6.4);let e=Re(5),n=di(4160052),s=Lt("fl"+t.c,t.c,.5),r=Lt("fl2"+t.c2,t.c2||t.c,.5);for(let a=0;a<5;a++)for(let c=0;c<9;c++){let l=-2.9+c*.72+a%2*.3,h=-.35-a*.8;Ve(i,n,.3,l,.3,h,c+a*9,.8);for(let f=0;f<7;f++){let u=e()*6.3,d=e()*.27;ft(i,f%3?s:r,t.t?.085:.095,l+Math.cos(u)*d,.5+e()*(t.t?.24:.12),h+Math.sin(u)*d+.05,t.t?1.5:.8)}}let o=B.white();for(let a of[-1.3,1.3])Ct(i,o,[a,0,.2],[a,2.2,.2],.05);for(let a=0;a<9;a++){let c=a/8*Math.PI,l=-Math.cos(c)*1.3,h=2.2+Math.sin(c)*.9;Ve(i,n,.24,l,h,.2,a),ft(i,s,.13,l+.08,h+.1,.4),ft(i,s,.11,l-.1,h-.06,.4)}return[6.6,3.7]},orchard(i,t){ol(i,7309890,6.4);let e=di(t.l||5212730),n=Lt("of"+t.c,t.c,.4),s=Re(t.c);for(let[r,o,a]of[[-2,-1.2,1],[.5,-2.4,.95],[2.3,-1.1,1.05]]){wt(i,hn(),.1,.17,1.3,r,.65,o),Ve(i,e,.95*a,r,2,o,r*7+20),Ve(i,e,.6,r+.6,1.75,o+.2,5),Ve(i,e,.6,r-.6,1.8,o+.1,8);for(let c=0;c<22;c++){let l=s()*3.14,h=s()*2.2-1;ft(i,n,.12,r+Math.cos(l)*Math.cos(h)*1.12,1.95+Math.sin(h)*.85,o+Math.sin(l)*Math.cos(h)*1+.12)}}return Ts(i,-.9,.1,t.c),Ts(i,.2,.15,t.c),Ts(i,1.2,.05,t.c),[6.6,3.3]},rows(i,t){for(let e=0;e<6;e++){let n=-e*.85,s=e*.38;C(i,Lt("soil",8018488),6.6,.4+s,.85,0,s/2-.05,n-.3);for(let r=0;r<11;r++)Ve(i,di(t.c),.36,-3+r*.6,s+.4,n-.25,r+e*11,.65)}return Ts(i,0,.35,t.f||6270522),[6.8,3.4]},castle(i,t){let e=Qe(),n=[-2.6,2.6];C(i,ui(),7,.9,4,0,.35,-2.2),C(i,e,5.2,2.3,.7,0,1.9,-1.4);for(let r=0;r<9;r++)C(i,e,.36,.35,.72,-2.3+r*.58,3.2,-1.4);for(let r of n){wt(i,e,.85,.95,3.6,r,2.4,-1.3,24);for(let o=0;o<9;o++){let a=o/9*6.28;C(i,e,.28,.35,.28,r+Math.cos(a)*.75,4.35,-1.3+Math.sin(a)*.75)}C(i,B.black(),.14,.6,.1,r,2.9,-.42)}C(i,B.black(),1.1,1.5,.1,0,1.5,-1.03);let s=wt(i,B.black(),.55,.55,.1,0,2.25,-1.03);return s.rotation.x=Math.PI/2,Ct(i,B.steel(),[0,3,-1.4],[0,5.3,-1.4],.03),C(i,B.red(),.95,.6,.03,.5,4.95,-1.4),[7.2,5.4]},mosque(i,t){let e=Lt("msq",15130573,.85,{normalMap:mt(dt.plas,2,2)}),n=Lt("dome"+(t.c||0),t.c||6124674,.35,{metalness:.4});C(i,e,4,2.2,3.6,0,1.1,-2.2),ft(i,n,1.6,0,2.2,-2.2);for(let s of[-1.5,1.5])ft(i,n,.55,s,2.2,-.9);Te(i,Lt("gold",14263584,.3,{metalness:.9}),.08,.5,0,4,-2.2);for(let s of t.one?[2.7]:[-2.7,2.7])wt(i,e,.2,.24,4.6,s,2.3,-1.6),wt(i,e,.34,.28,.2,s,3.6,-1.6),Te(i,n,.24,1,s,5.1,-1.6);for(let s=0;s<3;s++){C(i,B.black(),.6,1.1,.06,-1.2+s*1.2,.65,-.38);let r=wt(i,B.black(),.3,.3,.06,-1.2+s*1.2,1.2,-.38);r.rotation.x=Math.PI/2}return t.turq&&Te(i,Lt("turq",2071183,.35),.8,1.6,0,4.1,-2.2,12),[6,5.8]},tower(i,t){let e=t.white?B.white():Qe();if(t.k==="clock"){C(i,e,1.9,1.4,1.9,0,.7,-1.2),wt(i,e,.62,.72,2.4,0,2.6,-1.2,8),C(i,e,1.35,1.1,1.35,0,4.3,-1.2);let n=wt(i,B.white(),.42,.42,.08,0,4.3,-.5);n.rotation.x=Math.PI/2,C(i,B.black(),.05,.32,.04,0,4.42,-.44),C(i,B.black(),.24,.05,.04,.1,4.3,-.44),Te(i,Lt("tg",3112308,.4),.95,1.2,0,5.4,-1.2,8);for(let s of[-.95,.95])ft(i,Qe(),.32,s,1.6,-.35)}else if(t.k==="light"){wt(i,B.white(),.65,.95,4.2,0,2.1,-1.2,24);for(let n=0;n<2;n++)wt(i,B.red(),.78-n*.12,.84-n*.12,.6,0,1.4+n*1.5,-1.2,24);wt(i,B.dark(),.95,.95,.12,0,4.25,-1.2),wt(i,B.head(),.42,.42,.7,0,4.65,-1.2),Te(i,B.red(),.6,.6,0,5.3,-1.2),C(i,ui(),3.4,.4,3,0,.1,-1.4)}else{wt(i,e,1.15,1.25,4,0,2,-1.4,28);for(let n=0;n<9;n++){let s=n/9*6.28;C(i,B.black(),.24,.5,.24,Math.cos(s)*1.08,3.5,-1.4+Math.sin(s)*1.08)}wt(i,B.dark(),1.38,1.38,.12,0,4.05,-1.4,28),wt(i,e,.95,1,.7,0,4.4,-1.4,24),Te(i,Lt("gt",4940912,.4,{metalness:.4}),1.25,1.9,0,5.7,-1.4,28)}return[4.2,6.8]},ruins(i,t){let e=t.w?Lt("marb",15328214,.6):Qe();C(i,e,6.2,.35,3,0,.12,-1.6),[-2.5,-1.25,0,1.25,2.5].forEach((s,r)=>{let o=[3,3,3,1.7,.9][r];wt(i,e,.26,.3,o,s,.3+o/2,-1.2,16),o===3&&C(i,e,.75,.24,.75,s,3.4,-1.2)}),C(i,e,3.4,.5,.8,-1.25,3.75,-1.2);let n=wt(i,e,.28,.28,1.6,1.9,.5,0);return n.rotation.z=1.4,C(i,e,.7,.5,.6,-.4,.45,.1).rotation.y=.5,[6.4,4.4]},gate(i){let t=Qe(),e=new xe;e.moveTo(-2.2,0),e.lineTo(-2.2,4.4),e.lineTo(2.2,4.4),e.lineTo(2.2,0),e.lineTo(.85,0),e.lineTo(.85,2.1),e.quadraticCurveTo(.8,2.8,0,3.4),e.quadraticCurveTo(-.8,2.8,-.85,2.1),e.lineTo(-.85,0),e.lineTo(-2.2,0);let n=new Ge(e,{depth:1,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});n.translate(0,0,-1.5),i.add(new Z(n,t));for(let s of[-1.5,1.5])for(let r=0;r<5;r++)C(i,r%2?t:ui(),.75,.5,.08,s,.6+r*.75,-.42);for(let s of[-2.6,2.6])wt(i,Lt("brk",10835516,.85,{normalMap:mt(dt.tile,2,4)}),.36,.42,5.4,s,2.7,-1.2),Te(i,Lt("turq",2071183,.35),.4,.7,s,5.7,-1.2);return[6.4,6.2]},chimneys(i,t){let e=Lt("tuff",14466968,.95,{normalMap:mt(dt.bark,1,1),normalScale:new ct(1.4,1.4)}),n=Lt("cap",6113855,.9,{normalMap:mt(dt.bark,1,1)});return(t.n===3?[[-1.7,3.6,-1],[0,4.4,-1.6],[1.8,3.2,-.8]]:[[-2.4,3,-1.2],[-.9,4.4,-2],[.9,3.4,-.9],[2.4,4,-1.9]]).forEach(([s,r,o])=>{Te(i,e,.95,r*1.25,s,r*.6,o,14),Te(i,n,.55,.8,s,r+.25,o,10)}),C(i,B.black(),.4,.7,.1,.9,.9,-.12),ft(i,Lt("bln",14826299,.5),.75,2.6,5.6,-3,1.15),ft(i,Lt("bln2",16761358,.5),.5,-2.7,5.2,-3.4,1.15),C(i,hn(),.3,.22,.3,2.6,4.45,-3),[6.6,6.6]},fall(i,t){let e=ui();for(let n=0;n<9;n++)Ve(i,e,1.1,-3+n*.75,.9+n%3*.2,-2.6,n,1.3);for(let n=0;n<8;n++)Ve(i,e,1,-2.7+n*.8,2.6+n%2*.2,-3,n+20,1.2);for(let n of[-.5,.1,.6])C(i,Lt("fw",15004666,.3,{transparent:!0,opacity:.92}),.55,3.5,.12,n,1.9,-1.5+n*.1);C(i,So(),6.6,.1,2.6,0,.05,-.4);for(let n=0;n<9;n++)ft(i,rl(),.24,-.9+n*.24,.18,-1.1,.6);return Ve(i,di(4885052),.8,-2.8,3.8,-2.4,3),Ve(i,di(4160828),.8,2.7,3.7,-2.4,6),[6.8,4.8]},lake(i,t){C(i,t.salt?Lt("salda",15986660,.8):Lt("shore",12166010,.9),7,.12,4.4,0,.02,-2),C(i,t.salt?Lt("saldaw",3130582,.08,{normalMap:mt(dt.plas,3,3)}):So(),6.6,.1,3.2,0,.1,-2.6);for(let a=0;a<7;a++){let c=Lt("hill"+a%2+(t.snow||0),t.snow?14674160:a%2?4155973:5208651);Te(i,c,1.4,1.5+a%3*.6,-3+a,.8,-5,9)}let e=rn.pine(t.snow?4:1);e.position.set(-2.7,0,-.6),e.scale.setScalar(.75),i.add(e);let n=rn.pine(t.snow?4:2);n.position.set(2.8,0,-.9),n.scale.setScalar(.65),i.add(n);let s=new xe;s.moveTo(-.8,0),s.quadraticCurveTo(0,-.3,.8,0),s.lineTo(1,.3),s.lineTo(-1,.3);let r=new Ge(s,{depth:.5,bevelEnabled:!1}),o=new Z(r,Lt("boat",12863534,.6));return o.position.set(.3,.25,-2),i.add(o),t.isl&&Ve(i,di(6986312),.7,-.9,.2,-2.9,4,.3),[7,3.4]},cave(i,t){let e=ui();for(let r=0;r<10;r++)Ve(i,e,1.15,-3+r*.68,.8+r%2*.3,-2.4,r,1.2);for(let r=0;r<8;r++)Ve(i,e,1.05,-2.5+r*.7,2.4,-2.7,r+30,1.1);let n=ft(i,B.black(),1.25,0,.7,-1.2,1.25);n.scale.z=.35;let s=Lt("stl"+(t.c||0),t.c||15324070,.4,{emissive:7031324,emissiveIntensity:.8});for(let r=0;r<7;r++){let o=Te(i,s,.11,.5+r%3*.25,-.75+r*.25,1.65-r%3*.08,-.72);o.rotation.x=Math.PI,Te(i,s,.12,.35+r%2*.2,-.75+r*.25,.2,-.7)}for(let r of[-1.6,1.6])Ct(i,hn(),[r,0,0],[r,1.3,0],.05),ft(i,B.head(),.13,r,1.45,0);return[6.8,3.9]},mountain(i,t){let e=ui();Te(i,e,3.3,5.2,.2,2.5,-3.6,9),Te(i,rl(),1.55,2.4,.2,4,-3.6,9),Te(i,e,1.9,2.8,-2.2,1.3,-2.6,8),Te(i,rl(),.72,1.05,-2.2,2.25,-2.6,8),Te(i,e,1.6,2.1,2.5,.95,-2.2,8);for(let n=0;n<4;n++){let s=rn.pine(t.snow?4:n);s.scale.setScalar(.42),s.position.set(-2.8+n*1.8,0,-.5-n%2*.4),i.add(s)}return[7,5.4]},heads(i){let t=Qe();Te(i,Lt("grv",11050118,.95,{normalMap:mt(dt.bark,3,3)}),3.4,3.4,0,1.6,-3.6,24);for(let[e,n]of[[-2,1],[-.65,1.15],[.75,1.05],[2.1,.95]]){ft(i,t,.5*n,e,.75,-.3,1.25),C(i,t,.16,.34,.2,e,.78,.2);for(let s of[-.17,.17])C(i,B.black(),.13,.05,.03,e+s,.93,.17);C(i,B.black(),.24,.04,.03,e,.48,.17),Te(i,t,.46*n,.8,e,1.65,-.35,12)}return[6,4]},horse(i){let t=K("wood",{color:10843711,roughness:.85,normalMap:mt(dt.bark,1,1)});C(i,t,2.9,1.4,1.3,0,2.5,-1.2);for(let e of[-1.15,1.15])for(let n of[-.75,-1.65])C(i,t,.32,1.9,.32,e,.95,n);C(i,t,.75,1.9,.75,1.5,3.6,-1.2).rotation.z=-.45,C(i,t,1.25,.6,.6,2.25,4.45,-1.2).rotation.z=-.25,C(i,hn(),.2,1.6,.35,1.05,4,-1.2).rotation.z=-.45,C(i,hn(),.16,1.3,.16,-1.6,2.3,-1.2).rotation.z=.35,C(i,t,1.1,.9,1,-.3,3.55,-1.2),C(i,B.black(),.3,.35,.05,-.3,3.6,-.68);for(let e of[-1.15,1.15]){let n=wt(i,hn(),.36,.36,.2,e,.3,-.5);n.rotation.x=Math.PI/2}for(let e=0;e<8;e++)Ct(i,t,[-.2,e*.24,.1],[.3,e*.24,.1],.03);return[5.4,5.2]},tpillars(i){let t=Qe();C(i,Lt("dirt",11569754,.95),6.6,.12,4,0,.02,-2);for(let e=0;e<9;e++){let n=e/8*3.14;C(i,t,1,.8,.5,Math.cos(n)*2.9,.4,-1.6-Math.sin(n)*1.6).rotation.y=n}for(let[e,n,s]of[[-.8,-1.3,3.4],[.9,-1.3,3.4],[-2.4,-1.2,2.2],[2.5,-1.2,2.2]])C(i,t,.5,s,.32,e,s/2,n),C(i,t,1.35,.6,.4,e,s+.25,n);return[6.6,4.3]},stall(i,t){let e=K("wood",{color:10843711,roughness:.85,normalMap:mt(dt.bark,1,1)}),n=Lt("aw"+t.c,t.c,.7),s=Lt("fd"+t.f,t.f,.4);C(i,e,3.6,.95,1.2,0,.5,-.9),C(i,B.white(),3.75,.08,1.35,0,1,-.9);for(let a of[-1.8,1.8])for(let c of[-.3,-1.6])Ct(i,e,[a,0,c],[a,2.6,c],.05);for(let a=0;a<8;a++){let c=C(i,a%2?B.white():n,.5,.06,1.75,-1.75+a*.5,2.65,-.8);c.rotation.x=.28,C(i,a%2?B.white():n,.5,.26,.04,-1.75+a*.5,2.3,.02)}let r=t.k||"pile";if(r==="doner"){Ct(i,B.steel(),[0,1,-.8],[0,2.35,-.8],.03);let a=wt(i,s,.4,.22,1,0,1.6,-.8);a.material=Lt("dn",t.f,.5,{normalMap:mt(dt.corr,1,3)}),C(i,Lt("fire",16742944,.5,{emissive:16734736,emissiveIntensity:1.2}),.7,1,.06,0,1.6,-1.35);for(let c of[-1.2,1.2])wt(i,B.white(),.36,.3,.06,c,1.08,-.7),ft(i,s,.2,c,1.16,-.7,.5)}else if(r==="tray")for(let a of[-1.15,0,1.15]){wt(i,B.steel(),.5,.5,.07,a,1.09,-.75,28),wt(i,s,.45,.45,.1,a,1.13,-.75,28);for(let c=0;c<9;c++)ft(i,Lt("top"+(t.t||0),t.t||7319098,.6),.05,a+Math.cos(c*.7)*.28,1.2,-.75+Math.sin(c*.7)*.28)}else if(r==="cup")for(let a=0;a<5;a++)Te(i,Lt("wf",14263386,.8),.15,.4,-1.3+a*.65,1.25,-.6).rotation.x=Math.PI,ft(i,a%2?B.white():s,.19,-1.3+a*.65,1.55,-.6);else for(let a=0;a<3;a++)for(let c=0;c<14;c++)ft(i,s,.13,-1.45+a*1.15+c*.37%.6,1.12+(c>8?.14:0),-1+c*.23%.5);let o=Lt("skin",14262899,.7);return ft(i,o,.2,.9,2,-1.5),wt(i,B.white(),.24,.28,.7,.9,1.5,-1.5),wt(i,B.white(),.21,.17,.2,.9,2.22,-1.5),[4.2,3.2]},market(i,t){return xl.stall(i,{c:t.c,f:t.f}),Ts(i,-1.2,.15,t.f),Ts(i,.1,.2,t.f),[4.2,3.2]},ship(i){C(i,So(),6.8,.1,3.4,0,.04,-1.6);let t=new xe;t.moveTo(-2.5,.1),t.lineTo(2.3,.1),t.lineTo(3,1.3),t.lineTo(-2.8,1.2);let e=new Ge(t,{depth:1.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.1,bevelSegments:2});e.translate(0,0,-2.1),i.add(new Z(e,Lt("hull",1843750,.6))),C(i,B.red(),5,.18,1.2,-.1,.22,-1.55),C(i,B.white(),2.6,.75,.95,-.3,1.6,-1.5),C(i,B.white(),1.1,.6,.85,.5,2.25,-1.5),wt(i,B.black(),.24,.26,1.3,-.6,2.6,-1.5);for(let n of[-2,2])Ct(i,hn(),[n,1.2,-1.5],[n,3.9,-1.5],.05);for(let n=0;n<5;n++){let s=wt(i,B.glass(),.12,.12,.05,-1.2+n*.5,1.6,-1);s.rotation.x=Math.PI/2}return C(i,B.red(),.6,.38,.03,2.35,3.65,-1.5),[6.8,4.1]},cat(i){let t=B.white();wt(i,Qe(),1.5,1.6,.6,0,.3,-1),ft(i,t,.85,0,1.4,-1,1.15),ft(i,t,.62,0,2.55,-.8,.92);for(let n of[-.36,.36])Te(i,t,.22,.45,n,3.15,-.85,4),ft(i,Lt(n<0?"eb":"ea",n<0?3120096:15771676,.15,{emissive:n<0?1400992:9067008,emissiveIntensity:.5}),.13,n*.72,2.62,-.28),wt(i,t,.16,.18,.9,n,.95,-.35);ft(i,Lt("nose",15241116,.5),.07,0,2.42,-.2);let e=new Z(new _e(.75,.16,10,20,2.6),t);return e.position.set(.9,1.2,-1.2),i.add(e),[4,3.6]},rooster(i){wt(i,Qe(),1.4,1.5,.6,0,.3,-1);let t=Lt("rb",2761760,.5),e=B.red(),n=Lt("rn",15261896,.6);for(let s of[-.2,.25])wt(i,B.yellow(),.05,.05,.7,s,.95,-1);ft(i,t,.8,0,1.8,-1,.85),wt(i,n,.2,.42,1.1,-.65,2.6,-1).rotation.z=.35,ft(i,n,.27,-.9,3.2,-1),Te(i,B.yellow(),.1,.3,-1.2,3.18,-1).rotation.z=1.57;for(let s=0;s<4;s++)ft(i,e,.12,-1.05+s*.13,3.5-Math.abs(s-1.5)*.05,-1,1.4);ft(i,e,.1,-1.05,2.95,-.95,1.5);for(let s=0;s<6;s++){let r=new Z(new _e(.7+s*.08,.06,6,14,2),s%2?Lt("tf",2059605,.35):t);r.position.set(.55,1.6+s*.07,-1+(s-3)*.05),r.rotation.z=-.3,i.add(r)}return[4,3.9]},terraces(i){let t=Lt("trv",16052714,.7,{normalMap:mt(dt.plas,3,3),normalScale:new ct(2,2)}),e=Lt("trw",7327974,.08);for(let n=0;n<5;n++)for(let s=0;s<4-(n>2?1:0);s++){let r=-2.4+s*1.6+n%2*.6,o=.3+n*.55,a=-.3-n*.8,c=.95;wt(i,t,c,c*.75,.55+o,r,o/2,a,20),wt(i,e,c*.86,c*.86,.06,r,o+.29,a,20)}return[7,3.6]},beach(i,t){C(i,Lt("sand",15127456,.95),7,.12,1.8,0,.02,-.5),C(i,Lt("sea",2074048,.08,{normalMap:mt(dt.plas,3,3)}),7,.1,3,0,.03,-2.8);for(let n=0;n<5;n++)Ve(i,ui(),1,-3.2+(n>2?n*1.35:n*.7),.9,-4.1,n,1.6);for(let[n,s]of[[-1.4,15022139],[1.5,16761358]]){Ct(i,B.white(),[n,0,-.5],[n,2,-.5],.04);let r=Te(i,Lt("um"+s,s,.7,{side:jt}),1.05,.5,n,2.05,-.5,10);r.rotation.z=.08,C(i,B.white(),.5,.12,1.3,n+.5,.3,-.3)}let e=rn.palm(1);return e.scale.setScalar(.85),e.position.set(2.9,0,-1.2),i.add(e),[7,4.6]},house(i,t){for(let[e,n]of[[-1.7,0],[1.75,1]]){let s=Lt("sfw",15854816,.9),r=Lt("sfb",6109732,.8),o=Lt("sfr",10831919,.75,{normalMap:mt(dt.tile,2,1)});C(i,Qe(),2.7,1.3,2.6,e,.65,-1.7),C(i,s,3.1,2.4,2.9,e,2.5,-1.6);let a=Te(i,o,2.5,1.1,e,4.2,-1.6,4);a.rotation.y=Math.PI/4;for(let c=0;c<2;c++)for(let l=0;l<4;l++)C(i,r,.5,.86,.06,e-1.1+l*.73,2+c*1.05,-.14),C(i,B.glass(),.38,.72,.08,e-1.1+l*.73,2+c*1.05,-.13);C(i,r,.8,1.2,.06,e,.6,-.38)}return[7,4.8]},bridge(i){let t=Qe(),e=new xe;e.moveTo(-3.3,0),e.lineTo(-3.3,1),e.lineTo(0,2.6),e.lineTo(3.3,1),e.lineTo(3.3,0),e.lineTo(1.7,0),e.absarc(0,0,1.7,0,Math.PI,!1),e.lineTo(-3.3,0);let n=new Ge(e,{depth:1.2,bevelEnabled:!1});n.translate(0,0,-2),i.add(new Z(n,t)),C(i,So(),7,.08,2.6,0,.04,-.9);for(let s of[-2.6,2.6])wt(i,t,.2,.24,2.2,s,2.3,-.9);return Ve(i,di(6065982),.7,-3.1,.4,-.2,2),Ve(i,ui(),.5,2.6,.1,0,2),[7,3.7]},tombs(i){let t=Lt("ahl",10902076,.9,{normalMap:mt(dt.tile,1,3)});ol(i,8358474,6.6);for(let e=0;e<3;e++)for(let n=0;n<5;n++){let s=2.4-e*.2+(n*7+e)%3*.35;C(i,t,.62,s,.2,-2.6+n*1.3+e%2*.4,s/2,-.3-e*1.3),C(i,Qe(),.4,s*.6,.03,-2.6+n*1.3+e%2*.4,s*.5,-.18-e*1.3)}return[6.8,3.4]},pool(i,t){C(i,Qe(),6,.6,3.6,0,.3,-1.8),C(i,Lt("plw",5749193,.06),5.2,.06,2.8,0,.61,-1.8);for(let e=0;e<9;e++)ft(i,Lt("stm",16777215,1,{transparent:!0,opacity:.35}),.4+e%3*.16,-2+e*.5,1.1+e%3*.4,-1.8-e%2*.6);for(let e of[-2.6,2.6])wt(i,Qe(),.2,.24,2.4,e,1.4,-3.3);return C(i,Qe(),6,.4,.5,0,2.8,-3.3),[6.4,3.2]},pots(i,t){let e=K("wood",{color:10843711,roughness:.85});for(let n=0;n<3;n++){C(i,e,4.6,.1,.8,0,.5+n*1.05,-.8);for(let s=0;s<5;s++){let r=Lt("pt"+t.c+s%2,s%2?15921386:t.c,.2),o=-1.8+s*.9,a=.85+n*1.05;if((s+n)%3===0){let c=wt(i,r,.36,.36,.06,o,a+.05,-.75,24);c.rotation.x=1.35,ft(i,Lt("ptc",13187630,.3),.12,o,a+.05,-.68,.9)}else ft(i,r,.24,o,a,-.8,1.15),wt(i,r,.12,.09,.26,o,a+.33,-.8)}}for(let n of[-2.3,2.3])C(i,e,.12,3.4,.8,n,1.7,-.8);return[5,3.6]}},hh=(i,t,e,n,s,r,o,a,c,l)=>{let h=te(512,Math.round(512*n/e)),f=h.getContext("2d"),u=h.height;f.fillStyle=a,f.fillRect(0,0,512,u),f.strokeStyle=c,f.lineWidth=6,f.strokeRect(9,9,494,u-18),f.fillStyle=c;let d=u*.58;f.font="700 "+d+"px OS,AK,Georgia,serif";let x=f.measureText(t).width;x>440&&(f.font="700 "+d*440/x+"px OS,AK,Georgia,serif"),f.textAlign="center",f.textBaseline="middle",f.fillText(t,256,u*.54);let _=new ge(h);_.colorSpace=re,_.anisotropy=4;let m=new Z(new Fe(e,n),new qt({map:_,roughness:.6,emissive:16777215,emissiveMap:_,emissiveIntensity:fn?.75:0}));m.position.set(s,r,o),i.add(m),C(i,K("wood3",{color:5913122,roughness:.8}),e+.12,n+.12,.06,s,r,o-.04)},hr=()=>K("wood3",{color:5913122,roughness:.8}),No=()=>K("wood4",{color:11041608,roughness:.75,normalMap:mt(dt.corr,3,1),normalScale:new ct(.6,.6)});function dl(i,t,e,n){let s=hr();for(let r of[-1,1])for(let o of[-1,1])Ct(i,s,[t+r*.15,0,e+o*.15],[t+r*.11,.42,e+o*.11],.018);C(i,No(),.36,.045,.36,t,.43,e),C(i,K("kilim"+(n||0),{color:[11022890,3108728,13208095][n||0],roughness:.95,normalMap:mt(dt.corr,4,1)}),.34,.04,.34,t,.465,e)}function pl(i,t,e,n){let s=fe.tgl||(fe.tgl=new We({color:11023119,roughness:.05,transparent:!0,opacity:.88,clearcoat:1}));wt(i,K("porc",{color:16514040,roughness:.1}),.055,.045,.012,t,e+.008,n,24),wt(i,s,.024,.02,.03,t,e+.03,n,18),wt(i,s,.019,.024,.02,t,e+.054,n,18),wt(i,s,.027,.019,.032,t,e+.08,n,18);let r=new Z(new _e(.027,.002,6,20),B.white());r.rotation.x=Math.PI/2,r.position.set(t,e+.098,n),i.add(r)}function dg(i,t,e,n,s,r){let o=K("porc",{color:16514040,roughness:.1}),a=K("yem"+r,{color:new Xt(r),roughness:.45,normalMap:mt(dt.bark,2,2),normalScale:new ct(.8,.8)}),c=K("grn",{color:6064702,roughness:.9}),l=K("domt",{color:13185574,roughness:.3});if(s==="c"){let h=new Z(new Me(.105,26,12,0,6.3,1.57,1.57),o);h.position.set(t,e+.085,n),h.scale.y=.8,h.material.side=jt,i.add(h),wt(i,a,.097,.097,.006,t,e+.074,n,26);for(let f=0;f<5;f++)ft(i,f%2?c:l,.009,t+Math.cos(f*1.3)*.05,e+.079,n+Math.sin(f*1.3)*.05);wt(i,o,.13,.11,.012,t,e+.006,n,26);return}if(wt(i,o,.165,.12,.02,t,e+.01,n,32),s==="t")for(let h=0;h<6;h++){let f=C(i,a,.062,.042,.062,t-.07+h%3*.07,e+.043,n-.035+Math.floor(h/3)*.07);f.rotation.y=.4,ft(i,c,.011,t-.07+h%3*.07,e+.067,n-.035+Math.floor(h/3)*.07)}else if(s==="b"){let h=ft(i,a,.13,t,e+.028,n,.2);h.scale.x=1.15;for(let f=0;f<9;f++)ft(i,f%3?l:c,.013,t+Math.cos(f*2.4)*.07,e+.052,n+Math.sin(f*2.4)*.05)}else if(s==="p")ft(i,a,.1,t-.02,e+.025,n,.55),ft(i,K("pilav",{color:15854290,roughness:.9,normalMap:mt(dt.bark,4,4)}),.06,t+.09,e+.03,n+.02,.7),ft(i,c,.02,t,e+.085,n);else{for(let f=0;f<3;f++){let u=new Z(new ae(.021,.021,.2,14),a);u.rotation.set(0,.25,Math.PI/2),u.position.set(t-.015,e+.04,n-.05+f*.045),i.add(u)}ft(i,K("pilav",{color:15854290,roughness:.9,normalMap:mt(dt.bark,4,4)}),.045,t+.09,e+.03,n+.06,.7);for(let[f,u]of[[-.09,.09],[-.05,.11]])ft(i,l,.026,t+f,e+.032,n+u,.8);let h=ft(i,c,.016,t+.1,e+.035,n-.06,.7);h.scale.x=3}}function Es(i,t,e,n){n=n||{};let s=hr();for(let a of[-1,1])for(let c of[-1,1])Ct(i,s,[t+a*.34,0,e+c*.34],[t+a*.32,.7,e+c*.32],.026);C(i,No(),.86,.04,.86,t,.71,e);let r=fe.ekose||(fe.ekose=(()=>{let a=te(128),c=a.getContext("2d");c.fillStyle="#f4efe2",c.fillRect(0,0,128,128),c.fillStyle="rgba(178,40,32,.55)";for(let l=0;l<8;l+=2)c.fillRect(l*16,0,16,128),c.fillRect(0,l*16,128,16);return new qt({map:mt(a,1,1,!0),roughness:.9})})());if(C(i,r,.9,.014,.9,t,.737,e),n.cl!==0)for(let a of[-1,1])C(i,r,.9,.16,.008,t,.66,e+a*.45),C(i,r,.008,.16,.9,t+a*.45,.66,e);let o=.744;if(n.t&&(pl(i,t-.2,o,e+.16),n.t>1&&pl(i,t+.26,o,e+.18)),n.d){dg(i,t-.02,o,e+.06,n.d,n.dc||"#a8502a");let a=K("ekmek",{color:13208133,roughness:.85});C(i,No(),.2,.05,.14,t+.28,o+.025,e-.2);for(let c=0;c<4;c++){let l=ft(i,a,.05,t+.22+c*.04,o+.07,e-.2,1);l.scale.x=.35}}wt(i,K("tuz",{color:15263972,roughness:.2}),.016,.02,.06,t+.05,o+.03,e-.3,12)}Object.assign(xl,{kahve(i,t){let e=hr(),n=No();C(i,K("tas",{color:11049862,roughness:.95,normalMap:mt(dt.tile,5,3)}),7.4,.08,4.4,0,0,-1.6);for(let a of[-3.3,0,3.3])for(let c of[.1,-3.4])C(i,e,.14,2.9,.14,a,1.45,c);for(let a of[.1,-3.4])C(i,e,7.2,.16,.16,0,2.95,a);for(let a=0;a<12;a++)C(i,e,.08,.1,4,-3.3+a*.6,3.08,-1.65);let s=[];for(let a=0;a<9;a++)s.push([-3.3+a*.83,3.25+a%2*.1,-.5-a%3*1.1,.62,.22,.7]);s.push([-3.35,2.2,.1,.28,.95,.28],[3.35,2.4,.1,.28,.75,.28]),ar(i,Is(8826194),s,900,.17,5);let r=Lt("uzum",5909084,.35);for(let a=0;a<7;a++)for(let c=0;c<9;c++)ft(i,r,.04,-2.8+a*.95+c*7%3*.035-.03,2.82-Math.floor(c/3)*.06,-.3-a%3*.7);C(i,new qt({color:15326400,map:mt(dt.wallC,1,1,!0),roughness:.95}),3,2.5,.2,1.7,1.25,-3.3),C(i,n,2.6,1,.6,1.7,.52,-2.5);let o=K("bakir",{color:12876346,metalness:.9,roughness:.25});wt(i,o,.2,.16,.5,1.1,1.27,-2.5,28),ft(i,o,.2,1.1,1.52,-2.5,.6),wt(i,B.white(),.1,.12,.16,1.1,1.72,-2.5,20);for(let a=0;a<6;a++)pl(i,1.6+a*.16,1.03,-2.4);Es(i,-2,-.9,{t:2}),Es(i,.2,-1.5,{t:1}),Es(i,-1.2,-2.6,{});for(let[a,c,l]of[[-2.75,-.9,0],[-1.25,-.8,1],[-.5,-1.5,2],[.95,-1.4,0],[-1.9,-2.6,1],[-.45,-2.6,2]])dl(i,a,c,l);for(let a=0;a<14;a++)ft(i,K("ampul",{color:16773312,emissive:16762976,emissiveIntensity:1.6}),.045,-3.2+a*.49,2.72-Math.sin(a/13*Math.PI*2)*.05-.06,.16);return hh(i,t.t||"\xC7ay Bah\xE7esi",2.6,.62,0,3.5,.2,"#2f6b45","#f3e4c3"),[7.4,4.1]},lokanta(i,t){let e=new qt({color:15124378,map:mt(dt.wallC,1,1,!0),normalMap:mt(dt.plas,3,2),roughness:.95}),n=K("kirem",{color:11882798,roughness:.8,map:mt(dt.tileC,4,2,!0),normalMap:mt(dt.tile,4,2),normalScale:new ct(1.6,1.6)}),s=K(fn?"winL":"winD",fn?{color:16767370,emissive:16762206,emissiveIntensity:1.6}:{color:2505288,roughness:.08,metalness:.3,envMapIntensity:1.4});C(i,e,6.6,3,3.6,0,1.5,-3);for(let c of[-1,1]){let l=C(i,n,7.3,.12,2.5,0,3.55,-3+c*1.05);l.rotation.x=c*.5}C(i,K("brick",{color:10116936,roughness:.9,normalMap:mt(dt.tile,2,2)}),.5,1.6,.5,2.3,4.2,-3.6);for(let c of[-2.1,2])C(i,B.white(),1.9,1.5,.1,c,1.6,-1.18),C(i,s,1.7,1.3,.1,c,1.6,-1.15),C(i,B.white(),.05,1.3,.05,c,1.6,-1.08);C(i,hr(),1,2.1,.1,0,1.05,-1.16),C(i,s,.6,.9,.05,0,1.45,-1.1);let r=K("tent2",{color:11875372,roughness:.9,normalMap:mt(dt.corr,6,1)}),o=C(i,r,6.7,.05,1.5,0,2.62,-.55);o.rotation.x=.3,C(i,K("tas",{color:11049862,roughness:.95,normalMap:mt(dt.tile,5,3)}),7.2,.08,2.6,0,0,.1),Es(i,-2.2,.35,{d:"k",dc:"#8a4424",t:1}),Es(i,2.1,.3,{d:"c",dc:"#d88a2a",t:1});for(let[c,l,h]of[[-2.95,.3,0],[-1.45,.35,1],[1.35,.3,2],[2.85,.3,0]])dl(i,c,l,h);let a=[];for(let c of[-3.2,.75,3.3])wt(i,Lt("saksi",11031598,.85),.2,.15,.36,c,.2,-.75,18),a.push([c,.62,-.75,.26,.28,.26]);return ar(i,Is(9417818),a,160,.12,8),hh(i,t.t||"Lokanta",3,.7,0,3.4,.25,"#b5342c","#f8e8c4"),[7.4,5.2]}});var pg={masa(i,t){return Es(i,0,0,t),[.75,1.15]},tabure(i,t){return dl(i,0,0,t.c||0),[.35,.6]},cadir(i,t){let e=(t.p==null?8:t.p)/8,n=K("cadirb",{color:13136938,roughness:.9,side:jt,normalMap:mt(dt.plas,4,3),normalScale:new ct(1.2,1.2)}),s=K("cadiri",{color:3809296,roughness:1,side:jt}),r=.12+1.42*e,o=1.35,a=2.3,c=[],l=(m,p,A)=>c.push(...m,...p,...A),h=9;for(let m of[-1,1])for(let p=0;p<h;p++)for(let A=0;A<h;A++){let S=(T,y)=>{let g=Math.sin(T*Math.PI)*Math.sin(y*Math.PI)*.09*(1.4-e);return[m*o*(1-y)-m*g,r*y-g*.6+.01,-a*T]},M=S(p/h,A/h),E=S((p+1)/h,A/h),b=S((p+1)/h,(A+1)/h),w=S(p/h,(A+1)/h);l(M,E,b),l(M,b,w)}let f=new ve;f.setAttribute("position",new Jt(new Float32Array(c),3)),f.setAttribute("uv",new Jt(new Float32Array(c.length/3*2).map((m,p)=>c[Math.floor(p/2)*3+(p%2?1:2)]*.6),2)),f.computeVertexNormals(),i.add(new Z(f,n));let u=[],d=[-o,.01,-a,o,.01,-a,0,r,-a];u.push(...d,-o,.01,0,-.42,.01,.02,0,r,0,o,.01,0,.42,.01,.02,0,r,0);let x=new ve;x.setAttribute("position",new Jt(new Float32Array(u),3)),x.setAttribute("uv",new Jt(new Float32Array(18),2)),x.computeVertexNormals(),i.add(new Z(x,n));let _=new ve;if(_.setAttribute("position",new Jt(new Float32Array([-.42,.01,-.05,.42,.01,-.05,0,r*.985,-.05]),3)),_.computeVertexNormals(),i.add(new Z(_,s)),e>.4){Ct(i,hr(),[0,0,.03],[0,r+.12,.03],.022);for(let m of[-1,1])Ct(i,B.white(),[0,r,0],[m*1.75,0,.7],.007),Ct(i,B.steel(),[m*1.75,0,.7],[m*1.8,.14,.74],.014)}return i.rotation.y=-.5,[2.3,1.95]},odun(i){let t=hn();for(let e=0;e<11;e++){let n=e/11*6.283,s=ft(i,K("tas2",{color:9143160,roughness:.95,normalMap:mt(dt.bark,1,1)}),.11,Math.cos(n)*.46,.05,Math.sin(n)*.46,.75);s.rotation.y=e}for(let e=0;e<6;e++){let n=e/6*6.283;Bi(i,t,[Math.cos(n)*.36,.05,Math.sin(n)*.36],[Math.cos(n)*.03,.4,Math.sin(n)*.03],.055,.04)}return ft(i,Lt("kor",16738840,.6,{emissive:16730632,emissiveIntensity:1.6}),.2,0,.05,0,.45),[.62,.6]},demlik(i){let t=K("emaye",{color:3104646,roughness:.25});for(let n of[-1,1])Ct(i,B.dark(),[n*.5,0,0],[0,1.15,0],.016);Ct(i,B.dark(),[0,0,-.4],[0,1.15,0],.016),Ct(i,B.dark(),[0,1.1,0],[0,.82,0],.006),ft(i,t,.14,0,.62,0,.92),wt(i,t,.07,.09,.05,0,.75,0,20),ft(i,B.black(),.02,0,.79,0),Ct(i,t,[.11,.6,0],[.24,.72,0],.02);let e=new Z(new _e(.11,.009,8,24,3.14),B.black());return e.position.set(0,.74,0),i.add(e),[.6,1.25]},kutuk(i){let t=new Z(new ae(.2,.22,1.3,20),hn());t.rotation.z=Math.PI/2,t.position.set(0,.2,0),i.add(t);for(let e of[-1,1]){let n=new Z(new Dn(.2,22),K("kesit",{color:13212258,roughness:.85}));n.rotation.y=e*Math.PI/2,n.position.set(e*.652,.2,0),i.add(n)}return[.8,.5]}};rn.sm=(i,t)=>{let e=new Et;return e.userData.E=pg[t.k](e,t),e};var mg={};rn.scene=(i,t)=>{let e=new Et,n=xl[t.k](e,t.o||{});return mg[t.k]=n,e.userData.W=5,e.userData.S=n,e};var uh={canavar:{d:1513498,t:9314074,l:15131352},emektar:{d:2827812,t:8014376,l:14208436},sport:{d:1381655,t:10361631,l:1842464},cabrio:{d:1776154,t:9067062,l:2237221},bus:{d:3817544,t:5857900,l:13225168},van:{d:3027254,t:5002075,l:12895944},def:{d:2303273,t:7304572,l:12434098}};function gg(i,t,e,n,s,r){let o=s||-1,a=new Et,c=new Di;c.environment=lr,c.environmentIntensity=n?.35:.8;let l=new hi(16773336,n?.12:2.1);l.position.set(-2,5,-3),c.add(l);let h=new hi(16771532,n?.1:.55);h.position.set(1,1.5,4),c.add(h),c.add(new Oi(13624063,4865072,n?.12:.5));let f=.577,u=(U,N)=>U*f*i*N,d=(U,N)=>U*f*N,x=K("chr",{color:15133164,roughness:.12,metalness:1}),_=K("ivory",{color:15327172,roughness:.35}),m=qe(e,{roughness:.38}),p=new qt({color:2892059,roughness:.62,normalMap:mt(dt.plas,14,5),normalScale:new ct(2.2,2.2)}),A=new qt({color:14273970,roughness:.95,normalMap:mt(dt.plas,10,10),normalScale:new ct(1.4,1.4)}),S=te(1024,128),M=S.getContext("2d");M.fillStyle="#6b3c1e",M.fillRect(0,0,1024,128);let E=Re(31);for(let U=0;U<150;U++){let N=E()*128,O=E()*6;M.strokeStyle=E()<.55?"rgba(38,17,7,"+(.12+E()*.3)+")":"rgba(190,120,66,"+(.08+E()*.2)+")",M.lineWidth=.6+E()*2.2,M.beginPath();for(let k=0;k<=1024;k+=16)M.lineTo(k,N+Math.sin(k*.006+O)*7+Math.sin(k*.021+O*2)*2.2);M.stroke()}for(let U=0;U<4;U++){let N=E()*1024,O=30+E()*70;for(let k=9;k>0;k--)M.strokeStyle="rgba(40,18,8,.32)",M.beginPath(),M.ellipse(N,O,k*4.6,k*1.9,.05,0,7),M.stroke()}let b=new ge(S);b.colorSpace=re;let w=new We({map:b,roughness:.34,clearcoat:1,clearcoatRoughness:.12}),T=4.6,y=(U,N,O,k,J,lt,W)=>{let j=new Z(new Fe(N,O),U);return j.position.set(k,J,lt),j.rotation.x=W||0,a.add(j),j};{let U=new xe;U.moveTo(1.1,-.37),U.quadraticCurveTo(2,-.35,2.55,-.6),U.lineTo(1.1,-.9);let N=_n(U,1.72,.1,6);a.add(new Z(N,m)),C(a,x,.014,.012,1.25,0,-.352,-1.75).rotation.x=-.05;for(let O of[-.75,.2])Ct(a,B.black(),[O,-.36,-1.32],[O+.62,-.31,-1.3],.007);for(let O=0;O<26;O++)C(a,B.black(),.05,.004,.05,-1.05+O*.084,-.372,-1.16)}let g=a;{let U=new Et;U.position.y=.13,g.add(U);let N=(O,k,J,lt,W,j,it)=>{let tt=new Z(new Fe(k,J),O);return tt.position.set(lt,W,j),tt.rotation.x=it||0,U.add(tt),tt};{let O=new xe;O.moveTo(1.06,-.47),O.quadraticCurveTo(1,-.405,.88,-.39),O.quadraticCurveTo(.755,-.38,.745,-.415),O.quadraticCurveTo(.74,-.448,.775,-.452),O.lineTo(1.06,-.6),U.add(new Z(_n(O,T,.02,3),p));let k=new xe;k.moveTo(1,-.44),k.lineTo(.775,-.445),k.lineTo(.755,-.6),k.quadraticCurveTo(.75,-.66,.8,-.68),k.lineTo(1,-.72),U.add(new Z(_n(k,T,.01,2),m))}C(U,w,T,.062,.012,0,-.507,-.758).rotation.x=.13;for(let O of[-.472,-.543])C(U,x,T,.0055,.016,0,O,-.754).rotation.x=.13;for(let O=0;O<130;O++)C(U,_,.016,.003,.004,-2.2+O*.034,-.4,-.742);{let O=-o*.2,k=-.507,J=-.738,lt=te(512,128),W=lt.getContext("2d"),j=W.createLinearGradient(0,0,0,128);j.addColorStop(0,"#f6e8bd"),j.addColorStop(1,"#e2c27c"),W.fillStyle=j,W.fillRect(0,0,512,128),W.fillStyle="#3a2a16",W.font="700 30px AK,Arial,sans-serif",W.textAlign="center",["55","70","90","110","140","160"].forEach((vt,pt)=>W.fillText(vt,50+pt*82,44)),["88","92","96","100","104","108"].forEach((vt,pt)=>W.fillText(vt,50+pt*82,112));for(let vt=0;vt<50;vt++)W.fillRect(14+vt*10,58,2,vt%5?8:16);W.fillStyle="#c22018",W.fillRect(318,6,5,116);let it=new ge(lt);it.colorSpace=re;let tt=new Et;tt.position.set(O,k,J),tt.rotation.x=.13-.13,U.add(tt),C(tt,x,.33,.088,.02,0,0,0),C(tt,K("rface",{color:1381135,roughness:.4}),.318,.076,.024,0,0,0);let xt=new Z(new Fe(.168,.036),new qt({map:it,emissive:16777215,emissiveMap:it,emissiveIntensity:n?.75:.12,roughness:.3}));xt.position.set(0,.014,.0135),tt.add(xt);for(let vt=0;vt<5;vt++)C(tt,_,.027,.014,.014,-.066+vt*.033,-.022,.016);for(let vt of[-1,1]){let pt=wt(tt,x,.022,.025,.022,vt*.124,0,.022,28);pt.rotation.x=Math.PI/2;let Dt=wt(tt,_,.013,.014,.034,vt*.124,0,.022,20);Dt.rotation.x=Math.PI/2}}for(let O=0;O<4;O++){let k=-o*.2-.11+O*.075,J=wt(U,x,.007,.007,.03,k,-.595,-.74,12);J.rotation.x=Math.PI/2;let lt=wt(U,O===3?B.black():_,.0145,.0125,.017,k,-.595,-.718,20);lt.rotation.x=Math.PI/2}{C(U,B.black(),.62,.003,.004,1.05,-.565,-.749),C(U,B.black(),.003,.09,.004,.74,-.61,-.748);let O=wt(U,x,.017,.017,.016,1.05,-.6,-.742,24);O.rotation.x=Math.PI/2;let k=te(512,128),J=k.getContext("2d");J.font="italic 700 92px Georgia,'Times New Roman',serif",J.textAlign="center",J.textBaseline="middle",J.fillStyle="#f3f5f6",J.strokeStyle="#4c5358",J.lineWidth=5;let lt=r==="tosba"?"Tosba\u011Fa":"Emektar";J.strokeText(lt,256,64),J.fillText(lt,256,64);let W=new ge(k);W.colorSpace=re,N(new qt({map:W,transparent:!0,metalness:.6,roughness:.25}),.2,.05,.86,-.507,-.744)}for(let O of[-o*.5,o*.95]){let k=new Et;k.position.set(O,-.507,-.742),U.add(k);let J=new Z(new _e(.036,.006,10,36),x);k.add(J);let lt=wt(k,B.black(),.034,.034,.012,0,0,-.002,30);lt.rotation.x=Math.PI/2;for(let W=-2;W<=2;W++)C(k,K("vfin",{color:3882819,roughness:.4,metalness:.6}),2*Math.sqrt(.00116-W*W*15e-5),.003,.01,0,W*.012,.006)}{let O=te(256),k=O.getContext("2d");k.translate(128,128),k.strokeStyle=k.fillStyle="#fffdf5",k.lineWidth=5;for(let W of[30,62,92])k.beginPath(),k.arc(0,0,W,0,7),k.stroke();for(let W=0;W<18;W++){let j=W/18*6.283;k.beginPath(),k.moveTo(Math.cos(j)*30,Math.sin(j)*30),k.lineTo(Math.cos(j)*92,Math.sin(j)*92),k.stroke(),k.beginPath(),k.arc(Math.cos(j)*105,Math.sin(j)*105,15,0,7),k.stroke(),k.beginPath(),k.arc(Math.cos(j)*77,Math.sin(j)*77,7,0,7),k.fill()}k.beginPath(),k.arc(0,0,20,0,7),k.fill();let J=new ge(O);J.colorSpace=re;let lt=N(new qt({map:J,transparent:!0,roughness:.95,side:jt}),.34,.24,-.62,-.383,-.87,-1.4)}ft(U,B.yellow(),.024,-.62,-.362,-.87,.85),ft(U,Lt("duck",16761358,.4),.016,-.62,-.33,-.862);{let O=Te(U,B.amber(),.007,.016,-.62,-.331,-.844);O.rotation.x=1.57}}{let U=a;{let N=new Et;N.position.x=o*.26*f*i*.735,U.add(N);{let k=d(-.71,.735),J=new xe;J.moveTo(-.225,-.088),J.lineTo(-.222,.045),J.quadraticCurveTo(-.215,.094,-.16,.096),J.lineTo(.16,.096),J.quadraticCurveTo(.215,.094,.222,.045),J.lineTo(.225,-.088),J.lineTo(-.225,-.088);let lt=new Ge(J,{depth:.2,bevelEnabled:!0,bevelSize:.01,bevelThickness:.012,bevelSegments:4,curveSegments:14}),W=new Z(lt,p);W.position.set(0,k,-.735-.19),N.add(W);let j=new Z(lt.clone(),new qt({color:1709330,roughness:.5,normalMap:mt(dt.plas,8,8)}));j.scale.set(.93,.88,.02),j.position.set(0,k,-.735+.024),N.add(j);let it=f*.735,tt=.02*it;for(let[xt,vt]of[[0,7.4],[-15.5,6.2],[15.5,6.2]]){let pt=new Z(new _e(vt*tt*1.02,.0042,10,56),x);pt.position.set(xt*tt,k,-.735+.03),N.add(pt)}for(let xt of[-7.9,7.9])for(let vt of[6.3,-6.2]){let pt=wt(N,x,.0036,.0036,.004,xt*tt*1,k+vt*tt,-.705,12);pt.rotation.x=Math.PI/2}}for(let O of[-1,1])Ct(N,x,[O*.1,-.4,-.7],[O*.29,-.345,-.66],.006),ft(N,_,.014,O*.295,-.344,-.659)}}for(let U of[-1,1]){let N=C(a,m,.1,.05,1.1,U*u(1,.62),-.33,-.35);N.rotation.y=U*-.35;let O=C(a,p,.12,.2,1.1,U*u(1.04,.62),-.455,-.35);O.rotation.y=U*-.35;let k=C(a,x,.012,.008,.9,U*u(.94,.62),-.305,-.35);k.rotation.y=U*-.35}let v=1,R=u(.95,v),I=u(.84,.62);for(let U of[-1,1])Ct(a,m,[U*R,-.45,-v-.02],[U*I,.4,-.64],.027),Ct(a,A,[U*R*1.03,-.45,-v+.03],[U*I*1.03,.4,-.6],.03),Ct(a,B.black(),[U*R*.985,-.42,-v-.03],[U*I*.985,.37,-.66],.008);{let U=C(a,A,5,.05,.7,0,d(1.035,.62),-.45);U.rotation.x=.05,C(a,x,5,.006,.01,0,d(.985,.7),-.7);for(let N of[-1,1]){let O=new Z(new Ne(.4,.016,.13),A);O.position.set(N*.34,d(.965,.66),-.66),O.rotation.x=-.3,a.add(O),Ct(a,x,[N*.14,d(.99,.68),-.7],[N*.54,d(.99,.68),-.7],.004)}}Ct(a,x,[0,.42,-.8],[0,d(.83,.8),-.8],.008),c.add(a);let D=Math.min(1e3,t),H=Math.round(D*i);Ie.setSize(H,D,!1),Ie.setClearColor(0,0);let V=new ze(60,i,.05,20);V.updateMatrixWorld(),Ie.render(c,V);let $=te(H,D);return $.getContext("2d").drawImage(Ie.domElement,0,0),Xe(a),$}function xg(i,t,e,n,s,r){if(e==="emektar"||e==="tosba"||e==="canavar")return gg(i,t,n,s,r,e);let o=new Et,a=uh[e]||uh.def,c=new Di;c.environment=lr,c.environmentIntensity=s?.5:.75;let l=new hi(16773336,s?.15:1.9);l.position.set(-2,5,-4),c.add(l),c.add(new Oi(13624063,4208687,s?.12:.55));let h=.577,f=(g,v)=>g*h*i*v,u=(g,v)=>g*h*v,d=new qt({color:a.d,roughness:.82,normalMap:mt(dt.plas,10,4),normalScale:new ct(1.6,1.6)}),x=e==="emektar"?new We({color:a.t,roughness:.35,clearcoat:.8,normalMap:mt(dt.bark,.4,4),normalScale:new ct(.3,.3)}):new qt({color:a.t,roughness:.32,metalness:e==="sport"?.2:.75}),_=new qt({color:a.l,roughness:.95,normalMap:mt(dt.plas,8,8)}),m=e==="bus",p=4.6;if(!m){let g=qe(n),v=new xe,R=e==="van"?.5:1;v.moveTo(1.1,-.36),v.lineTo(1.25,-.34),v.quadraticCurveTo(1.9,-.36,1.25+1.35*R,-.62),v.lineTo(1.1,-.9);let I=_n(v,1.75,.1,5);o.add(new Z(I,g));for(let D of[-.42,.42]){let H=C(o,g,.05,.03,1*R,D,-.345,-1.25-.5*R);H.rotation.x=-.1}}{let g=new xe;g.moveTo(1.3,-.44),g.quadraticCurveTo(1,-.36,.86,-.355),g.quadraticCurveTo(.76,-.36,.74,-.42),g.lineTo(.72,-.5),g.lineTo(.62,-.56),g.lineTo(.6,-1.4),g.lineTo(1.3,-1.4);let v=_n(g,p,.02,2);o.add(new Z(v,d))}C(o,x,p,.035,.02,0,-.475,-.722);let A=m?1.15:1;{let R=u(-.7,.76),I=new xe;I.moveTo(-.215*A,-.09),I.lineTo(-.2*A,.05),I.quadraticCurveTo(-.17*A,.1,0,.105),I.quadraticCurveTo(.17*A,.1,.2*A,.05),I.lineTo(.215*A,-.09),I.lineTo(-.215*A,-.09);let D=new Ge(I,{depth:.2,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:3}),H=new Z(D,d);H.position.set(0,R,-.76-.17),o.add(H);let V=new Z(D.clone(),new qt({color:461067,roughness:.25}));V.scale.set(.9,.84,.02),V.position.set(0,R-.003,-.76+.045),o.add(V)}for(let g of[-1,1]){Ct(o,B.black(),[g*.1,-.47,-.7],[g*.335,-.42,-.66],.011);let v=wt(o,B.dark(),.016,.016,.05,g*.325,-.422,-.662);v.rotation.z=1.35*g}for(let g of[-.62,.36,.86,-1.05]){C(o,x,.2,.085,.02,g,-.535,-.68).rotation.x=-.9;for(let v=0;v<4;v++)C(o,B.black(),.18,.011,.024,g,-.518-v*.012,-.694+v*.017).rotation.x=-.9}for(let g=0;g<46;g++)C(o,B.black(),.028,.004,.06,-1.6+g*.071,-.392,-1.12);{let g=new qt({color:e==="sport"?12723755:e==="emektar"?13281655:9146518,roughness:.8});for(let v=0;v<110;v++)C(o,g,.022,.004,.005,-2+v*.0365,-.43,-.735)}{let g=_n((()=>{let v=new xe;return v.moveTo(.4,-.72),v.lineTo(.7,-.6),v.lineTo(.7,-1.4),v.lineTo(.4,-1.4),v})(),.5,.02,2);g.translate(.52,0,0),o.add(new Z(g,d))}for(let g of[-.75,.2])Ct(o,B.black(),[g,-.36,-1.32],[g+.62,-.32,-1.3],.008);for(let g of[-1,1]){let v=C(o,d,.12,.1,1.1,g*f(1.02,.62),-.44,-.35);v.rotation.y=g*-.35;let R=C(o,x,.02,.02,.8,g*f(.93,.62),-.4,-.35);R.rotation.y=g*-.35}{C(o,B.trim(),.3,.075,.02,.36,-.5,-.69).rotation.x=-.35;for(let v=0;v<5;v++)C(o,v===2?B.red():B.dark(),.035,.028,.012,.26+v*.05,-.498,-.69+.014).rotation.x=-.35}C(o,x,.55,.012,.01,.95,-.64,-.6);for(let g=0;g<3;g++){let v=wt(o,B.steel(),.028,.03,.03,.27+g*.09,-.6,-.605);v.rotation.x=Math.PI/2}let S=1,M=f(.93,S),E=f(.8,.62);for(let g of[-1,1])Ct(o,_,[g*M,-.45,-S],[g*E,.4,-.62],m?.05:.038),Ct(o,d,[g*M,-.45,-S+.02],[g*f(1.25,.7),-.42,-.45],.06);{let g=C(o,_,5,.05,.7,0,u(1.03,.62),-.45);g.rotation.x=.05;for(let v of[-1,1]){let R=C(o,_,.42,.016,.16,v*.3,u(.965,.66),-.66);R.rotation.x=-.35}}if(Ct(o,B.black(),[0,.42,-.8],[0,u(.83,.8),-.8],.012),e==="emektar")for(let g of[-.5]){let v=ft(o,B.yellow(),.02,g,-.335,-.95);ft(o,Lt("duck",16761358,.4),.014,g,-.309,-.945);let R=Te(o,B.amber(),.006,.014,g,-.31,-.93);R.rotation.x=1.57}c.add(o);let b=Math.min(900,t),w=Math.round(b*i);Ie.setSize(w,b,!1),Ie.setClearColor(0,0);let T=new ze(60,i,.05,20);T.position.set(0,0,0),T.updateMatrixWorld(),Ie.render(c,T);let y=te(w,b);return y.getContext("2d").drawImage(Ie.domElement,0,0),Xe(o),y}function _g(i,t,e,n){let s=new Et,r=new Di;r.environment=lr,r.environmentIntensity=n?.25:.8;let o=new hi(16773336,n?.2:2);o.position.set(-2,5,4),r.add(o),r.add(new Oi(13624063,4208687,n?.15:.6));let a=i==="emektar"||i==="tosba"||i==="canavar",c=i==="bus",l=new qt({color:a?1973017:1710878,roughness:.55,normalMap:mt(dt.plas,24,2),normalScale:new ct(1.5,1.5)}),h=B.steel(),f=new qt({color:a?2827812:2105894,roughness:.5});if(a){let m=new We({color:1380623,roughness:.28,clearcoat:.8}),p=K("chr",{color:15133164,roughness:.12,metalness:1});s.add(new Z(new _e(1,.046,18,90),m));for(let y=0;y<40;y++){let g=y/40*6.283,v=new Z(new Me(.03,10,8),m);v.position.set(Math.cos(g)*.972,Math.sin(g)*.972,-.022),s.add(v)}for(let y of[-.16,Math.PI+.16]){for(let v of[-.035,.035]){let R=C(s,p,.94,.03,.03,Math.cos(y)*.5-Math.sin(y)*v,Math.sin(y)*.5+Math.cos(y)*v,-.05);R.rotation.z=y}let g=C(s,m,.16,.12,.05,Math.cos(y)*.92,Math.sin(y)*.92,-.03);g.rotation.z=y}let A=new Z(new _e(.56,.02,12,60,Math.PI*1.16),p);A.rotation.z=Math.PI-.25,A.position.z=.01,s.add(A);let S=wt(s,m,.21,.25,.13,0,0,0,44);S.rotation.x=Math.PI/2;let M=new Z(new _e(.2,.016,10,48),p);M.position.z=.068,s.add(M);let E=te(128),b=E.getContext("2d");b.fillStyle="#8f1a1c",b.fillRect(0,0,128,128),b.fillStyle="#f2efe6",b.font="italic 700 92px Georgia,serif",b.textAlign="center",b.textBaseline="middle",i==="tosba"?(b.font="700 44px AK,Arial,sans-serif",b.fillText("YMY",64,68)):b.fillText("E",60,68);let w=new ge(E);w.colorSpace=re;let T=new Z(new Dn(.185,40),new We({map:w,roughness:.25,clearcoat:1}));T.position.z=.068,s.add(T)}if(!a){s.add(new Z(new _e(1,a?.055:.085,16,72),l));let m=a?[.12,Math.PI-.12,-Math.PI/2]:c?[.35,Math.PI-.35,-.7,Math.PI+.7]:[.05,Math.PI-.05,-Math.PI/2];for(let p of m){let A=C(s,a?h:f,.98,a?.075:.17,.05,Math.cos(p)*.5,Math.sin(p)*.5,-.03);A.rotation.z=p}{let p=wt(s,f,a?.24:.33,a?.28:.37,.14,0,0,.02,40);p.rotation.x=Math.PI/2;let A=new Z(new _e(a?.24:.33,.018,8,40),h);A.position.z=.09,s.add(A)}C(s,i==="sport"?B.red():B.white(),.05,.12,.17,0,1,.02);{let p=K("badge",{color:14212578,metalness:1,roughness:.2}),A=new xe;A.moveTo(0,.1),A.lineTo(.075,-.07),A.lineTo(.035,-.07),A.lineTo(0,.02),A.lineTo(-.035,-.07),A.lineTo(-.075,-.07),A.lineTo(0,.1);let S=new Ge(A,{depth:.02,bevelEnabled:!1}),M=new Z(S,p);if(M.position.z=.1,s.add(M),!a)for(let E of[-.56,.56]){C(s,B.black(),.2,.11,.05,E,.02,.02);for(let b=0;b<2;b++)C(s,p,.05,.02,.06,E-.045+b*.09,.02,.025)}}}let u=new qt({color:new Xt(t),roughness:.6}),d=new qt({color:new Xt(e),roughness:.9,normalMap:mt(dt.plas,4,4)});for(let m of[-1,1]){let p=m<0?Math.PI-.42:.42,A=Math.cos(p),S=Math.sin(p),M=-Math.sin(p)*m,E=Math.cos(p)*m,b=new Z(new Me(.17,20,14),u);b.position.set(A*1.08,S*1.08-.05,.02),b.scale.set(.95,1.25,.8),s.add(b);for(let T=0;T<4;T++){let y=(T-1.5)*.092,g=new Z(new Me(.06,12,10),u);g.scale.set(1.9,.82,1.05),g.rotation.z=p,g.position.set(A*1+M*y,S*1+E*y,.115),s.add(g)}let w=new Z(new Me(.055,12,10),u);w.scale.set(.95,2.2,.95),w.rotation.z=p-m*.9,w.position.set(A*.86,S*.86+.1,.09),s.add(w)}r.add(s),Ie.setSize(512,512,!1),Ie.setClearColor(0,0);let x=new ze(20,1,.1,40);x.position.set(0,0,7.6),x.lookAt(0,0,0),x.updateMatrixWorld(),Ie.render(r,x);let _=te(512,512);return _.getContext("2d").drawImage(Ie.domElement,0,0),Xe(s),_}var fi={},fh={cab(i,t,e,n,s){let r="c"+i.toFixed(2)+t+e+n+fn+s;if(fi.ck!==r)try{fi.c=xg(i,t,e,n,fn,s),fi.ck=r}catch(o){return console.error("cab",o),null}return fi.c},wheel(i,t,e){let n="w"+i+t+e+fn;if(fi.wk!==n)try{fi.w=_g(i,t,e,fn),fi.wk=n}catch(s){return console.error("wheel",s),null}return fi.w}},ki=new Map,pi=new Map,Io=0,Po=0,fn=!1;function sn(i,t,e,n,s,r,o,a,c){let l=new Et;if(l.scale.setScalar(1/t),l.add(i),l.rotation.y=r+(c?Math.PI:0),Jn.add(l),c){let v=i.userData.L;i.position.z=v}else i.position.z=0;let h=9,f=e*2,u=n+s,d=window.AK_HQ&&a>=180?1100:512,x=window.AK_HQ&&a>=180?1.8:1,_=Math.min(d,Math.round(a*x*f)),m=Math.min(d,Math.round(a*x*u));An.position.set(0,Math.sin(o)*h,Math.cos(o)*h),An.up.set(0,1,0),An.lookAt(0,0,0);let p=1;An.projectionMatrix.makePerspective(-e*p/h,e*p/h,s*p/h,-n*p/h,p,60),An.projectionMatrixInverse.copy(An.projectionMatrix).invert(),An.near=p,An.updateMatrixWorld(),or.position.set(5,9,7),or.intensity=fn?.35:2.6,ll.intensity=fn?.4:.55,Jn.environmentIntensity=fn?.42:.95;for(let[v,R,I]of[["tail",.55,2.4],["vmstop",.5,2.4],["head",1.1,4],["vmfar",.9,4],["winL",1.6,2.6],["lbR",1.1,3],["lbB",1.3,3.4],["yellow",.5,1.5]])fe[v]&&(fe[v].emissiveIntensity=fn?I:R);Ie.setSize(_,m,!1),Ie.setClearColor(0,0),Ie.render(Jn,An);let A=te(_,m);A.getContext("2d").drawImage(Ie.domElement,0,0);let M=v=>{let R=new G(...v).applyMatrix4(i.matrixWorld).project(An);return[R.x*e,(R.y+1)/2*u-n]},E=i.userData,b={c:A,ext:e,lo:n,hi:s,px:a*x};if(!c&&E.tl){b.tl=[M([-E.tl[0],E.tl[1],E.tl[2]]),M([E.tl[0],E.tl[1],E.tl[2]])],b.pl=M(E.pl),b.ex=M(E.ex);let v=M([E.pl[0]+.26,E.pl[1],E.pl[2]]);b.pw=Math.abs(v[0]-b.pl[0])*2}!c&&E.ta&&(b.ta=[-1,1].map(v=>M([v*E.ta[0],E.ta[1],E.ta[2]]))),E.fl&&(b.fl=[1].map(v=>{let[R,I,D]=E.fl;return[M([v*R,I,D]),M([v*R,I-.25,D]),M([v*(R+.42),I,D+.22])]})),E.lb&&(b.lb=[M([-E.lb[0],E.lb[1],E.lb[2]]),M(E.lb)]),Jn.remove(l),l.remove(i);let w=te(Math.max(8,_>>2),Math.max(8,m>>2)),T=w.getContext("2d"),y=te(_>>1,m>>1);return y.getContext("2d").drawImage(A,0,0,y.width,y.height),T.drawImage(y,0,0,w.width,w.height),b.s=w,b.m=y,b}var dh=0,Cs=0,ph={},yg=i=>ph[i]||(ph[i]=Object.assign(i==="cyl"?new ae(.5,.5,1,14):i==="sph"?new Me(.5,14,10):i==="cone"?new js(.5,1,14):i==="pris"?vg():new Ne(1,1,1),{keep:!0}));function vg(){let i=new xe;i.moveTo(-.5,0),i.lineTo(.5,0),i.lineTo(0,1),i.closePath();let t=new Ge(i,{depth:1,bevelEnabled:!1});return t.translate(0,0,-.5),t}var Mg={duvar:()=>fe.k_duvar||(fe.k_duvar=Vi(new qt({color:16777215,map:mt(dt.wallC,1,1,!0)}),"siva",{rough:1,n:.9})),tugla:()=>fe.k_tugla||(fe.k_tugla=Vi(new qt({color:16777215}),"tugla",{map:1})),kiremit:()=>K("k_kiremit",{color:16777215,roughness:.8,map:mt(dt.tileC,3,2,!0),normalMap:mt(dt.tile,3,2),normalScale:new ct(1.6,1.6)}),cam:()=>K("k_cam",{color:16777215,roughness:.08,metalness:.35,envMapIntensity:1.4}),isik:()=>fe.k_isik||(fe.k_isik=new Li({color:16777215})),mat:()=>K("k_mat",{color:16777215,roughness:.85}),metal:i=>fe["k_metal"+i]||(fe["k_metal"+i]=Vi(new qt({color:16777215,roughness:.38,metalness:.8}),"pas",{over:1,cyl:i})),pasli:i=>fe["k_pasli"+i]||(fe["k_pasli"+i]=Vi(new qt({color:16777215,roughness:.5,metalness:.7}),"pas2",{over:1,cyl:i})),kepenk:()=>K("k_kepenk",{color:16777215,roughness:.5,metalness:.6,normalMap:(()=>{let i=mt(dt.corr,1,2.4);return i.rotation=Math.PI/2,i})()}),kumas:()=>K("k_kumas",{color:16777215,roughness:.92,normalMap:mt(dt.corr,2,1)})};function Fo(){let i=new Map,t=new Xt;return{add:(s,r,o,a,c,l,h,f,u)=>{let d=s+"|"+(u&&u.g||"box"),x=i.get(d);x||i.set(d,x=[]),x.push([o,a,c,l,h,f,r,u&&u.rx||0,u&&u.ry||0,u&&u.rz||0])},done:s=>{let r=new le,o=new G,a=new G,c=new gn,l=[new G(1,0,0),new G(0,1,0),new G(0,0,1)],h=new gn,f=0;for(let[u,d]of i){let[x,_]=u.split("|"),m=new ys(yg(_),Mg[x](_==="cyl"?1:0),d.length);d.forEach((p,A)=>{c.identity();for(let S=0;S<3;S++)p[7+S]&&c.multiply(h.setFromAxisAngle(l[S],p[7+S]));m.setMatrixAt(A,r.compose(o.set(p[3],p[4],p[5]),c,a.set(p[0],p[1],p[2]))),m.setColorAt(A,t.set(p[6]))}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,m.frustumCulled=!1,s.add(m),f+=d.length}return s.userData.inst=[i.size,f],s}}}var bg=["#d9c7a6","#c98a6b","#a9bcc6","#e6dcc0","#b5624a","#c5cfae","#8fa7a0","#e0b98a","#cfc8c2","#d69a9a","#93a3bd","#e7d28c","#b7a58f","#a8543e","#dfe3de","#7f9a86"],wg=["#8a5a3c","#efe4d2","#55707e","#a34f38","#ecdcc4","#66805a","#e2e4da","#7c5238","#5f6d78","#f1e6de","#e4e6ea","#7d6b34","#e9e0d0","#e8d2b4","#5b6a72","#ecead8"],Sg=[[4,8,7],[3,4,5.6],[8,12,8],[4,6,7.4],[9,12,6.4],[3,6,6.2]];function Sh(i){let t=i%6,e=i/6|0,[n,s,r]=Sg[t],o=s-n+1,a=n+(e*3+t)%o,c=(i*5+e)%16,l=t===3?3.2:2.85;return{t,q:e,fl:a,W:r,c,h:l,H:a*l}}var mh=["#ffffff","#ffe2bd","#d9c4bd","#ffd2bc"],gh=["BAKKAL","BERBER","FIRIN","ECZANE","TERZ\u0130","KASAP","MANAV","KIRTAS\u0130YE","\xC7AY OCA\u011EI","T\xDCP\xC7\xDC","LOKANTA","KURUYEM\u0130\u015E","SAAT\xC7\u0130","\xC7\u0130\xC7EK\xC7\u0130","NALBUR","PASTANE","G\xD6ZL\xDCK\xC7\xDC","TUHAF\u0130YE","KAHVEHANE","FOTO\u011ERAF\xC7I","P\u0130DEC\u0130","AYAKKABICI","HALICI","TERL\u0130K\xC7\u0130"],xh=["#b5342c","#1f6e8c","#2f7d4f","#d08a1e","#5a3a6a","#24405e","#8a2f4a","#3c3c3c"];function al(i,t,e,n,s,r,o){let a=te(256,56),c=a.getContext("2d");c.fillStyle=e,c.fillRect(0,0,256,56),c.fillStyle="#fff8e6",c.font="700 38px AK,Arial,sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(t,128,31,236);let l=new ge(a);l.colorSpace=re;let h=new Z(new Fe(r,.52),new qt({map:l,roughness:.6,emissive:o?16777215:0,emissiveMap:o?l:null,emissiveIntensity:.75}));h.position.set(n,s,.2),i.add(h)}rn.bina=(i,t)=>{let e=new Et,{t:n,q:s,fl:r,W:o,c:a,h:c,H:l}=Sh(i),h=Re(i*97+31),f=Fo(),u=f.add,d=6,x=mh[s%4],_=n===5?x:bg[a],m=wg[a],p=n===5?"tugla":"duvar",A=n===5||n===0&&s%2===1||n===4&&s%2===0,S=N=>A?"tugla":p,M=()=>A?x:m,E="#dedad0",b=n===1?"#5a3f2c":n===3?"#3a4147":"#f1f0ea",w="#3a3d41",T=t.lit,y=["#ffd894","#ffcb7a","#ffe6b8","#f7b560","#cfe0ff","#ffdca0","#e99b4c"],g=["#2c4252","#33495a","#26394a","#3c5360","#2f4048"],v=N=>N[Math.floor(h()*N.length)],R=[];for(let N=0;N<=r;N++)R.push(n===3?h()<.22?.85:.04:.2+h()*.55);let I=(N,O,k,J,lt,W,j)=>{let it=T&&h()<R[W],tt=j?.12:.08;return u(it?"isik":"cam",it?n===3?"#e6efff":v(y):v(g),j?tt:J,lt,j?J:tt,N,O,k),it},D=(N,O,k,J,lt,W)=>{let j=W||0;u("mat",b,k+.16,J+.16,.12,N,O,j+.02);let it=I(N,O,j+.05,k,J,lt),tt=h();if(tt<.7){let xt=it?["#ffe9c0","#f3c98a","#ffd9d0"][Math.floor(tt*4)]||"#ffe9c0":["#d8d0be","#b8a58a","#9fb0b4"][Math.floor(tt*4)]||"#d8d0be";for(let vt of[-1,1]){let pt=k*(.14+h()*.2);u(it?"isik":"mat",it?"#"+new Xt(xt).multiplyScalar(.72).getHexString():xt,pt,J*.96,.01,N+vt*(k/2-pt/2),O,j+.1)}}else tt<.8&&n!==3&&u("mat","#c9c4b8",k,J*(.3+h()*.5),.02,N,O+J*.3,j+.1);u("mat",b,.05,J,.04,N,O,j+.11),u("mat",E,k+.3,.08,.24,N,O-J/2-.1,j+.1)},H=(N,O,k)=>{let J=h();if(J<.24){u("metal","#c8ccd0",1.7,.02,.02,N,O+.75,k+.1);for(let lt=0;lt<5;lt++){let W=.35+h()*.4;u("mat",["#e9e6df","#b5382c","#3f6f9a","#e0b23a","#8a6a9a","#5f8f6a"][Math.floor(h()*6)],.26,W,.015,N-.66+lt*.33,O+.74-W/2,k+.1)}}else if(J<.45)for(let lt=0;lt<4;lt++)u("mat","#a8542e",.2,.18,.2,N-.6+lt*.4,O+.1,k-.2,{g:"cyl"}),u("mat",["#5f8f42","#4c7a3a","#c8455a"][Math.floor(h()*3)],.32,.34,.32,N-.6+lt*.4,O+.32,k-.2,{g:"sph"});else J<.6?fl(e,N+.4,O+.35,.06):J<.72&&cr(e,N-.7,O+1.1,k+.02,.32)},V=(N,O,k,J,lt)=>{if(u("mat",E,k,.14,J,N,O,J/2),lt===0){u("metal",w,k,.05,.05,N,O+.95,J-.04),u("metal",w,k,.03,.03,N,O+.14,J-.04);let W=Math.round(k/.15);for(let j=0;j<=W;j++)u("metal",w,.022,.82,.022,N-k/2+j*k/W,O+.54,J-.04);for(let j of[-1,1])u("metal",w,.03,.05,J,N+j*k/2,O+.95,J/2)}else if(lt===1){u(n===5?"duvar":p,m,k,.9,.09,N,O+.5,J-.05);for(let W of[-1,1])u(n===5?"duvar":p,m,.09,.9,J,N+W*(k/2-.05),O+.5,J/2);u("mat",E,k+.06,.07,.16,N,O+.98,J-.05)}else{u("cam","#7fa3ad",k,.8,.03,N,O+.5,J-.04),u("metal","#c9ced2",k,.05,.06,N,O+.95,J-.04);for(let W of[-1,1])u("cam","#7fa3ad",.03,.8,J,N+W*(k/2-.02),O+.5,J/2)}H(N,O,J)},$=n===1||n===5&&s%2===0;for(let N=0;N<r;N++){let O=new Xt(N===0&&n!==4?n===3?"#4a4f55":m:_).multiplyScalar(.97+h()*.05);u(N===0?n===1?"tugla":"duvar":p,N===0&&n===1?mh[(s+2)%4]:"#"+O.getHexString(),o,c,d,0,(N+.5)*c,-d/2),n!==5&&u("mat","#a9a49b",o+.07,.11,d+.07,0,(N+1)*c-.03,-d/2)}if(n===0){u(S(),M(),1.7,l-c,.2,0,c+(l-c)/2,.07);for(let N=1;N<r;N++){let O=N*c;for(let k of[-2.3,2.3])D(k-.4,O+1.2,.85,1.75,N),D(k+.55,O+1.45,.7,1.15,N),V(k,O+.08,2.05,1.05,(i+(k>0&&s%2?1:0))%2),h()<.2&&u("kumas",["#c7772e","#3f7a6a","#9a3a34","#d9c48a"][s],2,.05,1.15,k,O+2.45,.6,{rx:.35});D(0,O+1.5,.9,1.1,N,.16)}}if(n===1)for(let N=1;N<r;N++){let O=N*c;u(p,_,2.9,c*.96,.8,0,O+c/2,.4),u("mat",b,3.05,.14,.95,0,O+.03,.42),u("mat",b,3.05,.12,.95,0,O+c-.05,.42);for(let k of[-1,1]){u("mat",b,.14,c,.14,k*1.42,O+c/2,.8),u("mat",b,.1,.1,.9,k*1.1,O-.32,.36,{rx:-.8}),D(k*.68,O+1.42,.78,1.5,N,.82),D(k*2.15,O+1.42,.72,1.45,N);for(let J of[-1,1])u("kumas",["#3f6a45","#7a3f2a","#355a80","#2f6b6a"][s],.3,1.5,.05,k*2.15+J*.54,O+1.42,.09)}}if(n===2){let N=s%2;for(let O of N?[-1.35,1.35]:[0])u(p,m,N?.7:2,l-c,.14,O,c+(l-c)/2,.05);for(let O=1;O<r;O++){let k=O*c;for(let J of[-3.2,-2.1,-.55,.55,2.1,3.2])D(J,k+1.45,.72,1.2,O,Math.abs(J)<1&&!N?.1:0);if((O+i)%3!==0)for(let J of[-2.65,2.65])V(J,k+.08,2.1,.75,1+s%2)}}if(n===3){for(let N=1;N<r;N++){let O=N*c+1.65,k=6,J=(o-.5)/k;for(let lt=0;lt<k;lt++)I(-o/2+.25+J*(lt+.5),O,.06,J-.07,1.85,N),h()<.35&&u("mat","#c4c2ba",J-.1,.4+h()*.9,.02,-o/2+.25+J*(lt+.5),O+.5,.11);u("metal",m,o+.06,.28,.14,0,O+1.1,.06),h()<.75&&al(e,["AVUKAT","D\u0130\u015E HEK\u0130M\u0130","S\u0130GORTA","MUHASEBE","KURS","EMLAK","M\u0130MARLIK","TERC\xDCME"][Math.floor(h()*8)],xh[Math.floor(h()*8)],(h()-.5)*4,O-1.2,2,T&&h()<.5)}for(let N of[-1,1])u("metal",m,.22,l-c,.25,N*(o/2-.1),c+(l-c)/2,.06)}if(n===4){u(S(),M(),o*.42,l+.5,.22,(s%2?1:-1)*o*.29,(l+.5)/2,.06);let N=s%2?1:-1;for(let O=1;O<r;O++){let k=O*c;D(N*1.45,k+1.45,1,1.25,O,.17),D(N*2.55,k+1.45,.6,1.25,O,.17),D(0,k+1.5,.55,.9,O),D(-N*1.55,k+1.22,1.5,1.85,O),V(-N*1.95,k+.08,2.4,1.15,s<2?2:0)}}if(n===5){for(let N=1;N<r;N++){let O=N*c;for(let k of[-2.2,0,2.2])D(k,O+1.45,.95,1.5,N),u("mat",m,1.3,.2,.2,k,O+2.38,.07),(N===1||k===0&&s%2)&&V(k,O+.08,1.5,.6,0);u("mat",m,o+.12,.12,.16,0,O+.02,.05)}for(let N of[-1,1])for(let O=.3;O<l;O+=.6)u("mat",m,O%1.2<.6?.42:.28,.42,.1,N*(o/2-.16),O,.03)}for(let N=1;N<r;N++)for(let O of[-1,1])for(let k of[-1.5,-4.2])h()<.12||(u("mat",b,.09,1.34,1.2,O*o/2,N*c+1.45,k),I(O*o/2,N*c+1.45,k,1.05,1.2,N,!0));if($){let k=["#a5492f","#8f3f2a","#b5583a","#7c4030"][s],J=Math.atan2(1.7,d/2),lt=Math.hypot(d/2+.45,1.7*(1+.45/(d/2)));for(let W of[-1,1])u("kiremit",k,o+.9,.14,lt,0,l+1.7-Math.sin(J)*lt/2+.06,-d/2+W*Math.cos(J)*lt/2,{rx:W*J});for(let W of[-1,1])u(p,_,d,1.7,.12,W*(o/2-.07),l,-d/2,{g:"pris",ry:Math.PI/2});u("tugla",x,.55,1.5,.55,o*.28,l+1.7*.9,-d*.62),u("mat",E,.7,.1,.7,o*.28,l+1.7*.9+.78,-d*.62)}else{for(let[O,k,J,lt]of[[o+.2,.16,0,0],[.16,d,-o/2,-d/2],[.16,d,o/2,-d/2]])u(p,n===3?"#5a6066":_,O,.75,k,J,l+.37,lt),u("mat","#8b8781",O+.1,.08,k+.1,J,l+.77,lt);let N=(s%2?-1:1)*o*.24;u(p,n===5?_:m,2,2.1,2,N,l+1.05,-3.8),u("mat","#8b8781",2.2,.12,2.2,N,l+2.15,-3.8),h()<.75&&Ro(e,-N-.6,l+.35,-1.6,.95),h()<.5&&u("pasli","#cfd4d8",1.1,1.3,1.1,-N*.4,l+.9,-4,{g:"cyl"});for(let O=0;O<1+s;O++){let k=N*.2+O*.5;u("metal",w,.04,1.8+h(),.04,k,l+1.2,-3);for(let J=0;J<4;J++)u("metal",w,.8-J*.12,.02,.02,k,l+1.9-J*.16,-3)}(n===2||n===4)&&(u("metal",w,.07,3,.07,N,l+3.6,-3.8),u("isik",T?"#ff3a28":"#8a2018",.2,.2,.2,N,l+5.1,-3.8,{g:"sph"})),n===2&&s%2&&al(e,["","OTEL","","REZ\u0130DANS"][s],"#24405e",0,l+.4,3.4,T),cr(e,-N,l+1.1,-.1,.4)}u("mat","#5b5752",o+.05,.34,.12,0,.17,.03);let U=o*.5-1.35;for(let N of[-1,1]){let O=N*U,k=(i*2+(N>0?1:0))%gh.length,J=xh[(i*3+(N>0?5:0))%8],lt=h()<(T?.45:.12);if(u("mat",w,2.3,2,.12,O,1.17,.02),lt)u("kepenk","#a9adb0",2.1,1.85,.06,O,1.12,.08),u("pasli","#a9adb0",2.12,.3,.08,O,.32,.08);else{let W=T?"isik":"cam";u(W,T?v(["#ffe9c4","#fff4dc","#ffd9a0"]):"#33495a",1.38,1.7,.08,O-.38,1.14,.06),u(W,T?"#ffe2b0":"#2c4252",.62,1.76,.08,O+.74,1.1,.06);for(let j=0;j<6;j++)u("mat",v(["#d89a3a","#b5382c","#5f8f42","#e9e6df","#3f6f9a"]),.17,.2+h()*.3,.03,O-.94+j*.22,.5,.12);u("kumas",J,2.3,.05,1.1,O,2.02,.6,{rx:.35})}u("mat",w,2.36,.58,.12,O,2.44,.12),al(e,gh[k],J,O,2.44,2.3,T&&!lt)}return o>6&&(u("mat",w,1.1,2.2,.12,0,1.1,.03),u(T?"isik":"cam",T?"#ffd894":"#3c5360",.92,1.95,.08,0,1.05,.08),u("metal","#c9ced2",.04,1.95,.05,0,1.05,.13),u("mat",E,1.45,.1,.9,0,2.4,.45)),e.userData.W=o,e.userData.H=$?l+2.4:l+(n===2||n===4?5.4:2.8),f.done(Mh(e))};rn.lamba=(i,t)=>{let e=new Et,n=Fo(),s=n.add,r=i%4,o=t.s||1,a=t.on,c=a?r===1?"#ffd58a":r===3?"#eaf2ff":"#ffdf9c":"#e9e6da",l=a?"isik":"mat";if(r===0){s("pasli","#8c949a",.3,.5,.3,0,.25,0,{g:"cyl"}),s("metal","#9aa2a8",.14,6.2,.14,0,3.1,0,{g:"cyl"});for(let h=0;h<7;h++){let f=h/6*1.35,u=(h+1)/6*1.35,d=1.5,x=d-Math.cos(f)*d,_=Math.sin(f)*d,m=d-Math.cos(u)*d,p=Math.sin(u)*d;s("metal","#9aa2a8",.1,Math.hypot(m-x,p-_)+.05,.1,o*(x+m)/2,6.2+(_+p)/2,0,{g:"cyl",rz:-o*Math.atan2(m-x,p-_)})}s("metal","#6f777d",.85,.14,.3,o*1.95,7.68,0),s(l,c,.7,.06,.24,o*1.95,7.59,0)}if(r===1){let h="#23302c";s("mat",h,.5,.35,.5,0,.17,0,{g:"cyl"}),s("mat",h,.3,.7,.3,0,.6,0,{g:"cyl"}),s("mat",h,.13,3.6,.13,0,2.6,0,{g:"cyl"});for(let f of[1,2.4,4.2])s("mat",h,.24,.1,.24,0,f,0,{g:"cyl"});s("mat",h,1.7,.07,.07,0,4.3,0);for(let f of[-.8,.8])s("mat",h,.22,.12,.22,f,4.42,0,{g:"cyl"}),s(l,c,.44,.5,.44,f,4.72,0,{g:"sph"}),s("mat",h,.4,.24,.4,f,5.04,0,{g:"cone"});s("mat",h,.2,.5,.2,0,4.6,0,{g:"cone"})}if(r===2){s("pasli","#8c949a",.34,.5,.34,0,.25,0,{g:"cyl"}),s("metal","#a3abb0",.16,7.6,.16,0,3.8,0,{g:"cyl"});for(let h of[-1,1])s("metal","#a3abb0",.08,2,.08,h*.93,7.85,0,{g:"cyl",rz:-h*1.3}),s("metal","#6f777d",.85,.13,.3,h*2.1,8.1,0),s(l,c,.7,.06,.24,h*2.1,8.02,0)}return r===3&&(s("mat","#b3aea3",.3,7.2,.24,0,3.6,0),s("mat","#a09b90",.42,.5,.36,0,.25,0),s("metal","#7d858b",1.5,.07,.07,o*.75,6.9,0,{rz:o*.12}),s("metal","#3a4046",.75,.08,.3,o*1.7,7.02,0),s(l,c,.65,.04,.24,o*1.7,6.96,0),s("mat","#d8d4c8",.34,.46,.06,0,1.9,.15)),e.userData.H=8.4,n.done(e)};rn.cop=i=>{let t=new Et,e=Fo(),n=e.add,s=i%5,r={g:"cyl"};if(s===0&&(n("metal","#5d666c",.09,1.15,.09,.3,.57,0,r),n("metal","#2f6e52",.44,.62,.44,0,.62,0,r),n("mat","#1f4a38",.49,.06,.49,0,.94,0,r),n("mat","#14181a",.36,.02,.36,0,.975,0,r),n("mat","#dfe5df",.2,.2,.02,0,.66,.225),n("mat","#1f4a38",.49,.05,.49,0,.33,0,r)),s===1)for(let[o,a,c]of[[-.36,"#2f7d4f","#276a43"],[.36,"#2b62a8","#23528e"]])n("mat",a,.58,.92,.6,o,.56,0),n("mat",c,.63,.07,.68,o,1.05,0,{rx:.06}),n("mat",c,.5,.05,.05,o,1,.35),n("mat","#17191b",.1,.2,.2,o-.24,.1,0,{g:"cyl",rz:1.57}),n("mat","#17191b",.1,.2,.2,o+.24,.1,0,{g:"cyl",rz:1.57}),n("mat","#eef2ee",.2,.2,.01,o,.66,.305);if(s===2){n("pasli","#7d8f86",1.7,.95,.95,0,.72,0),n("pasli","#6d7f77",1.78,.09,1.02,0,1.2,0),n("mat","#3a4642",1.7,.1,.9,0,1.28,-.05,{rx:-.1});for(let o of[-.6,0,.6])n("pasli","#66776f",.07,.9,.05,o,.72,.49);for(let o of[-.7,.7])for(let a of[-.35,.35])n("mat","#17191b",.2,.1,.2,o,.12,a,{g:"cyl",rz:1.57});for(let o of[-.92,.92])n("metal","#5a6660",.16,.08,.08,o,.95,0,r);n("mat","#24282a",.42,.34,.36,1.12,.17,.15,{g:"sph"})}if(s===3){for(let o of[-.7,.7])n("metal","#2b3130",.07,.46,.45,o,.23,0),n("metal","#2b3130",.07,.5,.07,o,.66,-.24,{rx:-.2});for(let o of[-.14,.02,.18])n("mat","#9a6a3c",1.75,.05,.13,0,.48,o);for(let o of[.66,.84])n("mat","#9a6a3c",1.75,.13,.04,0,o,-.25,{rx:-.2})}if(s===4){n("mat","#b9b2a4",.95,.5,.95,0,.25,0,r),n("mat","#a49d90",1.04,.08,1.04,0,.5,0,r),n("mat","#3d2f22",.86,.02,.86,0,.55,0,r);let o=Re(9);for(let a=0;a<26;a++){let c=o()*6.28,l=Math.sqrt(o())*.4;n("mat",["#3f7a34","#4c8f3c","#33682c"][a%3],.26,.26,.26,Math.cos(c)*l,.62+(.4-l)*.5*o(),Math.sin(c)*l,{g:"sph"}),a%2&&n("mat",["#d8432f","#f1c232","#e9e4f0"][a%3],.09,.09,.09,Math.cos(c)*l,.78+(.4-l)*.45,Math.sin(c)*l,{g:"sph"})}}return t.userData.H=1.5,e.done(t)};rn.durak=i=>{let t=new Et,e=Fo(),n=e.add,s=i%4,r={g:"cyl"},o=1.55,a=(l,h)=>{let f=te(128,160),u=f.getContext("2d");u.fillStyle="#0b4ea2",u.fillRect(0,0,128,160),u.strokeStyle="#fff",u.lineWidth=6,u.strokeRect(6,6,116,148),u.fillStyle="#fff",u.fillRect(26,34,76,62),u.fillStyle="#0b4ea2",u.fillRect(33,42,62,26),u.fillStyle="#fff",u.fillRect(34,92,14,14),u.fillRect(80,92,14,14),u.font="700 27px AK,Arial,sans-serif",u.textAlign="center",u.fillText("DURAK",64,138);let d=new Z(new Fe(.58,.72),new qt({map:mt(f,1,1,!0),roughness:.5}));d.position.set(l,h,.42),t.add(d)};if(s===0){for(let l of[-o,o])for(let h of[-.65,.4])n("metal","#5f686e",.08,2.4,.08,l,1.2,h,r);n("metal","#3e474d",3.45,.12,1.5,0,2.45,-.1),n("mat","#d8433a",3.45,.2,.05,0,2.42,.66);for(let l of[-.78,.78])n("cam","#6f93a4",1.48,1.75,.03,l,1.3,-.64);for(let l of[-o,o])n("cam","#6f93a4",.03,1.75,.95,l,1.3,-.12);n("metal","#5f686e",3.1,.06,.06,0,.4,-.64)}if(s===1){for(let l of[-o,o])for(let h of[-.65,.4])n("mat","#7a5230",.13,2.3,.13,l,1.15,h);n("kiremit","#ffffff",3.6,.1,1.05,0,2.55,.32,{rx:.35}),n("kiremit","#ffffff",3.6,.1,1.05,0,2.55,-.6,{rx:-.35});for(let l=0;l<6;l++)n("mat",l%2?"#96663c":"#8a5c35",3.1,.22,.05,0,.55+l*.25,-.65)}if(s===3){n("tugla","#e4d6c4",3.3,2.1,.22,0,1.05,-.7);for(let l of[-o,o])n("tugla","#e4d6c4",.22,2.1,1.2,l,1.05,-.2);n("duvar","#d9d2c2",3.7,.2,1.7,0,2.2,-.1)}for(let l of[-.85,.85])n("metal","#3a4146",.07,.42,.34,l,.21,-.35);for(let l of[-.47,-.32,-.17])n("mat","#a5713f",2.2,.05,.12,0,.45,l);let c=s===2?-1.5:-o-.42;return n("metal","#8c949a",.08,2.9,.08,c,1.45,.36,r),a(c,2.55),t.userData.H=3,e.done(t)};function Th(i,t){i+=fn?"N":"";let e=pi.get(i);if(e)return e.t=Po,e;if(Io<=0||Io<2&&performance.now()<dh)return null;Io--;let n=performance.now();try{e=t()}catch(s){return console.error("m3d",s),Kn=!0,null}{let s=performance.now();dh=s+Math.min(260,(s-n)*4)}if(e.t=Po,pi.set(i,e),Cs+=e.c.width*e.c.height,Cs>34e6){let s=[...pi.entries()].sort((r,o)=>r[1].t-o[1].t);for(let[r,o]of s){if(Cs<27e6||Po-o.t<90)break;Cs-=o.c.width*o.c.height,pi.delete(r)}}if(pi.size>230){let s=[...pi.entries()].sort((r,o)=>r[1].t-o[1].t);for(let r=0;r<50;r++)Cs-=s[r][1].c.width*s[r][1].c.height,pi.delete(s[r][0])}return e}var Tg={emektar:4.4,tosba:3.7,sedan:4.3,taxi:4.3,police:4.3,canavar:4.05,bus:10,coach:10.5,truck:9,tanker:9,garbage:7.5,fire:8,van:5,minibus:5.8,ambulance:5.8,pickup:5.2,suv:4.7,hatch:3.9,sport:4.4,cabrio:4.3},Ag={emektar:2.25,canavar:1.75,bus:3.2,coach:3.7,truck:4,tanker:3.6,garbage:3.5,fire:3.4,van:2.4,minibus:2.75,ambulance:2.9,suv:2.05,pickup:1.95};function Xe(i){i.traverse(t=>{t.geometry&&t.geometry!==Ao&&!t.geometry.keep&&t.geometry.dispose(),t.isInstancedMesh&&t.dispose()})}function Ls(i,t){let e=window.__akDef;if(!e)return!0;let n=(((t?8:0)*3+1)*4+(i>0?3:0))*3;return Math.hypot(e.D[n],e.D[n+2])>.2}function Eg(i,t){let e=t.D,n=t.W,s=t.L,r=t.H,o=4,a=3,c=9,l=(T,y)=>T<0?0:T>y?y:T,h=(T,y,g,v)=>{let R=l((T/n+.5)*(o-1),o-1),I=l((y-.2)/(r-.2)*(a-1),a-1),D=l(-g/s*(c-1),c-1),H=Math.min(o-2,R|0),V=Math.min(a-2,I|0),$=Math.min(c-2,D|0),U=R-H,N=I-V,O=D-$,k=0,J=0,lt=0,W=0,j=0;for(let xt=0;xt<8;xt++){let vt=xt&1,pt=xt>>1&1,Dt=xt>>2,at=(vt?U:1-U)*(pt?N:1-N),_t=at*(Dt?O:1-O),z=((($+Dt)*a+V+pt)*o+H+vt)*3;k+=e[z]*_t,J+=e[z+1]*_t,lt+=e[z+2]*_t,Dt?j+=e[z+2]*at:W+=e[z+2]*at}let it=Math.max(0,(W-j)/(s/(c-1))),tt=Math.min(.04,it*.075);tt>.002&&(k+=tt*Math.sin(g*34+y*11)*(T>0?1:-1)*Math.min(1,Math.abs(T)*2),J+=tt*Math.sin(g*27+T*6+1)*Math.min(1,Math.max(0,y-.3)*2.5)),v[0]=T+k,v[1]=y+J,v[2]=g-lt};i.updateMatrixWorld(!0);let f=[],u=[0,0,0],d=[0,0,0],x=[0,0,0],_=new G,m=new G,p=new G,A=new G,S=new le,M=new Qt;i.traverse(T=>T.isMesh&&f.push(T));let E=(T,y,g,v)=>(h(T,y,g,u),_.set(u[0]-T,u[1]-y,u[2]-g).applyMatrix3(M.setFromMatrix4(v)));for(let T of f){if(T.isInstancedMesh){let it=new le,tt=S.copy(T.matrixWorld).invert().clone();for(let xt=0;xt<T.count;xt++)T.getMatrixAt(xt,it),m.setFromMatrixPosition(it).applyMatrix4(T.matrixWorld),E(m.x,Math.max(.35,m.y),m.z,tt),it.elements[12]+=_.x,it.elements[13]+=_.y,it.elements[14]+=_.z,T.setMatrixAt(xt,it);T.instanceMatrix.needsUpdate=!0;continue}let y=T.geometry,g=y.index,v=y.attributes.position,R=g?g.count:v.count;if(!y.boundingSphere||v.count>R*1.5){let it=1e9,tt=-1e9,xt=1e9,vt=-1e9,pt=1e9,Dt=-1e9;for(let at=0;at<R;at++){let _t=g?g.getX(at):at,z=v.getX(_t),kt=v.getY(_t),gt=v.getZ(_t);z<it&&(it=z),z>tt&&(tt=z),kt<xt&&(xt=kt),kt>vt&&(vt=kt),gt<pt&&(pt=gt),gt>Dt&&(Dt=gt)}T.userData.c=[(it+tt)/2,(xt+vt)/2,(pt+Dt)/2,Math.hypot(tt-it,vt-xt,Dt-pt)/2]}else{let it=y.boundingSphere;T.userData.c=[it.center.x,it.center.y,it.center.z,it.radius]}let I=T.userData.c,D=T.matrixWorld.getMaxScaleOnAxis();if(m.set(I[0],I[1],I[2]).applyMatrix4(T.matrixWorld),I[3]*D<.24){let it=T.parent?T.parent.matrixWorld:S.identity();E(m.x,m.y,m.z,S.copy(it).invert()),T.position.add(_);continue}let H=new Int32Array(v.count).fill(-1),V=[],$=new Uint32Array(R);for(let it=0;it<R;it++){let tt=g?g.getX(it):it;H[tt]<0&&(H[tt]=V.length,V.push(tt)),$[it]=H[tt]}if(T.matrixWorld.determinant()<0)for(let it=0;it<R;it+=3){let tt=$[it];$[it]=$[it+1],$[it+1]=tt}let U=V.length,N=new Float32Array(U*3),O=new Float32Array(U*3),k=y.attributes.normal;M.getNormalMatrix(T.matrixWorld);let J=M.clone(),lt=.012;for(let it=0;it<U;it++){let tt=V[it];_.set(v.getX(tt),v.getY(tt),v.getZ(tt)).applyMatrix4(T.matrixWorld),h(_.x,_.y,_.z,u),N[it*3]=u[0],N[it*3+1]=u[1],N[it*3+2]=u[2],k&&(m.set(k.getX(tt),k.getY(tt),k.getZ(tt)).applyMatrix3(J).normalize(),Math.abs(m.y)<.9?p.set(0,1,0):p.set(1,0,0),A.crossVectors(m,p).normalize(),p.crossVectors(A,m),h(_.x+p.x*lt,_.y+p.y*lt,_.z+p.z*lt,d),h(_.x+A.x*lt,_.y+A.y*lt,_.z+A.z*lt,x),p.set(d[0]-u[0],d[1]-u[1],d[2]-u[2]),A.set(x[0]-u[0],x[1]-u[1],x[2]-u[2]),m.crossVectors(p,A).normalize(),O[it*3]=m.x,O[it*3+1]=m.y,O[it*3+2]=m.z)}let W=new ve;W.setAttribute("position",new Jt(N,3)),k&&W.setAttribute("normal",new Jt(O,3));for(let it in y.attributes){if(it==="position"||it==="normal")continue;let tt=y.attributes[it],xt=tt.itemSize,vt=new Float32Array(U*xt);for(let pt=0;pt<U;pt++){let Dt=V[pt];vt[pt*xt]=tt.getX(Dt),xt>1&&(vt[pt*xt+1]=tt.getY(Dt)),xt>2&&(vt[pt*xt+2]=tt.getZ(Dt)),xt>3&&(vt[pt*xt+3]=tt.getW(Dt))}W.setAttribute(it,new Jt(vt,xt))}W.setIndex(new Jt($,1));for(let it of y.groups)W.addGroup(it.start,it.count,it.materialIndex);k||W.computeVertexNormals();let j=new Z(W,T.material);T.userData.wh&&(j.userData.wh=1),j.renderOrder=T.renderOrder,T.parent.remove(T),i.add(j)}let b=i.userData,w=(T,y)=>(h(T[0]*y,T[1],T[2],u),[u[0]*y,u[1],u[2]]);for(let T of["tl","pl","ex","fl","ta","lb"])b[T]&&(b[T]=w(b[T],1))}var To=null;function Cg(i,t,e){if(!t)return e();To||(To=new Li({side:jt}),To.colorWrite=!1);let n=[];i.traverse(s=>{if(!s.isMesh)return;let r=!!s.userData.wh;t==="b"?r&&(n.push([s,null,s.visible]),s.visible=!1):r||(n.push([s,s.material,s.visible,s.renderOrder]),s.material=To,s.renderOrder=-9)});try{return e()}finally{for(let[s,r,o,a]of n)r&&(s.material=r,s.renderOrder=a),s.visible=o}}function Rg(i,t,e,n,s,r,o){let a=ug[i];if(!a||Kn||i==="emektar"&&!Un.img||i==="canavar"&&window.AKCAN&&Object.values(AKCAN.im).some(l=>!Do(l).rdy))return null;let c="v"+i+t+(e?"f":"r")+n+"p"+(s||0)+(r?"B":"")+(o||"");return Th(c,()=>{let l=i+t+(s||0),h=ki.get(l);if(!h&&(h=a(t,s),h.userData.L=Tg[i]||4.5,window.__akDef&&typeof s=="string"&&/"d":("|[1-9])/.test(s)&&Eg(h,window.__akDef),ki.set(l,h),ki.size>40)){let m=ki.keys().next().value;Xe(ki.get(m)),ki.delete(m)}let f=h.userData.W,u=h.userData.L/f,d=(Ag[i]||1.75)/f,x=n*.13,_=r?.2:.13;return Cg(h,o,()=>sn(h,f,.68+u*Math.sin(Math.abs(x))*.98,.12,d+u*Math.sin(_)*.8+.06,x,_,r?300:130,e))})}function Ig(i,t,e,n){if(Kn)return null;let s="p"+i+t+e+JSON.stringify(n||0);return Th(s,()=>{let r=i==="apt"||i==="house"?Mh(rn[i](t,n||{})):rn[i](t,n||{}),o=r.userData.W,a=o||1;if(i==="bina"){let h=sn(r,a,1.08,.12,r.userData.H/a+.1,e*.42,.06,Math.min(270,600/(r.userData.H/a+.25)),!1);return h.inst=r.userData.inst,Xe(r),h}if(i==="cop"){let h=sn(r,1,1.45,.15,1.6,-.35,.12,120,!1);return Xe(r),h}if(i==="durak"){let h=sn(r,1,2.7,.2,3.3,-.5,.08,110,!1);return Xe(r),h}if(i==="lamba"){let h=sn(r,1,2.7,.15,8.6,0,.03,40,!1);return Xe(r),h}if(i==="sm"){let h=r.userData.E,f=sn(r,1,h[0],.15,h[1],0,.16,h[0]>1.5?220:340,!1);return Xe(r),f}if(i==="wcs"){let h=sn(r,1,1.95,.2,3,0,.1,190,!1);return Xe(r),h}if(i==="pump"){let h=sn(r,1,.95,.2,2,0,.1,170,!1);return Xe(r),h}if(i==="wc"){let h=sn(r,1,1.3,.12,2.9,0,.08,220,!1);return Xe(r),h}if(i==="part"){let h=sn(r,1,1.05,.25,1.1,0,.3,190,!1);return Xe(r),h}if(i==="obs"||i==="animal"){let h=sn(r,1,n&&n.k==="jers"?.75:1.6,.35,i==="animal"?2:n.k==="rsign"?2.55:1.6,(n&&n.k==="jers",0),.16,150,!1);return Xe(r),h}if(i==="man"){let h=sn(r,1,.62,.12,1.9,0,.05,270,!1);return Xe(r),h}if(i==="scene"){let h=r.userData.S,f=sn(r,a,(h[0]/2+1.2)/a,.14,h[1]/a+.25,e*.3,.1,200,!1);return Xe(r),f}let c=i==="apt"?((4+t%5)*2.8+2)/7:i==="house"?1.3:i==="palm"?4.6:i==="pine"?4.1:i==="tree"?3.6:1.2,l=sn(r,a,o?1.15:i==="rock"||i==="bush"?1.4:1.9,.12,c,o?e*.42:0,.06,o?180:110,!1);return Xe(r),l})}function Pg(i,t,e,n,s,r){let o=t.ext*2*s,a=(t.lo+t.hi)*s,c=s*(i.__k||1)/t.px,l=c<.3?t.s:c<.62?t.m:t.c;i.drawImage(l,e-o/2,n-t.hi*s,o,a)}function _h(i,t,e,n,s,r){let o=un(i,t,e),a=te(i),c=a.getContext("2d"),l=c.createImageData(i,i),h=.5,f=-.45,u=.74;for(let d=0;d<i;d++)for(let x=0;x<i;x++){let _=o[d*i+(x+i-1)%i],m=o[d*i+(x+1)%i],p=o[(d+i-1)%i*i+x],A=o[(d+1)%i*i+x],S=(_-m)*n,M=(p-A)*n,E=Math.hypot(S,M,1),b=(S*h+M*f+u)/E-u+(o[d*i+x]-.5)*.5,w=(d*i+x)*4,T=Math.max(-1,Math.min(1,b*s));l.data[w]=l.data[w+1]=l.data[w+2]=T>0?255:0,T>0&&r&&(l.data[w]=r[0],l.data[w+1]=r[1],l.data[w+2]=r[2]),l.data[w+3]=Math.abs(T)*255}return c.putImageData(l,0,0),a}var cl=null,yh=null,Lg={ok:()=>!Kn&&!!Ie,init:Q1,cab:(...i)=>Kn?null:fh.cab(...i),wheel:(...i)=>Kn?null:fh.wheel(...i),vehicle:Rg,prop:Ig,put:Pg,frame(i,t){Io=i,fn=!!t,Po++},road(){if(cl)return cl;let i=_h(256,3,7,5,.3),t=i.getContext("2d"),e=Re(8);t.lineCap="round";for(let n=0;n<5;n++){t.strokeStyle="rgba(10,10,12,.34)",t.lineWidth=1+e();let s=e()*256,r=e()*256;t.beginPath(),t.moveTo(s,r);for(let o=0;o<9;o++)s+=(e()-.5)*26,r+=e()*18,t.lineTo(s,r);t.stroke()}for(let n of[.2,.34,.6,.73]){let s=t.createLinearGradient(n*256-16,0,n*256+16,0);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(.5,"rgba(8,8,10,.17)"),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(n*256-16,0,32,256)}return cl=i},ground(){return yh||(yh=_h(256,14,7,7,.42,[255,250,190]))},binaS:Sh,warm:()=>{for(let i of["cizik","siva","tugla","pas","pas2"])if(!Lo[i])return hl(i),i;return null},pbr:()=>Lo,pas:()=>hl("pas2").over.image,mem:()=>Cs,stats:()=>({spr:pi.size,mdl:ki.size,dead:Kn})};window.AK3D=Lg;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
