(()=>{var v0=0,yl=1,M0=2;var Rh=1,b0=2,Vn=3,oi=0,en=1,jt=2,si=0,is=1,vl=2,Ml=3,bl=4,w0=5,Mi=100,S0=101,T0=102,A0=103,E0=104,C0=200,R0=201,I0=202,P0=203,ua=204,fa=205,L0=206,D0=207,U0=208,N0=209,F0=210,O0=211,B0=212,z0=213,k0=214,da=0,pa=1,ma=2,as=3,ga=4,xa=5,_a=6,ya=7,Ih=0,V0=1,H0=2,ri=0,W0=1,X0=2,q0=3,Fc=4,Y0=5,Z0=6,J0=7;var Ph=300,cs=301,ls=302,Ws=303,va=304,lo=306,hs=1e3,Si=1001,Ma=1002,an=1003,K0=1004;var hr=1005;var Cn=1006,Po=1007;var Ti=1008;var Wn=1009,Lh=1010,Dh=1011,Xs=1012,Oc=1013,Ai=1014,Rn=1015,js=1016,Bc=1017,zc=1018,us=1020,Uh=35902,Nh=1021,Fh=1022,wn=1023,Oh=1024,Bh=1025,ss=1026,fs=1027,kc=1028,Vc=1029,zh=1030,Hc=1031;var Gc=1033,Fr=33776,Or=33777,Br=33778,zr=33779,ba=35840,wa=35841,Sa=35842,Ta=35843,Aa=36196,Ea=37492,Ca=37496,Ra=37808,Ia=37809,Pa=37810,La=37811,Da=37812,Ua=37813,Na=37814,Fa=37815,Oa=37816,Ba=37817,za=37818,ka=37819,Va=37820,Ha=37821,kr=36492,Ga=36494,Wa=36495,kh=36283,Xa=36284,qa=36285,Ya=36286;var Vr=2300,Za=2301,Lo=2302,wl=2400,Sl=2401,Tl=2402;var $0=3200,Q0=3201;var Vh=0,j0=1,ii="",se="srgb",_s="srgb-linear",ho="linear",_e="srgb";var ki=7680;var Al=519,tu=512,eu=513,nu=514,Hh=515,iu=516,su=517,ru=518,ou=519,El=35044;var Cl="300 es",Hn=2e3,Hr=2001,ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Do=Math.PI/180,Ja=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function au(i,t){return(i%t+t)%t}function Uo(i,t,e){return(1-e)*i+e*t}function Ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],x=n[8],_=s[0],g=s[3],p=s[6],A=s[1],S=s[4],M=s[7],E=s[2],b=s[5],w=s[8];return r[0]=o*_+a*A+c*E,r[3]=o*g+a*S+c*b,r[6]=o*p+a*M+c*w,r[1]=l*_+h*A+f*E,r[4]=l*g+h*S+f*b,r[7]=l*p+h*M+f*w,r[2]=u*_+d*A+x*E,r[5]=u*g+d*S+x*b,r[8]=u*p+d*M+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,x=e*f+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(No.makeScale(t,e)),this}rotate(t){return this.premultiply(No.makeRotation(-t)),this}translate(t,e){return this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},No=new Qt;function Gh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cu(){let i=Gr("canvas");return i.style.display="block",i}var Rl={};function Bs(i){i in Rl||(Rl[i]=!0,console.warn(i))}function lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function hu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function uu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var he={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=Gn(i.r),i.g=Gn(i.g),i.b=Gn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=rs(i.r),i.g=rs(i.g),i.b=rs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?ho:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Il=[.64,.33,.3,.6,.15,.06],Pl=[.2126,.7152,.0722],Ll=[.3127,.329],Dl=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[_s]:{primaries:Il,whitePoint:Ll,transfer:ho,toXYZ:Dl,fromXYZ:Ul,luminanceCoefficients:Pl,workingColorSpaceConfig:{unpackColorSpace:se},outputColorSpaceConfig:{drawingBufferColorSpace:se}},[se]:{primaries:Il,whitePoint:Ll,transfer:_e,toXYZ:Dl,fromXYZ:Ul,luminanceCoefficients:Pl,outputColorSpaceConfig:{drawingBufferColorSpace:se}}});var Vi,Ka=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=Gr("canvas")),Vi.width=t.width,Vi.height=t.height;let n=Vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fu=0,Wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fo(s[o].image)):r.push(Fo(s[o]))}else r=Fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var du=0,nn=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=Cn,o=Ti,a=wn,c=Wn,l=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=ys(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Ph;nn.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],x=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(x+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(d+1)/2,E=(p+1)/2,b=(h+u)/4,w=(f+_)/4,T=(x+g)/4;return S>M&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=w/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=w/r,s=T/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-x)*(g-x)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(g-x)/A,this.y=(f-_)/A,this.z=(u-h)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends $a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=x,t[e+3]=_;return}if(f!==_||c!==u||l!==d||h!==x){let g=1-a,p=c*u+l*d+h*x+f*_,A=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let E=Math.sqrt(S),b=Math.atan2(E,p*A);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E}let M=a*A;if(c=c*g+u*M,l=l*g+d*M,h=h*g+x*M,f=f*g+_*M,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*f+c*d-l*u,t[e+1]=c*x+h*u+l*f-a*d,t[e+2]=l*x+h*d+a*u-c*f,t[e+3]=h*x-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f+u*d*x;break;case"YZX":this._x=u*h*f+l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f-u*d*x;break;case"XZY":this._x=u*h*f-l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f+u*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new k,Nl=new dn,qn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),fr.subVectors(this.max,Ls),Hi.subVectors(t.a,Ls),Gi.subVectors(t.b,Ls),Wi.subVectors(t.c,Ls),$n.subVectors(Gi,Hi),Qn.subVectors(Wi,Gi),pi.subVectors(Hi,Wi);let e=[0,-$n.z,$n.y,0,-Qn.z,Qn.y,0,-pi.z,pi.y,$n.z,0,-$n.x,Qn.z,0,-Qn.x,pi.z,0,-pi.x,-$n.y,$n.x,0,-Qn.y,Qn.x,0,-pi.y,pi.x,0];return!Bo(e,Hi,Gi,Wi,fr)||(e=[1,0,0,0,1,0,0,0,1],!Bo(e,Hi,Gi,Wi,fr))?!1:(dr.crossVectors($n,Qn),e=[dr.x,dr.y,dr.z],Bo(e,Hi,Gi,Wi,fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fn=[new k,new k,new k,new k,new k,new k,new k,new k],vn=new k,ur=new qn,Hi=new k,Gi=new k,Wi=new k,$n=new k,Qn=new k,pi=new k,Ls=new k,fr=new k,dr=new k,mi=new k;function Bo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mi.fromArray(i,r);let a=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),c=t.dot(mi),l=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var pu=new qn,Ds=new k,zo=new k,Ei=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);let e=Ds.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(zo)),this.expandByPoint(Ds.copy(t.center).sub(zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},On=new k,ko=new k,pr=new k,jn=new k,Vo=new k,mr=new k,Ho=new k,qr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ko.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(ko);let r=t.distanceTo(e)*.5,o=-this.direction.dot(pr),a=jn.dot(this.direction),c=-jn.dot(pr),l=jn.lengthSq(),h=Math.abs(1-o*o),f,u,d,x;if(h>0)if(f=o*c-a,u=o*a-c,x=r*h,f>=0)if(u>=-x)if(u<=x){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=x?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ko).addScaledVector(pr,u),d}intersectSphere(t,e){On.subVectors(t.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){Vo.subVectors(e,t),mr.subVectors(n,t),Ho.crossVectors(Vo,mr);let o=this.direction.dot(Ho),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let c=a*this.direction.dot(mr.crossVectors(jn,mr));if(c<0)return null;let l=a*this.direction.dot(Vo.cross(jn));if(l<0||c+l>o)return null;let h=-a*jn.dot(Ho);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,x,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,x,_,g)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,x,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=x,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Xi.setFromMatrixColumn(t,0).length(),r=1/Xi.setFromMatrixColumn(t,1).length(),o=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,x=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+x*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,x=l*h,_=l*f;e[0]=u+_*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,x=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,x=a*h,_=a*f;e[0]=c*h,e[4]=x*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=x*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+x,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mu,t,gu)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ti.crossVectors(n,rn),ti.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ti.crossVectors(n,rn)),ti.normalize(),gr.crossVectors(rn,ti),s[0]=ti.x,s[4]=gr.x,s[8]=rn.x,s[1]=ti.y,s[5]=gr.y,s[9]=rn.y,s[2]=ti.z,s[6]=gr.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],x=n[2],_=n[6],g=n[10],p=n[14],A=n[3],S=n[7],M=n[11],E=n[15],b=s[0],w=s[4],T=s[8],y=s[12],m=s[1],v=s[5],I=s[9],L=s[13],F=s[2],U=s[6],D=s[10],V=s[14],R=s[3],H=s[7],W=s[11],G=s[15];return r[0]=o*b+a*m+c*F+l*R,r[4]=o*w+a*v+c*U+l*H,r[8]=o*T+a*I+c*D+l*W,r[12]=o*y+a*L+c*V+l*G,r[1]=h*b+f*m+u*F+d*R,r[5]=h*w+f*v+u*U+d*H,r[9]=h*T+f*I+u*D+d*W,r[13]=h*y+f*L+u*V+d*G,r[2]=x*b+_*m+g*F+p*R,r[6]=x*w+_*v+g*U+p*H,r[10]=x*T+_*I+g*D+p*W,r[14]=x*y+_*L+g*V+p*G,r[3]=A*b+S*m+M*F+E*R,r[7]=A*w+S*v+M*U+E*H,r[11]=A*T+S*I+M*D+E*W,r[15]=A*y+S*L+M*V+E*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],x=t[3],_=t[7],g=t[11],p=t[15];return x*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+_*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+g*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],x=t[12],_=t[13],g=t[14],p=t[15],A=f*g*l-_*u*l+_*c*d-a*g*d-f*c*p+a*u*p,S=x*u*l-h*g*l-x*c*d+o*g*d+h*c*p-o*u*p,M=h*_*l-x*f*l+x*a*d-o*_*d-h*a*p+o*f*p,E=x*f*c-h*_*c-x*a*u+o*_*u+h*a*g-o*f*g,b=e*A+n*S+s*M+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=A*w,t[1]=(_*u*r-f*g*r-_*s*d+n*g*d+f*s*p-n*u*p)*w,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*p+n*c*p)*w,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*w,t[4]=S*w,t[5]=(h*g*r-x*u*r+x*s*d-e*g*d-h*s*p+e*u*p)*w,t[6]=(x*c*r-o*g*r-x*s*l+e*g*l+o*s*p-e*c*p)*w,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*w,t[8]=M*w,t[9]=(x*f*r-h*_*r-x*n*d+e*_*d+h*n*p-e*f*p)*w,t[10]=(o*_*r-x*a*r+x*n*l-e*_*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*w,t[12]=E*w,t[13]=(h*_*s-x*f*s+x*n*u-e*_*u-h*n*g+e*f*g)*w,t[14]=(x*a*s-o*_*s-x*n*c+e*_*c+o*n*g-e*a*g)*w,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,x=r*f,_=o*h,g=o*f,p=a*f,A=c*l,S=c*h,M=c*f,E=n.x,b=n.y,w=n.z;return s[0]=(1-(_+p))*E,s[1]=(d+M)*E,s[2]=(x-S)*E,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(u+p))*b,s[6]=(g+A)*b,s[7]=0,s[8]=(x+S)*w,s[9]=(g-A)*w,s[10]=(1-(u+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Xi.set(s[0],s[1],s[2]).length(),o=Xi.set(s[4],s[5],s[6]).length(),a=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let l=1/r,h=1/o,f=1/a;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=f,Mn.elements[9]*=f,Mn.elements[10]*=f,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,x;if(a===Hn)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Hr)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,d=(n+s)*h,x,_;if(a===Hn)x=(o+r)*f,_=-2*f;else if(a===Hr)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xi=new k,Mn=new le,mu=new k(0,0,0),gu=new k(1,1,1),ti=new k,gr=new k,rn=new k,Fl=new le,Ol=new dn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xu=0,Bl=new k,qi=new dn,Bn=new le,xr=new k,Us=new k,_u=new k,yu=new dn,zl=new k(1,0,0),kl=new k(0,1,0),Vl=new k(0,0,1),Hl={type:"added"},vu={type:"removed"},Yi={type:"childadded",child:null},Go={type:"childremoved",child:null},Ke=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new In,n=new dn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Qt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(kl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return Bl.copy(t).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(kl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xr.copy(t):xr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Us,xr,this.up):Bn.lookAt(xr,Us,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Bn),this.quaternion.premultiply(qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vu),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,_u),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new k(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new k,zn=new k,Wo=new k,kn=new k,Zi=new k,Ji=new k,Gl=new k,Xo=new k,qo=new k,Yo=new k,Zo=new Le,Jo=new Le,Ko=new Le,bi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),zn.subVectors(n,e),Wo.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(zn),c=bn.dot(Wo),l=zn.dot(zn),h=zn.dot(Wo),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(o,kn.y),c.addScaledVector(a,kn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zo.setScalar(0),Jo.setScalar(0),Ko.setScalar(0),Zo.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,n),Ko.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zo,r.x),o.addScaledVector(Jo,r.y),o.addScaledVector(Ko,r.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),zn.subVectors(t,e),bn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),bn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Zi.subVectors(s,n),Ji.subVectors(r,n),Xo.subVectors(t,n);let c=Zi.dot(Xo),l=Ji.dot(Xo);if(c<=0&&l<=0)return e.copy(n);qo.subVectors(t,s);let h=Zi.dot(qo),f=Ji.dot(qo);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Zi,o);Yo.subVectors(t,r);let d=Zi.dot(Yo),x=Ji.dot(Yo);if(x>=0&&d<=x)return e.copy(r);let _=d*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Ji,a);let g=h*x-d*f;if(g<=0&&f-h>=0&&d-x>=0)return Gl.subVectors(r,s),a=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(Gl,a);let p=1/(g+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(Zi,o).addScaledVector(Ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},_r={h:0,s:0,l:0};function $o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=au(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$o(o,r,t+1/3),this.g=$o(o,r,t),this.b=$o(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=se){let n=Wh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=se){return he.fromWorkingColorSpace(Ze.copy(this),t),Math.round(He(Ze.r*255,0,255))*65536+Math.round(He(Ze.g*255,0,255))*256+Math.round(He(Ze.b*255,0,255))}getHexString(t=se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=se){he.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(_r);let n=Uo(ei.h,_r.h,e),s=Uo(ei.s,_r.s,e),r=Uo(ei.l,_r.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Xt;Xt.NAMES=Wh;var Mu=0,Ci=class extends ai{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=ys(),this.name="",this.blending=is,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=fa,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ri=class extends Ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new k,yr=new ot,Zt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=El,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==El&&(t.usage=this.usage),t}};var Yr=class extends Zt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends Zt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends Zt{constructor(t,e,n){super(new Float32Array(t),e,n)}},bu=0,un=new le,Qo=new Ke,Ki=new k,on=new qn,Ns=new qn,Be=new k,ye=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gh(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Qo.lookAt(t),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(on.min,Ns.min),on.expandByPoint(Be),Be.addVectors(on.max,Ns.max),on.expandByPoint(Be)):(on.expandByPoint(Ns.min),on.expandByPoint(Ns.max))}on.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(Ki.fromBufferAttribute(t,l),Be.add(Ki)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new k,c[T]=new k;let l=new k,h=new k,f=new k,u=new ot,d=new ot,x=new ot,_=new k,g=new k;function p(T,y,m){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,m),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),x.fromBufferAttribute(r,m),h.sub(l),f.sub(l),d.sub(u),x.sub(u);let v=1/(d.x*x.y-x.x*d.y);isFinite(v)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(v),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(v),a[T].add(_),a[y].add(_),a[m].add(_),c[T].add(g),c[y].add(g),c[m].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let T=0,y=A.length;T<y;++T){let m=A[T],v=m.start,I=m.count;for(let L=v,F=v+I;L<F;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let S=new k,M=new k,E=new k,b=new k;function w(T){E.fromBufferAttribute(s,T),b.copy(E);let y=a[T];S.copy(y),S.sub(E.multiplyScalar(E.dot(y))).normalize(),M.crossVectors(b,y);let v=M.dot(c[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,v)}for(let T=0,y=A.length;T<y;++T){let m=A[T],v=m.start,I=m.count;for(let L=v,F=v+I;L<F;L+=3)w(t.getX(L+0)),w(t.getX(L+1)),w(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,f=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,x=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)u[x++]=l[d++]}return new Zt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wl=new le,gi=new qr,vr=new Ei,Xl=new k,Mr=new k,br=new k,wr=new k,jo=new k,Sr=new k,ql=new k,Tr=new k,J=class extends Ke{constructor(t=new ye,e=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Sr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(jo.fromBufferAttribute(f,t),o?Sr.addScaledVector(jo,h):Sr.addScaledVector(jo.sub(e),h))}e.add(Sr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(vr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(vr,Xl)===null||gi.origin.distanceToSquared(Xl)>(t.far-t.near)**2))&&(Wl.copy(r).invert(),gi.copy(t.ray).applyMatrix4(Wl),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let g=u[x],p=o[g.materialIndex],A=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=A,E=S;M<E;M+=3){let b=a.getX(M),w=a.getX(M+1),T=a.getX(M+2);s=Ar(this,p,t,n,l,h,f,b,w,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=x,p=_;g<p;g+=3){let A=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=Ar(this,o,t,n,l,h,f,A,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let g=u[x],p=o[g.materialIndex],A=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=A,E=S;M<E;M+=3){let b=M,w=M+1,T=M+2;s=Ar(this,p,t,n,l,h,f,b,w,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=x,p=_;g<p;g+=3){let A=g,S=g+1,M=g+2;s=Ar(this,o,t,n,l,h,f,A,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function wu(i,t,e,n,s,r,o,a){let c;if(t.side===en?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===oi,a),c===null)return null;Tr.copy(a),Tr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Tr);return l<e.near||l>e.far?null:{distance:l,point:Tr.clone(),object:i}}function Ar(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Mr),i.getVertexPosition(c,br),i.getVertexPosition(l,wr);let h=wu(i,t,e,n,Mr,br,wr,ql);if(h){let f=new k;bi.getBarycoord(ql,Mr,br,wr,f),s&&(h.uv=bi.getInterpolatedAttribute(s,a,c,l,f,new ot)),r&&(h.uv1=bi.getInterpolatedAttribute(r,a,c,l,f,new ot)),o&&(h.normal=bi.getInterpolatedAttribute(o,a,c,l,f,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new k,materialIndex:0};bi.getNormal(Mr,br,wr,u.normal),h.face=u,h.barycoord=f}return h}var Ne=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2));function x(_,g,p,A,S,M,E,b,w,T,y){let m=M/w,v=E/T,I=M/2,L=E/2,F=b/2,U=w+1,D=T+1,V=0,R=0,H=new k;for(let W=0;W<D;W++){let G=W*v-L;for(let ct=0;ct<U;ct++){let yt=ct*m-I;H[_]=yt*A,H[g]=G*S,H[p]=F,l.push(H.x,H.y,H.z),H[_]=0,H[g]=0,H[p]=b>0?1:-1,h.push(H.x,H.y,H.z),f.push(ct/w),f.push(1-W/T),V+=1}}for(let W=0;W<T;W++)for(let G=0;G<w;G++){let ct=u+G+U*W,yt=u+G+U*(W+1),X=u+(G+1)+U*(W+1),et=u+(G+1)+U*W;c.push(ct,yt,et),c.push(yt,X,et),R+=6}a.addGroup(d,R,y),d+=R,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Su(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Tu={clone:ds,merge:Je},Au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Au,this.fragmentShader=Eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jr=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new k,Yl=new ot,Zl=new ot,ze=class extends Jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,Yl,Zl),e.subVectors(Zl,Yl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$i=-90,Qi=1,ja=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze($i,Qi,t,e);s.layers=this.layers,this.add(s);let r=new ze($i,Qi,t,e);r.layers=this.layers,this.add(r);let o=new ze($i,Qi,t,e);o.layers=this.layers,this.add(o);let a=new ze($i,Qi,t,e);a.layers=this.layers,this.add(a);let c=new ze($i,Qi,t,e);c.layers=this.layers,this.add(c);let l=new ze($i,Qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Kr=class extends nn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:cs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tc=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:si});r.uniforms.tEquirect.value=e;let o=new J(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=Cn),new ja(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ta=new k,Cu=new k,Ru=new Qt,fn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ta.subVectors(n,e).cross(Cu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ru.getNormalMatrix(t),s=this.coplanarPoint(ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xi=new Ei,Er=new k,Ys=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],x=s[9],_=s[10],g=s[11],p=s[12],A=s[13],S=s[14],M=s[15];if(n[0].setComponents(c-r,u-l,g-d,M-p).normalize(),n[1].setComponents(c+r,u+l,g+d,M+p).normalize(),n[2].setComponents(c+o,u+h,g+x,M+A).normalize(),n[3].setComponents(c-o,u-h,g-x,M-A).normalize(),n[4].setComponents(c-a,u-f,g-_,M-S).normalize(),e===Hn)n[5].setComponents(c+a,u+f,g+_,M+S).normalize();else if(e===Hr)n[5].setComponents(a,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Er.x=s.normal.x>0?t.max.x:t.min.x,Er.y=s.normal.y>0?t.max.y:t.min.y,Er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Iu(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<f.length;d++){let x=f[u],_=f[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,x=f.length;d<x;d++){let _=f[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ke=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],x=[],_=[],g=[];for(let p=0;p<h;p++){let A=p*u-o;for(let S=0;S<l;S++){let M=S*f-r;x.push(M,-A,0),_.push(0,0,1),g.push(S/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){let S=A+l*p,M=A+l*(p+1),E=A+1+l*(p+1),b=A+1+l*p;d.push(S,M,b),d.push(M,E,b)}this.setIndex(d),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(_,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lu=`#ifdef USE_ALPHAHASH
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
#endif`,Du=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ou=`#ifdef USE_AOMAP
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
#endif`,Bu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zu=`#ifdef USE_BATCHING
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
#endif`,ku=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wu=`#ifdef USE_IRIDESCENCE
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
#endif`,Xu=`#ifdef USE_BUMPMAP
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tf=`#define PI 3.141592653589793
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
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nf=`vec3 transformedNormal = objectNormal;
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
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yf=`#ifdef USE_GRADIENTMAP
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
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wf=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rf=`PhysicalMaterial material;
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
#endif`,If=`struct PhysicalMaterial {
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
}`,Pf=`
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vf=`#if defined( USE_POINTS_UV )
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
#endif`,Hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,td=`#ifdef USE_NORMALMAP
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
#endif`,ed=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,id=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,od=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ad=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ld=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ud=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,md=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gd=`float getShadowMask() {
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
}`,xd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_d=`#ifdef USE_SKINNING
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
#endif`,yd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vd=`#ifdef USE_SKINNING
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
#endif`,Md=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Td=`#ifdef USE_TRANSMISSION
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
#endif`,Ad=`#ifdef USE_TRANSMISSION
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
#endif`,Ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Id=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ld=`uniform sampler2D t2D;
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
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ud=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Od=`#include <common>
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
}`,Bd=`#if DEPTH_PACKING == 3200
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
}`,zd=`#define DISTANCE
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
}`,kd=`#define DISTANCE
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gd=`uniform float scale;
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
}`,Wd=`uniform vec3 diffuse;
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
}`,Xd=`#include <common>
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
}`,qd=`uniform vec3 diffuse;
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
}`,Yd=`#define LAMBERT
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
}`,Zd=`#define LAMBERT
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
}`,Jd=`#define MATCAP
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
}`,Kd=`#define MATCAP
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
}`,$d=`#define NORMAL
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
}`,Qd=`#define NORMAL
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
}`,jd=`#define PHONG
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
}`,tp=`#define PHONG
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
}`,ep=`#define STANDARD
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
}`,np=`#define STANDARD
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
}`,ip=`#define TOON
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
}`,sp=`#define TOON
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
}`,rp=`uniform float size;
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
}`,op=`uniform vec3 diffuse;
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
}`,ap=`#include <common>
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
}`,cp=`uniform vec3 color;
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
}`,lp=`uniform float rotation;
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
}`,hp=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Pu,alphahash_pars_fragment:Lu,alphamap_fragment:Du,alphamap_pars_fragment:Uu,alphatest_fragment:Nu,alphatest_pars_fragment:Fu,aomap_fragment:Ou,aomap_pars_fragment:Bu,batching_pars_vertex:zu,batching_vertex:ku,begin_vertex:Vu,beginnormal_vertex:Hu,bsdfs:Gu,iridescence_fragment:Wu,bumpmap_pars_fragment:Xu,clipping_planes_fragment:qu,clipping_planes_pars_fragment:Yu,clipping_planes_pars_vertex:Zu,clipping_planes_vertex:Ju,color_fragment:Ku,color_pars_fragment:$u,color_pars_vertex:Qu,color_vertex:ju,common:tf,cube_uv_reflection_fragment:ef,defaultnormal_vertex:nf,displacementmap_pars_vertex:sf,displacementmap_vertex:rf,emissivemap_fragment:of,emissivemap_pars_fragment:af,colorspace_fragment:cf,colorspace_pars_fragment:lf,envmap_fragment:hf,envmap_common_pars_fragment:uf,envmap_pars_fragment:ff,envmap_pars_vertex:df,envmap_physical_pars_fragment:Sf,envmap_vertex:pf,fog_vertex:mf,fog_pars_vertex:gf,fog_fragment:xf,fog_pars_fragment:_f,gradientmap_pars_fragment:yf,lightmap_pars_fragment:vf,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:bf,lights_pars_begin:wf,lights_toon_fragment:Tf,lights_toon_pars_fragment:Af,lights_phong_fragment:Ef,lights_phong_pars_fragment:Cf,lights_physical_fragment:Rf,lights_physical_pars_fragment:If,lights_fragment_begin:Pf,lights_fragment_maps:Lf,lights_fragment_end:Df,logdepthbuf_fragment:Uf,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Ff,logdepthbuf_vertex:Of,map_fragment:Bf,map_pars_fragment:zf,map_particle_fragment:kf,map_particle_pars_fragment:Vf,metalnessmap_fragment:Hf,metalnessmap_pars_fragment:Gf,morphinstance_vertex:Wf,morphcolor_vertex:Xf,morphnormal_vertex:qf,morphtarget_pars_vertex:Yf,morphtarget_vertex:Zf,normal_fragment_begin:Jf,normal_fragment_maps:Kf,normal_pars_fragment:$f,normal_pars_vertex:Qf,normal_vertex:jf,normalmap_pars_fragment:td,clearcoat_normal_fragment_begin:ed,clearcoat_normal_fragment_maps:nd,clearcoat_pars_fragment:id,iridescence_pars_fragment:sd,opaque_fragment:rd,packing:od,premultiplied_alpha_fragment:ad,project_vertex:cd,dithering_fragment:ld,dithering_pars_fragment:hd,roughnessmap_fragment:ud,roughnessmap_pars_fragment:fd,shadowmap_pars_fragment:dd,shadowmap_pars_vertex:pd,shadowmap_vertex:md,shadowmask_pars_fragment:gd,skinbase_vertex:xd,skinning_pars_vertex:_d,skinning_vertex:yd,skinnormal_vertex:vd,specularmap_fragment:Md,specularmap_pars_fragment:bd,tonemapping_fragment:wd,tonemapping_pars_fragment:Sd,transmission_fragment:Td,transmission_pars_fragment:Ad,uv_pars_fragment:Ed,uv_pars_vertex:Cd,uv_vertex:Rd,worldpos_vertex:Id,background_vert:Pd,background_frag:Ld,backgroundCube_vert:Dd,backgroundCube_frag:Ud,cube_vert:Nd,cube_frag:Fd,depth_vert:Od,depth_frag:Bd,distanceRGBA_vert:zd,distanceRGBA_frag:kd,equirect_vert:Vd,equirect_frag:Hd,linedashed_vert:Gd,linedashed_frag:Wd,meshbasic_vert:Xd,meshbasic_frag:qd,meshlambert_vert:Yd,meshlambert_frag:Zd,meshmatcap_vert:Jd,meshmatcap_frag:Kd,meshnormal_vert:$d,meshnormal_frag:Qd,meshphong_vert:jd,meshphong_frag:tp,meshphysical_vert:ep,meshphysical_frag:np,meshtoon_vert:ip,meshtoon_frag:sp,points_vert:rp,points_frag:op,shadow_vert:ap,shadow_frag:cp,sprite_vert:lp,sprite_frag:hp},St={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},En={basic:{uniforms:Je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Je([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Je([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Je([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Je([St.points,St.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Je([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Je([St.common,St.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Je([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Je([St.sprite,St.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Je([St.common,St.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Je([St.lights,St.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};En.physical={uniforms:Je([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Cr={r:0,b:0,g:0},_i=new In,up=new le;function fp(i,t,e,n,s,r,o){let a=new Xt(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function x(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?e:t).get(S)),S}function _(A){let S=!1,M=x(A);M===null?p(a,c):M&&M.isColor&&(p(M,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,S){let M=x(S);M&&(M.isCubeTexture||M.mapping===lo)?(h===void 0&&(h=new J(new Ne(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:ds(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_i.copy(S.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(up.makeRotationFromEuler(_i)),h.material.toneMapped=he.getTransfer(M.colorSpace)!==_e,(f!==M||u!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new J(new ke(2,2),new Pn({name:"BackgroundMaterial",uniforms:ds(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=he.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function p(A,S){A.getRGB(Cr,Xh(i)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,p(a,c)},render:_,addToRenderList:g}}function dp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(m,v,I,L,F){let U=!1,D=f(L,I,v);r!==D&&(r=D,l(r.object)),U=d(m,L,I,F),U&&x(m,L,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,M(m,v,I,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(m){return i.bindVertexArray(m)}function h(m){return i.deleteVertexArray(m)}function f(m,v,I){let L=I.wireframe===!0,F=n[m.id];F===void 0&&(F={},n[m.id]=F);let U=F[v.id];U===void 0&&(U={},F[v.id]=U);let D=U[L];return D===void 0&&(D=u(c()),U[L]=D),D}function u(m){let v=[],I=[],L=[];for(let F=0;F<e;F++)v[F]=0,I[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:I,attributeDivisors:L,object:m,attributes:{},index:null}}function d(m,v,I,L){let F=r.attributes,U=v.attributes,D=0,V=I.getAttributes();for(let R in V)if(V[R].location>=0){let W=F[R],G=U[R];if(G===void 0&&(R==="instanceMatrix"&&m.instanceMatrix&&(G=m.instanceMatrix),R==="instanceColor"&&m.instanceColor&&(G=m.instanceColor)),W===void 0||W.attribute!==G||G&&W.data!==G.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function x(m,v,I,L){let F={},U=v.attributes,D=0,V=I.getAttributes();for(let R in V)if(V[R].location>=0){let W=U[R];W===void 0&&(R==="instanceMatrix"&&m.instanceMatrix&&(W=m.instanceMatrix),R==="instanceColor"&&m.instanceColor&&(W=m.instanceColor));let G={};G.attribute=W,W&&W.data&&(G.data=W.data),F[R]=G,D++}r.attributes=F,r.attributesNum=D,r.index=L}function _(){let m=r.newAttributes;for(let v=0,I=m.length;v<I;v++)m[v]=0}function g(m){p(m,0)}function p(m,v){let I=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;I[m]=1,L[m]===0&&(i.enableVertexAttribArray(m),L[m]=1),F[m]!==v&&(i.vertexAttribDivisor(m,v),F[m]=v)}function A(){let m=r.newAttributes,v=r.enabledAttributes;for(let I=0,L=v.length;I<L;I++)v[I]!==m[I]&&(i.disableVertexAttribArray(I),v[I]=0)}function S(m,v,I,L,F,U,D){D===!0?i.vertexAttribIPointer(m,v,I,F,U):i.vertexAttribPointer(m,v,I,L,F,U)}function M(m,v,I,L){_();let F=L.attributes,U=I.getAttributes(),D=v.defaultAttributeValues;for(let V in U){let R=U[V];if(R.location>=0){let H=F[V];if(H===void 0&&(V==="instanceMatrix"&&m.instanceMatrix&&(H=m.instanceMatrix),V==="instanceColor"&&m.instanceColor&&(H=m.instanceColor)),H!==void 0){let W=H.normalized,G=H.itemSize,ct=t.get(H);if(ct===void 0)continue;let yt=ct.buffer,X=ct.type,et=ct.bytesPerElement,nt=X===i.INT||X===i.UNSIGNED_INT||H.gpuType===Oc;if(H.isInterleavedBufferAttribute){let tt=H.data,xt=tt.stride,vt=H.offset;if(tt.isInstancedInterleavedBuffer){for(let pt=0;pt<R.locationSize;pt++)p(R.location+pt,tt.meshPerAttribute);m.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let pt=0;pt<R.locationSize;pt++)g(R.location+pt);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let pt=0;pt<R.locationSize;pt++)S(R.location+pt,G/R.locationSize,X,W,xt*et,(vt+G/R.locationSize*pt)*et,nt)}else{if(H.isInstancedBufferAttribute){for(let tt=0;tt<R.locationSize;tt++)p(R.location+tt,H.meshPerAttribute);m.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let tt=0;tt<R.locationSize;tt++)g(R.location+tt);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let tt=0;tt<R.locationSize;tt++)S(R.location+tt,G/R.locationSize,X,W,G*et,G/R.locationSize*tt*et,nt)}}else if(D!==void 0){let W=D[V];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(R.location,W);break;case 3:i.vertexAttrib3fv(R.location,W);break;case 4:i.vertexAttrib4fv(R.location,W);break;default:i.vertexAttrib1fv(R.location,W)}}}}A()}function E(){T();for(let m in n){let v=n[m];for(let I in v){let L=v[I];for(let F in L)h(L[F].object),delete L[F];delete v[I]}delete n[m]}}function b(m){if(n[m.id]===void 0)return;let v=n[m.id];for(let I in v){let L=v[I];for(let F in L)h(L[F].object),delete L[F];delete v[I]}delete n[m.id]}function w(m){for(let v in n){let I=n[v];if(I[m.id]===void 0)continue;let L=I[m.id];for(let F in L)h(L[F].object),delete L[F];delete I[m.id]}}function T(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:A}}function pp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],u[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let x=0;for(let _=0;_<f;_++)x+=h[_]*u[_];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==wn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Wn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Rn&&!T)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:E,maxSamples:b}}function gp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fn,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let A=r?0:n,S=A*4,M=p.clippingState||null;c.value=M,M=h(x,u,S,d);for(let E=0;E!==S;++E)M[E]=e[E];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,x){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,x!==!0||g===null){let p=d+_*4,A=u.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,M=d;S!==_;++S,M+=4)o.copy(f[S]).applyMatrix4(A,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function xp(i){let t=new WeakMap;function e(o,a){return a===Ws?o.mapping=cs:a===va&&(o.mapping=ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ws||a===va)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new tc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $r=class extends Jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},es=4,Jl=[.125,.215,.35,.446,.526,.582],wi=20,ea=new $r,Kl=new Xt,na=null,ia=0,sa=0,ra=!1,vi=(1+Math.sqrt(5))/2,ji=1/vi,$l=[new k(-vi,ji,0),new k(vi,ji,0),new k(-ji,0,vi),new k(ji,0,vi),new k(0,vi,-ji),new k(0,vi,ji),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],ps=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,sa),this._renderer.xr.enabled=ra,t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cs||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:js,format:wn,colorSpace:_s,depthBuffer:!1},s=Ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ql(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_p(r)),this._blurMaterial=yp(r,t,e)}return s}_compileMaterial(t){let e=new J(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,s){let a=new ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Kl),h.toneMapping=ri,h.autoClear=!1;let d=new Ri({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),x=new J(new Ne,d),_=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(Kl),_=!0);for(let p=0;p<6;p++){let A=p%3;A===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):A===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let S=this._cubeSize;Rr(s,A*S,p>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===cs||t.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new J(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Rr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ea)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$l[(s-r-1)%$l.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new J(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*wi-1),_=r/x,g=isFinite(r)?1+Math.floor(h*_):wi;g>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${wi}`);let p=[],A=0;for(let w=0;w<wi;++w){let T=w/_,y=Math.exp(-T*T/2);p.push(y),w===0?A+=y:w<g&&(A+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/A;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:S}=this;u.dTheta.value=x,u.mipInt.value=S-n;let M=this._sizeLods[s],E=3*M*(s>S-es?s-S+es:0),b=4*(this._cubeSize-M);Rr(e,E,b,3*M,2*M),c.setRenderTarget(e),c.render(f,ea)}};function _p(i){let t=[],e=[],n=[],s=i,r=i-es+1+Jl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-es?c=Jl[o-i+es-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,x=6,_=3,g=2,p=1,A=new Float32Array(_*x*d),S=new Float32Array(g*x*d),M=new Float32Array(p*x*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,T=b>2?0:-1,y=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];A.set(y,_*x*b),S.set(u,g*x*b);let m=[b,b,b,b,b,b];M.set(m,p*x*b)}let E=new ye;E.setAttribute("position",new Zt(A,_)),E.setAttribute("uv",new Zt(S,g)),E.setAttribute("faceIndex",new Zt(M,p)),t.push(E),s>es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ql(i,t,e){let n=new Xn(i,t,e);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function yp(i,t,e){let n=new Float32Array(wi),s=new k(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function jl(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function th(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Wc(){return`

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
	`}function vp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ws||c===va,h=c===cs||c===ls;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ps(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ps(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Mp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bp(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let _=u.morphAttributes[x];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let x in u)t.update(u[x],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let x in d){let _=d[x];for(let g=0,p=_.length;g<p;g++)t.update(_[g],i.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,x=f.attributes.position,_=0;if(d!==null){let A=d.array;_=d.version;for(let S=0,M=A.length;S<M;S+=3){let E=A[S+0],b=A[S+1],w=A[S+2];u.push(E,b,b,w,w,E)}}else if(x!==void 0){let A=x.array;_=x.version;for(let S=0,M=A.length/3-1;S<M;S+=3){let E=S+0,b=S+1,w=S+2;u.push(E,b,b,w,w,E)}}else return;let g=new(Gh(u)?Zr:Yr)(u,1);g.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function wp(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,u*o,x),e.update(d,n,x))}function h(u,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,x);let g=0;for(let p=0;p<x;p++)g+=d[p];e.update(g,n,1)}function f(u,d,x,_){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,x);let p=0;for(let A=0;A<x;A++)p+=d[A]*_[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Sp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tp(i,t,e){let n=new WeakMap,s=new Le;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],S=0;d===!0&&(S=1),x===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*E*4*f),w=new Xr(b,M,E,f);w.type=Rn,w.needsUpdate=!0;let T=S*4;for(let m=0;m<f;m++){let v=g[m],I=p[m],L=A[m],F=M*E*4*m;for(let U=0;U<v.count;U++){let D=U*T;d===!0&&(s.fromBufferAttribute(v,U),b[F+D+0]=s.x,b[F+D+1]=s.y,b[F+D+2]=s.z,b[F+D+3]=0),x===!0&&(s.fromBufferAttribute(I,U),b[F+D+4]=s.x,b[F+D+5]=s.y,b[F+D+6]=s.z,b[F+D+7]=0),_===!0&&(s.fromBufferAttribute(L,U),b[F+D+8]=s.x,b[F+D+9]=s.y,b[F+D+10]=s.z,b[F+D+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new ot(M,E)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ap(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Qr=class extends nn{constructor(t,e,n,s,r,o,a,c,l,h=ss){if(h!==ss&&h!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ss&&(n=Ai),n===void 0&&h===fs&&(n=us),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=c!==void 0?c:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yh=new nn,eh=new Qr(1,1),Zh=new Xr,Jh=new Qa,Kh=new Kr,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),oh=new Float32Array(4);function vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nh[s];if(r===void 0&&(r=new Float32Array(s),nh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function uo(i,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ep(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function Pp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),Oe(e,n)}}function Lp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),Oe(e,n)}}function Dp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),Oe(e,n)}}function Up(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function Op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function Bp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Hp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eh.compareFunction=Hh,r=eh):r=Yh,e.setTexture2D(t||r,s)}function Gp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jh,s)}function Wp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kh,s)}function Xp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zh,s)}function qp(i){switch(i){case 5126:return Ep;case 35664:return Cp;case 35665:return Rp;case 35666:return Ip;case 35674:return Pp;case 35675:return Lp;case 35676:return Dp;case 5124:case 35670:return Up;case 35667:case 35671:return Np;case 35668:case 35672:return Fp;case 35669:case 35673:return Op;case 5125:return Bp;case 36294:return zp;case 36295:return kp;case 36296:return Vp;case 35678:case 36198:case 36298:case 36306:case 35682:return Hp;case 35679:case 36299:case 36307:return Gp;case 35680:case 36300:case 36308:case 36293:return Wp;case 36289:case 36303:case 36311:case 36292:return Xp}}function Yp(i,t){i.uniform1fv(this.addr,t)}function Zp(i,t){let e=vs(t,this.size,2);i.uniform2fv(this.addr,e)}function Jp(i,t){let e=vs(t,this.size,3);i.uniform3fv(this.addr,e)}function Kp(i,t){let e=vs(t,this.size,4);i.uniform4fv(this.addr,e)}function $p(i,t){let e=vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qp(i,t){let e=vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jp(i,t){let e=vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tm(i,t){i.uniform1iv(this.addr,t)}function em(i,t){i.uniform2iv(this.addr,t)}function nm(i,t){i.uniform3iv(this.addr,t)}function im(i,t){i.uniform4iv(this.addr,t)}function sm(i,t){i.uniform1uiv(this.addr,t)}function rm(i,t){i.uniform2uiv(this.addr,t)}function om(i,t){i.uniform3uiv(this.addr,t)}function am(i,t){i.uniform4uiv(this.addr,t)}function cm(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Yh,r[o])}function lm(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jh,r[o])}function hm(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Kh,r[o])}function um(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zh,r[o])}function fm(i){switch(i){case 5126:return Yp;case 35664:return Zp;case 35665:return Jp;case 35666:return Kp;case 35674:return $p;case 35675:return Qp;case 35676:return jp;case 5124:case 35670:return tm;case 35667:case 35671:return em;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return sm;case 36294:return rm;case 36295:return om;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return um}}var ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qp(e.type)}},nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fm(e.type)}},ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},oa=/(\w+)(\])?(\[|\.)?/g;function ah(i,t){i.seq.push(t),i.map[t.id]=t}function dm(i,t,e){let n=i.name,s=n.length;for(oa.lastIndex=0;;){let r=oa.exec(n),o=oa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ah(e,l===void 0?new ec(a,i,t):new nc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ic(a),ah(e,f)),e=f}}}var os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ch(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var pm=37297,mm=0;function gm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var lh=new Qt;function xm(i){he._getMatrix(lh,he.workingColorSpace,i);let t=`mat3( ${lh.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case ho:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+gm(i.getShaderSource(t),o)}else return s}function _m(i,t){let e=xm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ym(i,t){let e;switch(t){case W0:e="Linear";break;case X0:e="Reinhard";break;case q0:e="Cineon";break;case Fc:e="ACESFilmic";break;case Z0:e="AgX";break;case J0:e="Neutral";break;case Y0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ir=new k;function vm(){he.getLuminanceCoefficients(Ir);let i=Ir.x.toFixed(4),t=Ir.y.toFixed(4),e=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function bm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function zs(i){return i!==""}function uh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(i){return i.replace(Sm,Am)}var Tm=new Map;function Am(i,t){let e=ie[t];if(e===void 0){let n=Tm.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sc(e)}var Em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(Em,Cm)}function Cm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Rm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===b0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Im(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cs:case ls:t="ENVMAP_TYPE_CUBE";break;case lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ls&&(t="ENVMAP_MODE_REFRACTION"),t}function Lm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ih:t="ENVMAP_BLENDING_MULTIPLY";break;case V0:t="ENVMAP_BLENDING_MIX";break;case H0:t="ENVMAP_BLENDING_ADD";break}return t}function Dm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Um(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Rm(e),l=Im(e),h=Pm(e),f=Lm(e),u=Dm(e),d=Mm(e),x=bm(r),_=s.createProgram(),g,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(zs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(zs).join(`
`),p.length>0&&(p+=`
`)):(g=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?ie.tonemapping_pars_fragment:"",e.toneMapping!==ri?ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,_m("linearToOutputTexel",e.outputColorSpace),vm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),o=sc(o),o=uh(o,e),o=fh(o,e),a=sc(a),a=uh(a,e),a=fh(a,e),o=dh(o),a=dh(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=A+g+o,M=A+p+a,E=ch(s,s.VERTEX_SHADER,S),b=ch(s,s.FRAGMENT_SHADER,M);s.attachShader(_,E),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(v){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_).trim(),L=s.getShaderInfoLog(E).trim(),F=s.getShaderInfoLog(b).trim(),U=!0,D=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,b);else{let V=hh(s,E,"vertex"),R=hh(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+I+`
`+V+`
`+R)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||F==="")&&(D=!1);D&&(v.diagnostics={runnable:U,programLog:I,vertexShader:{log:L,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(E),s.deleteShader(b),T=new os(s,_),y=wm(s,_)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let m=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=s.getProgramParameter(_,pm)),m},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}var Nm=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oc(t),e.set(t,n)),n}},oc=class{constructor(t){this.id=Nm++,this.code=t,this.usedTimes=0}};function Fm(i,t,e,n,s,r,o){let a=new qs,c=new rc,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,m,v,I,L){let F=I.fog,U=L.geometry,D=y.isMeshStandardMaterial?I.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||D),R=V&&V.mapping===lo?V.image.height:null,H=x[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,G=W!==void 0?W.length:0,ct=0;U.morphAttributes.position!==void 0&&(ct=1),U.morphAttributes.normal!==void 0&&(ct=2),U.morphAttributes.color!==void 0&&(ct=3);let yt,X,et,nt;if(H){let pe=En[H];yt=pe.vertexShader,X=pe.fragmentShader}else yt=y.vertexShader,X=y.fragmentShader,c.update(y),et=c.getVertexShaderID(y),nt=c.getFragmentShaderID(y);let tt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),vt=L.isInstancedMesh===!0,pt=L.isBatchedMesh===!0,Dt=!!y.map,at=!!y.matcap,mt=!!V,z=!!y.aoMap,zt=!!y.lightMap,dt=!!y.bumpMap,Ft=!!y.normalMap,bt=!!y.displacementMap,qt=!!y.emissiveMap,Ut=!!y.metalnessMap,O=!!y.roughnessMap,P=y.anisotropy>0,$=y.clearcoat>0,st=y.dispersion>0,ut=y.iridescence>0,rt=y.sheen>0,kt=y.transmission>0,Tt=P&&!!y.anisotropyMap,Nt=$&&!!y.clearcoatMap,oe=$&&!!y.clearcoatNormalMap,_t=$&&!!y.clearcoatRoughnessMap,Ot=ut&&!!y.iridescenceMap,Yt=ut&&!!y.iridescenceThicknessMap,Kt=rt&&!!y.sheenColorMap,Bt=rt&&!!y.sheenRoughnessMap,ce=!!y.specularMap,ne=!!y.specularColorMap,Me=!!y.specularIntensityMap,q=kt&&!!y.transmissionMap,At=kt&&!!y.thicknessMap,it=!!y.gradientMap,lt=!!y.alphaMap,It=y.alphaTest>0,Ct=!!y.alphaHash,te=!!y.extensions,Pe=ri;y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let qe={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:yt,fragmentShader:X,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:nt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:pt,batchingColor:pt&&L._colorsTexture!==null,instancing:vt,instancingColor:vt&&L.instanceColor!==null,instancingMorph:vt&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:_s,alphaToCoverage:!!y.alphaToCoverage,map:Dt,matcap:at,envMap:mt,envMapMode:mt&&V.mapping,envMapCubeUVHeight:R,aoMap:z,lightMap:zt,bumpMap:dt,normalMap:Ft,displacementMap:u&&bt,emissiveMap:qt,normalMapObjectSpace:Ft&&y.normalMapType===j0,normalMapTangentSpace:Ft&&y.normalMapType===Vh,metalnessMap:Ut,roughnessMap:O,anisotropy:P,anisotropyMap:Tt,clearcoat:$,clearcoatMap:Nt,clearcoatNormalMap:oe,clearcoatRoughnessMap:_t,dispersion:st,iridescence:ut,iridescenceMap:Ot,iridescenceThicknessMap:Yt,sheen:rt,sheenColorMap:Kt,sheenRoughnessMap:Bt,specularMap:ce,specularColorMap:ne,specularIntensityMap:Me,transmission:kt,transmissionMap:q,thicknessMap:At,gradientMap:it,opaque:y.transparent===!1&&y.blending===is&&y.alphaToCoverage===!1,alphaMap:lt,alphaTest:It,alphaHash:Ct,combine:y.combine,mapUv:Dt&&_(y.map.channel),aoMapUv:z&&_(y.aoMap.channel),lightMapUv:zt&&_(y.lightMap.channel),bumpMapUv:dt&&_(y.bumpMap.channel),normalMapUv:Ft&&_(y.normalMap.channel),displacementMapUv:bt&&_(y.displacementMap.channel),emissiveMapUv:qt&&_(y.emissiveMap.channel),metalnessMapUv:Ut&&_(y.metalnessMap.channel),roughnessMapUv:O&&_(y.roughnessMap.channel),anisotropyMapUv:Tt&&_(y.anisotropyMap.channel),clearcoatMapUv:Nt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&_(y.sheenRoughnessMap.channel),specularMapUv:ce&&_(y.specularMap.channel),specularColorMapUv:ne&&_(y.specularColorMap.channel),specularIntensityMapUv:Me&&_(y.specularIntensityMap.channel),transmissionMapUv:q&&_(y.transmissionMap.channel),thicknessMapUv:At&&_(y.thicknessMap.channel),alphaMapUv:lt&&_(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ft||P),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Dt||lt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ct,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Dt&&y.map.isVideoTexture===!0&&he.getTransfer(y.map.colorSpace)===_e,decodeVideoTextureEmissive:qt&&y.emissiveMap.isVideoTexture===!0&&he.getTransfer(y.emissiveMap.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===jt,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:te&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&y.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function p(y){let m=[];if(y.shaderID?m.push(y.shaderID):(m.push(y.customVertexShaderID),m.push(y.customFragmentShaderID)),y.defines!==void 0)for(let v in y.defines)m.push(v),m.push(y.defines[v]);return y.isRawShaderMaterial===!1&&(A(m,y),S(m,y),m.push(i.outputColorSpace)),m.push(y.customProgramCacheKey),m.join()}function A(y,m){y.push(m.precision),y.push(m.outputColorSpace),y.push(m.envMapMode),y.push(m.envMapCubeUVHeight),y.push(m.mapUv),y.push(m.alphaMapUv),y.push(m.lightMapUv),y.push(m.aoMapUv),y.push(m.bumpMapUv),y.push(m.normalMapUv),y.push(m.displacementMapUv),y.push(m.emissiveMapUv),y.push(m.metalnessMapUv),y.push(m.roughnessMapUv),y.push(m.anisotropyMapUv),y.push(m.clearcoatMapUv),y.push(m.clearcoatNormalMapUv),y.push(m.clearcoatRoughnessMapUv),y.push(m.iridescenceMapUv),y.push(m.iridescenceThicknessMapUv),y.push(m.sheenColorMapUv),y.push(m.sheenRoughnessMapUv),y.push(m.specularMapUv),y.push(m.specularColorMapUv),y.push(m.specularIntensityMapUv),y.push(m.transmissionMapUv),y.push(m.thicknessMapUv),y.push(m.combine),y.push(m.fogExp2),y.push(m.sizeAttenuation),y.push(m.morphTargetsCount),y.push(m.morphAttributeCount),y.push(m.numDirLights),y.push(m.numPointLights),y.push(m.numSpotLights),y.push(m.numSpotLightMaps),y.push(m.numHemiLights),y.push(m.numRectAreaLights),y.push(m.numDirLightShadows),y.push(m.numPointLightShadows),y.push(m.numSpotLightShadows),y.push(m.numSpotLightShadowsWithMaps),y.push(m.numLightProbes),y.push(m.shadowMapType),y.push(m.toneMapping),y.push(m.numClippingPlanes),y.push(m.numClipIntersection),y.push(m.depthPacking)}function S(y,m){a.disableAll(),m.supportsVertexTextures&&a.enable(0),m.instancing&&a.enable(1),m.instancingColor&&a.enable(2),m.instancingMorph&&a.enable(3),m.matcap&&a.enable(4),m.envMap&&a.enable(5),m.normalMapObjectSpace&&a.enable(6),m.normalMapTangentSpace&&a.enable(7),m.clearcoat&&a.enable(8),m.iridescence&&a.enable(9),m.alphaTest&&a.enable(10),m.vertexColors&&a.enable(11),m.vertexAlphas&&a.enable(12),m.vertexUv1s&&a.enable(13),m.vertexUv2s&&a.enable(14),m.vertexUv3s&&a.enable(15),m.vertexTangents&&a.enable(16),m.anisotropy&&a.enable(17),m.alphaHash&&a.enable(18),m.batching&&a.enable(19),m.dispersion&&a.enable(20),m.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),m.fog&&a.enable(0),m.useFog&&a.enable(1),m.flatShading&&a.enable(2),m.logarithmicDepthBuffer&&a.enable(3),m.reverseDepthBuffer&&a.enable(4),m.skinning&&a.enable(5),m.morphTargets&&a.enable(6),m.morphNormals&&a.enable(7),m.morphColors&&a.enable(8),m.premultipliedAlpha&&a.enable(9),m.shadowMapEnabled&&a.enable(10),m.doubleSided&&a.enable(11),m.flipSided&&a.enable(12),m.useDepthPacking&&a.enable(13),m.dithering&&a.enable(14),m.transmission&&a.enable(15),m.sheen&&a.enable(16),m.opaque&&a.enable(17),m.pointsUvs&&a.enable(18),m.decodeVideoTexture&&a.enable(19),m.decodeVideoTextureEmissive&&a.enable(20),m.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let m=x[y.type],v;if(m){let I=En[m];v=Tu.clone(I.uniforms)}else v=y.uniforms;return v}function E(y,m){let v;for(let I=0,L=h.length;I<L;I++){let F=h[I];if(F.cacheKey===m){v=F,++v.usedTimes;break}}return v===void 0&&(v=new Um(i,m,y,r),h.push(v)),v}function b(y){if(--y.usedTimes===0){let m=h.indexOf(y);h[m]=h[h.length-1],h.pop(),y.destroy()}}function w(y){c.remove(y)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:T}}function Om(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Bm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,x,_,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:x,renderOrder:f.renderOrder,z:_,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=_,p.group=g),t++,p}function a(f,u,d,x,_,g){let p=o(f,u,d,x,_,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,u,d,x,_,g){let p=o(f,u,d,x,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||Bm),n.length>1&&n.sort(u||mh),s.length>1&&s.sort(u||mh)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function zm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new gh,i.set(n,[o])):s>=r.length?(o=new gh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function km(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Xt};break;case"SpotLight":e={position:new k,direction:new k,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Vm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Hm=0;function Gm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wm(i){let t=new km,e=Vm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new le,o=new le;function a(l){let h=0,f=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,x=0,_=0,g=0,p=0,A=0,S=0,M=0,E=0,b=0,w=0;l.sort(Gm);for(let y=0,m=l.length;y<m;y++){let v=l[y],I=v.color,L=v.intensity,F=v.distance,U=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)h+=I.r*L,f+=I.g*L,u+=I.b*L;else if(v.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(v.sh.coefficients[D],L);w++}else if(v.isDirectionalLight){let D=t.get(v);if(D.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let V=v.shadow,R=e.get(v);R.shadowIntensity=V.intensity,R.shadowBias=V.bias,R.shadowNormalBias=V.normalBias,R.shadowRadius=V.radius,R.shadowMapSize=V.mapSize,n.directionalShadow[d]=R,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=v.shadow.matrix,A++}n.directional[d]=D,d++}else if(v.isSpotLight){let D=t.get(v);D.position.setFromMatrixPosition(v.matrixWorld),D.color.copy(I).multiplyScalar(L),D.distance=F,D.coneCos=Math.cos(v.angle),D.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),D.decay=v.decay,n.spot[_]=D;let V=v.shadow;if(v.map&&(n.spotLightMap[E]=v.map,E++,V.updateMatrices(v),v.castShadow&&b++),n.spotLightMatrix[_]=V.matrix,v.castShadow){let R=e.get(v);R.shadowIntensity=V.intensity,R.shadowBias=V.bias,R.shadowNormalBias=V.normalBias,R.shadowRadius=V.radius,R.shadowMapSize=V.mapSize,n.spotShadow[_]=R,n.spotShadowMap[_]=U,M++}_++}else if(v.isRectAreaLight){let D=t.get(v);D.color.copy(I).multiplyScalar(L),D.halfWidth.set(v.width*.5,0,0),D.halfHeight.set(0,v.height*.5,0),n.rectArea[g]=D,g++}else if(v.isPointLight){let D=t.get(v);if(D.color.copy(v.color).multiplyScalar(v.intensity),D.distance=v.distance,D.decay=v.decay,v.castShadow){let V=v.shadow,R=e.get(v);R.shadowIntensity=V.intensity,R.shadowBias=V.bias,R.shadowNormalBias=V.normalBias,R.shadowRadius=V.radius,R.shadowMapSize=V.mapSize,R.shadowCameraNear=V.camera.near,R.shadowCameraFar=V.camera.far,n.pointShadow[x]=R,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=v.shadow.matrix,S++}n.point[x]=D,x++}else if(v.isHemisphereLight){let D=t.get(v);D.skyColor.copy(v.color).multiplyScalar(L),D.groundColor.copy(v.groundColor).multiplyScalar(L),n.hemi[p]=D,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.directionalLength!==d||T.pointLength!==x||T.spotLength!==_||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==A||T.numPointShadows!==S||T.numSpotShadows!==M||T.numSpotMaps!==E||T.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,T.directionalLength=d,T.pointLength=x,T.spotLength=_,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=A,T.numPointShadows=S,T.numSpotShadows=M,T.numSpotMaps=E,T.numLightProbes=w,n.version=Hm++)}function c(l,h){let f=0,u=0,d=0,x=0,_=0,g=h.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let S=l[p];if(S.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(S.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function xh(i){let t=new Wm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Xm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xh(i),t.set(s,[a])):r>=o.length?(a=new xh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ac=class extends Ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cc=class extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ym=`uniform sampler2D shadow_pass;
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
}`;function Zm(i,t,e){let n=new Ys,s=new ot,r=new ot,o=new Le,a=new ac({depthPacking:Q0}),c=new cc,l={},h=e.maxTextureSize,f={[oi]:en,[en]:oi,[jt]:jt},u=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:qm,fragmentShader:Ym}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new ye;x.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new J(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let p=this.type;this.render=function(b,w,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let y=i.getRenderTarget(),m=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),I=i.state;I.setBlending(si),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=p!==Vn&&this.type===Vn,F=p===Vn&&this.type!==Vn;for(let U=0,D=b.length;U<D;U++){let V=b[U],R=V.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let H=R.getFrameExtents();if(s.multiply(H),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,R.mapSize.y=r.y)),R.map===null||L===!0||F===!0){let G=this.type!==Vn?{minFilter:an,magFilter:an}:{};R.map!==null&&R.map.dispose(),R.map=new Xn(s.x,s.y,G),R.map.texture.name=V.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();let W=R.getViewportCount();for(let G=0;G<W;G++){let ct=R.getViewport(G);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),I.viewport(o),R.updateMatrices(V,G),n=R.getFrustum(),M(w,T,R.camera,V,this.type)}R.isPointLightShadow!==!0&&this.type===Vn&&A(R,T),R.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,m,v)};function A(b,w){let T=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xn(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,T,u,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,T,d,_,null)}function S(b,w,T,y){let m=null,v=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(v!==void 0)m=v;else if(m=T.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let I=m.uuid,L=w.uuid,F=l[I];F===void 0&&(F={},l[I]=F);let U=F[L];U===void 0&&(U=m.clone(),F[L]=U,w.addEventListener("dispose",E)),m=U}if(m.visible=w.visible,m.wireframe=w.wireframe,y===Vn?m.side=w.shadowSide!==null?w.shadowSide:w.side:m.side=w.shadowSide!==null?w.shadowSide:f[w.side],m.alphaMap=w.alphaMap,m.alphaTest=w.alphaTest,m.map=w.map,m.clipShadows=w.clipShadows,m.clippingPlanes=w.clippingPlanes,m.clipIntersection=w.clipIntersection,m.displacementMap=w.displacementMap,m.displacementScale=w.displacementScale,m.displacementBias=w.displacementBias,m.wireframeLinewidth=w.wireframeLinewidth,m.linewidth=w.linewidth,T.isPointLight===!0&&m.isMeshDistanceMaterial===!0){let I=i.properties.get(m);I.light=T}return m}function M(b,w,T,y,m){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&m===Vn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let L=t.update(b),F=b.material;if(Array.isArray(F)){let U=L.groups;for(let D=0,V=U.length;D<V;D++){let R=U[D],H=F[R.materialIndex];if(H&&H.visible){let W=S(b,H,y,m);b.onBeforeShadow(i,b,w,T,L,W,R),i.renderBufferDirect(T,null,L,W,b,R),b.onAfterShadow(i,b,w,T,L,W,R)}}}else if(F.visible){let U=S(b,F,y,m);b.onBeforeShadow(i,b,w,T,L,U,null),i.renderBufferDirect(T,null,L,U,b,null),b.onAfterShadow(i,b,w,T,L,U,null)}}let I=b.children;for(let L=0,F=I.length;L<F;L++)M(I[L],w,T,y,m)}function E(b){b.target.removeEventListener("dispose",E);for(let T in l){let y=l[T],m=b.target.uuid;m in y&&(y[m].dispose(),delete y[m])}}}var Jm={[da]:pa,[ma]:_a,[ga]:ya,[as]:xa,[pa]:da,[_a]:ma,[ya]:ga,[xa]:as};function Km(i,t){function e(){let q=!1,At=new Le,it=null,lt=new Le(0,0,0,0);return{setMask:function(It){it!==It&&!q&&(i.colorMask(It,It,It,It),it=It)},setLocked:function(It){q=It},setClear:function(It,Ct,te,Pe,qe){qe===!0&&(It*=Pe,Ct*=Pe,te*=Pe),At.set(It,Ct,te,Pe),lt.equals(At)===!1&&(i.clearColor(It,Ct,te,Pe),lt.copy(At))},reset:function(){q=!1,it=null,lt.set(-1,0,0,0)}}}function n(){let q=!1,At=!1,it=null,lt=null,It=null;return{setReversed:function(Ct){if(At!==Ct){let te=t.get("EXT_clip_control");At?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);let Pe=It;It=null,this.setClear(Pe)}At=Ct},getReversed:function(){return At},setTest:function(Ct){Ct?tt(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Ct){it!==Ct&&!q&&(i.depthMask(Ct),it=Ct)},setFunc:function(Ct){if(At&&(Ct=Jm[Ct]),lt!==Ct){switch(Ct){case da:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Ct}},setLocked:function(Ct){q=Ct},setClear:function(Ct){It!==Ct&&(At&&(Ct=1-Ct),i.clearDepth(Ct),It=Ct)},reset:function(){q=!1,it=null,lt=null,It=null,At=!1}}}function s(){let q=!1,At=null,it=null,lt=null,It=null,Ct=null,te=null,Pe=null,qe=null;return{setTest:function(pe){q||(pe?tt(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(pe){At!==pe&&!q&&(i.stencilMask(pe),At=pe)},setFunc:function(pe,_n,Un){(it!==pe||lt!==_n||It!==Un)&&(i.stencilFunc(pe,_n,Un),it=pe,lt=_n,It=Un)},setOp:function(pe,_n,Un){(Ct!==pe||te!==_n||Pe!==Un)&&(i.stencilOp(pe,_n,Un),Ct=pe,te=_n,Pe=Un)},setLocked:function(pe){q=pe},setClear:function(pe){qe!==pe&&(i.clearStencil(pe),qe=pe)},reset:function(){q=!1,At=null,it=null,lt=null,It=null,Ct=null,te=null,Pe=null,qe=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],x=null,_=!1,g=null,p=null,A=null,S=null,M=null,E=null,b=null,w=new Xt(0,0,0),T=0,y=!1,m=null,v=null,I=null,L=null,F=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,V=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(R)[1]),D=V>=1):R.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),D=V>=2);let H=null,W={},G=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),yt=new Le().fromArray(G),X=new Le().fromArray(ct);function et(q,At,it,lt){let It=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(q,Ct),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<it;te++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(At+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Ct}let nt={};nt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(as),dt(!1),Ft(yl),tt(i.CULL_FACE),z(si);function tt(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function xt(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function vt(q,At){return f[q]!==At?(i.bindFramebuffer(q,At),f[q]=At,q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=At),q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=At),!0):!1}function pt(q,At){let it=d,lt=!1;if(q){it=u.get(At),it===void 0&&(it=[],u.set(At,it));let It=q.textures;if(it.length!==It.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,te=It.length;Ct<te;Ct++)it[Ct]=i.COLOR_ATTACHMENT0+Ct;it.length=It.length,lt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,lt=!0);lt&&i.drawBuffers(it)}function Dt(q){return x!==q?(i.useProgram(q),x=q,!0):!1}let at={[Mi]:i.FUNC_ADD,[S0]:i.FUNC_SUBTRACT,[T0]:i.FUNC_REVERSE_SUBTRACT};at[A0]=i.MIN,at[E0]=i.MAX;let mt={[C0]:i.ZERO,[R0]:i.ONE,[I0]:i.SRC_COLOR,[ua]:i.SRC_ALPHA,[F0]:i.SRC_ALPHA_SATURATE,[U0]:i.DST_COLOR,[L0]:i.DST_ALPHA,[P0]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[N0]:i.ONE_MINUS_DST_COLOR,[D0]:i.ONE_MINUS_DST_ALPHA,[O0]:i.CONSTANT_COLOR,[B0]:i.ONE_MINUS_CONSTANT_COLOR,[z0]:i.CONSTANT_ALPHA,[k0]:i.ONE_MINUS_CONSTANT_ALPHA};function z(q,At,it,lt,It,Ct,te,Pe,qe,pe){if(q===si){_===!0&&(xt(i.BLEND),_=!1);return}if(_===!1&&(tt(i.BLEND),_=!0),q!==w0){if(q!==g||pe!==y){if((p!==Mi||M!==Mi)&&(i.blendEquation(i.FUNC_ADD),p=Mi,M=Mi),pe)switch(q){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vl:i.blendFunc(i.ONE,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}A=null,S=null,E=null,b=null,w.set(0,0,0),T=0,g=q,y=pe}return}It=It||At,Ct=Ct||it,te=te||lt,(At!==p||It!==M)&&(i.blendEquationSeparate(at[At],at[It]),p=At,M=It),(it!==A||lt!==S||Ct!==E||te!==b)&&(i.blendFuncSeparate(mt[it],mt[lt],mt[Ct],mt[te]),A=it,S=lt,E=Ct,b=te),(Pe.equals(w)===!1||qe!==T)&&(i.blendColor(Pe.r,Pe.g,Pe.b,qe),w.copy(Pe),T=qe),g=q,y=!1}function zt(q,At){q.side===jt?xt(i.CULL_FACE):tt(i.CULL_FACE);let it=q.side===en;At&&(it=!it),dt(it),q.blending===is&&q.transparent===!1?z(si):z(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let lt=q.stencilWrite;a.setTest(lt),lt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),qt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(q){m!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),m=q)}function Ft(q){q!==v0?(tt(i.CULL_FACE),q!==v&&(q===yl?i.cullFace(i.BACK):q===M0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),v=q}function bt(q){q!==I&&(D&&i.lineWidth(q),I=q)}function qt(q,At,it){q?(tt(i.POLYGON_OFFSET_FILL),(L!==At||F!==it)&&(i.polygonOffset(At,it),L=At,F=it)):xt(i.POLYGON_OFFSET_FILL)}function Ut(q){q?tt(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function O(q){q===void 0&&(q=i.TEXTURE0+U-1),H!==q&&(i.activeTexture(q),H=q)}function P(q,At,it){it===void 0&&(H===null?it=i.TEXTURE0+U-1:it=H);let lt=W[it];lt===void 0&&(lt={type:void 0,texture:void 0},W[it]=lt),(lt.type!==q||lt.texture!==At)&&(H!==it&&(i.activeTexture(it),H=it),i.bindTexture(q,At||nt[q]),lt.type=q,lt.texture=At)}function $(){let q=W[H];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Tt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Nt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _t(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ot(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Yt(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Kt(q){yt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),yt.copy(q))}function Bt(q){X.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),X.copy(q))}function ce(q,At){let it=l.get(At);it===void 0&&(it=new WeakMap,l.set(At,it));let lt=it.get(q);lt===void 0&&(lt=i.getUniformBlockIndex(At,q.name),it.set(q,lt))}function ne(q,At){let lt=l.get(At).get(q);c.get(At)!==lt&&(i.uniformBlockBinding(At,lt,q.__bindingPointIndex),c.set(At,lt))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},H=null,W={},f={},u=new WeakMap,d=[],x=null,_=!1,g=null,p=null,A=null,S=null,M=null,E=null,b=null,w=new Xt(0,0,0),T=0,y=!1,m=null,v=null,I=null,L=null,F=null,yt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:xt,bindFramebuffer:vt,drawBuffers:pt,useProgram:Dt,setBlending:z,setMaterial:zt,setFlipSided:dt,setCullFace:Ft,setLineWidth:bt,setPolygonOffset:qt,setScissorTest:Ut,activeTexture:O,bindTexture:P,unbindTexture:$,compressedTexImage2D:st,compressedTexImage3D:ut,texImage2D:Ot,texImage3D:Yt,updateUBOMapping:ce,uniformBlockBinding:ne,texStorage2D:oe,texStorage3D:_t,texSubImage2D:rt,texSubImage3D:kt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Nt,scissor:Kt,viewport:Bt,reset:Me}}function _h(i,t,e,n){let s=$m(n);switch(e){case Nh:return i*t;case Oh:return i*t;case Bh:return i*t*2;case kc:return i*t/s.components*s.byteLength;case Vc:return i*t/s.components*s.byteLength;case zh:return i*t*2/s.components*s.byteLength;case Hc:return i*t*2/s.components*s.byteLength;case Fh:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Gc:return i*t*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case ba:case Sa:return Math.max(i,8)*Math.max(t,8)/2;case Aa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kr:case Ga:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kh:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $m(i){switch(i){case Wn:case Lh:return{byteLength:1,components:1};case Xs:case Dh:case js:return{byteLength:2,components:1};case Bc:case zc:return{byteLength:2,components:4};case Ai:case Oc:case Rn:return{byteLength:4,components:1};case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Qm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,P){return d?new OffscreenCanvas(O,P):Gr("canvas")}function _(O,P,$){let st=1,ut=Ut(O);if((ut.width>$||ut.height>$)&&(st=$/Math.max(ut.width,ut.height)),st<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let rt=Math.floor(st*ut.width),kt=Math.floor(st*ut.height);f===void 0&&(f=x(rt,kt));let Tt=P?x(rt,kt):f;return Tt.width=rt,Tt.height=kt,Tt.getContext("2d").drawImage(O,0,0,rt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+rt+"x"+kt+")."),Tt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),O;return O}function g(O){return O.generateMipmaps}function p(O){i.generateMipmap(O)}function A(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(O,P,$,st,ut=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let rt=P;if(P===i.RED&&($===i.FLOAT&&(rt=i.R32F),$===i.HALF_FLOAT&&(rt=i.R16F),$===i.UNSIGNED_BYTE&&(rt=i.R8)),P===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.R8UI),$===i.UNSIGNED_SHORT&&(rt=i.R16UI),$===i.UNSIGNED_INT&&(rt=i.R32UI),$===i.BYTE&&(rt=i.R8I),$===i.SHORT&&(rt=i.R16I),$===i.INT&&(rt=i.R32I)),P===i.RG&&($===i.FLOAT&&(rt=i.RG32F),$===i.HALF_FLOAT&&(rt=i.RG16F),$===i.UNSIGNED_BYTE&&(rt=i.RG8)),P===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RG8UI),$===i.UNSIGNED_SHORT&&(rt=i.RG16UI),$===i.UNSIGNED_INT&&(rt=i.RG32UI),$===i.BYTE&&(rt=i.RG8I),$===i.SHORT&&(rt=i.RG16I),$===i.INT&&(rt=i.RG32I)),P===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),$===i.UNSIGNED_INT&&(rt=i.RGB32UI),$===i.BYTE&&(rt=i.RGB8I),$===i.SHORT&&(rt=i.RGB16I),$===i.INT&&(rt=i.RGB32I)),P===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),$===i.UNSIGNED_INT&&(rt=i.RGBA32UI),$===i.BYTE&&(rt=i.RGBA8I),$===i.SHORT&&(rt=i.RGBA16I),$===i.INT&&(rt=i.RGBA32I)),P===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),P===i.RGBA){let kt=ut?ho:he.getTransfer(st);$===i.FLOAT&&(rt=i.RGBA32F),$===i.HALF_FLOAT&&(rt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(rt=kt===_e?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function M(O,P){let $;return O?P===null||P===Ai||P===us?$=i.DEPTH24_STENCIL8:P===Rn?$=i.DEPTH32F_STENCIL8:P===Xs&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ai||P===us?$=i.DEPTH_COMPONENT24:P===Rn?$=i.DEPTH_COMPONENT32F:P===Xs&&($=i.DEPTH_COMPONENT16),$}function E(O,P){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==an&&O.minFilter!==Cn?Math.log2(Math.max(P.width,P.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?P.mipmaps.length:1}function b(O){let P=O.target;P.removeEventListener("dispose",b),T(P),P.isVideoTexture&&h.delete(P)}function w(O){let P=O.target;P.removeEventListener("dispose",w),m(P)}function T(O){let P=n.get(O);if(P.__webglInit===void 0)return;let $=O.source,st=u.get($);if(st){let ut=st[P.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&y(O),Object.keys(st).length===0&&u.delete($)}n.remove(O)}function y(O){let P=n.get(O);i.deleteTexture(P.__webglTexture);let $=O.source,st=u.get($);delete st[P.__cacheKey],o.memory.textures--}function m(O){let P=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(P.__webglFramebuffer[st]))for(let ut=0;ut<P.__webglFramebuffer[st].length;ut++)i.deleteFramebuffer(P.__webglFramebuffer[st][ut]);else i.deleteFramebuffer(P.__webglFramebuffer[st]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[st])}else{if(Array.isArray(P.__webglFramebuffer))for(let st=0;st<P.__webglFramebuffer.length;st++)i.deleteFramebuffer(P.__webglFramebuffer[st]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let st=0;st<P.__webglColorRenderbuffer.length;st++)P.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[st]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let $=O.textures;for(let st=0,ut=$.length;st<ut;st++){let rt=n.get($[st]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove($[st])}n.remove(O)}let v=0;function I(){v=0}function L(){let O=v;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),v+=1,O}function F(O){let P=[];return P.push(O.wrapS),P.push(O.wrapT),P.push(O.wrapR||0),P.push(O.magFilter),P.push(O.minFilter),P.push(O.anisotropy),P.push(O.internalFormat),P.push(O.format),P.push(O.type),P.push(O.generateMipmaps),P.push(O.premultiplyAlpha),P.push(O.flipY),P.push(O.unpackAlignment),P.push(O.colorSpace),P.join()}function U(O,P){let $=n.get(O);if(O.isVideoTexture&&bt(O),O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){let st=O.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X($,O,P);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+P)}function D(O,P){let $=n.get(O);if(O.version>0&&$.__version!==O.version){X($,O,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+P)}function V(O,P){let $=n.get(O);if(O.version>0&&$.__version!==O.version){X($,O,P);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+P)}function R(O,P){let $=n.get(O);if(O.version>0&&$.__version!==O.version){et($,O,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+P)}let H={[hs]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},W={[an]:i.NEAREST,[K0]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},G={[tu]:i.NEVER,[ou]:i.ALWAYS,[eu]:i.LESS,[Hh]:i.LEQUAL,[nu]:i.EQUAL,[ru]:i.GEQUAL,[iu]:i.GREATER,[su]:i.NOTEQUAL};function ct(O,P){if(P.type===Rn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Cn||P.magFilter===Po||P.magFilter===hr||P.magFilter===Ti||P.minFilter===Cn||P.minFilter===Po||P.minFilter===hr||P.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,H[P.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,H[P.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,H[P.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,W[P.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,W[P.minFilter]),P.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,G[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===an||P.minFilter!==hr&&P.minFilter!==Ti||P.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function yt(O,P){let $=!1;O.__webglInit===void 0&&(O.__webglInit=!0,P.addEventListener("dispose",b));let st=P.source,ut=u.get(st);ut===void 0&&(ut={},u.set(st,ut));let rt=F(P);if(rt!==O.__cacheKey){ut[rt]===void 0&&(ut[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ut[rt].usedTimes++;let kt=ut[O.__cacheKey];kt!==void 0&&(ut[O.__cacheKey].usedTimes--,kt.usedTimes===0&&y(P)),O.__cacheKey=rt,O.__webglTexture=ut[rt].texture}return $}function X(O,P,$){let st=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(st=i.TEXTURE_3D);let ut=yt(O,P),rt=P.source;e.bindTexture(st,O.__webglTexture,i.TEXTURE0+$);let kt=n.get(rt);if(rt.version!==kt.__version||ut===!0){e.activeTexture(i.TEXTURE0+$);let Tt=he.getPrimaries(he.workingColorSpace),Nt=P.colorSpace===ii?null:he.getPrimaries(P.colorSpace),oe=P.colorSpace===ii||Tt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let _t=_(P.image,!1,s.maxTextureSize);_t=qt(P,_t);let Ot=r.convert(P.format,P.colorSpace),Yt=r.convert(P.type),Kt=S(P.internalFormat,Ot,Yt,P.colorSpace,P.isVideoTexture);ct(st,P);let Bt,ce=P.mipmaps,ne=P.isVideoTexture!==!0,Me=kt.__version===void 0||ut===!0,q=rt.dataReady,At=E(P,_t);if(P.isDepthTexture)Kt=M(P.format===fs,P.type),Me&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Kt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Kt,_t.width,_t.height,0,Ot,Yt,null));else if(P.isDataTexture)if(ce.length>0){ne&&Me&&e.texStorage2D(i.TEXTURE_2D,At,Kt,ce[0].width,ce[0].height);for(let it=0,lt=ce.length;it<lt;it++)Bt=ce[it],ne?q&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Bt.width,Bt.height,Ot,Yt,Bt.data):e.texImage2D(i.TEXTURE_2D,it,Kt,Bt.width,Bt.height,0,Ot,Yt,Bt.data);P.generateMipmaps=!1}else ne?(Me&&e.texStorage2D(i.TEXTURE_2D,At,Kt,_t.width,_t.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Ot,Yt,_t.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,_t.width,_t.height,0,Ot,Yt,_t.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ne&&Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Kt,ce[0].width,ce[0].height,_t.depth);for(let it=0,lt=ce.length;it<lt;it++)if(Bt=ce[it],P.format!==wn)if(Ot!==null)if(ne){if(q)if(P.layerUpdates.size>0){let It=_h(Bt.width,Bt.height,P.format,P.type);for(let Ct of P.layerUpdates){let te=Bt.data.subarray(Ct*It/Bt.data.BYTES_PER_ELEMENT,(Ct+1)*It/Bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Ct,Bt.width,Bt.height,1,Ot,te)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Bt.width,Bt.height,_t.depth,Ot,Bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Kt,Bt.width,Bt.height,_t.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Bt.width,Bt.height,_t.depth,Ot,Yt,Bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Kt,Bt.width,Bt.height,_t.depth,0,Ot,Yt,Bt.data)}else{ne&&Me&&e.texStorage2D(i.TEXTURE_2D,At,Kt,ce[0].width,ce[0].height);for(let it=0,lt=ce.length;it<lt;it++)Bt=ce[it],P.format!==wn?Ot!==null?ne?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Bt.width,Bt.height,Ot,Bt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Kt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?q&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Bt.width,Bt.height,Ot,Yt,Bt.data):e.texImage2D(i.TEXTURE_2D,it,Kt,Bt.width,Bt.height,0,Ot,Yt,Bt.data)}else if(P.isDataArrayTexture)if(ne){if(Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Kt,_t.width,_t.height,_t.depth),q)if(P.layerUpdates.size>0){let it=_h(_t.width,_t.height,P.format,P.type);for(let lt of P.layerUpdates){let It=_t.data.subarray(lt*it/_t.data.BYTES_PER_ELEMENT,(lt+1)*it/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,_t.width,_t.height,1,Ot,Yt,It)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ot,Yt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,_t.width,_t.height,_t.depth,0,Ot,Yt,_t.data);else if(P.isData3DTexture)ne?(Me&&e.texStorage3D(i.TEXTURE_3D,At,Kt,_t.width,_t.height,_t.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ot,Yt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,_t.width,_t.height,_t.depth,0,Ot,Yt,_t.data);else if(P.isFramebufferTexture){if(Me)if(ne)e.texStorage2D(i.TEXTURE_2D,At,Kt,_t.width,_t.height);else{let it=_t.width,lt=_t.height;for(let It=0;It<At;It++)e.texImage2D(i.TEXTURE_2D,It,Kt,it,lt,0,Ot,Yt,null),it>>=1,lt>>=1}}else if(ce.length>0){if(ne&&Me){let it=Ut(ce[0]);e.texStorage2D(i.TEXTURE_2D,At,Kt,it.width,it.height)}for(let it=0,lt=ce.length;it<lt;it++)Bt=ce[it],ne?q&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Ot,Yt,Bt):e.texImage2D(i.TEXTURE_2D,it,Kt,Ot,Yt,Bt);P.generateMipmaps=!1}else if(ne){if(Me){let it=Ut(_t);e.texStorage2D(i.TEXTURE_2D,At,Kt,it.width,it.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,Yt,_t)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Ot,Yt,_t);g(P)&&p(st),kt.__version=rt.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function et(O,P,$){if(P.image.length!==6)return;let st=yt(O,P),ut=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+$);let rt=n.get(ut);if(ut.version!==rt.__version||st===!0){e.activeTexture(i.TEXTURE0+$);let kt=he.getPrimaries(he.workingColorSpace),Tt=P.colorSpace===ii?null:he.getPrimaries(P.colorSpace),Nt=P.colorSpace===ii||kt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let oe=P.isCompressedTexture||P.image[0].isCompressedTexture,_t=P.image[0]&&P.image[0].isDataTexture,Ot=[];for(let lt=0;lt<6;lt++)!oe&&!_t?Ot[lt]=_(P.image[lt],!0,s.maxCubemapSize):Ot[lt]=_t?P.image[lt].image:P.image[lt],Ot[lt]=qt(P,Ot[lt]);let Yt=Ot[0],Kt=r.convert(P.format,P.colorSpace),Bt=r.convert(P.type),ce=S(P.internalFormat,Kt,Bt,P.colorSpace),ne=P.isVideoTexture!==!0,Me=rt.__version===void 0||st===!0,q=ut.dataReady,At=E(P,Yt);ct(i.TEXTURE_CUBE_MAP,P);let it;if(oe){ne&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ce,Yt.width,Yt.height);for(let lt=0;lt<6;lt++){it=Ot[lt].mipmaps;for(let It=0;It<it.length;It++){let Ct=it[It];P.format!==wn?Kt!==null?ne?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,0,0,Ct.width,Ct.height,Kt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,ce,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,0,0,Ct.width,Ct.height,Kt,Bt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,ce,Ct.width,Ct.height,0,Kt,Bt,Ct.data)}}}else{if(it=P.mipmaps,ne&&Me){it.length>0&&At++;let lt=Ut(Ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ce,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(_t){ne?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ot[lt].width,Ot[lt].height,Kt,Bt,Ot[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ce,Ot[lt].width,Ot[lt].height,0,Kt,Bt,Ot[lt].data);for(let It=0;It<it.length;It++){let te=it[It].image[lt].image;ne?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,0,0,te.width,te.height,Kt,Bt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,ce,te.width,te.height,0,Kt,Bt,te.data)}}else{ne?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Kt,Bt,Ot[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ce,Kt,Bt,Ot[lt]);for(let It=0;It<it.length;It++){let Ct=it[It];ne?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,0,0,Kt,Bt,Ct.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,ce,Kt,Bt,Ct.image[lt])}}}g(P)&&p(i.TEXTURE_CUBE_MAP),rt.__version=ut.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function nt(O,P,$,st,ut,rt){let kt=r.convert($.format,$.colorSpace),Tt=r.convert($.type),Nt=S($.internalFormat,kt,Tt,$.colorSpace),oe=n.get(P),_t=n.get($);if(_t.__renderTarget=P,!oe.__hasExternalTextures){let Ot=Math.max(1,P.width>>rt),Yt=Math.max(1,P.height>>rt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,rt,Nt,Ot,Yt,P.depth,0,kt,Tt,null):e.texImage2D(ut,rt,Nt,Ot,Yt,0,kt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),Ft(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ut,_t.__webglTexture,0,dt(P)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ut,_t.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(O,P,$){if(i.bindRenderbuffer(i.RENDERBUFFER,O),P.depthBuffer){let st=P.depthTexture,ut=st&&st.isDepthTexture?st.type:null,rt=M(P.stencilBuffer,ut),kt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=dt(P);Ft(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,rt,P.width,P.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,rt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,rt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,O)}else{let st=P.textures;for(let ut=0;ut<st.length;ut++){let rt=st[ut],kt=r.convert(rt.format,rt.colorSpace),Tt=r.convert(rt.type),Nt=S(rt.internalFormat,kt,Tt,rt.colorSpace),oe=dt(P);$&&Ft(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Nt,P.width,P.height):Ft(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Nt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(O,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(P.depthTexture);st.__renderTarget=P,(!st.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),U(P.depthTexture,0);let ut=st.__webglTexture,rt=dt(P);if(P.depthTexture.format===ss)Ft(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(P.depthTexture.format===fs)Ft(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function vt(O){let P=n.get(O),$=O.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==O.depthTexture){let st=O.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),st){let ut=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,st.removeEventListener("dispose",ut)};st.addEventListener("dispose",ut),P.__depthDisposeCallback=ut}P.__boundDepthTexture=st}if(O.depthTexture&&!P.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");xt(P.__webglFramebuffer,O)}else if($){P.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[st]),P.__webglDepthbuffer[st]===void 0)P.__webglDepthbuffer[st]=i.createRenderbuffer(),tt(P.__webglDepthbuffer[st],O,!1);else{let ut=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=P.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),tt(P.__webglDepthbuffer,O,!1);else{let st=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(O,P,$){let st=n.get(O);P!==void 0&&nt(st.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&vt(O)}function Dt(O){let P=O.texture,$=n.get(O),st=n.get(P);O.addEventListener("dispose",w);let ut=O.textures,rt=O.isWebGLCubeRenderTarget===!0,kt=ut.length>1;if(kt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=P.version,o.memory.textures++),rt){$.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(P.mipmaps&&P.mipmaps.length>0){$.__webglFramebuffer[Tt]=[];for(let Nt=0;Nt<P.mipmaps.length;Nt++)$.__webglFramebuffer[Tt][Nt]=i.createFramebuffer()}else $.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){$.__webglFramebuffer=[];for(let Tt=0;Tt<P.mipmaps.length;Tt++)$.__webglFramebuffer[Tt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Tt=0,Nt=ut.length;Tt<Nt;Tt++){let oe=n.get(ut[Tt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Ft(O)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ut.length;Tt++){let Nt=ut[Tt];$.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Tt]);let oe=r.convert(Nt.format,Nt.colorSpace),_t=r.convert(Nt.type),Ot=S(Nt.internalFormat,oe,_t,Nt.colorSpace,O.isXRRenderTarget===!0),Yt=dt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Ot,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,$.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),tt($.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ct(i.TEXTURE_CUBE_MAP,P);for(let Tt=0;Tt<6;Tt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Nt=0;Nt<P.mipmaps.length;Nt++)nt($.__webglFramebuffer[Tt][Nt],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Nt);else nt($.__webglFramebuffer[Tt],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);g(P)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Tt=0,Nt=ut.length;Tt<Nt;Tt++){let oe=ut[Tt],_t=n.get(oe);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),ct(i.TEXTURE_2D,oe),nt($.__webglFramebuffer,O,oe,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),g(oe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Tt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,st.__webglTexture),ct(Tt,P),P.mipmaps&&P.mipmaps.length>0)for(let Nt=0;Nt<P.mipmaps.length;Nt++)nt($.__webglFramebuffer[Nt],O,P,i.COLOR_ATTACHMENT0,Tt,Nt);else nt($.__webglFramebuffer,O,P,i.COLOR_ATTACHMENT0,Tt,0);g(P)&&p(Tt),e.unbindTexture()}O.depthBuffer&&vt(O)}function at(O){let P=O.textures;for(let $=0,st=P.length;$<st;$++){let ut=P[$];if(g(ut)){let rt=A(O),kt=n.get(ut).__webglTexture;e.bindTexture(rt,kt),p(rt),e.unbindTexture()}}}let mt=[],z=[];function zt(O){if(O.samples>0){if(Ft(O)===!1){let P=O.textures,$=O.width,st=O.height,ut=i.COLOR_BUFFER_BIT,rt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(O),Tt=P.length>1;if(Tt)for(let Nt=0;Nt<P.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Nt=0;Nt<P.length;Nt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Nt]);let oe=n.get(P[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,$,st,0,0,$,st,ut,i.NEAREST),c===!0&&(mt.length=0,z.length=0,mt.push(i.COLOR_ATTACHMENT0+Nt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(mt.push(rt),z.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Nt=0;Nt<P.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Nt]);let oe=n.get(P[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let P=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function dt(O){return Math.min(s.maxSamples,O.samples)}function Ft(O){let P=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function bt(O){let P=o.render.frame;h.get(O)!==P&&(h.set(O,P),O.update())}function qt(O,P){let $=O.colorSpace,st=O.format,ut=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||$!==_s&&$!==ii&&(he.getTransfer($)===_e?(st!==wn||ut!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),P}function Ut(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=D,this.setTexture3D=V,this.setTextureCube=R,this.rebindTextures=pt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Ft}function jm(i,t){function e(n,s=ii){let r,o=he.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===js)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===Fh)return i.RGB;if(n===wn)return i.RGBA;if(n===Oh)return i.LUMINANCE;if(n===Bh)return i.LUMINANCE_ALPHA;if(n===ss)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===kc)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===zh)return i.RG;if(n===Hc)return i.RG_INTEGER;if(n===Gc)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===zr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ba||n===wa||n===Sa||n===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===Ea||n===Ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Aa||n===Ea)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ca)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ra)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Na)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ka)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kr||n===Ga||n===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kr)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kh||n===Xa||n===qa||n===Ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lc=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Pt=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},t1={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;l.inputState.pinching&&u>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`,hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:e1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new J(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,x=null,_=new hc,g=e.getContextAttributes(),p=null,A=null,S=[],M=[],E=new ot,b=null,w=new ze;w.viewport=new Le;let T=new ze;T.viewport=new Le;let y=[w,T],m=new lc,v=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=S[X];return et===void 0&&(et=new ks,S[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=S[X];return et===void 0&&(et=new ks,S[X]=et),et.getGripSpace()},this.getHand=function(X){let et=S[X];return et===void 0&&(et=new ks,S[X]=et),et.getHandSpace()};function L(X){let et=M.indexOf(X.inputSource);if(et===-1)return;let nt=S[et];nt!==void 0&&(nt.update(X.inputSource,X.frame,l||o),nt.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",U);for(let X=0;X<S.length;X++){let et=M[X];et!==null&&(M[X]=null,S[X].disconnect(et))}v=null,I=null,_.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,A=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Xn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,nt=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?fs:ss,nt=g.stencil?us:Ai);let xt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new Xn(u.textureWidth,u.textureHeight,{format:wn,type:Wn,depthTexture:new Qr(u.textureWidth,u.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function U(X){for(let et=0;et<X.removed.length;et++){let nt=X.removed[et],tt=M.indexOf(nt);tt>=0&&(M[tt]=null,S[tt].disconnect(nt))}for(let et=0;et<X.added.length;et++){let nt=X.added[et],tt=M.indexOf(nt);if(tt===-1){for(let vt=0;vt<S.length;vt++)if(vt>=M.length){M.push(nt),tt=vt;break}else if(M[vt]===null){M[vt]=nt,tt=vt;break}if(tt===-1)break}let xt=S[tt];xt&&xt.connect(nt)}}let D=new k,V=new k;function R(X,et,nt){D.setFromMatrixPosition(et.matrixWorld),V.setFromMatrixPosition(nt.matrixWorld);let tt=D.distanceTo(V),xt=et.projectionMatrix.elements,vt=nt.projectionMatrix.elements,pt=xt[14]/(xt[10]-1),Dt=xt[14]/(xt[10]+1),at=(xt[9]+1)/xt[5],mt=(xt[9]-1)/xt[5],z=(xt[8]-1)/xt[0],zt=(vt[8]+1)/vt[0],dt=pt*z,Ft=pt*zt,bt=tt/(-z+zt),qt=bt*-z;if(et.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(qt),X.translateZ(bt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),xt[10]===-1)X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Ut=pt+bt,O=Dt+bt,P=dt-qt,$=Ft+(tt-qt),st=at*Dt/O*Ut,ut=mt*Dt/O*Ut;X.projectionMatrix.makePerspective(P,$,st,ut,Ut,O),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function H(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let et=X.near,nt=X.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(nt=_.depthFar)),m.near=T.near=w.near=et,m.far=T.far=w.far=nt,(v!==m.near||I!==m.far)&&(s.updateRenderState({depthNear:m.near,depthFar:m.far}),v=m.near,I=m.far),w.layers.mask=X.layers.mask|2,T.layers.mask=X.layers.mask|4,m.layers.mask=w.layers.mask|T.layers.mask;let tt=X.parent,xt=m.cameras;H(m,tt);for(let vt=0;vt<xt.length;vt++)H(xt[vt],tt);xt.length===2?R(m,w,T):m.projectionMatrix.copy(w.projectionMatrix),W(X,m,tt)};function W(X,et,nt){nt===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(nt.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ja*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(m)};let G=null;function ct(X,et){if(h=et.getViewerPose(l||o),x=et,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let tt=!1;nt.length!==m.cameras.length&&(m.cameras.length=0,tt=!0);for(let vt=0;vt<nt.length;vt++){let pt=nt[vt],Dt=null;if(d!==null)Dt=d.getViewport(pt);else{let mt=f.getViewSubImage(u,pt);Dt=mt.viewport,vt===0&&(t.setRenderTargetTextures(A,mt.colorTexture,u.ignoreDepthValues?void 0:mt.depthStencilTexture),t.setRenderTarget(A))}let at=y[vt];at===void 0&&(at=new ze,at.layers.enable(vt),at.viewport=new Le,y[vt]=at),at.matrix.fromArray(pt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(pt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),vt===0&&(m.matrix.copy(at.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),tt===!0&&m.cameras.push(at)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")){let vt=f.getDepthInformation(nt[0]);vt&&vt.isValid&&vt.texture&&_.init(t,vt,s.renderState)}}for(let nt=0;nt<S.length;nt++){let tt=M[nt],xt=S[nt];tt!==null&&xt!==void 0&&xt.update(tt,et,l||o)}G&&G(X,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),x=null}let yt=new qh;yt.setAnimationLoop(ct),this.setAnimationLoop=function(X){G=X},this.dispose=function(){}}},yi=new In,i1=new le;function s1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Xh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,A,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===en&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===en&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=t.get(p),S=A.envMap,M=A.envMapRotation;S&&(g.envMap.value=S,yi.copy(M),yi.x*=-1,yi.y*=-1,yi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),g.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(yi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,A,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let A=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,S){let M=S.program;n.uniformBlockBinding(A,M)}function l(A,S){let M=s[A.id];M===void 0&&(x(A),M=h(A),s[A.id]=M,A.addEventListener("dispose",g));let E=S.program;n.updateUBOMapping(A,E);let b=t.render.frame;r[A.id]!==b&&(u(A),r[A.id]=b)}function h(A){let S=f();A.__bindingPointIndex=S;let M=i.createBuffer(),E=A.__size,b=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function f(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let S=s[A.id],M=A.uniforms,E=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,w=M.length;b<w;b++){let T=Array.isArray(M[b])?M[b]:[M[b]];for(let y=0,m=T.length;y<m;y++){let v=T[y];if(d(v,b,y,E)===!0){let I=v.__offset,L=Array.isArray(v.value)?v.value:[v.value],F=0;for(let U=0;U<L.length;U++){let D=L[U],V=_(D);typeof D=="number"||typeof D=="boolean"?(v.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,I+F,v.__data)):D.isMatrix3?(v.__data[0]=D.elements[0],v.__data[1]=D.elements[1],v.__data[2]=D.elements[2],v.__data[3]=0,v.__data[4]=D.elements[3],v.__data[5]=D.elements[4],v.__data[6]=D.elements[5],v.__data[7]=0,v.__data[8]=D.elements[6],v.__data[9]=D.elements[7],v.__data[10]=D.elements[8],v.__data[11]=0):(D.toArray(v.__data,F),F+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,S,M,E){let b=A.value,w=S+"_"+M;if(E[w]===void 0)return typeof b=="number"||typeof b=="boolean"?E[w]=b:E[w]=b.clone(),!0;{let T=E[w];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[w]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function x(A){let S=A.uniforms,M=0,E=16;for(let w=0,T=S.length;w<T;w++){let y=Array.isArray(S[w])?S[w]:[S[w]];for(let m=0,v=y.length;m<v;m++){let I=y[m],L=Array.isArray(I.value)?I.value:[I.value];for(let F=0,U=L.length;F<U;F++){let D=L[F],V=_(D),R=M%E,H=R%V.boundary,W=R+H;M+=H,W!==0&&E-W<V.storage&&(M+=E-W),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=V.storage}}}let b=M%E;return b>0&&(M+=E-b),A.__size=M,A.__cache={},this}function _(A){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function g(A){let S=A.target;S.removeEventListener("dispose",g);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var jr=class{constructor(t={}){let{canvas:e=cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,A=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=se,this.toneMapping=ri,this.toneMappingExposure=1;let M=this,E=!1,b=0,w=0,T=null,y=-1,m=null,v=new Le,I=new Le,L=null,F=new Xt(0),U=0,D=e.width,V=e.height,R=1,H=null,W=null,G=new Le(0,0,D,V),ct=new Le(0,0,D,V),yt=!1,X=new Ys,et=!1,nt=!1,tt=new le,xt=new le,vt=new k,pt=new Le,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function mt(){return T===null?R:1}let z=n;function zt(N,Y){return e.getContext(N,Y)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),z===null){let Y="webgl2";if(z=zt(Y,N),z===null)throw zt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let dt,Ft,bt,qt,Ut,O,P,$,st,ut,rt,kt,Tt,Nt,oe,_t,Ot,Yt,Kt,Bt,ce,ne,Me,q;function At(){dt=new Mp(z),dt.init(),ne=new jm(z,dt),Ft=new mp(z,dt,t,ne),bt=new Km(z,dt),Ft.reverseDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),qt=new Sp(z),Ut=new Om,O=new Qm(z,dt,bt,Ut,Ft,ne,qt),P=new xp(M),$=new vp(M),st=new Iu(z),Me=new dp(z,st),ut=new bp(z,st,qt,Me),rt=new Ap(z,ut,st,qt),Kt=new Tp(z,Ft,O),_t=new gp(Ut),kt=new Fm(M,P,$,dt,Ft,Me,_t),Tt=new s1(M,Ut),Nt=new zm,oe=new Xm(dt),Yt=new fp(M,P,$,bt,rt,d,c),Ot=new Zm(M,rt,Ft),q=new r1(z,qt,Ft,bt),Bt=new pp(z,dt,qt),ce=new wp(z,dt,qt),qt.programs=kt.programs,M.capabilities=Ft,M.extensions=dt,M.properties=Ut,M.renderLists=Nt,M.shadowMap=Ot,M.state=bt,M.info=qt}At();let it=new uc(M,z);this.xr=it,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let N=dt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=dt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(N){N!==void 0&&(R=N,this.setSize(D,V,!1))},this.getSize=function(N){return N.set(D,V)},this.setSize=function(N,Y,Q=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=N,V=Y,e.width=Math.floor(N*R),e.height=Math.floor(Y*R),Q===!0&&(e.style.width=N+"px",e.style.height=Y+"px"),this.setViewport(0,0,N,Y)},this.getDrawingBufferSize=function(N){return N.set(D*R,V*R).floor()},this.setDrawingBufferSize=function(N,Y,Q){D=N,V=Y,R=Q,e.width=Math.floor(N*Q),e.height=Math.floor(Y*Q),this.setViewport(0,0,N,Y)},this.getCurrentViewport=function(N){return N.copy(v)},this.getViewport=function(N){return N.copy(G)},this.setViewport=function(N,Y,Q,j){N.isVector4?G.set(N.x,N.y,N.z,N.w):G.set(N,Y,Q,j),bt.viewport(v.copy(G).multiplyScalar(R).round())},this.getScissor=function(N){return N.copy(ct)},this.setScissor=function(N,Y,Q,j){N.isVector4?ct.set(N.x,N.y,N.z,N.w):ct.set(N,Y,Q,j),bt.scissor(I.copy(ct).multiplyScalar(R).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(N){bt.setScissorTest(yt=N)},this.setOpaqueSort=function(N){H=N},this.setTransparentSort=function(N){W=N},this.getClearColor=function(N){return N.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(N=!0,Y=!0,Q=!0){let j=0;if(N){let Z=!1;if(T!==null){let Mt=T.texture.format;Z=Mt===Gc||Mt===Hc||Mt===Vc}if(Z){let Mt=T.texture.type,Rt=Mt===Wn||Mt===Ai||Mt===Xs||Mt===us||Mt===Bc||Mt===zc,Vt=Yt.getClearColor(),Ht=Yt.getClearAlpha(),$t=Vt.r,ee=Vt.g,Gt=Vt.b;Rt?(x[0]=$t,x[1]=ee,x[2]=Gt,x[3]=Ht,z.clearBufferuiv(z.COLOR,0,x)):(_[0]=$t,_[1]=ee,_[2]=Gt,_[3]=Ht,z.clearBufferiv(z.COLOR,0,_))}else j|=z.COLOR_BUFFER_BIT}Y&&(j|=z.DEPTH_BUFFER_BIT),Q&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Nt.dispose(),oe.dispose(),Ut.dispose(),P.dispose(),$.dispose(),rt.dispose(),Me.dispose(),q.dispose(),kt.dispose(),it.dispose(),it.removeEventListener("sessionstart",ul),it.removeEventListener("sessionend",fl),di.stop()};function lt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let N=qt.autoReset,Y=Ot.enabled,Q=Ot.autoUpdate,j=Ot.needsUpdate,Z=Ot.type;At(),qt.autoReset=N,Ot.enabled=Y,Ot.autoUpdate=Q,Ot.needsUpdate=j,Ot.type=Z}function Ct(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function te(N){let Y=N.target;Y.removeEventListener("dispose",te),Pe(Y)}function Pe(N){qe(N),Ut.remove(N)}function qe(N){let Y=Ut.get(N).programs;Y!==void 0&&(Y.forEach(function(Q){kt.releaseProgram(Q)}),N.isShaderMaterial&&kt.releaseShaderCache(N))}this.renderBufferDirect=function(N,Y,Q,j,Z,Mt){Y===null&&(Y=Dt);let Rt=Z.isMesh&&Z.matrixWorld.determinant()<0,Vt=x0(N,Y,Q,j,Z);bt.setMaterial(j,Rt);let Ht=Q.index,$t=1;if(j.wireframe===!0){if(Ht=ut.getWireframeAttribute(Q),Ht===void 0)return;$t=2}let ee=Q.drawRange,Gt=Q.attributes.position,ue=ee.start*$t,be=(ee.start+ee.count)*$t;Mt!==null&&(ue=Math.max(ue,Mt.start*$t),be=Math.min(be,(Mt.start+Mt.count)*$t)),Ht!==null?(ue=Math.max(ue,0),be=Math.min(be,Ht.count)):Gt!=null&&(ue=Math.max(ue,0),be=Math.min(be,Gt.count));let Te=be-ue;if(Te<0||Te===1/0)return;Me.setup(Z,j,Vt,Q,Ht);let je,fe=Bt;if(Ht!==null&&(je=st.get(Ht),fe=ce,fe.setIndex(je)),Z.isMesh)j.wireframe===!0?(bt.setLineWidth(j.wireframeLinewidth*mt()),fe.setMode(z.LINES)):fe.setMode(z.TRIANGLES);else if(Z.isLine){let Wt=j.linewidth;Wt===void 0&&(Wt=1),bt.setLineWidth(Wt*mt()),Z.isLineSegments?fe.setMode(z.LINES):Z.isLineLoop?fe.setMode(z.LINE_LOOP):fe.setMode(z.LINE_STRIP)}else Z.isPoints?fe.setMode(z.POINTS):Z.isSprite&&fe.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)fe.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))fe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Wt=Z._multiDrawStarts,Nn=Z._multiDrawCounts,de=Z._multiDrawCount,yn=Ht?st.get(Ht).bytesPerElement:1,zi=Ut.get(j).currentProgram.getUniforms();for(let sn=0;sn<de;sn++)zi.setValue(z,"_gl_DrawID",sn),fe.render(Wt[sn]/yn,Nn[sn])}else if(Z.isInstancedMesh)fe.renderInstances(ue,Te,Z.count);else if(Q.isInstancedBufferGeometry){let Wt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Nn=Math.min(Q.instanceCount,Wt);fe.renderInstances(ue,Te,Nn)}else fe.render(ue,Te)};function pe(N,Y,Q){N.transparent===!0&&N.side===jt&&N.forceSinglePass===!1?(N.side=en,N.needsUpdate=!0,lr(N,Y,Q),N.side=oi,N.needsUpdate=!0,lr(N,Y,Q),N.side=jt):lr(N,Y,Q)}this.compile=function(N,Y,Q=null){Q===null&&(Q=N),p=oe.get(Q),p.init(Y),S.push(p),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),N!==Q&&N.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let j=new Set;return N.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Mt=Z.material;if(Mt)if(Array.isArray(Mt))for(let Rt=0;Rt<Mt.length;Rt++){let Vt=Mt[Rt];pe(Vt,Q,Z),j.add(Vt)}else pe(Mt,Q,Z),j.add(Mt)}),S.pop(),p=null,j},this.compileAsync=function(N,Y,Q=null){let j=this.compile(N,Y,Q);return new Promise(Z=>{function Mt(){if(j.forEach(function(Rt){Ut.get(Rt).currentProgram.isReady()&&j.delete(Rt)}),j.size===0){Z(N);return}setTimeout(Mt,10)}dt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let _n=null;function Un(N){_n&&_n(N)}function ul(){di.stop()}function fl(){di.start()}let di=new qh;di.setAnimationLoop(Un),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(N){_n=N,it.setAnimationLoop(N),N===null?di.stop():di.start()},it.addEventListener("sessionstart",ul),it.addEventListener("sessionend",fl),this.render=function(N,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(Y),Y=it.getCamera()),N.isScene===!0&&N.onBeforeRender(M,N,Y,T),p=oe.get(N,S.length),p.init(Y),S.push(p),xt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),X.setFromProjectionMatrix(xt),nt=this.localClippingEnabled,et=_t.init(this.clippingPlanes,nt),g=Nt.get(N,A.length),g.init(),A.push(g),it.enabled===!0&&it.isPresenting===!0){let Mt=M.xr.getDepthSensingMesh();Mt!==null&&Io(Mt,Y,-1/0,M.sortObjects)}Io(N,Y,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(H,W),at=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,at&&Yt.addToRenderList(g,N),this.info.render.frame++,et===!0&&_t.beginShadows();let Q=p.state.shadowsArray;Ot.render(Q,N,Y),et===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,Z=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let Mt=Y.cameras;if(Z.length>0)for(let Rt=0,Vt=Mt.length;Rt<Vt;Rt++){let Ht=Mt[Rt];pl(j,Z,N,Ht)}at&&Yt.render(N);for(let Rt=0,Vt=Mt.length;Rt<Vt;Rt++){let Ht=Mt[Rt];dl(g,N,Ht,Ht.viewport)}}else Z.length>0&&pl(j,Z,N,Y),at&&Yt.render(N),dl(g,N,Y);T!==null&&(O.updateMultisampleRenderTarget(T),O.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(M,N,Y),Me.resetDefaultState(),y=-1,m=null,S.pop(),S.length>0?(p=S[S.length-1],et===!0&&_t.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function Io(N,Y,Q,j){if(N.visible===!1)return;if(N.layers.test(Y.layers)){if(N.isGroup)Q=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Y);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||X.intersectsSprite(N)){j&&pt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(xt);let Rt=rt.update(N),Vt=N.material;Vt.visible&&g.push(N,Rt,Vt,Q,pt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||X.intersectsObject(N))){let Rt=rt.update(N),Vt=N.material;if(j&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),pt.copy(N.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),pt.copy(Rt.boundingSphere.center)),pt.applyMatrix4(N.matrixWorld).applyMatrix4(xt)),Array.isArray(Vt)){let Ht=Rt.groups;for(let $t=0,ee=Ht.length;$t<ee;$t++){let Gt=Ht[$t],ue=Vt[Gt.materialIndex];ue&&ue.visible&&g.push(N,Rt,ue,Q,pt.z,Gt)}}else Vt.visible&&g.push(N,Rt,Vt,Q,pt.z,null)}}let Mt=N.children;for(let Rt=0,Vt=Mt.length;Rt<Vt;Rt++)Io(Mt[Rt],Y,Q,j)}function dl(N,Y,Q,j){let Z=N.opaque,Mt=N.transmissive,Rt=N.transparent;p.setupLightsView(Q),et===!0&&_t.setGlobalState(M.clippingPlanes,Q),j&&bt.viewport(v.copy(j)),Z.length>0&&cr(Z,Y,Q),Mt.length>0&&cr(Mt,Y,Q),Rt.length>0&&cr(Rt,Y,Q),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function pl(N,Y,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Xn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?js:Wn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[j.id],Rt=j.viewport||v;Mt.setSize(Rt.z,Rt.w);let Vt=M.getRenderTarget();M.setRenderTarget(Mt),M.getClearColor(F),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),at&&Yt.render(Q);let Ht=M.toneMapping;M.toneMapping=ri;let $t=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),et===!0&&_t.setGlobalState(M.clippingPlanes,j),cr(N,Q,j),O.updateMultisampleRenderTarget(Mt),O.updateRenderTargetMipmap(Mt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Gt=0,ue=Y.length;Gt<ue;Gt++){let be=Y[Gt],Te=be.object,je=be.geometry,fe=be.material,Wt=be.group;if(fe.side===jt&&Te.layers.test(j.layers)){let Nn=fe.side;fe.side=en,fe.needsUpdate=!0,ml(Te,Q,j,je,fe,Wt),fe.side=Nn,fe.needsUpdate=!0,ee=!0}}ee===!0&&(O.updateMultisampleRenderTarget(Mt),O.updateRenderTargetMipmap(Mt))}M.setRenderTarget(Vt),M.setClearColor(F,U),$t!==void 0&&(j.viewport=$t),M.toneMapping=Ht}function cr(N,Y,Q){let j=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,Mt=N.length;Z<Mt;Z++){let Rt=N[Z],Vt=Rt.object,Ht=Rt.geometry,$t=j===null?Rt.material:j,ee=Rt.group;Vt.layers.test(Q.layers)&&ml(Vt,Y,Q,Ht,$t,ee)}}function ml(N,Y,Q,j,Z,Mt){N.onBeforeRender(M,Y,Q,j,Z,Mt),N.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Z.onBeforeRender(M,Y,Q,j,N,Mt),Z.transparent===!0&&Z.side===jt&&Z.forceSinglePass===!1?(Z.side=en,Z.needsUpdate=!0,M.renderBufferDirect(Q,Y,j,Z,N,Mt),Z.side=oi,Z.needsUpdate=!0,M.renderBufferDirect(Q,Y,j,Z,N,Mt),Z.side=jt):M.renderBufferDirect(Q,Y,j,Z,N,Mt),N.onAfterRender(M,Y,Q,j,Z,Mt)}function lr(N,Y,Q){Y.isScene!==!0&&(Y=Dt);let j=Ut.get(N),Z=p.state.lights,Mt=p.state.shadowsArray,Rt=Z.state.version,Vt=kt.getParameters(N,Z.state,Mt,Y,Q),Ht=kt.getProgramCacheKey(Vt),$t=j.programs;j.environment=N.isMeshStandardMaterial?Y.environment:null,j.fog=Y.fog,j.envMap=(N.isMeshStandardMaterial?$:P).get(N.envMap||j.environment),j.envMapRotation=j.environment!==null&&N.envMap===null?Y.environmentRotation:N.envMapRotation,$t===void 0&&(N.addEventListener("dispose",te),$t=new Map,j.programs=$t);let ee=$t.get(Ht);if(ee!==void 0){if(j.currentProgram===ee&&j.lightsStateVersion===Rt)return xl(N,Vt),ee}else Vt.uniforms=kt.getUniforms(N),N.onBeforeCompile(Vt,M),ee=kt.acquireProgram(Vt,Ht),$t.set(Ht,ee),j.uniforms=Vt.uniforms;let Gt=j.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Gt.clippingPlanes=_t.uniform),xl(N,Vt),j.needsLights=y0(N),j.lightsStateVersion=Rt,j.needsLights&&(Gt.ambientLightColor.value=Z.state.ambient,Gt.lightProbe.value=Z.state.probe,Gt.directionalLights.value=Z.state.directional,Gt.directionalLightShadows.value=Z.state.directionalShadow,Gt.spotLights.value=Z.state.spot,Gt.spotLightShadows.value=Z.state.spotShadow,Gt.rectAreaLights.value=Z.state.rectArea,Gt.ltc_1.value=Z.state.rectAreaLTC1,Gt.ltc_2.value=Z.state.rectAreaLTC2,Gt.pointLights.value=Z.state.point,Gt.pointLightShadows.value=Z.state.pointShadow,Gt.hemisphereLights.value=Z.state.hemi,Gt.directionalShadowMap.value=Z.state.directionalShadowMap,Gt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Gt.spotShadowMap.value=Z.state.spotShadowMap,Gt.spotLightMatrix.value=Z.state.spotLightMatrix,Gt.spotLightMap.value=Z.state.spotLightMap,Gt.pointShadowMap.value=Z.state.pointShadowMap,Gt.pointShadowMatrix.value=Z.state.pointShadowMatrix),j.currentProgram=ee,j.uniformsList=null,ee}function gl(N){if(N.uniformsList===null){let Y=N.currentProgram.getUniforms();N.uniformsList=os.seqWithValue(Y.seq,N.uniforms)}return N.uniformsList}function xl(N,Y){let Q=Ut.get(N);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function x0(N,Y,Q,j,Z){Y.isScene!==!0&&(Y=Dt),O.resetTextureUnits();let Mt=Y.fog,Rt=j.isMeshStandardMaterial?Y.environment:null,Vt=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:_s,Ht=(j.isMeshStandardMaterial?$:P).get(j.envMap||Rt),$t=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ee=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Gt=!!Q.morphAttributes.position,ue=!!Q.morphAttributes.normal,be=!!Q.morphAttributes.color,Te=ri;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Te=M.toneMapping);let je=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,fe=je!==void 0?je.length:0,Wt=Ut.get(j),Nn=p.state.lights;if(et===!0&&(nt===!0||N!==m)){let hn=N===m&&j.id===y;_t.setState(j,N,hn)}let de=!1;j.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Nn.state.version||Wt.outputColorSpace!==Vt||Z.isBatchedMesh&&Wt.batching===!1||!Z.isBatchedMesh&&Wt.batching===!0||Z.isBatchedMesh&&Wt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Wt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Wt.instancing===!1||!Z.isInstancedMesh&&Wt.instancing===!0||Z.isSkinnedMesh&&Wt.skinning===!1||!Z.isSkinnedMesh&&Wt.skinning===!0||Z.isInstancedMesh&&Wt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Wt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Wt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Wt.instancingMorph===!1&&Z.morphTexture!==null||Wt.envMap!==Ht||j.fog===!0&&Wt.fog!==Mt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==_t.numPlanes||Wt.numIntersection!==_t.numIntersection)||Wt.vertexAlphas!==$t||Wt.vertexTangents!==ee||Wt.morphTargets!==Gt||Wt.morphNormals!==ue||Wt.morphColors!==be||Wt.toneMapping!==Te||Wt.morphTargetsCount!==fe)&&(de=!0):(de=!0,Wt.__version=j.version);let yn=Wt.currentProgram;de===!0&&(yn=lr(j,Y,Z));let zi=!1,sn=!1,Rs=!1,Ae=yn.getUniforms(),An=Wt.uniforms;if(bt.useProgram(yn.program)&&(zi=!0,sn=!0,Rs=!0),j.id!==y&&(y=j.id,sn=!0),zi||m!==N){bt.buffers.depth.getReversed()?(tt.copy(N.projectionMatrix),hu(tt),uu(tt),Ae.setValue(z,"projectionMatrix",tt)):Ae.setValue(z,"projectionMatrix",N.projectionMatrix),Ae.setValue(z,"viewMatrix",N.matrixWorldInverse);let Jn=Ae.map.cameraPosition;Jn!==void 0&&Jn.setValue(z,vt.setFromMatrixPosition(N.matrixWorld)),Ft.logarithmicDepthBuffer&&Ae.setValue(z,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ae.setValue(z,"isOrthographic",N.isOrthographicCamera===!0),m!==N&&(m=N,sn=!0,Rs=!0)}if(Z.isSkinnedMesh){Ae.setOptional(z,Z,"bindMatrix"),Ae.setOptional(z,Z,"bindMatrixInverse");let hn=Z.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ae.setValue(z,"boneTexture",hn.boneTexture,O))}Z.isBatchedMesh&&(Ae.setOptional(z,Z,"batchingTexture"),Ae.setValue(z,"batchingTexture",Z._matricesTexture,O),Ae.setOptional(z,Z,"batchingIdTexture"),Ae.setValue(z,"batchingIdTexture",Z._indirectTexture,O),Ae.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ae.setValue(z,"batchingColorTexture",Z._colorsTexture,O));let Is=Q.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&Kt.update(Z,Q,yn),(sn||Wt.receiveShadow!==Z.receiveShadow)&&(Wt.receiveShadow=Z.receiveShadow,Ae.setValue(z,"receiveShadow",Z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(An.envMap.value=Ht,An.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&Y.environment!==null&&(An.envMapIntensity.value=Y.environmentIntensity),sn&&(Ae.setValue(z,"toneMappingExposure",M.toneMappingExposure),Wt.needsLights&&_0(An,Rs),Mt&&j.fog===!0&&Tt.refreshFogUniforms(An,Mt),Tt.refreshMaterialUniforms(An,j,R,V,p.state.transmissionRenderTarget[N.id]),os.upload(z,gl(Wt),An,O)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(os.upload(z,gl(Wt),An,O),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ae.setValue(z,"center",Z.center),Ae.setValue(z,"modelViewMatrix",Z.modelViewMatrix),Ae.setValue(z,"normalMatrix",Z.normalMatrix),Ae.setValue(z,"modelMatrix",Z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let hn=j.uniformsGroups;for(let Jn=0,Kn=hn.length;Jn<Kn;Jn++){let _l=hn[Jn];q.update(_l,yn),q.bind(_l,yn)}}return yn}function _0(N,Y){N.ambientLightColor.needsUpdate=Y,N.lightProbe.needsUpdate=Y,N.directionalLights.needsUpdate=Y,N.directionalLightShadows.needsUpdate=Y,N.pointLights.needsUpdate=Y,N.pointLightShadows.needsUpdate=Y,N.spotLights.needsUpdate=Y,N.spotLightShadows.needsUpdate=Y,N.rectAreaLights.needsUpdate=Y,N.hemisphereLights.needsUpdate=Y}function y0(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,Y,Q){Ut.get(N.texture).__webglTexture=Y,Ut.get(N.depthTexture).__webglTexture=Q;let j=Ut.get(N);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Q===void 0,j.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,Y){let Q=Ut.get(N);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(N,Y=0,Q=0){T=N,b=Y,w=Q;let j=!0,Z=null,Mt=!1,Rt=!1;if(N){let Ht=Ut.get(N);if(Ht.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(z.FRAMEBUFFER,null),j=!1;else if(Ht.__webglFramebuffer===void 0)O.setupRenderTarget(N);else if(Ht.__hasExternalTextures)O.rebindTextures(N,Ut.get(N.texture).__webglTexture,Ut.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Gt=N.depthTexture;if(Ht.__boundDepthTexture!==Gt){if(Gt!==null&&Ut.has(Gt)&&(N.width!==Gt.image.width||N.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(N)}}let $t=N.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Rt=!0);let ee=Ut.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ee[Y])?Z=ee[Y][Q]:Z=ee[Y],Mt=!0):N.samples>0&&O.useMultisampledRTT(N)===!1?Z=Ut.get(N).__webglMultisampledFramebuffer:Array.isArray(ee)?Z=ee[Q]:Z=ee,v.copy(N.viewport),I.copy(N.scissor),L=N.scissorTest}else v.copy(G).multiplyScalar(R).floor(),I.copy(ct).multiplyScalar(R).floor(),L=yt;if(bt.bindFramebuffer(z.FRAMEBUFFER,Z)&&j&&bt.drawBuffers(N,Z),bt.viewport(v),bt.scissor(I),bt.setScissorTest(L),Mt){let Ht=Ut.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ht.__webglTexture,Q)}else if(Rt){let Ht=Ut.get(N.texture),$t=Y||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.__webglTexture,Q||0,$t)}y=-1},this.readRenderTargetPixels=function(N,Y,Q,j,Z,Mt,Rt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ut.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Rt!==void 0&&(Vt=Vt[Rt]),Vt){bt.bindFramebuffer(z.FRAMEBUFFER,Vt);try{let Ht=N.texture,$t=Ht.format,ee=Ht.type;if(!Ft.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=N.width-j&&Q>=0&&Q<=N.height-Z&&z.readPixels(Y,Q,j,Z,ne.convert($t),ne.convert(ee),Mt)}finally{let Ht=T!==null?Ut.get(T).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(N,Y,Q,j,Z,Mt,Rt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Ut.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Rt!==void 0&&(Vt=Vt[Rt]),Vt){let Ht=N.texture,$t=Ht.format,ee=Ht.type;if(!Ft.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=N.width-j&&Q>=0&&Q<=N.height-Z){bt.bindFramebuffer(z.FRAMEBUFFER,Vt);let Gt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Gt),z.bufferData(z.PIXEL_PACK_BUFFER,Mt.byteLength,z.STREAM_READ),z.readPixels(Y,Q,j,Z,ne.convert($t),ne.convert(ee),0);let ue=T!==null?Ut.get(T).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,ue);let be=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await lu(z,be,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Gt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Mt),z.deleteBuffer(Gt),z.deleteSync(be),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,Y=null,Q=0){N.isTexture!==!0&&(Bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,N=arguments[1]);let j=Math.pow(2,-Q),Z=Math.floor(N.image.width*j),Mt=Math.floor(N.image.height*j),Rt=Y!==null?Y.x:0,Vt=Y!==null?Y.y:0;O.setTexture2D(N,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Rt,Vt,Z,Mt),bt.unbindTexture()},this.copyTextureToTexture=function(N,Y,Q=null,j=null,Z=0){N.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,N=arguments[1],Y=arguments[2],Z=arguments[3]||0,Q=null);let Mt,Rt,Vt,Ht,$t,ee,Gt,ue,be,Te=N.isCompressedTexture?N.mipmaps[Z]:N.image;Q!==null?(Mt=Q.max.x-Q.min.x,Rt=Q.max.y-Q.min.y,Vt=Q.isBox3?Q.max.z-Q.min.z:1,Ht=Q.min.x,$t=Q.min.y,ee=Q.isBox3?Q.min.z:0):(Mt=Te.width,Rt=Te.height,Vt=Te.depth||1,Ht=0,$t=0,ee=0),j!==null?(Gt=j.x,ue=j.y,be=j.z):(Gt=0,ue=0,be=0);let je=ne.convert(Y.format),fe=ne.convert(Y.type),Wt;Y.isData3DTexture?(O.setTexture3D(Y,0),Wt=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(O.setTexture2DArray(Y,0),Wt=z.TEXTURE_2D_ARRAY):(O.setTexture2D(Y,0),Wt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Nn=z.getParameter(z.UNPACK_ROW_LENGTH),de=z.getParameter(z.UNPACK_IMAGE_HEIGHT),yn=z.getParameter(z.UNPACK_SKIP_PIXELS),zi=z.getParameter(z.UNPACK_SKIP_ROWS),sn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Te.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Te.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ht),z.pixelStorei(z.UNPACK_SKIP_ROWS,$t),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ee);let Rs=N.isDataArrayTexture||N.isData3DTexture,Ae=Y.isDataArrayTexture||Y.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let An=Ut.get(N),Is=Ut.get(Y),hn=Ut.get(An.__renderTarget),Jn=Ut.get(Is.__renderTarget);bt.bindFramebuffer(z.READ_FRAMEBUFFER,hn.__webglFramebuffer),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Kn=0;Kn<Vt;Kn++)Rs&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.get(N).__webglTexture,Z,ee+Kn),N.isDepthTexture?(Ae&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.get(Y).__webglTexture,Z,be+Kn),z.blitFramebuffer(Ht,$t,Mt,Rt,Gt,ue,Mt,Rt,z.DEPTH_BUFFER_BIT,z.NEAREST)):Ae?z.copyTexSubImage3D(Wt,Z,Gt,ue,be+Kn,Ht,$t,Mt,Rt):z.copyTexSubImage2D(Wt,Z,Gt,ue,be+Kn,Ht,$t,Mt,Rt);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ae?N.isDataTexture||N.isData3DTexture?z.texSubImage3D(Wt,Z,Gt,ue,be,Mt,Rt,Vt,je,fe,Te.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(Wt,Z,Gt,ue,be,Mt,Rt,Vt,je,Te.data):z.texSubImage3D(Wt,Z,Gt,ue,be,Mt,Rt,Vt,je,fe,Te):N.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Z,Gt,ue,Mt,Rt,je,fe,Te.data):N.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Z,Gt,ue,Te.width,Te.height,je,Te.data):z.texSubImage2D(z.TEXTURE_2D,Z,Gt,ue,Mt,Rt,je,fe,Te);z.pixelStorei(z.UNPACK_ROW_LENGTH,Nn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,de),z.pixelStorei(z.UNPACK_SKIP_PIXELS,yn),z.pixelStorei(z.UNPACK_SKIP_ROWS,zi),z.pixelStorei(z.UNPACK_SKIP_IMAGES,sn),Z===0&&Y.generateMipmaps&&z.generateMipmap(Wt),bt.unbindTexture()},this.copyTextureToTexture3D=function(N,Y,Q=null,j=null,Z=0){return N.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,j=arguments[1]||null,N=arguments[2],Y=arguments[3],Z=arguments[4]||0),Bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,Y,Q,j,Z)},this.initRenderTarget=function(N){Ut.get(N).__webglFramebuffer===void 0&&O.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?O.setTextureCube(N,0):N.isData3DTexture?O.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?O.setTexture2DArray(N,0):O.setTexture2D(N,0),bt.unbindTexture()},this.resetState=function(){b=0,w=0,T=null,bt.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Ii=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fc=class extends nn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=an,h=an,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var to=class extends Zt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ts=new le,yh=new le,Pr=[],vh=new qn,o1=new le,Fs=new J,Os=new Ei,ms=class extends J{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new to(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),vh.copy(t.boundingBox).applyMatrix4(ts),this.boundingBox.union(vh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Os.copy(t.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),t.ray.intersectsSphere(Os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),yh.multiplyMatrices(n,ts),Fs.matrixWorld=yh,Fs.raycast(t,Pr);for(let o=0,a=Pr.length;o<a;o++){let c=Pr[o];c.instanceId=r,c.object=this,e.push(c)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new to(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fc(new Float32Array(s*this.count),s,this.count,kc,Rn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var me=class extends nn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,s=[],r=[],o=[],a=new k,c=new le;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(He(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(He(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zs=class extends pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dc=class extends Zs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Lr=new k,aa=new Xc,ca=new Xc,la=new Xc,pc=class extends pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Lr.subVectors(s[0],s[1]).add(s[0]),l=Lr);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Lr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),aa.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,x,_,g),ca.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,x,_,g),la.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,x,_,g)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ca.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),la.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(aa.calc(c),ca.calc(c),la.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function a1(i,t){let e=1-i;return e*e*t}function c1(i,t){return 2*(1-i)*i*t}function l1(i,t){return i*i*t}function Vs(i,t,e,n){return a1(i,t)+c1(i,e)+l1(i,n)}function h1(i,t){let e=1-i;return e*e*e*t}function u1(i,t){let e=1-i;return 3*e*e*i*t}function f1(i,t){return 3*(1-i)*i*i*t}function d1(i,t){return i*i*i*t}function Hs(i,t,e,n,s){return h1(i,t)+u1(i,e)+f1(i,n)+d1(i,s)}var eo=class extends pn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hs(t,s.x,r.x,o.x,a.x),Hs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mc=class extends pn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hs(t,s.x,r.x,o.x,a.x),Hs(t,s.y,r.y,o.y,a.y),Hs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends pn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gc=class extends pn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends pn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vs(t,s.x,r.x,o.x),Vs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xc=class extends pn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vs(t,s.x,r.x,o.x),Vs(t,s.y,r.y,o.y),Vs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Mh(a,c.x,l.x,h.x,f.x),Mh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},_c=Object.freeze({__proto__:null,ArcCurve:dc,CatmullRomCurve3:pc,CubicBezierCurve:eo,CubicBezierCurve3:mc,EllipseCurve:Zs,LineCurve:no,LineCurve3:gc,QuadraticBezierCurve:io,QuadraticBezierCurve3:xc,SplineCurve:so}),yc=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _c[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new _c[s.type]().fromJSON(s))}return this}},gs=class extends yc{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new no(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new io(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new eo(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new so(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Zs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ln=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new k,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ae=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,_=[],g=n/2,p=0;A(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function A(){let M=new k,E=new k,b=0,w=(e-t)/n;for(let T=0;T<=r;T++){let y=[],m=T/r,v=m*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,F=L*c+a,U=Math.sin(F),D=Math.cos(F);E.x=v*U,E.y=-m*n+g,E.z=v*D,f.push(E.x,E.y,E.z),M.set(U,w,D).normalize(),u.push(M.x,M.y,M.z),d.push(L,1-m),y.push(x++)}_.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){let m=_[y][T],v=_[y+1][T],I=_[y+1][T+1],L=_[y][T+1];(t>0||y!==0)&&(h.push(m,v,L),b+=3),(e>0||y!==r-1)&&(h.push(v,I,L),b+=3)}l.addGroup(p,b,0),p+=b}function S(M){let E=x,b=new ot,w=new k,T=0,y=M===!0?t:e,m=M===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*m,0),u.push(0,m,0),d.push(.5,.5),x++;let v=x;for(let I=0;I<=s;I++){let F=I/s*c+a,U=Math.cos(F),D=Math.sin(F);w.x=y*D,w.y=g*m,w.z=y*U,f.push(w.x,w.y,w.z),u.push(0,m,0),b.x=U*.5+.5,b.y=D*.5*m+.5,d.push(b.x,b.y),x++}for(let I=0;I<s;I++){let L=E+I,F=v+I;M===!0?h.push(F,F+1,L):h.push(F+1,F,L),T+=3}l.addGroup(p,T,M===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Js=class i extends ae{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vc=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let S=new k,M=new k,E=new k;for(let b=0;b<e.length;b+=3)d(e[b+0],S),d(e[b+1],M),d(e[b+2],E),c(S,M,E,A)}function c(A,S,M,E){let b=E+1,w=[];for(let T=0;T<=b;T++){w[T]=[];let y=A.clone().lerp(M,T/b),m=S.clone().lerp(M,T/b),v=b-T;for(let I=0;I<=v;I++)I===0&&T===b?w[T][I]=y:w[T][I]=y.clone().lerp(m,I/v)}for(let T=0;T<b;T++)for(let y=0;y<2*(b-T)-1;y++){let m=Math.floor(y/2);y%2===0?(u(w[T][m+1]),u(w[T+1][m]),u(w[T][m])):(u(w[T][m+1]),u(w[T+1][m+1]),u(w[T+1][m]))}}function l(A){let S=new k;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(A),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let A=new k;for(let S=0;S<r.length;S+=3){A.x=r[S+0],A.y=r[S+1],A.z=r[S+2];let M=g(A)/2/Math.PI+.5,E=p(A)/Math.PI+.5;o.push(M,1-E)}x(),f()}function f(){for(let A=0;A<o.length;A+=6){let S=o[A+0],M=o[A+2],E=o[A+4],b=Math.max(S,M,E),w=Math.min(S,M,E);b>.9&&w<.1&&(S<.2&&(o[A+0]+=1),M<.2&&(o[A+2]+=1),E<.2&&(o[A+4]+=1))}}function u(A){r.push(A.x,A.y,A.z)}function d(A,S){let M=A*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function x(){let A=new k,S=new k,M=new k,E=new k,b=new ot,w=new ot,T=new ot;for(let y=0,m=0;y<r.length;y+=9,m+=6){A.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),b.set(o[m+0],o[m+1]),w.set(o[m+2],o[m+3]),T.set(o[m+4],o[m+5]),E.copy(A).add(S).add(M).divideScalar(3);let v=g(E);_(b,m+0,A,v),_(w,m+2,S,v),_(T,m+4,M,v)}}function _(A,S,M,E){E<0&&A.x===1&&(o[S]=A.x-1),M.x===0&&M.z===0&&(o[S]=E/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ge=class extends gs{constructor(t){super(t),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gs().fromJSON(s))}return this}},p1={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=$h(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,d;if(n&&(r=y1(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let x=e;x<s;x+=e)f=i[x],u=i[x+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ks(r,o,e,a,c,d,0),o}};function $h(i,t,e,n,s){let r,o;if(s===I1(i,t,e,n)>0)for(r=t;r<e;r+=n)o=bh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=bh(r,i[r],i[r+1],o);return o&&fo(o,o.next)&&(Qs(o),o=o.next),o}function Pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fo(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ks(i,t,e,n,s,r,o){if(!i)return;!o&&r&&S1(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?g1(i,n,s,r):m1(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Qs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=x1(Pi(i),t,e),Ks(i,t,e,n,s,r,2)):o===2&&_1(i,t,e,n,s,r):Ks(Pi(i),t,e,n,s,r,1);break}}}function m1(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=d&&ns(s,a,r,c,o,l,x.x,x.y)&&Ie(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function g1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,x=h<f?h<u?h:u:f<u?f:u,_=a>c?a>l?a:l:c>l?c:l,g=h>f?h>u?h:u:f>u?f:u,p=Mc(d,x,t,e,n),A=Mc(_,g,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=A;){if(S.x>=d&&S.x<=_&&S.y>=x&&S.y<=g&&S!==s&&S!==o&&ns(a,h,c,f,l,u,S.x,S.y)&&Ie(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=_&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&ns(a,h,c,f,l,u,M.x,M.y)&&Ie(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=_&&S.y>=x&&S.y<=g&&S!==s&&S!==o&&ns(a,h,c,f,l,u,S.x,S.y)&&Ie(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=A;){if(M.x>=d&&M.x<=_&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&ns(a,h,c,f,l,u,M.x,M.y)&&Ie(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function x1(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!fo(s,r)&&Qh(s,n,n.next,r)&&$s(s,r)&&$s(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Qs(n),Qs(n.next),n=i=r),n=n.next}while(n!==i);return Pi(n)}function _1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E1(o,a)){let c=jh(o,a);o=Pi(o,o.next),c=Pi(c,c.next),Ks(o,t,e,n,s,r,0),Ks(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function y1(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=$h(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(A1(l));for(s.sort(v1),r=0;r<s.length;r++)e=M1(s[r],e);return e}function v1(i,t){return i.x-t.x}function M1(i,t){let e=b1(i,t);if(!e)return t;let n=jh(e,i);return Pi(n,n.next),Pi(e,e.next)}function b1(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ns(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),$s(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&w1(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function w1(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function S1(i,t,e,n){let s=i;do s.z===0&&(s.z=Mc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,T1(s)}function T1(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Mc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function A1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ns(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function E1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!C1(i,t)&&($s(i,t)&&$s(t,i)&&R1(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||fo(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fo(i,t){return i.x===t.x&&i.y===t.y}function Qh(i,t,e,n){let s=Ur(Ie(i,t,e)),r=Ur(Ie(i,t,n)),o=Ur(Ie(e,n,i)),a=Ur(Ie(e,n,t));return!!(s!==r&&o!==a||s===0&&Dr(i,e,t)||r===0&&Dr(i,n,t)||o===0&&Dr(e,i,n)||a===0&&Dr(e,t,n))}function Dr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ur(i){return i>0?1:i<0?-1:0}function C1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $s(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function R1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jh(i,t){let e=new bc(i.i,i.x,i.y),n=new bc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bh(i,t,e,n){let s=new bc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function I1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Gs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wh(t),Sh(n,t);let o=t.length;e.forEach(wh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Sh(n,e[c]);let a=p1.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ge=class i extends ye{constructor(t=new ge([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:P1,S,M=!1,E,b,w,T;p&&(S=p.getSpacedPoints(h),M=!0,u=!1,E=p.computeFrenetFrames(h,!1),b=new k,w=new k,T=new k),u||(g=0,d=0,x=0,_=0);let y=a.extractPoints(l),m=y.shape,v=y.holes;if(!Gs.isClockWise(m)){m=m.reverse();for(let at=0,mt=v.length;at<mt;at++){let z=v[at];Gs.isClockWise(z)&&(v[at]=z.reverse())}}let L=Gs.triangulateShape(m,v),F=m;for(let at=0,mt=v.length;at<mt;at++){let z=v[at];m=m.concat(z)}function U(at,mt,z){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(mt,z)}let D=m.length,V=L.length;function R(at,mt,z){let zt,dt,Ft,bt=at.x-mt.x,qt=at.y-mt.y,Ut=z.x-at.x,O=z.y-at.y,P=bt*bt+qt*qt,$=bt*O-qt*Ut;if(Math.abs($)>Number.EPSILON){let st=Math.sqrt(P),ut=Math.sqrt(Ut*Ut+O*O),rt=mt.x-qt/st,kt=mt.y+bt/st,Tt=z.x-O/ut,Nt=z.y+Ut/ut,oe=((Tt-rt)*O-(Nt-kt)*Ut)/(bt*O-qt*Ut);zt=rt+bt*oe-at.x,dt=kt+qt*oe-at.y;let _t=zt*zt+dt*dt;if(_t<=2)return new ot(zt,dt);Ft=Math.sqrt(_t/2)}else{let st=!1;bt>Number.EPSILON?Ut>Number.EPSILON&&(st=!0):bt<-Number.EPSILON?Ut<-Number.EPSILON&&(st=!0):Math.sign(qt)===Math.sign(O)&&(st=!0),st?(zt=-qt,dt=bt,Ft=Math.sqrt(P)):(zt=bt,dt=qt,Ft=Math.sqrt(P/2))}return new ot(zt/Ft,dt/Ft)}let H=[];for(let at=0,mt=F.length,z=mt-1,zt=at+1;at<mt;at++,z++,zt++)z===mt&&(z=0),zt===mt&&(zt=0),H[at]=R(F[at],F[z],F[zt]);let W=[],G,ct=H.concat();for(let at=0,mt=v.length;at<mt;at++){let z=v[at];G=[];for(let zt=0,dt=z.length,Ft=dt-1,bt=zt+1;zt<dt;zt++,Ft++,bt++)Ft===dt&&(Ft=0),bt===dt&&(bt=0),G[zt]=R(z[zt],z[Ft],z[bt]);W.push(G),ct=ct.concat(G)}for(let at=0;at<g;at++){let mt=at/g,z=d*Math.cos(mt*Math.PI/2),zt=x*Math.sin(mt*Math.PI/2)+_;for(let dt=0,Ft=F.length;dt<Ft;dt++){let bt=U(F[dt],H[dt],zt);tt(bt.x,bt.y,-z)}for(let dt=0,Ft=v.length;dt<Ft;dt++){let bt=v[dt];G=W[dt];for(let qt=0,Ut=bt.length;qt<Ut;qt++){let O=U(bt[qt],G[qt],zt);tt(O.x,O.y,-z)}}}let yt=x+_;for(let at=0;at<D;at++){let mt=u?U(m[at],ct[at],yt):m[at];M?(w.copy(E.normals[0]).multiplyScalar(mt.x),b.copy(E.binormals[0]).multiplyScalar(mt.y),T.copy(S[0]).add(w).add(b),tt(T.x,T.y,T.z)):tt(mt.x,mt.y,0)}for(let at=1;at<=h;at++)for(let mt=0;mt<D;mt++){let z=u?U(m[mt],ct[mt],yt):m[mt];M?(w.copy(E.normals[at]).multiplyScalar(z.x),b.copy(E.binormals[at]).multiplyScalar(z.y),T.copy(S[at]).add(w).add(b),tt(T.x,T.y,T.z)):tt(z.x,z.y,f/h*at)}for(let at=g-1;at>=0;at--){let mt=at/g,z=d*Math.cos(mt*Math.PI/2),zt=x*Math.sin(mt*Math.PI/2)+_;for(let dt=0,Ft=F.length;dt<Ft;dt++){let bt=U(F[dt],H[dt],zt);tt(bt.x,bt.y,f+z)}for(let dt=0,Ft=v.length;dt<Ft;dt++){let bt=v[dt];G=W[dt];for(let qt=0,Ut=bt.length;qt<Ut;qt++){let O=U(bt[qt],G[qt],zt);M?tt(O.x,O.y+S[h-1].y,S[h-1].x+z):tt(O.x,O.y,f+z)}}}X(),et();function X(){let at=s.length/3;if(u){let mt=0,z=D*mt;for(let zt=0;zt<V;zt++){let dt=L[zt];xt(dt[2]+z,dt[1]+z,dt[0]+z)}mt=h+g*2,z=D*mt;for(let zt=0;zt<V;zt++){let dt=L[zt];xt(dt[0]+z,dt[1]+z,dt[2]+z)}}else{for(let mt=0;mt<V;mt++){let z=L[mt];xt(z[2],z[1],z[0])}for(let mt=0;mt<V;mt++){let z=L[mt];xt(z[0]+D*h,z[1]+D*h,z[2]+D*h)}}n.addGroup(at,s.length/3-at,0)}function et(){let at=s.length/3,mt=0;nt(F,mt),mt+=F.length;for(let z=0,zt=v.length;z<zt;z++){let dt=v[z];nt(dt,mt),mt+=dt.length}n.addGroup(at,s.length/3-at,1)}function nt(at,mt){let z=at.length;for(;--z>=0;){let zt=z,dt=z-1;dt<0&&(dt=at.length-1);for(let Ft=0,bt=h+g*2;Ft<bt;Ft++){let qt=D*Ft,Ut=D*(Ft+1),O=mt+zt+qt,P=mt+dt+qt,$=mt+dt+Ut,st=mt+zt+Ut;vt(O,P,$,st)}}}function tt(at,mt,z){c.push(at),c.push(mt),c.push(z)}function xt(at,mt,z){pt(at),pt(mt),pt(z);let zt=s.length/3,dt=A.generateTopUV(n,s,zt-3,zt-2,zt-1);Dt(dt[0]),Dt(dt[1]),Dt(dt[2])}function vt(at,mt,z,zt){pt(at),pt(mt),pt(zt),pt(mt),pt(z),pt(zt);let dt=s.length/3,Ft=A.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);Dt(Ft[0]),Dt(Ft[1]),Dt(Ft[3]),Dt(Ft[1]),Dt(Ft[2]),Dt(Ft[3])}function pt(at){s.push(c[at*3+0]),s.push(c[at*3+1]),s.push(c[at*3+2])}function Dt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return L1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _c[s.type]().fromJSON(s)),new i(n,t.options)}},P1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],x=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-f),new ot(u,1-x),new ot(_,1-p)]:[new ot(a,1-c),new ot(h,1-f),new ot(d,1-x),new ot(g,1-p)]}};function L1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ro=class i extends vc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ve=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new k,u=new k,d=[],x=[],_=[],g=[];for(let p=0;p<=n;p++){let A=[],S=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let b=E/e;f.x=-t*Math.cos(s+b*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+b*r)*Math.sin(o+S*a),x.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(b+M,1-S),A.push(l++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){let S=h[p][A+1],M=h[p][A],E=h[p+1][A],b=h[p+1][A+1];(p!==0||o>0)&&d.push(S,M,b),(p!==n-1||c<Math.PI)&&d.push(M,E,b)}this.setIndex(d),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(_,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xe=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new k,f=new k,u=new k;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let _=x/s*r,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let _=(s+1)*d+x-1,g=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,A=(s+1)*d+x;o.push(_,g,A),o.push(g,p,A)}this.setIndex(o),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Jt=class extends Ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},We=class extends Jt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Nr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function D1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wc=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sl:r=t,a=2*e-n;break;case Tl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sl:o=t,c=2*n-e;break;case Tl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),_=x*x,g=_*x,p=-u*g+2*u*_-u*x,A=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*x+1,S=(-1-d)*g+(1.5+d)*_+.5*x,M=d*g-d*_;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+A*o[l+E]+S*o[c+E]+M*o[f+E];return r}},Sc=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Tc=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&D1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let x=0;x!==n;++x){let _=e[f+x];if(_!==e[u+x]||_!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Za;var Li=class extends Sn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Vr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends Sn{};Ac.prototype.ValueTypeName="color";var Ec=class extends Sn{};Ec.prototype.ValueTypeName="number";var Cc=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},oo=class extends Sn{InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Sn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Vr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Sn{};Rc.prototype.ValueTypeName="vector";var Ic=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],x=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null}}},U1=new Ic,Pc=class{constructor(t){this.manager=t!==void 0?t:U1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ui=class extends ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ha=new le,Th=new k,Ah=new k,Lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),Ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ah),e.updateMatrixWorld(),ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Dc=class extends Lc{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ci=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Dc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var qc="\\[\\]\\.:\\/",N1=new RegExp("["+qc+"]","g"),Yc="[^"+qc+"]",F1="[^"+qc.replace("\\.","")+"]",O1=/((?:WC+[\/:])*)/.source.replace("WC",Yc),B1=/(WCOD+)?/.source.replace("WCOD",F1),z1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),k1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),V1=new RegExp("^"+O1+B1+z1+k1+"$"),H1=["material","materials","bones","map"],Uc=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N1,"")}static parseTrackName(t){let e=V1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);H1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Uc;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tg=new Float32Array(1);var Eh=new le,co=class{constructor(t,e,n=0,s=1/0){this.ray=new qr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eh),this}intersectObject(t,e=!0,n=[]){return Nc(t,this,n,e),n.sort(Ch),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nc(t[s],this,n,e);return n.sort(Ch),n}};function Ch(i,t){return i.distance-t.distance}function Nc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Nc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ce=null,Yn,Tn,ir,nl,or,Zn=!1,De=i=>{let t=i>>>0||1;return()=>(t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296)},re=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t||i,e};function Ni(i,t,e){let n=De(t),s=new Float32Array(i*i),r=1,o=0;for(let a=0,c=4;a<e;a++,c*=2,r*=.55){let l=new Float32Array(c*c).map(()=>n());o+=r;for(let h=0;h<i;h++)for(let f=0;f<i;f++){let u=f/i*c,d=h/i*c,x=u|0,_=d|0,g=u-x,p=d-_,A=g*g*(3-2*g),S=p*p*(3-2*p),M=(E,b)=>l[(_+b)%c*c+(x+E)%c];s[h*i+f]+=r*((M(0,0)*(1-A)+M(1,0)*A)*(1-S)+(M(0,1)*(1-A)+M(1,1)*A)*S)}}return s.map(a=>a/o)}function li(i,t,e){let n=re(t),s=n.getContext("2d"),r=s.createImageData(t,t),o=r.data;for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=i[a*t+(c+t-1)%t],h=i[a*t+(c+1)%t],f=i[(a+t-1)%t*t+c],u=i[(a+1)%t*t+c],d=(l-h)*e,x=(u-f)*e,_=1,g=Math.hypot(d,x,_),p=(a*t+c)*4;o[p]=(d/g*.5+.5)*255,o[p+1]=(x/g*.5+.5)*255,o[p+2]=(_/g*.5+.5)*255,o[p+3]=255}return s.putImageData(r,0,0),n}var po=(i,t)=>{let e=new Float32Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++)e[n*i+s]=t(s/i,n/i,s,n);return e},gt=(i,t,e,n)=>{let s=new me(i);return s.wrapS=s.wrapT=hs,s.repeat.set(t||1,e||1),n&&(s.colorSpace=se),s.anisotropy=4,s},tr=(i,t)=>{let e=re(i),n=e.getContext("2d"),s=n.createImageData(i,i);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=t(o/i,r/i,o,r),c=(r*i+o)*4;s.data[c]=a[0],s.data[c+1]=a[1],s.data[c+2]=a[2],s.data[c+3]=a[3]==null?255:a[3]}return n.putImageData(s,0,0),e},ht={};function G1(){let i=Ni(128,7,5),t=Ni(128,21,4);ht.corr=li(po(128,n=>{let s=n*8%1;return Math.min(1,Math.max(0,Math.min(s*5,(.62-s)*5+1e-4)))}),128,2.6),ht.tile=li(po(128,(n,s)=>{let r=Math.floor(s*8),o=(n*8+r%2*.5)%1;return Math.sin(o*Math.PI)*.7+s*8%1*.6}),128,3.2),ht.plas=li(Ni(128,7,7),128,1.6),ht.bark=li(t,128,8),ht.leaf=li(Ni(128,33,7),128,6),ht.tread=li(po(64,(n,s)=>(n*8+Math.abs(s-.5)*3)%1<.28||Math.abs(s-.5)<.05?0:1),64,2),ht.flake=li(Ni(128,91,7),128,.5),ht.grille=li(po(64,(n,s)=>s*8%1<.5?1:0),64,3);let e=Ni(128,5,5);ht.tileC=tr(128,(n,s,r,o)=>{let a=.72+e[o*128+r]*.5-(s*8%1<.12?.25:0);return[255*a,255*a,255*a]}),ht.plasC=tr(128,(n,s,r,o)=>{let a=.93+i[o*128+r]*.1;return[255*a,255*a,255*a]}),ht.wallC=tr(256,(n,s,r,o)=>{let a=i[o%128*128+r%128],c=e[(o>>4)%128*128+r*3%128],l=Math.max(0,s-.82)*1.7,h=.97+a*.09-Math.max(0,c-.62)*.42*(1-s*.5)-l*(.3+a*.5);return[255*h,253*h,247*h]}),ht.mudR=tr(256,(n,s,r,o)=>{let a=e[o%128*128+r%128],c=i[o*2%128*128+r*2%128],l=.55+a*.35+c*.25;return[255,255*Math.min(1,l),255]}),ht.leafC=tr(128,(n,s,r,o)=>{let a=.55+e[o*128+r]*.8;return[235*a,255*a,215*a]})}function W1(){try{let i=re(512,512);Ce=new jr({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"}),Ce.outputColorSpace=se,Ce.toneMapping=Fc,Ce.toneMappingExposure=1.12,Ce.localClippingEnabled=!0,Ce.setPixelRatio(1),i.addEventListener("webglcontextlost",()=>{Zn=!0}),Yn=new Ii,Tn=new ze(30,1,.5,60);let t=re(512,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#5d8fce"),n.addColorStop(.36,"#bcd6ee"),n.addColorStop(.49,"#fdf8ea"),n.addColorStop(.5,"#6a6a62"),n.addColorStop(.62,"#45464a"),n.addColorStop(1,"#2b2c30"),e.fillStyle=n,e.fillRect(0,0,512,256);let s=De(4);e.fillStyle="rgba(255,255,255,.75)";for(let a=0;a<26;a++)e.beginPath(),e.ellipse(s()*512,40+s()*60,20+s()*46,5+s()*8,0,0,7),e.fill();e.fillStyle="rgba(255,255,255,.5)";for(let a=0;a<9;a++)e.fillRect(a*60+s()*20,70+s()*22,26+s()*40,3);for(let a=0;a<34;a++){let c=6+s()*26;e.fillStyle=["#8b8377","#a79a88","#6f7a80","#94705c"][a%4],e.fillRect(s()*512,126-c,7+s()*12,c)}e.fillStyle="#4d5a45";for(let a=0;a<60;a++)e.fillRect(s()*512,116+s()*6,8+s()*18,14);e.fillStyle="#fff",e.beginPath(),e.arc(330,62,13,0,7),e.fill();let r=new me(t);return r.colorSpace=se,r.mapping=Ws,or=new ps(Ce).fromEquirectangular(r).texture,Yn.environment=or,Yn.environmentIntensity=.95,ir=new ci(16773850,2.6),ir.position.set(5,9,7),Yn.add(ir),nl=new Ui(12376319,5591114,.55),Yn.add(nl),G1(),Q1(),window.AKCAN&&Object.values(AKCAN.im).forEach(a=>Eo(a)),!0}catch{return Zn=!0,!1}}var Re={},K=(i,t)=>Re[i]||(Re[i]=new Jt(t)),B={glass:()=>Re.glass||(Re.glass=new We({color:791579,roughness:.06,metalness:.1,clearcoat:1,envMapIntensity:1.5})),black:()=>K("black",{color:1513498,roughness:.75}),trim:()=>K("trim",{color:2500651,roughness:.55}),steel:()=>K("steel",{color:12172738,roughness:.28,metalness:.95}),dark:()=>K("dark",{color:3816769,roughness:.5,metalness:.6}),tyre:()=>K("tyre",{color:1710619,roughness:.92,normalMap:gt(ht.tread,6,1),normalScale:new ot(1,1)}),tail:()=>K("tail",{color:10685709,emissive:16718352,emissiveIntensity:.55,roughness:.2}),amber:()=>K("amber",{color:14252544,emissive:16747008,emissiveIntensity:.25,roughness:.25}),head:()=>K("head",{color:16777215,emissive:16774096,emissiveIntensity:1.1,roughness:.1}),plate:()=>K("plate",{color:16053226,roughness:.5}),grille:()=>K("grille",{color:1842720,roughness:.4,metalness:.6,normalMap:gt(ht.grille,1,1),normalScale:new ot(2,2)}),red:()=>K("red",{color:13180703,roughness:.4}),white:()=>K("white",{color:15921902,roughness:.4}),blue:()=>K("blue",{color:1527728,roughness:.35}),yellow:()=>K("yellow",{color:16761358,emissive:8016384,emissiveIntensity:.5,roughness:.4}),lbR:()=>K("lbR",{color:13635616,emissive:16715824,emissiveIntensity:1.1,roughness:.2}),lbB:()=>K("lbB",{color:1065168,emissive:1593599,emissiveIntensity:1.3,roughness:.2})};function Es(i,t,e,n){let s=new ms(t,e,n.length),r=new le,o=new dn,a=new k,c=new k,l=new k(0,1,0);return n.forEach((h,f)=>{c.set(h[0],h[1],h[2]),o.setFromAxisAngle(l,h[3]||0);let u=h[4]||1;a.set(u,h[5]||u,u),s.setMatrixAt(f,r.compose(c,o,a))}),s.instanceMatrix.needsUpdate=!0,s.frustumCulled=!1,i.add(s),s}var bo=null;function u0(i){bo=bo||new Ne(1,1,1);let t=new le,e=new Map;i.updateMatrixWorld(!0),t.copy(i.matrixWorld).invert(),i.traverse(s=>{s.isMesh&&!s.isInstancedMesh&&s.geometry.type==="BoxGeometry"&&!Array.isArray(s.material)&&!s.children.length&&(e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(s))});let n=new le;for(let[s,r]of e){if(r.length<3)continue;let o=new ms(bo,s,r.length);r.forEach((a,c)=>{let l=a.geometry.parameters;n.makeScale(l.width,l.height,l.depth),o.setMatrixAt(c,new le().multiplyMatrices(t,a.matrixWorld).multiply(n)),a.geometry.dispose(),a.parent.remove(a)}),o.frustumCulled=!1,i.add(o)}return i}var Zc={};function f0(i,t){if(Zc[i])return Zc[i];if(!t)return null;let e=atob(t.b),n=new Uint8Array(e.length);for(let g=0;g<e.length;g++)n[g]=e.charCodeAt(g);let s=t.n,r=n.buffer,o=0,a=new Int16Array(r,0,s*3),c=new Float32Array(s*3);for(let g=0;g<s*3;g++)c[g]=a[g]/6e3;o=s*6;let l=new Int8Array(r,o,s*3);o+=s*3;let h=new Uint8Array(r,o,s),f=new Float32Array(s*3);for(let g=0;g<s;g++){let p=c[g*3+1],A=.3+.7*Math.pow(h[g]/255,.8),S=Math.max(0,1-p/.42)*.38;f[g*3]=A*(1-S*.72),f[g*3+1]=A*(1-S*.8),f[g*3+2]=A*(1-S*.92)}o+=s,o+=o%2;let u={position:new Zt(c,3),normal:new Zt(l,3,!0),color:new Zt(f,3)};t.uv&&(u.uv=new Zt(new Uint16Array(r,o,s*2),2,!0),o+=s*4);let d;t.w?(o+=(4-o%4)%4,d=new Uint32Array(r,o)):d=new Uint16Array(r,o);let x=0,_=t.g.map(g=>{let[p,A,S,M]=g.length>2?g:[g[0],g[0],g[1],0],E=new ye;for(let b in u)E.setAttribute(b,u[b]);return E.setIndex(new Zt(d.subarray(x,x+S),1)),x+=S,{name:p,mat:A,wh:M,g:E}});return Zc[i]=_}var Jc={},Eo=(i,t)=>{if(Jc[i])return Jc[i];let e=re(4),n=new me(e),s=new Image;return n.colorSpace=se,s.onload=()=>{n.rdy=1;let r=re(s.width,s.height);r.getContext("2d").drawImage(s,0,0),n.dispose(),n.image=r,n.needsUpdate=!0},s.src=i,n.anisotropy=4,Jc[i]=n},d0=i=>{let t=re(512,112),e=t.getContext("2d");e.fillStyle="#f6f5ee",e.fillRect(0,0,512,112),e.fillStyle="#0b3f9c",e.fillRect(0,0,52,112),e.fillStyle="#fff",e.font="700 26px AK,Arial,sans-serif",e.textAlign="center",e.fillText("TR",26,98),e.fillStyle="#111",e.font="700 88px AK,Arial,sans-serif",e.textBaseline="middle",e.fillText(i,284,60,430);let n=new me(t);return n.colorSpace=se,n.anisotropy=4,n},t0={siyah:[1776670,.62,0],krom:[15133164,.12,1],stop:[10685709,.16,0,16718352,.5],sinyal:[14252544,.2,0,16747008,.25],far:[16777215,.08,0,16774096,.9],plaka:[16053226,.5,0],geri:[15263972,.15,0],dos:[3811868,.9,0],disk:[5593437,.42,.9],jant:[12172995,.24,.95],lastik:[1710619,.88,0]},il=i=>{if(i==="cam")return Re.vcam||(Re.vcam=new We({color:791579,roughness:.05,metalness:.1,clearcoat:1,envMapIntensity:1.6,side:jt}));let t=t0[i]||t0.siyah;return K("vm"+i,{color:t[0],roughness:t[1],metalness:t[2],emissive:t[3]||0,emissiveIntensity:t[4]||1,vertexColors:!0,side:jt,envMapIntensity:1.1})},Xe=(i,t)=>new We(Object.assign({color:new Xt(i),roughness:.42,metalness:.28,clearcoat:1,clearcoatRoughness:.09,clearcoatRoughnessMap:gt(ht.mudR,1,1),normalMap:gt(ht.flake,1,1),normalScale:new ot(.25,.25),envMapIntensity:1.1},t)),C=(i,t,e,n,s,r,o,a)=>{let c=new J(new Ne(e,n,s),t);return c.position.set(r,o,a),i.add(c),c},xn=(i,t,e,n)=>{let s=new Ge(i,{depth:t-e*2,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:n||4,curveSegments:14});return s.translate(0,0,-(t-e*2)/2),s.rotateY(Math.PI/2),s};function Co(i,t,e,n){i.lineTo(t-e,n),i.absarc(t,n+.02,e,Math.PI,0,!0),i.lineTo(t+e,n)}function Bi(i,t,e,n,s,r){for(let o of[-1,1]){let a=new J(new ae(n,n,s,28),[B.tyre(),B.black(),B.black()]);a.rotation.z=Math.PI/2,a.position.set(o*(t-s/2),n,e),i.add(a);let c=new J(new ae(n*.62,n*.62,s+.03,20),B.steel());c.rotation.z=Math.PI/2,c.position.copy(a.position),i.add(c);let l=new J(new ae(n*.17,n*.2,s+.075,16),B.steel());l.rotation.z=Math.PI/2,l.position.copy(a.position),i.add(l);let h=o*(t+.012);for(let u=0;u<10;u++){let d=u/10*6.283,x=new J(new ae(n*.07,n*.07,.012,10),B.black());x.rotation.z=Math.PI/2,x.position.set(h,n+Math.sin(d)*n*.42,e+Math.cos(d)*n*.42),i.add(x)}let f=new J(new xe(n*.62,n*.045,8,30),B.steel());if(f.rotation.y=Math.PI/2,f.position.set(h,n,e),i.add(f),r){let u=a.clone();u.position.x=o*(t-s*1.65),i.add(u)}}}function X1(i){let t=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]],e=[];for(let s of t)for(let r of[0,1,2,0,2,3])e.push(...i[s[r]]);let n=new ye;return n.setAttribute("position",new Zt(new Float32Array(e),3)),n.computeVertexNormals(),n}function Et(i,t,e,n,s){let r=new k(...e),o=new k(...n),a=o.clone().sub(r),c=new J(new ae(s,s,a.length()+s,8),t);c.position.copy(r).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new k(0,1,0),a.normalize()),i.add(c)}function q1(i,t,e,n,s,r,o,a,c,l,h){let f=e/2-.06,u=e/2-l,d=[[-f,n,-r],[f,n,-r],[f,n,-c],[-f,n,-c],[-u,s,-o],[u,s,-o],[u,s,-a],[-u,s,-a]];i.add(new J(X1(d),B.glass()));for(let S=0;S<4;S++)Et(i,t,d[S],d[S+4],.045);let x=(S,M,E)=>S.map((b,w)=>b+(M[w]-b)*E);Et(i,t,x(d[1],d[2],.46),x(d[5],d[6],.44),.04),Et(i,t,x(d[0],d[3],.46),x(d[4],d[7],.44),.04);let _=new ge;_.moveTo(o-.06,s-.03),_.lineTo(a+.06,s-.03),_.quadraticCurveTo(a-.1,s+.06,(o+a)/2,s+.075),_.quadraticCurveTo(o+.1,s+.06,o-.06,s-.03),i.add(new J(xn(_,u*2+.06,.03,4),h||t));let g=K("chr",{color:15133164,roughness:.12,metalness:1}),p=B.black(),A=(S,M,E,b)=>x(x(d[S],d[S+1],E),x(d[M],d[M+1],E),b);for(let S of[0,1]){let M=S?d[1]:d[0],E=S?d[2]:d[3];Et(i,g,[M[0],M[1]+.012,M[2]],[E[0],E[1]+.012,E[2]],.011)}{let S=[d[0],d[1],d[5],d[4]],M=S.reduce((b,w)=>b.map((T,y)=>T+w[y]/4),[0,0,0]),E=S.map(b=>x(M,b,.93));for(let b=0;b<4;b++)Et(i,p,[E[b][0],E[b][1],E[b][2]+.012],[E[(b+1)%4][0],E[(b+1)%4][1],E[(b+1)%4][2]+.012],.014)}{let S=d[3],M=d[2];for(let E of[.22,.58]){let b=x(S,M,E);Et(i,p,[b[0],b[1]+.03,b[2]-.03],[b[0]+.42,b[1]+.12,b[2]+.03],.009)}}}function cl(i,t,e,n){n=n||{};let s=n.w||.34,r=n.h||.14,o=n.z==null?.035:n.z;for(let a of[-1,1])C(i,B.tail(),s,r,.09,a*(t/2-s/2-.05),e,o-.02),C(i,B.amber(),s*.34,r*.42,.1,a*(t/2-s*.2-.05),e-r*.15,o-.017);i.userData.tl=[t/2-s/2-.05,e,o]}function Y1(i,t,e,n){let{W:s,L:r,r:o,xr:a,xf:c,y0:l,yb:h,yd:f,yh:u}=n,d=s/2,x=o+.055,_=[];for(let R=0;R<=96;R++)_.push(R/96*r);for(let R of[a,c])for(let H of[-1,1])_.push(R+H*x*.999,R+H*x*1.001);_.push(.015,.05,r-.015,r-.05),_.sort((R,H)=>R-H);let g=(R,H,W)=>{let G=Math.max(0,Math.min(1,(W-R)/(H-R)));return G*G*(3-2*G)},p=(R,H)=>R>=H?1:Math.sqrt(Math.max(0,1-Math.pow(1-R/H,2))),A=e.rb||.5,S=e.cb||r*.7,M=R=>{let H=R<A?f+(h-f)*g(A*.5,A,R):R<S?h:h-.02-(h-.02-u)*Math.pow((R-S)/(r-S),1.25);return H-=.1*(1-p(R,.12))+.17*(1-p(r-R,.32)),H},E=R=>d*(1-.07*(1-p(R,.5))-.1*(1-p(r-R,.75))),b=R=>{let H=l+.02+.1*(1-p(R,.2))+.06*(1-p(r-R,.2)),W=0;for(let G of[a,c]){let ct=Math.abs(R-G);ct<x&&(H=Math.max(H,o+Math.sqrt(x*x-ct*ct)),W=1)}return H},w=26,T=[],y=[],m=[],v=(R,H)=>{let W=M(R),G=E(R),ct=Math.min(b(R),W-.12),yt=W-.085,X=[],et=pt=>{let Dt=(pt-l)/(yt-l);return G*(.955+.045*Math.sin(Math.PI*Math.min(1,Math.max(0,Dt*.95+.12)))-(Dt>.7&&Dt<.78?.006:0)-.03*g(.75,1,Dt))};for(let pt=0;pt<=14;pt++){let Dt=ct+(yt-ct)*(pt/14);X.push([et(Dt),Dt])}let nt=et(yt);for(let pt=1;pt<=6;pt++){let Dt=pt/6*Math.PI/2;X.push([nt-.1*(1-Math.cos(Dt)),yt+.085*Math.sin(Dt)*.86])}let tt=X[X.length-1][0],xt=X[X.length-1][1];for(let pt=1;pt<=5;pt++){let Dt=pt/5;X.push([tt*(1-Dt),xt+.014*Math.sin(Dt*1.57)])}let vt=X.map(pt=>pt.slice()).concat(X.slice(0,-1).reverse().map(pt=>[-pt[0],pt[1]]));if(H!=null){let pt=(ct+W)/2;for(let Dt of vt)Dt[0]*=H,Dt[1]=pt+(Dt[1]-pt)*H}return vt},I=(R,H)=>{let W=v(R,H);for(let G=0;G<W.length;G++)T.push(W[G][0],W[G][1],-R),m.push(R/2,G/W.length);return W.length},L=0,F=0;for(let R of[0,.5,.985])L=I(0,R),F++;for(let R of _)I(R),F++;for(let R of[.985,.5,0])I(r,R),F++;for(let R=0;R<F-1;R++)for(let H=0;H<L-1;H++){let W=R*L+H,G=W+L;y.push(W,G,W+1,G,G+1,W+1)}let U=new ye;U.setAttribute("position",new Zt(new Float32Array(T),3)),U.setAttribute("uv",new Zt(new Float32Array(m),2)),U.setIndex(y),U.computeVertexNormals();let D=t.clone();D.side=jt,i.add(new J(U,D));let V=K("chr",{color:15133164,roughness:.12,metalness:1});for(let R of[a,c]){let H=new J(new ae(x,x,s-.16,28,1,!0,0,6.3),K("wellb",{color:723724,roughness:1,side:jt}));H.rotation.z=Math.PI/2,H.position.set(0,o,-R),H.scale.set(1,1,1),i.add(H);for(let W of[-1,1]){let G=new J(new xe(x+.012,.014,8,30,Math.PI),D);G.rotation.y=Math.PI/2,G.position.set(W*(E(R)*.985),o,-R),i.add(G)}}for(let R of[-1,1]){let H=R*(d*.992+.004);C(i,B.black(),.02,.035,r-1.5,H,l+(h-l)*.42,-r/2),C(i,V,.024,.01,r-1.5,H,l+(h-l)*.42+.02,-r/2);for(let W of[(A+S)/2-.12,S-.92])W>A&&C(i,V,.03,.028,.15,H-R*.01,h-.17,-W);C(i,B.amber(),.02,.045,.1,H-R*.012,h-.24,-(c-x-.12)),C(i,B.black(),.03,.09,c-a-x*2-.04,R*(d*.955),l+.05,-(a+c)/2)}}function bs(i,t,e){let n=new Pt,s=i.W||1.8,r=i.L,o=i.r||.34,a=i.xr||.86,c=r-(i.xo||.86),l=i.y0||.24,h=i.yb,f=i.yd||h,u=i.yh||h-.1,d=Xe(t,i.mat),x=new ge;if(x.moveTo(.12,l+.06),Co(x,a,o+.06,l),Co(x,c,o+.06,l),x.lineTo(r-.14,l+.02),x.quadraticCurveTo(r,l+.08,r,l+.24),x.lineTo(r-.02,u-.2),x.quadraticCurveTo(r-.06,u-.05,r-.4,u),x.lineTo(i.cb,h),x.lineTo(i.rb,f+.01),x.lineTo(.16,f),x.quadraticCurveTo(.02,f-.01,.02,f-.12),x.lineTo(0,l+.2),x.quadraticCurveTo(0,l+.08,.12,l+.06),Y1(n,d,i,{W:s,L:r,r:o,xr:a,xf:c,y0:l,yb:h,yd:f,yh:u}),e===1)for(let _ of[-.2,.2]){let g=xn(x,.2,.07,3);g.scale(1,1.006,1.002),g.translate(_,0,.005),n.add(new J(g,B.white()))}if(e===2||e===3||e===4){let _=e===2?.2:f-.26,g=e===2?f-.28:f-.17,p=Xe(e===4?"#ff7a00":e===3?"#f4f4f4":"#1b1c1f",{side:jt});p.clippingPlanes=[new fn(new k(0,1,0),-_),new fn(new k(0,-1,0),g)];let A=G0.clone();A.scale(1.004,1,1.002),n.add(new J(A,p))}C(n,B.black(),s-.16,.3,r-.5,0,l+.14,-r/2),Bi(n,s/2+.005,-a,o,.22),Bi(n,s/2+.005,-c,o,.22),i.roof!==0&&q1(n,d,s,h-.02,i.H,i.rb,i.rt,i.ft,i.cb,i.inT||.27,i.roofM&&i.roofM()),C(n,B.trim(),s-.1,.13,.1,0,l+.17,0),cl(n,s,i.ty||f-.17,i.tl),C(n,B.plate(),.5,.12,.05,0,i.py||l+.34,.02),n.userData.pl=[0,i.py||l+.34,.05];for(let _ of i.ex||[.5]){let g=new J(new ae(.035,.035,.16,10),B.steel());g.rotation.x=Math.PI/2,g.position.set(_,l+.06,.02),n.add(g)}n.userData.ex=[(i.ex||[.5])[0],l+.06,.1];for(let _ of[-1,1]){C(n,B.head(),.36,.13,.1,_*(s/2-.26),u-.2,-r+.01);let g=new J(new ve(.1,10,8),d);g.scale.set(1.1,.75,.6),g.position.set(_*(s/2+.05),h+.08,-i.cb+.28),n.add(g)}C(n,B.grille(),s*.46,.14,.08,0,u-.22,-r+.01),C(n,B.trim(),s-.12,.16,.08,0,l+.14,-r+.02),C(n,B.plate(),.5,.11,.04,0,l+.26,-r-.03);for(let _ of[-1,1])for(let g of[i.rb+.55,(i.rb+i.cb)/2+.2,i.cb-.05])C(n,B.black(),.004,h-l-.22,.014,_*(s/2+.0015),(h+l)/2+.06,-g);return i.extra&&i.extra(n,s,d),n.userData.W=s,n}function er(i,t,e){let n=new Pt,s=i.W,r=i.L,o=i.H,a=i.r,c=i.xr,l=r-i.xo,h=i.y0,f=Xe(t),u=new ge;if(u.moveTo(.06,h),Co(u,c,a+.07,h),Co(u,l,a+.07,h),u.lineTo(r-.05,h),u.lineTo(r,h+.35),u.lineTo(r-(i.nose||.05),i.wb||o*.45),u.lineTo(r-(i.nose||.05)-i.rake,o-.12),u.quadraticCurveTo(r-(i.nose||.05)-i.rake-.06,o,r-(i.nose||.05)-i.rake-.3,o),u.lineTo(.16,o),u.quadraticCurveTo(0,o,0,o-.16),u.lineTo(0,h+.08),u.lineTo(.06,h),n.add(new J(xn(u,s,.09,4),f)),e===1)for(let _ of[-.22,.22]){let g=xn(u,.2,.09,2);g.scale(1,1.004,1.001),g.translate(_,0,.005),n.add(new J(g,B.white()))}C(n,B.black(),s-.2,.3,r-.6,0,h+.05,-r/2),Bi(n,s/2+.005,-c,a,i.ww||.24,i.dual),Bi(n,s/2+.005,-l,a,i.ww||.24);let d=(i.w0+i.w1)/2,x=i.w1-i.w0;if(i.side){let _=i.side,g=.45,p=r-(i.nose||0)-i.rake-.55,A=(p-g)/_;for(let S=0;S<_;S++)for(let M of[-1,1])C(n,B.glass(),.02,x,A-.1,M*(s/2+.002),d,-(g+A*(S+.5)))}else for(let _ of[-1,1])C(n,B.glass(),.02,x,.85,_*(s/2+.002),d,-(r-(i.nose||0)-i.rake-.75));i.rw!==0&&C(n,B.glass(),s-.36,x*(i.rwh||1),.03,0,i.rwy||d,.005);{let _=i.wb||o*.45,g=r-(i.nose||.05),p=g-i.rake,A=o-.16,S=Math.atan2(g-p,A-_),M=Math.hypot(g-p,A-_),E=new J(new Ne(s-.26,M*.9,.03),B.glass());E.position.set(0,(_+A)/2,-(g+p)/2-.02),E.rotation.x=S,n.add(E)}C(n,B.black(),.012,o*.62,.02,0,o*.52,.004),C(n,B.trim(),s-.06,.2,.12,0,h+.1,0),cl(n,s,i.ty,{w:i.tw||.18,h:i.th||.36,z:.03}),C(n,B.plate(),.5,.12,.04,0,h+.32,.015),n.userData.pl=[0,h+.32,.045];for(let _ of[-1,1])C(n,B.head(),.34,.18,.08,_*(s/2-.28),h+.5,-r+0),C(n,B.trim(),.1,.28,.12,_*(s/2+.12),i.w0+.2,-r+i.rake*.5+.2);return C(n,B.grille(),s*.5,.2,.06,0,h+.5,-r),C(n,B.trim(),s-.08,.2,.1,0,h+.12,-r+.03),C(n,B.plate(),.5,.11,.04,0,h+.2,-r-.04),n.userData.ex=[-s*.3,h,.05],i.extra&&i.extra(n,s,f),n.userData.W=s,n}function Z1(i,t,e,n,s){let r=new ge,o=n-2.1;r.moveTo(o,.75),r.lineTo(n-.05,.5),r.lineTo(n,.8),r.lineTo(n-.06,s*.52),r.lineTo(n-.32,s-.2),r.quadraticCurveTo(n-.4,s,n-.8,s),r.lineTo(o,s),r.lineTo(o,.75),i.add(new J(xn(r,e-.05,.1,4),t));let a=new J(new Ne(e-.4,s*.34,.12),B.glass());a.position.set(0,s*.7,-(n-.13)),a.rotation.x=.21,i.add(a);for(let c of[-1,1])C(i,B.glass(),.02,s*.26,.9,c*(e/2-.018),s*.7,-(n-1.05)),C(i,B.head(),.4,.18,.06,c*(e/2-.36),.85,-n),C(i,B.trim(),.12,.5,.12,c*(e/2+.16),s*.7,-(n-.3));C(i,B.grille(),e*.6,.6,.06,0,1.25,-n+.02),C(i,B.trim(),e,.32,.12,0,.55,-n+.03)}function mo(i,t,e){let n=new Pt,s=2.5;C(n,B.dark(),1,.25,t-1,0,.8,-t/2),Bi(n,s/2,-1.1,.5,.3,1),Bi(n,s/2,-2.25,.5,.3,1),Bi(n,s/2,-(t-1.3),.5,.3),Z1(n,Xe(e||i),s,t,3),n.userData.W=s,C(n,B.steel(),s-.1,.12,.08,0,.52,.02);for(let r=0;r<10;r++)C(n,r%2?B.white():B.red(),(s-.1)/10,.1,.02,-s/2+.05+(r+.5)*(s-.1)/10,.52,.07);for(let r of[-1,1])C(n,B.black(),.5,.45,.03,r*(s/2-.32),.42,-.45);return cl(n,s,.74,{w:.46,h:.15,z:.05}),C(n,B.plate(),.52,.12,.04,0,.74,.03),n.userData.pl=[0,.74,.06],n.userData.ex=[-.9,.5,.1],n}var Kc=(i,t)=>(e,n)=>{C(e,B.trim(),1.2,.05,.28,0,i,t),C(e,B.lbR(),.54,.13,.24,-.31,i+.08,t),C(e,B.lbB(),.54,.13,.24,.31,i+.08,t),e.userData.lb=[.31,i+.08,t+.1]},go=(i,t,e,n)=>(s,r)=>{for(let o of[-1,1])C(s,i,.012,e,n-.7,o*(r/2+.003),t,-n/2)},J1={L:4.5,H:1.45,yb:.94,yd:.98,yh:.86,rb:.72,rt:1.35,ft:2.45,cb:3.2};function Ts(i,t,e,n){let s=[],r=[],o=[];for(let c=0;c<=t;c++)for(let l=0;l<=i;l++)s.push(...e(l/i,c/t)),r.push(c/t,l/i);for(let c=0;c<t;c++)for(let l=0;l<i;l++){let h=c*(i+1)+l,f=h+i+1;o.push(h,f,h+1,f,f+1,h+1)}let a=new ye;return a.setAttribute("position",new Zt(new Float32Array(s),3)),a.setAttribute("uv",new Zt(new Float32Array(r),2)),a.setIndex(o),a.computeVertexNormals(),new J(a,n)}var xo=(i,t)=>Math.sign(i)*Math.pow(Math.abs(i),t);function e0(i){let t=new Pt,e=K("chr",{color:15133164,roughness:.12,metalness:1}),n=Re.enam||(Re.enam=new We({color:797522,roughness:.18,metalness:.35,clearcoat:1,clearcoatRoughness:.03})),s=(h,f)=>{let u=new ge;for(let d=0;d<6;d++){let x=d*Math.PI/3,_=x+Math.PI/3,g=[Math.cos(x)*h,Math.sin(x)*h*f],p=[Math.cos(_)*h,Math.sin(_)*h*f],A=.16,S=[g[0]+(p[0]-g[0])*A,g[1]+(p[1]-g[1])*A],M=[p[0]-(p[0]-g[0])*A,p[1]-(p[1]-g[1])*A],E=(d+1)*Math.PI/3+Math.PI/3,b=[Math.cos(E)*h,Math.sin(E)*h*f];d||u.moveTo(...S),u.lineTo(...M),u.quadraticCurveTo(...p,p[0]+(b[0]-p[0])*A,p[1]+(b[1]-p[1])*A)}return u},r=(h,f,u,d,x)=>{let _=new J(new Ge(h,{depth:f,bevelEnabled:!0,bevelSize:u,bevelThickness:u,bevelSegments:4,curveSegments:10}),d);_.position.z=x,t.add(_)},o=s(1,.96);o.holes.push(s(.84,.96)),r(o,.1,.035,e,0),r(s(.86,.96),.03,.01,n,0);let a=(h,f,u,d,x)=>{let _=Math.atan2(d-f,u-h),g=-Math.sin(_)*x,p=Math.cos(_)*x,A=new ge;A.moveTo(h+g,f+p),A.lineTo(u+g,d+p),A.lineTo(u-g,d-p),A.lineTo(h-g,f-p),A.closePath(),r(A,.05,.018,l,.045)},c=.05,l=K("ylt",{color:16054008,roughness:.22,metalness:.55,emissive:9278618,emissiveIntensity:.35});for(let h of[-1,1])a(h*.68,.36,h*.48,.02,c),a(h*.31,.36,h*.48,.02,c),a(h*.48,.02,h*.48,-.4,c),a(h*.21,-.4,h*.21,.36,c),a(h*.21,.36,0,-.06,c);return t.scale.setScalar(i),t}function K1(i,t,e,n,s){let r=K("chr",{color:15133164,roughness:.12,metalness:1}),o=new Pt;o.position.set(t,e,n),i.add(o);let a=(h,f,u,d,x)=>{let _=new J(new ae(h,f,u,36),x);_.rotation.x=-Math.PI/2,_.position.z=d,o.add(_)};a(s*1.08,s*1.2,s*.9,s*.35,r),a(s*.96,s*.96,.01,-s*.1,K("refl",{color:15922422,metalness:1,roughness:.18})),ft(o,K("bulb",{color:16777215,emissive:16771504,emissiveIntensity:2.4}),s*.26,0,0,-s*.12);let c=new J(new ve(s*.96,30,14,0,6.3,0,1.57),Re.lens||(Re.lens=new We({color:16055295,emissive:16773320,emissiveIntensity:.28,transparent:!0,opacity:.5,roughness:.04,clearcoat:1,envMapIntensity:1.8})));c.rotation.x=-Math.PI/2,c.scale.y=.42,c.position.z=-s*.1,o.add(c);let l=new J(new xe(s*1.02,s*.1,10,44),r);l.position.z=-s*.1,o.add(l)}function $1(i,t){let e={};try{e=typeof t=="string"?JSON.parse(t):{}}catch{}let n=b=>(e.x||"").includes(b),s=new Pt,r=3.75,o=Xe(i,{side:jt}),a=K("chr",{color:15133164,roughness:.12,metalness:1}),c=K("rub",{color:1316118,roughness:.85}),l=b=>.5+.37*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*b-1),3.4)),.55)*(1-.1*b),h=b=>.63*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*b-1),4.5)),.42);s.add(Ts(48,60,(b,w)=>{let T=.5-.5*Math.cos(w*Math.PI),y=b*6.2832,m=l(T),v=.27+.2*Math.pow(Math.abs(2*T-1),5);return[Math.max(.001,h(T))*xo(Math.cos(y),.72),(m+v)/2+(m-v)/2*xo(Math.sin(y),.72),-r*T]},o)),C(s,B.black(),1.1,.16,2.9,0,.27,-r/2);let f=re(1024),u=f.getContext("2d"),d=re(512),x=d.getContext("2d");u.fillStyle=i,u.fillRect(0,0,1024,1024),x.fillStyle="rgb(0,95,30)",x.fillRect(0,0,512,512);let _=b=>{let w=(y,m)=>{y.beginPath();let v=b.length;for(let I=0;I<v;I++){let L=b[I],F=b[(I+1)%v],U=[(L[0]+F[0])/2,(L[1]+F[1])/2],D=b[(I+v-1)%v],V=[(L[0]*1.7+D[0]*.3)/2,(L[1]*1.7+D[1]*.3)/2],R=[(L[0]*1.7+F[0]*.3)/2,(L[1]*1.7+F[1]*.3)/2];I?y.lineTo(V[0]*m,V[1]*m):y.moveTo(V[0]*m,V[1]*m),y.quadraticCurveTo(L[0]*m,L[1]*m,R[0]*m,R[1]*m)}y.closePath()};u.lineJoin="round",w(u,1024),u.strokeStyle="#0f1011",u.lineWidth=26,u.stroke(),u.strokeStyle="#dfe3e6",u.lineWidth=9,u.stroke();let T=u.createLinearGradient(0,0,1024,0);T.addColorStop(0,"#1a2730"),T.addColorStop(1,"#2b3d49"),u.fillStyle=T,u.fill(),w(x,512),x.fillStyle="rgb(0,12,0)",x.fill()},g=b=>b.map(w=>[w[0],1-w[1]]),p=[[.3,.09],[.3,.2],[.36,.3],[.5,.315],[.5,.075]],A=[[.535,.075],[.535,.315],[.7,.3],[.8,.12],[.8,.075]];for(let b of[p,A])_(b),_(g(b));_([[.84,.15],[.765,.34],[.765,.66],[.84,.85],[.945,.88],[.955,.5],[.945,.12]]),_([[.11,.25],[.095,.5],[.11,.75],[.225,.71],[.25,.5],[.225,.29]]),u.strokeStyle="rgba(0,0,0,.35)",u.lineWidth=3;let S=74;for(let[b,w]of[[.44,.5],[.6,.5],[.52,.42],[.52,.58]]){u.beginPath();for(let T=0;T<=6;T++){let y=T*Math.PI/3;u.lineTo(b*1024+Math.cos(y)*S*.75,w*1024+Math.sin(y)*S*.55)}u.stroke()}let M=new me(f),E=new me(d);M.colorSpace=se,M.flipY=E.flipY=!1,M.anisotropy=4,s.add(Ts(56,64,(b,w)=>{let T=.5-.5*Math.cos(w*Math.PI)*1,y=b*Math.PI,m=.68*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(T,1.22))),.72),v=.58*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(T,1.05))),.3),I=Math.pow(Math.sin(y),.7);return[v*xo(Math.cos(y),.62)*(1-.2*I*I),.8+m*I,-(.34+2.36*T)]},new We({map:M,roughnessMap:E,metalnessMap:E,roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1,side:jt})));for(let b of[-1,1]){for(let[y,m,v]of[[-.78,.56,0],[-2.98,.58,1]]){let I=new ve(1,40,26),L=I.attributes.position;for(let V=0;V<L.count;V++){let R=L.getX(V),H=L.getY(V),W=L.getZ(V),G=v?-W:W;R=xo(R,.7)*.19;let ct=G<0?1.28:.92;H=H>0?Math.pow(H,.85)*.37:H*.2,L.setXYZ(V,R,H,W*m*ct)}I.computeVertexNormals();let F=new J(I,o);F.position.set(b*.625,.39,y),s.add(F);let U=wt(s,c,.325,.325,.02,b*.808,.31,y,36);U.rotation.z=Math.PI/2;let D=new J(new xe(.33,.014,8,40,Math.PI),o);D.rotation.y=Math.PI/2,D.position.set(b*.81,.31,y),s.add(D),ll(s,b,b*.765,.3,y,.3,F.r?F.r:1)}C(s,c,.17,.035,1.45,b*.69,.27,-1.88),C(s,a,.012,.03,1.45,b*.778,.275,-1.88),C(s,a,.01,.014,2.5,b*.632,.69,-1.85);for(let y of[-1.42,-2.42])C(s,c,.006,.42,.008,b*.629,.55,y);let w=C(s,a,.025,.022,.13,b*.645,.74,-1.56);if(!(n(b>0?"lampR":"lampL")&&Cs(b,1)))K1(s,b*.625,.62,-3.47,.115);else{let y=wt(s,B.black(),.12,.12,.08,b*.625,.62,-3.46,28);y.rotation.x=Math.PI/2}{let y=ft(s,B.amber(),.04,b*.625,.79,-3.2,.7);y.scale.z=1.6}if(!(n(b>0?"lampR":"lampL")&&Cs(b,0))){let y=new Pt;y.position.set(b*.64,.58,-.2),s.add(y);let m=(v,I,L,F,U)=>{let D=new J(new ae(1,1,.06,32),v);D.rotation.x=Math.PI/2,D.scale.set(I,1,L),D.position.set(0,U||0,F),y.add(D)};m(a,.078,.125,0),m(B.tail(),.062,.062,.012,-.045),m(B.amber(),.055,.045,.013,.06)}if(b<0&&n("mirror"))continue;let T=new J(new ve(.075,18,12),a);T.scale.z=.45,T.position.set(b*.76,1,-2.36),s.add(T),Et(s,a,[b*.57,.88,-2.3],[b*.75,.98,-2.35],.01)}if(!n("bumper"))for(let[b,w]of[[.06,1],[-r-.06,-1]]){let T=(y,m,v)=>{Et(s,a,y,m,v),ft(s,a,v,...y),ft(s,a,v,...m)};for(let y of[.35,.4]){T([-.62,y,b],[.62,y,b],.032);for(let m of[-1,1])T([m*.62,y,b],[m*.8,y,b-w*.16],.032)}for(let y of[-.34,.34])T([y,.3,b+w*.02],[y,.47,b+w*.02],.03)}for(let b=0;b<7;b++)C(s,c,.42,.01,.03,0,.845-b*.004,-.3-b*.03).rotation.x=-.3;if(C(s,c,.5,.13,.03,0,.55,0),C(s,B.plate(),.46,.105,.035,0,.55,.004),e.p){let b=re(512,112),w=b.getContext("2d");w.fillStyle="#f6f5ee",w.fillRect(0,0,512,112),w.fillStyle="#0b3f9c",w.fillRect(0,0,52,112),w.fillStyle="#111",w.font="700 88px AK,Arial,sans-serif",w.textAlign="center",w.textBaseline="middle",w.fillText(e.p,284,60,430);let T=new me(b);T.colorSpace=se;let y=new Jt({map:T,roughness:.5}),m=new J(new ke(.46,.105),y);m.position.set(0,.55,.0225),s.add(m);let v=m.clone();v.position.set(0,.47,-r-.03),v.rotation.y=Math.PI,s.add(v)}if(e.f!==0&&e.p&&(Et(s,a,[.62,.76,-3.05],[.62,1.26,-3.05],.008),ft(s,a,.018,.62,1.27,-3.05),s.userData.fl=[.62,1.25,-3.05]),e.h){let b=[0,-.05,-.09,.07][e.h]||0;for(let w of s.children)w.type==="Group"&&Math.abs(w.position.y-.3)<.01||(w.position.y+=b)}{let b=e0(.12);b.position.set(0,.73,-.085),b.rotation.x=-.62,s.add(b);let w=e0(.15);w.position.set(0,.68,-r+.045),w.rotation.set(.32,Math.PI,0,"YXZ"),s.add(w)}C(s,a,.018,.012,.8,0,.845,-3.1).rotation.x=.06;for(let b of[-.28,.12])Et(s,c,[b,.93,-2.66],[b+.3,1.02,-2.6],.008);return s.userData.pl=[0,.55,.04],s.userData.tl=[.64,.535,-.15],s.userData.ex=[.3,.25,.05],s.userData.W=1.62,s}var Dn={ax:[-1.24,1.24]};function Q1(){let i=window.AKCAR;if(!i)return;let t=atob(i.b),e=new Uint8Array(t.length);for(let d=0;d<t.length;d++)e[d]=t.charCodeAt(d);let n=new DataView(e.buffer),s=n.getUint32(0,!0),r=n.getUint32(4,!0),o=new Float32Array(s*3),a=new Float32Array(s*2),c=new Float32Array(s*3),l=new Uint16Array(r),h=8;for(let d=0;d<s*3;d++,h+=2)o[d]=n.getInt16(h,!0)/32767*2.4;for(let d=0;d<s*2;d++,h+=2)a[d]=n.getUint16(h,!0)/65535;for(let d=0;d<s;d++,h+=4)for(let x=0;x<3;x++)c[d*3+x]=(x===1?-1:1)*(n.getInt8(h+x)/127);for(let d=0;d<r;d++,h+=2)l[d]=n.getUint16(h,!0);for(let d=0;d<s;d++)o[d*3]*=-1,o[d*3+2]*=-1;for(let d=0;d<r;d+=3){let x=l[d]*3,_=l[d+1]*3,g=l[d+2]*3,p=[0,1,2].map(S=>o[_+S]-o[x+S]),A=[0,1,2].map(S=>o[g+S]-o[x+S]);if((p[1]*A[2]-p[2]*A[1])*(c[x]+c[_]+c[g])+(p[2]*A[0]-p[0]*A[2])*(c[x+1]+c[_+1]+c[g+1])+(p[0]*A[1]-p[1]*A[0])*(c[x+2]+c[_+2]+c[g+2])<0){let S=l[d+1];l[d+1]=l[d+2],l[d+2]=S}}let f=new ye;f.setAttribute("position",new Zt(o,3)),f.setAttribute("normal",new Zt(c,3)),f.setAttribute("uv",new Zt(a,2)),f.setIndex(new Zt(l,1)),Dn.geo=f;let u=new Image;u.onload=()=>{Dn.img=u},u.src=i.t}function j1(i,t,e,n,s){let r=s||Math.min(Dn.img.width,2048),o=re(r),a=o.getContext("2d",{willReadFrequently:!0});a.drawImage(Dn.img,0,0,r,r);let c=a.getImageData(0,0,r,r),l=c.data,h=re(r),f=h.getContext("2d"),u=f.createImageData(r,r),d=u.data,x=parseInt(i.slice(1),16),_=x>>16,g=x>>8&255,p=x&255,A=[[74,92,102],[34,42,48],[9,10,12]][e|0];for(let E=0;E<r;E++)for(let b=0;b<r;b++){let w=(E*r+b)*4,T=l[w],y=l[w+1],m=l[w+2],v=Math.max(T,y,m),I=Math.min(T,y,m),L=.4,F=E/r,U=b/r%.5;if(v<90&&(F>.783&&F<.868&&U>.087&&U<.146||F>.781&&F<.947&&U<.08||F>.868&&F<.947&&U>.25&&U<.37)){l[w]=_,l[w+1]=g,l[w+2]=p,d[w+1]=105,d[w+3]=255;continue}if(v<62)if(E>r*.6&&E<r*.782){let D=.8+.4*((E/r-.6)/.18);l[w]=A[0]*D,l[w+1]=A[1]*D,l[w+2]=A[2]*D,L=.06}else L=.8;else if(I>158)L=.2;else if(T>y+14&&T>m+24)t?(l[w]=_,l[w+1]=g,l[w+2]=p):L=.95;else{let D=(T*.3+y*.59+m*.11)/141;t&&(D=1+(D-1)*.25),l[w]=Math.min(255,_*D),l[w+1]=Math.min(255,g*D),l[w+2]=Math.min(255,p*D),t||(L=.5)}d[w]=0,d[w+1]=L*255,d[w+2]=0,d[w+3]=255}if(n)for(let E=Math.round(r*.338);E<r*.503;E++)for(let b=Math.round(r*.352);b<r*.636;b++){let w=(E*r+b)*4,T=16+14*Math.sin(E*.07);l[w]=T+8,l[w+1]=T+3,l[w+2]=T,d[w+1]=235}a.putImageData(c,0,0),f.putImageData(u,0,0),a.fillStyle=i,a.fillRect(0,r*.94,r*.215,r*.06);let S=new me(o),M=new me(h);return S.colorSpace=se,S.flipY=M.flipY=!1,S.anisotropy=4,[S,M]}var tg=()=>K("gold",{color:13210927,roughness:.3,metalness:.9}),wo=()=>K("gun",{color:2829875,roughness:.32,metalness:.9}),nr=()=>K("chr",{color:15133164,roughness:.12,metalness:1});function ll(i,t,e,n,s,r,o){let a=new Pt,c=.2,l=new J(new xe(r-.075,.078,12,40),B.tyre());l.scale.z=1.25,a.add(l);let h=new J(new ae(r,r,c*.72,40,1,!0),B.tyre());h.rotation.x=Math.PI/2,a.add(h);let f=r-.115,u=[B.steel(),nr(),K("alu",{color:12896718,roughness:.25,metalness:.9}),tg(),wo(),B.white()][o]||B.steel(),d=.07,x=new J(new Ln(f,32),B.black());x.position.z=.02,a.add(x);let _=new J(new xe(f,.014,8,40),o===3?nr():u);_.position.z=d+.012,a.add(_);let g=new J(new ae(f,f*.96,.09,40,1,!0),new Jt({color:o===4?2435116:10133670,metalness:.9,roughness:.35,side:jt}));g.rotation.x=Math.PI/2,g.position.z=.045,a.add(g);let p=(A,S,M,E)=>{let b=new J(new ae(A,S,M,28),E);b.rotation.x=Math.PI/2,b.position.z=d+M/2-.02,a.add(b)};if(o<2){let A=new J(new Ln(f,40),o?nr():K("jt",{color:9278104,roughness:.45,metalness:.7}));A.position.z=d-.01,a.add(A);for(let M=0;M<(o?24:10);M++){let E=M/(o?24:10)*6.283,b=C(a,B.black(),o?.008:.034,o?.05:.026,.006,Math.cos(E)*f*.82,Math.sin(E)*f*.82,d-.004);b.rotation.z=E-Math.PI/2}let S=new J(new ve(f*.52,28,14,0,6.3,0,1.57),nr());S.rotation.x=Math.PI/2,S.scale.y=.4,S.position.z=d,a.add(S)}else{let A=o===2||o===5?5:o===4?10:14;for(let S=0;S<A;S++){let M=S/A*6.283;if(o===3)for(let E of[-1,1]){let b=C(a,u,.012,f*.98,.022,Math.cos(M)*f*.52,Math.sin(M)*f*.52,d);b.rotation.z=M-Math.PI/2+E*.32}else{let E=C(a,u,o===4?.022:.052,f*.98,.03,Math.cos(M)*f*.5,Math.sin(M)*f*.5,d);E.rotation.z=M-Math.PI/2}}p(f*.24,f*.28,.045,u),p(f*.12,f*.12,.055,B.dark())}a.rotation.y=t*Math.PI/2,a.position.set(e,n,s),i.add(a),a.traverse(A=>A.userData.wh=1)}function eg(i,t){let e={};try{e=typeof t=="string"?JSON.parse(t):{}}catch{}let n=new Pt,s=new Pt;s.rotation.y=Math.PI,s.position.z=-2.19,n.add(s);let r=Dn.l=Dn.l||[];for(;r.length>(e.q?5:3);)r.shift().forEach(m=>m.dispose());let o=[0,-.05,-.1,.07][e.h|0]||0,[a,c]=j1(i,e.w,e.t,(e.x||"").includes("door"),e.q),l=(r.push([a,c]),0||new We({map:a,roughnessMap:c,roughness:1,metalness:.08,clearcoat:e.w?1:.35,clearcoatRoughness:e.w?.05:.3,envMapIntensity:1.1})),h=m=>(e.x||"").includes(m),f=Dn.geo.clone();if(h("mirror")){let m=f.index.array,v=f.attributes.position,I=[];for(let L=0;L<m.length;L+=3)[0,1,2].every(F=>v.getX(m[L+F])>.7&&v.getY(m[L+F])>.88&&v.getZ(m[L+F])>.1)||I.push(m[L],m[L+1],m[L+2]);f.setIndex(I)}let u=new Pt;u.position.y=o,s.add(u);let d=new J(f,l);u.add(d),d.updateMatrixWorld(!0);let x=new co,_=(m,v)=>(x.set(new k(m[0],m[1]+o,m[2]),new k(...v)),d.raycast(x,_.h=[]),_.h.sort((I,L)=>I.distance-L.distance),_.h[0]&&_.h[0].point);u.updateMatrix(),d.matrixWorld.makeTranslation(0,o,0);let g=nr(),p=Xe(i),A=.6,S=.645,M=_([A,S,4],[0,0,-1]),E=M?M.z:2.08;for(let m of[-1,1]){if(h(m>0?"lampL":"lampR")&&Cs(-m,1)){let V=wt(u,B.black(),.13,.11,.05,m*A,S,E+.004,30);V.rotation.x=Math.PI/2,Et(u,B.red(),[m*A,S,E+.02],[m*A-.04,S-.12,E+.06],.006);continue}let v=new Pt;v.position.set(m*A,S,E),u.add(v);let I=(V,R,H,W,G)=>{let ct=new J(new ae(V,R,H,40),G);return ct.rotation.x=Math.PI/2,ct.position.z=W,v.add(ct),ct};I(.135,.15,.13,-.03,g),I(.118,.118,.02,.028,K("refl",{color:15922422,metalness:1,roughness:.18}));let L=new J(new ve(.034,16,12),K("bulb",{color:16777215,emissive:16771504,emissiveIntensity:2.4}));L.position.z=.04,v.add(L);let F=new J(new ve(.118,32,16,0,6.3,0,1.57),Re.lens||(Re.lens=new We({color:16055295,emissive:16773320,emissiveIntensity:.28,transparent:!0,opacity:.5,roughness:.04,clearcoat:1,envMapIntensity:1.8})));F.rotation.x=Math.PI/2,F.scale.y=.42,F.position.z=.034,v.add(F);for(let V=-4;V<=4;V++)C(v,B.white(),.003,2*Math.sqrt(.0125-V*V*6e-4),.004,V*.024,0,.036);let U=new J(new xe(.127,.014,10,48),g);U.position.z=.036,v.add(U);let D=_([m*.62,.44,4],[0,0,-1]);D&&(C(u,g,.2,.062,.03,m*.6,.462,D.z+.004),C(u,B.amber(),.18,.045,.04,m*.6,.462,D.z+.008))}{let m=_([0,S,4],[0,0,-1]),v=Math.max(E,m?m.z:0)+.02;C(u,B.black(),.92,.2,.05,0,S,v-.02);for(let F=0;F<6;F++)C(u,g,.9,.009,.02,0,S-.085+F*.034,v+.008);for(let F of[-.104,.104])C(u,g,.94,.016,.04,0,S+F,v);for(let F of[-.465,.465])C(u,g,.014,.22,.04,F,S,v);let I=new J(new ae(.045,.045,.02,24),B.red());I.rotation.x=Math.PI/2,I.position.set(0,S,v+.02),u.add(I);let L=new J(new xe(.047,.007,8,28),g);L.position.set(0,S,v+.03),u.add(L)}let b=.735,w=_([.52,b,-4],[0,0,1]),T=w?w.z:-2.12;for(let m of[-1,1]){let v=new Pt,I=_([m*.48,b,-4],[0,0,1]),L=_([m*.7,b,-4],[0,0,1]);if(v.position.set(m*.6,b,I&&L?(I.z+L.z)/2-.008:T),v.rotation.y=I&&L?-Math.atan2((L.z-I.z)*m,.22):0,u.add(v),h(m>0?"lampL":"lampR")&&Cs(-m,0)){C(v,B.black(),.3,.24,.03,0,0,.004),Et(v,B.red(),[.02,0,-.01],[.06,-.15,-.05],.006),Et(v,B.yellow(),[-.03,.02,-.01],[-.05,-.12,-.04],.006);continue}let F=K("tlb",{color:1052947,roughness:.35}),U=.32,D=.262,V=(R,H,W,G,ct)=>{let yt=new ge,X=.022;yt.moveTo(-R/2+X,-H/2),yt.lineTo(R/2-X,-H/2),yt.quadraticCurveTo(R/2,-H/2,R/2,-H/2+X),yt.lineTo(R/2,H/2-X),yt.quadraticCurveTo(R/2,H/2,R/2-X,H/2),yt.lineTo(-R/2+X,H/2),yt.quadraticCurveTo(-R/2,H/2,-R/2,H/2-X),yt.lineTo(-R/2,-H/2+X),yt.quadraticCurveTo(-R/2,-H/2,-R/2+X,-H/2);let et=new J(new Ge(yt,{depth:W,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:3}),G);et.position.z=ct-W,v.add(et)};V(U,D,.06,g,.012),V(U-.022,D-.022,.07,F,.012),C(v,g,U-.03,.012,.02,0,.002,-.066);for(let[R,H]of[[1,K("am2",{color:14707208,emissive:16738816,emissiveIntensity:.32,roughness:.14})],[-1,K("rd3",{color:11603218,emissive:14685200,emissiveIntensity:.4,roughness:.14})]]){let W=R*.0605,G=U-.04,ct=.1;C(v,H,G,ct,.03,0,W,-.064);for(let X=1;X<7;X++)C(v,H,G,.004,.007,0,W-ct/2+X*ct/7,-.081);let yt=ft(v,new Jt({color:R>0?16756832:16734794,emissive:R>0?16751152:16724e3,emissiveIntensity:.5,roughness:.3}),.032,m*-.02,W,-.066);yt.scale.z=.5;for(let X of[-1,1]){let et=wt(v,g,.006,.006,.01,X*G/2-X*.014,W,-.082,10);et.rotation.x=Math.PI/2}}}{let m=_([0,.82,-4],[0,0,1]);m&&C(u,g,.62,.018,.02,0,.83,m.z-.004)}{let m=_([0,.62,-4],[0,0,1]),v=(m?m.z:T)-.012;C(u,g,.54,.132,.014,0,.62,v);let I=re(512,112),L=I.getContext("2d");L.fillStyle="#f6f5ee",L.fillRect(0,0,512,112),L.fillStyle="#0b3f9c",L.fillRect(0,0,52,112),L.fillStyle="#fff",L.font="700 26px sans-serif",L.textAlign="center",L.fillText("TR",26,98),L.fillStyle="#111",L.font="700 88px AK,Arial,sans-serif",L.textBaseline="middle",L.fillText(e.p||"34 QS 124",284,60,430);let F=new me(I);F.colorSpace=se,F.anisotropy=8;let U=new Jt({map:F,roughness:.5});{let D=new J(new ke(.52,.114),U);D.position.set(0,.62,v-.018),D.rotation.y=Math.PI,u.add(D);let V=_([0,.5,4],[0,0,-1]),R=new J(new ke(.5,.11),U);R.position.set(0,.475,Math.max(2.24,(V?V.z:2.1)+.03)),u.add(R)}Dn.pz=-v-0,n.userData.pl=[0,.62+o,-2.19-v+.02],n.userData.tl=[.6,b-.06+o,-2.19-T+.03],n.userData.ta=[.6,b+.06+o,-2.19-T+.03]}if(!e.b&&!h("bumper"))for(let[m,v]of[[2.19,1],[-2.2,-1]]){let I=(L,F,U)=>{Et(u,g,L,F,U);for(let D of[L,F])ft(u,g,U,...D)};for(let L of[.35,.405]){I([-.74,L,m],[.74,L,m],.034);for(let F of[-1,1])I([F*.74,L,m],[F*.845,L,m-v*.09],.034),I([F*.845,L,m-v*.09],[F*.86,L,m-v*.36],.032)}C(u,B.black(),1.46,.016,.02,0,.378,m+v*.028);for(let L of[-.36,.36])I([L,.31,m+v*.02],[L,.47,m+v*.02],.032)}if(e.b===1&&!h("bumper"))for(let[m,v]of[[2.17,1],[-2.18,-1]])C(u,p,1.66,.2,.13,0,.37,m),C(u,B.black(),1.1,.075,.14,0,.36,m+v*.004),C(u,p,1.72,.03,.24,0,.255,m+v*.04);if(e.b===2&&!h("bumper"))for(let[m,v]of[[2.17,1],[-2.18,-1]]){for(let I of[.34,.5])Et(u,wo(),[-.62,I,m+v*.05],[.62,I,m+v*.05],.03);for(let I of[-.55,-.2,.2,.55])Et(u,wo(),[I,.3,m+v*.05],[I,v>0?.62:.52,m+v*.05],.022)}{let m=e.e>=2?[-.5,-.4,.4,.5]:e.e===1?[.4,.5]:[.45],v=e.e?.045:.028;for(let I of m){let L=new J(new ae(v,v,.22,20,1,!0),new Jt({color:13817562,metalness:1,roughness:.2,side:jt}));L.rotation.x=Math.PI/2,L.position.set(-I,.235,-2.2),u.add(L);let F=new J(new Ln(v*.9,18),B.black());F.rotation.y=Math.PI,F.position.set(-I,.235,-2.28),u.add(F)}n.userData.ex=[m[m.length-1],.235+o,.12]}if(e.s===1){let m=C(u,p,1.34,.035,.2,0,.985,-2.03);m.rotation.x=.28}if(e.s===2){let m=C(u,p,1.5,.035,.3,0,1.2,-2);m.rotation.x=.12;for(let v of[-.52,.52])C(u,wo(),.03,.26,.16,v,1.07,-1.97);for(let v of[-.76,.76])C(u,p,.025,.14,.32,v,1.2,-2)}if(e.o){C(u,B.black(),1.2,.03,.95,0,.9+.02,.98+.47),C(u,B.dark(),.5,.12,.6,.05,.9+.06,.98+.45),C(u,B.red(),.32,.06,.4,.05,.9+.14,.98+.42);let I=wt(u,B.trim(),.13,.13,.07,-.05,.9+.2,.98+.45,24);C(u,B.blue(),.2,.13,.16,-.42,.9+.07,.98+.25),Et(u,B.black(),[.25,.9+.1,.98+.2],[.45,.9+.08,.98+.8],.022);let L=new Pt;L.position.set(0,.9+.03,.98),L.rotation.x=-.95,u.add(L),C(L,p,1.24,.03,1,0,0,.5),C(L,B.black(),1.12,.01,.88,0,-.022,.5),Et(u,B.steel(),[.5,.9,.98+.75],[.5,.9+.62,.98+.5],.01)}let y=1.41;if(e.k){let m=B.steel();for(let v of[-.5,.5]){C(u,m,.03,.03,1.15,v,y+.09,.15);for(let I of[-.35,.65])C(u,m,.03,.12,.03,v,y+.03,I)}for(let v=0;v<6;v++)C(u,m,1,.02,.03,0,y+.09,-.4+v*.22)}if(e.k===2){let m=B.steel();C(u,K("suit1",{color:8011554,roughness:.6,normalMap:gt(ht.plas,2,1)}),.62,.24,.42,.14,y+.22,-.1);for(let I of[-.04,.32])C(u,m,.026,.25,.44,I,y+.22,-.1);C(u,K("suit2",{color:3104099,roughness:.6}),.46,.18,.36,.1,y+.43,-.1);let v=new J(new ae(.11,.11,.8,18),K("mat",{color:13209391,roughness:.9}));v.rotation.z=Math.PI/2,v.position.set(0,y+.21,.36),u.add(v)}if(e.f!==0){let v=.86,I=.66,L=new k;x.set(new k(I,3,1.72),new k(0,-1,0)),_.h=[],d.raycast(x,_.h),_.h.sort((F,U)=>F.distance-U.distance),_.h[0]&&(v=_.h[0].point.y-o);for(let F of[-1])Et(u,g,[F*I,v-.02,1.72],[F*I,v+.5,1.72],.008),ft(u,g,.018,F*I,v+.51,1.72),wt(u,g,.02,.028,.03,F*I,v+.01,1.72);n.userData.fl=[I,v+o+.49,-2.19-1.72]}for(let m of[-1,1])for(let v of Dn.ax)ll(s,m,m*.735,.3,v,.3,e.r|0);{let m=new J(new Ne(1.45,.12,3.6),B.black());m.position.set(0,.28,0),u.add(m)}return n.userData.W=1.72,n}function So(i,t,e){let n=f0("sed",window.AKSED);if(!n)return bs(J1,i,t);let s=new Pt,r=1.72,o=Xe(i,{vertexColors:!0,side:jt});for(let f of n)s.add(new J(f.g,f.mat==="boya"?o:il(f.mat)));let a=7;for(let f of i)a=(a*31+f.charCodeAt(0))%99991;let c=["34","06","35","16","07","32","09"][a%7]+" "+"ABDEFGHKLMN"[a%11]+"AKRTZ"[a%5]+" "+(100+a%890),l=new J(new ke(.5,.11),new Jt({map:d0(c),roughness:.5}));l.position.set(0,.62,.034),s.add(l);let h=l.clone();if(h.rotation.y=Math.PI,h.position.set(0,.4,-4.452),s.add(h),t===1)for(let f of[-.2,.2])C(s,B.white(),.16,.004,.62,f,.862,-.4);return e&&e(s,r),s.userData.tl=[.555,.665,.05],s.userData.ta=[.685,.665,.05],s.userData.pl=[0,.62,.04],s.userData.ex=[.46,.235,.12],s.userData.W=r,s}function ng(i,t){let e=window.AKCAN,n=f0("can",e);if(!n)return So(i);let s={};try{s=typeof t=="string"?JSON.parse(t):{}}catch{}let r=x=>(s.x||"").includes(x),o=new Pt,a=new Pt,c=1.76,l=Xe(i,{vertexColors:!0,side:jt,clearcoatRoughness:.04});o.add(a),a.position.y=[0,-.05,-.08,.07][s.h|0]||0;let h=[.725,.725,.715,.715],f=[[1,-.83],[-1,-.83],[1,-3.24],[-1,-3.24]],u=f.map(([x,_],g)=>[x*h[g],.315,_,x>0?0:Math.PI]),d=(x,_)=>Re["ci"+x]||(Re["ci"+x]=new Jt(Object.assign({map:Eo(e.im[x]),roughness:.3,side:jt,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:!1},_)));for(let x of n){let _=x.name;if(x.wh){s.r|0||(Es(o,x.g,il(x.mat),u).userData.wh=1);continue}if(r("bumper")&&_.startsWith("tampon")||r("mirror")&&/^ayna.*L$/.test(_)||r("lampL")&&/^(stop|far_cam)L$/.test(_)&&Cs(-1,_[0]==="f")||r("lampR")&&/^(stop|far_cam)R$/.test(_)&&Cs(1,_[0]==="f")||r("door")&&_==="kapi_sol")continue;let g=x.mat==="boya"?l:x.mat==="numara"||x.mat==="serit"?d(x.mat):x.mat==="plaka"?new Jt({map:s.p?d0(s.p):Eo(e.im.plaka),roughness:.4,side:jt}):il(x.mat);a.add(new J(x.g,g))}if(s.r|0)for(let[x,_]of f)ll(o,x,x*.725,.315,_,.315,s.r|0);if(s.f!==0&&s.p){let x=K("chr",{color:15133164,roughness:.12,metalness:1});Et(a,x,[.66,.76,-3.2],[.66,1.26,-3.2],.008),ft(a,x,.018,.66,1.27,-3.2),o.userData.fl=[.66,1.25+a.position.y,-3.2]}return o.userData.tl=[.44,.69,-.03],o.userData.pl=[0,.475,.03],o.userData.ex=[.48,.275,.02],o.userData.W=c,o}var ig={sedan:(i,t)=>So(i,t),canavar:(i,t)=>ng(i,t),emektar:(i,t)=>eg(i,t),tosba:(i,t)=>$1(i,t),taxi:(i,t)=>So(i,t,e=>{let n=re(256,80),s=n.getContext("2d");s.fillStyle="#ffc20e",s.fillRect(0,0,256,80),s.fillStyle="#111",s.font="700 64px AK,Arial,sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("TAKS\u0130",128,44);let r=new me(n);r.colorSpace=se;let o=new Jt({map:r,emissive:16777215,emissiveMap:r,emissiveIntensity:.55});C(e,B.black(),.6,.03,.2,0,1.44,-1.85);let a=C(e,o,.54,.17,.14,0,1.54,-1.85),c=[],l=[],h=[];for(let f=0;f<40;f++)for(let u of[-1,1])for(let d of[0,1])((f+d)%2?l:h).push([u*.845,.565+d*.05,-1.32-f*.0425]);Es(e,new Ne(.012,.05,.0425),B.black(),l),Es(e,new Ne(.012,.05,.0425),B.yellow(),h)}),police:(i,t)=>So(i,t,e=>{Kc(1.46,-1.9)(e,1.7);for(let n of[-1,1])C(e,B.blue(),.012,.13,1.66,n*.845,.61,-2.16);C(e,B.blue(),.6,.004,.62,0,.862,-.4)}),hatch:(i,t)=>bs({L:3.9,W:1.72,H:1.47,yb:.94,yd:.96,yh:.88,rb:.16,rt:.55,ft:2,cb:2.8,xr:.68,xo:.76,ty:.86,tl:{w:.24,h:.24}},i,t),sport:(i,t)=>bs({L:4.4,W:1.9,H:1.2,y0:.2,yb:.8,yd:.86,yh:.68,rb:.5,rt:1.55,ft:2.2,cb:3.05,r:.35,inT:.34,ty:.72,tl:{w:.6,h:.07},ex:[-.42,-.3,.3,.42],extra:(e,n,s)=>{C(e,s,n-.16,.04,.26,0,1.03,-.14);for(let r of[-.6,.6])C(e,B.black(),.05,.16,.12,r,.94,-.16);C(e,B.black(),n-.4,.12,.12,0,.27,.03)}},i,t),cabrio:(i,t)=>bs({L:4.3,W:1.86,H:1.25,y0:.21,yb:.84,yd:.88,yh:.74,rb:1.2,rt:1,ft:1,cb:3,roof:0,ty:.74,tl:{w:.5,h:.09},ex:[-.45,.45],extra:(e,n)=>{C(e,B.black(),n-.3,.06,1.75,0,.86,-2.05);for(let r of[-.4,.4]){let o=K("seat",{color:9067062,roughness:.6});C(e,o,.52,.42,.16,r,1.03,-1.6),C(e,o,.28,.16,.12,r,1.3,-1.58)}let s=new J(new Ne(n-.3,.42,.03),new We({color:10469588,transparent:!0,opacity:.45,roughness:.05}));s.position.set(0,1.03,-2.95),s.rotation.x=-.55,e.add(s)}},i,t),suv:(i,t)=>bs({L:4.7,W:1.92,H:1.82,y0:.36,yb:1.12,yd:1.14,yh:1.06,rb:.12,rt:.35,ft:2.45,cb:3.25,r:.4,xr:.9,xo:.92,inT:.2,ty:1,tl:{w:.2,h:.4},extra:(e,n)=>{for(let r of[-.62,.62])C(e,B.steel(),.05,.05,1.9,r,1.95,-1.4);let s=new J(new ae(.34,.34,.2,24),[B.tyre(),B.dark(),B.dark()]);s.rotation.x=Math.PI/2,s.position.set(0,.98,.12),e.add(s)}},i,t),pickup:(i,t)=>bs({L:5.2,W:1.9,H:1.78,y0:.36,yb:1.08,yd:1.1,yh:1.02,rb:1.95,rt:2.05,ft:3,cb:3.75,r:.4,xr:1.05,xo:.95,inT:.2,ty:.92,tl:{w:.18,h:.32},extra:(e,n)=>{C(e,B.black(),n-.3,.05,1.6,0,1.11,-1.02);let s=K("cargo",{color:10119996,roughness:.8,normalMap:gt(ht.bark,1,1)});C(e,s,.8,.45,.7,-.3,1.32,-1.4),C(e,s,.55,.3,.55,.5,1.25,-1)}},i,t),van:(i,t)=>er({L:5,W:2,H:2.3,r:.36,xr:.95,xo:.95,y0:.32,rake:.75,nose:.65,wb:1.2,w0:1.35,w1:1.92,ty:1.15,th:.5},i,t),minibus:(i,t)=>er({L:5.8,W:2.05,H:2.5,r:.38,xr:1.2,xo:1,y0:.34,rake:.7,nose:.4,wb:1.25,w0:1.4,w1:2.1,side:4,ty:1.1,th:.5,extra:(e,n)=>{go(B.blue(),1,.1,5.8)(e,n),C(e,B.yellow(),.9,.18,.1,0,2.56,-5)}},i,t),ambulance:(i,t)=>er({L:5.8,W:2.1,H:2.6,r:.38,xr:1.1,xo:1,y0:.34,rake:.7,nose:.55,wb:1.25,w0:1.45,w1:2.05,ty:1.2,th:.5,extra:(e,n)=>{go(B.red(),1.12,.22,5.8)(e,n),C(e,B.red(),n-.5,.16,.02,0,1.12,.012),C(e,B.red(),.36,.12,.02,.55,.86,.013),C(e,B.red(),.12,.36,.02,.55,.86,.013),Kc(2.62,-.35)(e,n)}},i,t),bus:(i,t)=>er({L:10,W:2.5,H:3.1,r:.5,xr:2.6,xo:2.4,y0:.36,rake:.2,nose:.05,wb:1.2,w0:1.35,w1:2.5,side:7,ww:.3,dual:1,ty:1,tw:.22,th:.5,rwh:.7,rwy:2.1,extra:(e,n)=>{C(e,B.grille(),1.5,.6,.03,0,1.1,.01),C(e,B.black(),1.4,.22,.03,0,2.78,.006),C(e,B.yellow(),.7,.12,.035,0,2.78,.008)}},i,t),coach:(i,t)=>er({L:10.5,W:2.5,H:3.55,r:.5,xr:2.8,xo:2.5,y0:.36,rake:.5,nose:.05,wb:1.4,w0:1.75,w1:2.95,side:6,ww:.3,dual:1,ty:1.05,tw:.24,th:.62,rwh:.8,rwy:2.5,extra:(e,n)=>{go(B.white(),1.2,.2,10)(e,n),C(e,B.grille(),1.6,.55,.03,0,1,.01)}},i,t),truck:(i,t)=>{let e=mo(i,9),n=2.5,s=Xe(i,{roughness:.55,clearcoat:.3,normalMap:gt(ht.corr,5,1),normalScale:new ot(1.2,1.2)}),r=Xe(i,{roughness:.5,clearcoat:.4});C(e,s,n,2.85,6.6,0,2.38,-3.32),C(e,r,n-.06,2.75,.05,0,2.38,0);for(let o of[-.72,-.32,.32,.72])Et(e,B.steel(),[o,1.05,.05],[o,3.7,.05],.022),C(e,B.dark(),.2,.06,.05,o+(o<0?.08:-.08),1.75,.05);C(e,B.black(),.02,2.7,.02,0,2.38,.03);for(let o of[-1.2,1.2])C(e,B.steel(),.07,2.85,.07,o,2.38,0);C(e,B.steel(),n,.08,.07,0,3.78,0);for(let o of[-1,0,1])C(e,B.amber(),.14,.05,.05,o,3.84,0);if(t===1)for(let o of[-.5,.5])C(e,B.white(),.3,2.7,.02,o,2.38,.028);return t===2&&C(e,B.trim(),n-.06,1.1,.02,0,1.6,.028),e},tanker:i=>{let t=mo(i,9),e=new J(new ae(1.2,1.2,6.4,40),K("tank",{color:13948890,metalness:.85,roughness:.25,normalMap:gt(ht.flake,3,1)}));e.rotation.x=Math.PI/2,e.position.set(0,2.2,-3.25),t.add(e);let n=new J(new ve(1.2,32,16),e.material);n.scale.z=.25,n.position.set(0,2.2,-.05),t.add(n);let s=new J(new xe(1.2,.05,8,40),Xe(i));s.position.set(0,2.2,-.05),t.add(s),C(t,Xe("#e8590c"),.6,.4,.03,0,1.7,.26);for(let r of[-.22,.22])Et(t,B.steel(),[r+.7,1,.3],[r+.5,3.3,.1],.025);return t},garbage:i=>{let t=mo(i,7.5),e=Xe(i,{roughness:.55,clearcoat:.3});C(t,e,2.45,2.3,4.6,0,2.2,-2.8);let n=new ge;n.moveTo(-.15,.8),n.lineTo(.75,.8),n.lineTo(.75,3.35),n.lineTo(.35,3.35),n.quadraticCurveTo(-.15,2.8,-.15,1.9),n.lineTo(-.15,.8),t.add(new J(xn(n,2.45,.05,2),e)),C(t,B.black(),1.9,.9,.1,0,1.35,.14);for(let s of[-1.05,1.05])C(t,B.yellow(),.1,1.5,.06,s,1.6,.17);return t},fire:i=>{let t=mo(i,8),e=Xe(i);C(t,e,2.48,2,5.3,0,2,-2.75),C(t,B.steel(),2.1,1.3,.04,0,1.9,0);for(let n=0;n<6;n++)C(t,B.dark(),2.05,.02,.05,0,1.4+n*.2,.01);for(let n of[-.35,.35])C(t,B.steel(),.07,.09,5,n,3.15,-2.6);for(let n=0;n<10;n++)C(t,B.steel(),.7,.05,.05,0,3.15,-.3-n*.5);go(B.white(),1.4,.16,5.6)(t,2.48),Kc(3.05,-7)(t,2.5),t.userData.lb=[.95,2.85,.02];for(let n of[-1,1])C(t,n<0?B.lbR():B.lbB(),.26,.16,.1,n*.95,2.85,0);return t}};function Ve(i,t,e,n,s,r,o,a){let c=new ro(e,3),l=c.attributes.position,h=new k,f=De(o),u=[f()*6,f()*6,f()*6];for(let x=0;x<l.count;x++){h.fromBufferAttribute(l,x);let _=1+.13*Math.sin(h.x*7/e+u[0])*Math.sin(h.y*6/e+u[1])+.1*Math.sin(h.z*9/e+u[2]);h.multiplyScalar(_),l.setXYZ(x,h.x,h.y*(a||1),h.z)}c.computeVertexNormals();let d=new J(c,t);d.position.set(n,s,r),i.add(d)}var fi=i=>new Jt({color:i,roughness:.95,map:gt(ht.leafC,3,3,!0),normalMap:gt(ht.leaf,3,3),normalScale:new ot(1.6,1.6),envMapIntensity:.5}),cn=()=>K("bark",{color:7031862,roughness:.95,normalMap:gt(ht.bark,1,2),normalScale:new ot(1.5,1.5)}),$c={},_o=new k;function sg(i){if($c[i])return $c[i];let t=256,e=re(t),n=e.getContext("2d"),s=De(i==="n"?5:77);if(n.lineCap="round",i==="n")for(let o=0;o<5;o++){let a=24+o*50,c=o%2?1:-1;n.strokeStyle="#5b4a35",n.lineWidth=4,n.beginPath(),n.moveTo(8,a),n.quadraticCurveTo(128,a+10*c,248,a+6),n.stroke();for(let l=0;l<95;l++){let h=l/95,f=10+h*236,u=a+9*c*Math.sin(h*3),d=24*(1-h*.45)*(.8+s()*.4),x=.62+s()*.5;for(let _ of[-1,1])n.strokeStyle=`rgb(${205*x},${235*x},${200*x})`,n.lineWidth=2.6,n.beginPath(),n.moveTo(f,u),n.lineTo(f+d*.55,u+_*d*.85),n.stroke()}}else{for(let o=0;o<9;o++)n.strokeStyle="#6a5338",n.lineWidth=3,n.beginPath(),n.moveTo(128,128),n.quadraticCurveTo(128+(s()-.5)*120,128+(s()-.5)*120,128+Math.cos(o*.7)*105,128+Math.sin(o*.7)*105),n.stroke();for(let o=0;o<120;o++){let a=s()*6.3,c=Math.sqrt(s())*108,l=128+Math.cos(a)*c,h=128+Math.sin(a)*c,f=15+s()*11,u=.55+s()*.55,d=a+(s()-.5)*2;n.save(),n.translate(l,h),n.rotate(d),n.fillStyle=`rgb(${232*u},${250*u},${205*u})`,n.beginPath(),n.moveTo(-f,0),n.quadraticCurveTo(-f*.2,-f*.62,f,0),n.quadraticCurveTo(-f*.2,f*.62,-f,0),n.fill(),n.strokeStyle="rgba(60,75,40,.35)",n.lineWidth=1.2,n.beginPath(),n.moveTo(-f,0),n.lineTo(f*.8,0),n.stroke(),n.restore()}}let r=new me(e);return r.colorSpace=se,r.anisotropy=4,$c[i]=r}var As=(i,t)=>K("lf"+i+(t||""),{map:sg(t||"b"),color:i,alphaTest:.42,side:jt,roughness:.85,envMapIntensity:.45,vertexColors:!0});function sr(i,t,e,n,s,r){let o=[],a=[],c=[],l=[],h=[],f=De(r),u=new k,d=new k,x=new k,_=new k,g=0,p=0,A=1e9,S=-1e9;for(let w of e)g+=w[0]/e.length,p+=w[1]/e.length,A=Math.min(A,w[1]-w[4]),S=Math.max(S,w[1]+w[4]);let M=e.map(w=>w[3]*w[4]),E=M.reduce((w,T)=>w+T,0);for(let w=0;w<n;w++){let T=0,y=f()*E;for(;y>M[T]&&T<e.length-1;)y-=M[T++];let m=e[T],v=f()*6.283,I=Math.acos(2*f()-1),L=.62+.42*Math.sqrt(f());x.set(Math.sin(I)*Math.cos(v),Math.cos(I),Math.sin(I)*Math.sin(v));let F=m[0]+x.x*m[3]*L,U=m[1]+x.y*m[4]*L,D=m[2]+x.z*m[5]*L;_.set(x.x+(f()-.5)*1.5,x.y+(f()-.5)*1.5,x.z+(f()-.5)*1.5+.35).normalize(),u.set(0,1,0).cross(_),u.lengthSq()<.01&&u.set(1,0,0),u.normalize(),d.crossVectors(_,u);let V=f()*6.3,R=Math.cos(V),H=Math.sin(V),W=s*(.7+f()*.6),G=o.length/3,ct=F-g*.6-m[0]*.4,yt=U-p+.35*(S-A)*.5,X=D-m[2]*.4;x.set(ct,yt,X).normalize();let et=.5+.5*Math.min(1,(L-.55)*2)*(.62+.38*(U-A)/(S-A))+(f()-.5)*.14;for(let[nt,tt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let xt=(nt*R-tt*H)*W,vt=(nt*H+tt*R)*W;o.push(F+u.x*xt+d.x*vt,U+u.y*xt+d.y*vt,D+u.z*xt+d.z*vt),a.push(x.x,x.y,x.z),c.push((nt+1)/2,(tt+1)/2),l.push(et,et,et*.96)}h.push(G,G+1,G+2,G,G+2,G+3)}let b=new ye;b.setAttribute("position",new Zt(new Float32Array(o),3)),b.setAttribute("normal",new Zt(new Float32Array(a),3)),b.setAttribute("uv",new Zt(new Float32Array(c),2)),b.setAttribute("color",new Zt(new Float32Array(l),3)),b.setIndex(h),i.add(new J(b,t))}function Fi(i,t,e,n,s,r){let o=new k(...e),a=new k(...n).sub(o),c=new J(new ae(r,s,a.length(),10),t);c.position.copy(o).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new k(0,1,0),a.normalize()),i.add(c)}var yo=(i,t,e)=>K("f"+i,{color:t,roughness:e});function rr(i,t,e,n,s){let r=K("dish",{color:15001316,roughness:.5,side:jt}),o=new J(new ve(s*1.5,20,8,0,6.3,0,.72),r);o.rotation.set(-1.15,.5,0,"YXZ"),o.position.set(t,e-.1,n-s*.7);let a=new Pt;a.position.set(t,e,n);let c=new J(new ae(s,s*.35,.1,22,1,!1),r);c.rotation.set(1.05,.5,0,"YXZ"),a.add(c),Et(a,B.dark(),[0,0,.02],[.12,.13,.26],.012),ft(a,B.dark(),.035,.12,.13,.26),Et(a,B.steel(),[0,0,0],[0,-.22,-.15],.02),i.add(a)}function sl(i,t,e,n){let s=K("acu",{color:14869212,roughness:.55});C(i,s,.72,.48,.3,t,e,n+.17);let r=new J(new ae(.18,.18,.02,22),B.dark());r.rotation.x=Math.PI/2,r.position.set(t-.1,e,n+.325),i.add(r);for(let o=0;o<4;o++){let a=new J(new xe(.045*(o+1),.006,5,20),s);a.position.set(t-.1,e,n+.34),i.add(a)}C(i,B.dark(),.12,.36,.01,t+.25,e,n+.323)}function To(i,t,e,n,s){let r=K("solp",{color:1385532,roughness:.12,metalness:.4});for(let a of[0,1.05*s]){let c=C(i,r,.95*s,.05,1.5*s,t+a,e+.5*s,n);c.rotation.x=.6;let l=C(i,B.steel(),1*s,.03,1.55*s,t+a,e+.48*s,n);l.rotation.x=.6}let o=new J(new ae(.24*s,.24*s,2*s,18),B.white());o.rotation.z=Math.PI/2,o.position.set(t+.5*s,e+1.12*s,n-.75*s),i.add(o);for(let a of[-.3,1.3])Et(i,B.steel(),[t+a*s,e,n-.75*s],[t+a*s,e+1*s,n-.75*s],.025)}var gn={tree:i=>{let t=new Pt,e=De(i+11),n=cn();if(i%4===3)return Fi(t,n,[0,0,0],[.03,3.1,0],.13,.03),sr(t,As(8362565),[[0,1.35,0,.5,.75,.5],[0,2.2,0,.46,.8,.46],[.02,2.95,0,.27,.55,.27]],620,.17,i+3),t;let s=(e()-.5)*.25;Fi(t,n,[0,0,0],[s,1.15,0],.17,.12);for(let o=0;o<4;o++)Fi(t,n,[o*.11-.17,0,.05],[0,.35,0],.05,.08);let r=[[s,2.25,0,.85,.72,.8]];for(let o=0;o<6;o++){let a=o/6*6.283+e()*.6,c=.62+e()*.2,l=1.75+e()*.85,h=[s+Math.cos(a)*c,l,Math.sin(a)*c*.85];Fi(t,n,[s,1.05+e()*.15,0],h,.075,.025),r.push([...h,.46+e()*.18,.38+e()*.14,.45])}return sr(t,As([8366160,9612620,7182930][i%4]),r,1050,.2,i+2),t},pine:i=>{let t=new Pt,e=i>=4,n=De(i+40),s=cn(),r=As(e?8824218:[6064732,6590554,5210216,7049304][i%4],"n");Fi(t,s,[0,0,0],[0,3.55,0],.13,.02);let o=[],a=[],c=[],l=[],h=[],f=15;for(let d=0;d<f;d++){let x=d/(f-1),_=.62+x*2.85,g=1.08*Math.pow(1-x,.85)+.1,p=Math.max(5,Math.round(15-x*8));for(let A=0;A<p;A++){let S=A/p*6.283+d*.7+n()*.35,M=g*(.82+n()*.3),E=.17+M*.17,b=-.1-M*.3,w=Math.cos(S),T=Math.sin(S);for(let y of[0,1]){let m=o.length/3;for(let[v,I]of[[0,-1],[1,-1],[1,1],[0,1]]){let L=v*M,F=_+v*b+v*v*M*.1+(y?I*E*.75:-Math.abs(I)*E*.25),U=y?0:I*E;o.push(L*w-U*T,F,L*T+U*w),_o.set(w*(.35+v*.5)-(y?0:I*T*.25),.62+v*.12,T*(.35+v*.5)+(y?0:I*w*.25)).normalize(),a.push(_o.x,_o.y,_o.z),c.push(.02+v*.96,.005+A%5*.2+(I+1)/2*.185);let D=.42+v*.62+n()*.06;l.push(D,D,D)}h.push(m,m+1,m+2,m,m+2,m+3)}if(e){let y=ft(t,B.white(),.1+M*.12,w*M*.66,_+b*.6+.05,T*M*.66,.35);y.scale.x=1.5}}}let u=new ye;return u.setAttribute("position",new Zt(new Float32Array(o),3)),u.setAttribute("normal",new Zt(new Float32Array(a),3)),u.setAttribute("uv",new Zt(new Float32Array(c),2)),u.setAttribute("color",new Zt(new Float32Array(l),3)),u.setIndex(h),t.add(new J(u,r)),t},palm:i=>{let t=new Pt,e=fi(5016636),n=(i%3-1)*.25,s=[0,0,0];for(let r=0;r<6;r++){let o=[n*Math.pow((r+1)/6,2)*1.6,(r+1)*.55,0];Et(t,cn(),s,o,.12-r*.008),s=o}for(let r=0;r<11;r++){let o=r/11*6.283+i,a=[],c=.17;for(let u=0;u<=7;u++){let d=u/7,x=d*1.5,_=Math.sin(d*1.9)*.45-d*d*.85,g=c*Math.sin(Math.PI*(.12+d*.86));a.push([x,_,g])}let l=[];for(let u=0;u<7;u++){let d=a[u],x=a[u+1];for(let _ of[-1,1])l.push(d[0],d[1],0,x[0],x[1],0,x[0],x[1]-x[2]*.6,_*x[2],d[0],d[1],0,x[0],x[1]-x[2]*.6,_*x[2],d[0],d[1]-d[2]*.6,_*d[2])}let h=new ye;h.setAttribute("position",new Zt(new Float32Array(l),3)),h.computeVertexNormals();let f=new J(h,gn._pm||(gn._pm=new Jt({color:5214013,roughness:.7,side:jt})));f.position.set(...s),f.rotation.y=o,t.add(f)}return t},house:(i,t)=>{let e=new Pt,n=5,s=5,r=2.9,o=De(i*7+3),a=new Jt({color:new Xt(t.w),roughness:.94,map:gt(ht.wallC,1,1,!0),normalMap:gt(ht.plas,3,2),normalScale:new ot(1.1,1.1),side:jt}),c=new Jt({color:new Xt(t.r),roughness:.78,map:gt(ht.tileC,3,2,!0),normalMap:gt(ht.tile,3,2),normalScale:new ot(1.8,1.8)}),l=K("plinth",{color:10129278,roughness:.95,normalMap:gt(ht.bark,3,1),normalScale:new ot(1.6,1.6)}),h=B.white(),f=K("eave",{color:6965808,roughness:.8}),u=K("shut"+i%4,{color:[3107690,8011562,4155973,3496576][i%4],roughness:.7,normalMap:gt(ht.grille,1,2),normalScale:new ot(1.4,1.4)});C(e,a,n,r,s,0,r/2,-s/2),C(e,l,n+.12,.48,s+.12,0,.24,-s/2);for(let E of[-1,1])C(e,l,.2,r,.2,E*(n/2-.05),r/2,-.05);if(t.k==="tile"||t.k==="steep"){let E=t.k==="steep"?3.2:1.5,b=.5,w=Math.hypot(s/2+b,E*(1+b/(s/2))),T=Math.atan2(E,s/2);for(let F of[-1,1]){let U=new J(new Ne(n+.9,.13,w),c);U.position.set(0,r+E-Math.sin(T)*w/2+.06,-s/2+F*Math.cos(T)*w/2),U.rotation.x=F*T,e.add(U)}let y=[];for(let F of[-1,1])y.push(F*n/2,r,0,F*n/2,r,-s,F*n/2,r+E*.98,-s/2);let m=new ye;m.setAttribute("position",new Zt(new Float32Array(y),3)),m.setAttribute("uv",new Zt(new Float32Array([0,0,1,0,.5,.5,0,0,1,0,.5,.5]),2)),m.computeVertexNormals(),e.add(new J(m,a));let v=new J(new ae(.12,.12,n+.95,12),c);v.rotation.z=Math.PI/2,v.position.set(0,r+E+.1,-s/2),e.add(v),C(e,f,n+.95,.12,.08,0,r-E*.18,.5);let I=new J(new ae(.06,.06,n+.9,10),B.steel());I.rotation.z=Math.PI/2,I.position.set(0,r-E*.13,.58),e.add(I),Et(e,B.steel(),[n/2+.06,r-.3,.12],[n/2+.06,.1,.12],.04);let L=K("brick",{color:10116936,roughness:.9,normalMap:gt(ht.tile,2,2)});C(e,L,.5,1.25,.5,1.35,r+E*.85,-s*.62),C(e,l,.64,.1,.64,1.35,r+E*.85+.65,-s*.62);for(let F of[-.12,.12])wt(e,L,.07,.08,.22,1.35+F,r+E*.85+.78,-s*.62);t.k==="steep"&&C(e,K("wood2",{color:6242857,roughness:.85,normalMap:gt(ht.corr,6,1)}),n+.03,r-1.5,.04,0,r-.72,.02)}else if(t.k==="dome"){C(e,a,n+.1,.4,s+.1,0,r+.15,-s/2);for(let E of[-1.2,1.2]){let b=new J(new ve(1.05,28,16,0,6.3,0,1.6),a);b.position.set(E,r+.3,-s/2),b.scale.y=.85,e.add(b)}}else{C(e,a,n+.25,.14,s+.35,0,r+.05,-s/2+.05);for(let[E,b,w,T]of[[n+.2,.14,0,.1],[.14,s+.2,-n/2,-s/2],[.14,s+.2,n/2,-s/2]])C(e,a,E,.46,b,w,r+.33,T),C(e,c,E+.08,.08,b+.08,w,r+.6,T);To(e,-.9,r+.15,-2.2,1);for(let E=0;E<3;E++)Et(e,B.dark(),[1.2+E*.35,r,-3.6],[1.2+E*.35,r+.9+o()*.3,-3.6],.018)}let d=De(i*31+9),x=K("winL",{color:16767370,emissive:16762206,emissiveIntensity:1.6}),_=K("winD",{color:2505288,roughness:.08,metalness:.3,envMapIntensity:1.4}),g=()=>t.lit&&d()<.55?x:_,p=K("curt"+(t.lit?1:0),t.lit?{color:16773324,emissive:15251560,emissiveIntensity:.9}:{color:13223094,roughness:.9}),A=(E,b,w,T)=>{C(e,h,b+.18,w+.18,.1,E,T,.02);let y=g();if(C(e,y,b,w,.08,E,T,.045),!(t.lit&&y===_))for(let m of[-1,1])C(e,p,b*.2,w*.94,.01,E+m*b*.38,T,.09);C(e,h,.05,w,.05,E,T,.085),C(e,h,b,.045,.05,E,T+w*.18,.085),C(e,l,b+.34,.09,.26,E,T-w/2-.12,.1)};for(let E of[-1.55,1.55]){if(A(E,.98,1.1,1.7),i%2===0||t.k==="steep")for(let b of[-1,1])C(e,u,.4,1.24,.06,E+b*.79,1.7,.05);if((i+(E>0?1:0))%3!==1){C(e,K("pot",{color:11031598,roughness:.8}),.95,.15,.2,E,1.11,.2);let b=De(i*5+E*3),w=[],T=[];for(let m=0;m<46;m++)(m%3?w:T).push([E-.44+b()*.88,1.2+b()*.15,.14+b()*.17,0,(m%3?.05:.032)*(.8+b()*.5)]);let y=new ve(1,8,6);Es(e,y,K("grn",{color:6064702,roughness:.9}),w),Es(e,y,Lt("flw"+i%3,[14169674,15239848,15909424][i%3],.7),T)}}for(let E of[-1.4,-3.6])for(let b of[-1,1])C(e,h,.1,1.26,1.16,b*n/2,1.7,E),C(e,g(),.13,1.08,.98,b*n/2,1.7,E),C(e,h,.15,1.1,.045,b*n/2,1.7,E),C(e,l,.3,.08,1.3,b*n/2,1.04,E);let S=K("door"+i%3,{color:[7028517,3104099,8007458][i%3],roughness:.5,normalMap:gt(ht.corr,.4,1)});C(e,h,1.16,2.2,.12,0,1.12,.02),C(e,S,.95,2.02,.08,0,1.06,.07);for(let E of[.62,1.5])C(e,S,.62,.68,.05,0,E,.115);C(e,g(),.5,.24,.05,0,1.92,.115),ft(e,K("gold2",{color:14725194,metalness:1,roughness:.2}),.045,.36,1.06,.15);for(let E=0;E<2;E++)C(e,l,1.7-E*.3,.13,.8-E*.34,0,.065+E*.13,.4-E*.16);for(let E of[-.85,.85])Et(e,f,[E,.1,.95],[E,2.35,.95],.055);let M=C(e,c,2.15,.1,1.25,0,2.52,.52);return M.rotation.x=.24,C(e,f,2.1,.1,.08,0,2.35,1),rr(e,n/2-.35,t.k==="flat"?r+.8:2.62,.18,.3),i%2&&sl(e,.95,2.42,.02),e.userData.W=n,e},apt:(i,t)=>{let e=new Pt,n=4+i%5,s=7,r=6,o=2.8,a=n*o,c=De(i*13+5),l=[["#e0d3bb","#b98a62"],["#d3ab92","#f0e6d6"],["#c3cdd3","#6d8492"],["#ece4cc","#a9583f"],["#c98f74","#efe2cb"],["#d8dccb","#6f8a64"]][i%6],h=(y,m,v)=>new Jt({color:new Xt(y),roughness:.93,map:gt(ht.wallC,m>1?1:.4,1,!0),normalMap:gt(ht.plas,m*1.5,v*2),normalScale:new ot(.75,.75)}),f=h(l[0],2,n/2),u=h(l[1],1,n/2),d=K("roofc",{color:9144193,roughness:.92});C(e,f,s,a,r,0,a/2,-r/2),C(e,u,1.75,a-o,.22,0,o+(a-o)/2,.08);for(let y of[-1,1])C(e,u,.3,a-o,.12,y*(s/2-.13),o+(a-o)/2,.04);for(let y=1;y<=n;y++)C(e,d,s+.08,.13,r+.08,0,y*o-.03,-r/2);for(let[y,m,v,I]of[[s+.2,.16,0,0],[.16,r,-s/2,-r/2],[.16,r,s/2,-r/2]])C(e,f,y,.7,m,v,a+.35,I),C(e,d,y+.1,.08,m+.1,v,a+.72,I);C(e,u,2,2.1,2,1.7,a+1.05,-3.8),C(e,d,2.2,.12,2.2,1.7,a+2.15,-3.8),To(e,-2.7,a+.35,-1.6,.95),i%2&&To(e,-.4,a+.35,-1.6,.95),rr(e,2.9,a+1.1,-.1,.42),Et(e,B.dark(),[.8,a,-3],[.8,a+2.6,-3],.03);for(let y=0;y<4;y++)Et(e,B.dark(),[.35+y*.05,a+2.5-y*.2,-3],[1.25-y*.05,a+2.5-y*.2,-3],.014);let x=K("winL",{color:16767370,emissive:16762206,emissiveIntensity:1.6}),_=K("winD",{color:2505288,roughness:.08,metalness:.3,envMapIntensity:1.4}),g=K("slab",{color:15262938,roughness:.85}),p=B.white(),A=[K("cua",{color:14209214,roughness:.95}),K("cub",{color:12101002,roughness:.95}),K("cuc",{color:9413544,roughness:.95})],S=K("cul",{color:16773324,emissive:14196816,emissiveIntensity:.8}),M=i%3===1,E=[],b=(y,m,v,I,L)=>{C(e,p,v+.14,I+.14,.12,y,m,.02),C(e,L?x:_,v,I,.1,y,m,.045);let F=c();if(F<.75)for(let U of[-1,1])C(e,L?S:A[Math.floor(F*4)],v*(.16+c()*.12),I*.95,.01,y+U*v*.37,m,.1);C(e,p,.05,I,.04,y,m,.1)};for(let y=1;y<n;y++){let m=y*o+1.42;for(let v=0;v<3;v++){let I=-2.35+v*2.35,L=t.lit&&c()<.5;if(v===1){b(I,m+.05,.95,1.15,L),C(e,g,1.2,.07,.34,I,m-.6,.22);continue}b(I-.35,m-.02,.85,1.95*.85,L),b(I+.52,m+.12,.72,1.3,L),C(e,g,2.05,.14,1.1,I,m-1.36,.55);let F=B.dark();if(M){C(e,u,2.05,.82,.08,I,m-.9,1.06);for(let D of[-1,1])C(e,u,.08,.82,1.05,I+D*.99,m-.9,.55);C(e,g,2.1,.07,.14,I,m-.47,1.06)}else{C(e,F,2.05,.05,.05,I,m-.42,1.06),C(e,F,2.05,.03,.03,I,m-1.2,1.06);for(let D=0;D<14;D++)E.push([I-.98+D*.151,m-.82,1.06]);for(let D of[-1,1])for(let V of[0,1])C(e,F,.03,V?.03:.05,1,I+D*1,m-(V?1.2:.42),.55)}let U=c();if(U<.28){Et(e,B.steel(),[I-.9,m-.3,1.2],[I+.9,m-.3,1.2],.01);for(let D=0;D<5;D++)C(e,yo("cam"+(D+i)%5,[15328991,11876396,4157338,14725690,9071258][(D+i)%5],.95),.27,.42+c()*.3,.012,I-.68+D*.33,m-.55-c()*.05,1.2)}else if(U<.5)sl(e,I+.45,m-1,M?1.08:.05);else if(U<.68)rr(e,I-.75,m-.15,1.12,.32);else if(U<.86)for(let D=0;D<3;D++)wt(e,yo("pot2",11031598,.85),.1,.08,.18,I-.6+D*.5,m-1.18,.88,12),ft(e,yo("grn2",6262594,.9),.15,I-.6+D*.5,m-.98,.88);if(c()<.22){let D=C(e,K("tente"+i%3,{color:[13072174,4160106,10107444][i%3],roughness:.9,normalMap:gt(ht.corr,2,1)}),2,.05,1.15,I,m+1,.6);D.rotation.x=.35}}for(let v of[-1,1])for(let I of[-1.5,-4.2])C(e,p,.1,1.36,1.26,v*s/2,m,I),C(e,t.lit&&c()<.45?x:_,.13,1.2,1.1,v*s/2,m,I),C(e,p,.15,1.2,.05,v*s/2,m,I)}E.length&&Es(e,new Ne(.022,.8,.022),B.dark(),E);let w=[["BAKKAL","BERBER"],["FIRIN","ECZANE"],["TERZ\u0130","KASAP"],["MANAV","KIRTAS\u0130YE"],["\xC7AY OCA\u011EI","T\xDCP\xC7\xDC"]][i%5],T=["#b5342c","#1f6e8c","#2f7d4f","#d08a1e","#5a3a6a"];C(e,K("gran",{color:5986130,roughness:.5}),s+.04,.35,.1,0,.17,.03);for(let y of[-1,1]){let m=y*2.25;C(e,B.dark(),2.3,1.95,.1,m,1.15,.02),C(e,t.lit?x:_,1.42,1.72,.08,m-.4,1.14,.055),C(e,t.lit?x:_,.66,1.78,.08,m+.75,1.1,.055);for(let R=0;R<6;R++)C(e,yo("mal"+(R+i)%5,[14195258,11876396,6262594,15328991,4157338][(R+i)%5],.8),.18,.2+R*7%3*.08,.02,m-.98+R*.23,.5,.1);C(e,B.steel(),.03,.4,.05,m+.5,1.1,.12);let v=T[(i+(y>0?2:0))%5],I=re(256,56),L=I.getContext("2d");L.fillStyle=v,L.fillRect(0,0,256,56),L.strokeStyle="rgba(255,255,255,.8)",L.lineWidth=3,L.strokeRect(5,5,246,46),L.fillStyle="#fff8e6",L.font="700 38px AK,Arial,sans-serif",L.textAlign="center",L.textBaseline="middle",L.fillText(w[y>0?1:0],128,31,232);let F=new me(I);F.colorSpace=se;let U=new Jt({map:F,roughness:.6,emissive:t.lit?16777215:0,emissiveMap:t.lit?F:null,emissiveIntensity:.7}),D=new J(new ke(2.3,.5),U);D.position.set(m,2.42,.17),e.add(D),C(e,B.dark(),2.36,.56,.12,m,2.42,.1);let V=C(e,K("aw"+i%3+y,{color:new Xt(v),roughness:.85,normalMap:gt(ht.corr,3,1),normalScale:new ot(1.5,1.5)}),2.3,.05,1.1,m,2,.6);V.rotation.x=.35}return C(e,B.dark(),1.15,2.2,.1,0,1.1,.03),C(e,t.lit?x:_,.95,1.95,.08,0,1.05,.07),C(e,B.steel(),.04,1.95,.05,0,1.05,.12),C(e,g,1.5,.1,.9,0,2.4,.45),C(e,d,1.4,.14,.6,0,.07,.3),e.userData.W=s,e},rock:i=>{let t=new Pt,e=new Jt({color:[9402984,10119762,8354418][i%3],roughness:.95,normalMap:gt(ht.bark,2,2),normalScale:new ot(2,2),flatShading:!0});return Ve(t,e,.7,0,.3,0,i+3,.75),Ve(t,e,.42,.7,.16,.2,i+8,.7),t},obs:(i,t)=>{let e=new Pt,n=t.k,s=K("ocone",{color:15750671,roughness:.55,emissive:3805696,emissiveIntensity:.5}),r=K("orefl",{color:16053488,roughness:.3,emissive:7829360,emissiveIntensity:.25}),o=K("ored",{color:13637656,roughness:.35,emissive:4195332,emissiveIntensity:.4}),a=K("conc",{color:12170667,roughness:.95,map:gt(ht.plasC,1,1,!0),normalMap:gt(ht.plas,3,2),normalScale:new ot(1.4,1.4)}),c=K("oyel",{color:16761856,roughness:.4});if(n==="cone"){C(e,B.black(),.42,.05,.42,0,.025,0);let h=(f,u,d)=>{let x=_=>.16-_*.17;wt(e,d,x(u),x(f),u-f,0,(f+u)/2,0,24)};h(.05,.28,s),h(.28,.42,r),h(.42,.53,s),h(.53,.63,r),h(.63,.76,s)}if(n==="drum"&&([s,r,s,r,s].forEach((h,f)=>wt(e,h,.27-f%2*.008,.27-f%2*.008,.19,0,.12+f*.19,0,28)),wt(e,B.black(),.33,.33,.05,0,.025,0,28),ft(e,B.amber(),.085,0,1.08,0)),n==="barr"){for(let h of[-.72,.72])Et(e,B.dark(),[h,1.15,0],[h,.03,.34],.022),Et(e,B.dark(),[h,1.15,0],[h,.03,-.34],.022);for(let h of[1,.62]){let f=re(512,64),u=f.getContext("2d");u.fillStyle="#f3f3ee",u.fillRect(0,0,512,64),u.fillStyle="#cf1717";for(let _=-1;_<9;_++)u.beginPath(),u.moveTo(_*64,64),u.lineTo(_*64+32,64),u.lineTo(_*64+64,0),u.lineTo(_*64+32,0),u.fill();let d=new me(f);d.colorSpace=se;let x=new J(new Ne(1.9,.25,.04),[B.white(),B.white(),B.white(),B.white(),new Jt({map:d,roughness:.35}),B.white()]);x.position.set(0,h,.02),e.add(x)}for(let h of[-.8,.8])wt(e,B.black(),.03,.03,.08,h,1.17,0),ft(e,B.amber(),.085,h,1.27,0);for(let h of[-.72,.72])C(e,K("sandb",{color:12032611,roughness:.95,normalMap:gt(ht.plas,1,1)}),.36,.14,.26,h,.08,.32)}if(n==="jers"){let h=new ge;h.moveTo(-.3,0),h.lineTo(.3,0),h.lineTo(.3,.08),h.lineTo(.15,.32),h.lineTo(.085,.86),h.lineTo(-.085,.86),h.lineTo(-.15,.32),h.lineTo(-.3,.08),h.lineTo(-.3,0);let f=new Ge(h,{depth:2.9,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2});f.translate(0,0,-2.9);let u=new J(f,a);e.add(u);for(let d=0;d<4;d++)C(e,d%2?r:o,.012,.16,.5,-.12,.62,-.5-d*.62).rotation.z=.12;C(e,o,.15,.12,.02,0,.7,.015)}if(n==="rsign"){Et(e,B.steel(),[0,0,0],[0,2.1,0],.03);let h=(f,u,d)=>{let x=new ge;for(let g=0;g<3;g++){let p=Math.PI/2+g*2*Math.PI/3;g?x.lineTo(Math.cos(p)*f,Math.sin(p)*f):x.moveTo(Math.cos(p)*f,Math.sin(p)*f)}let _=new J(new Ge(x,{depth:.02,bevelEnabled:!0,bevelSize:.05,bevelThickness:.005}),u);_.position.set(0,1.85,d),e.add(_)};if(i===0){h(.52,o,.03),h(.37,c,.05);let f=B.black();ft(e,f,.05,-.03,2.03,.1),Et(e,f,[-.03,1.97,.1],[.02,1.83,.1],.035),Et(e,f,[.02,1.83,.1],[-.07,1.68,.1],.022),Et(e,f,[.02,1.83,.1],[.08,1.68,.1],.022),Et(e,f,[-.02,1.95,.1],[.16,1.74,.1],.013),ft(e,f,.07,.19,1.69,.08,.6)}else{let f=wt(e,o,.42,.42,.03,0,1.85,.04,40);f.rotation.x=Math.PI/2;let u=re(128),d=u.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,128,128),d.fillStyle="#111",d.font="700 84px AK,Arial,sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText("50",64,70);let x=new me(u);x.colorSpace=se;let _=new J(new Ln(.33,36),new Jt({map:x,roughness:.4}));_.position.set(0,1.85,.062),e.add(_)}}function l(h){return h}return e},animal:(i,t)=>{let e=[{h:1.38,leg:.68,L:1.62,r:[.2,.34,.37,.4,.38,.33,.22],w:.72,nk:[.5,.12,.2,.13],hd:.5,hr:.125,c:"#f0ece2",p:"#2a2320",mz:13605771,lr:.07,hn:1,tl:.62,ta:1},{h:.82,leg:.36,L:.98,r:[.16,.27,.29,.29,.28,.25,.17],w:.86,nk:[.22,.17,.14,.09],hd:.27,hr:.075,c:"#e6dfcd",p:"#2b2523",mz:2827555,lr:.04,wl:1,tl:.12,ta:1},{h:.62,leg:.34,L:.72,r:[.08,.125,.115,.13,.15,.14,.09],w:.74,nk:[.16,.18,.085,.07],hd:.24,hr:.066,c:"#b5854c",p:"#3b2a1c",mz:2365972,lr:.034,tl:.34,ta:-1},{h:1.2,leg:.74,L:1.12,r:[.12,.2,.19,.2,.21,.19,.12],w:.7,nk:[.28,.44,.12,.075],hd:.33,hr:.075,c:"#9a6638",p:"#5a3a20",mz:2759957,lr:.04,an:1,tl:.12,ta:1},{h:.78,leg:.42,L:.86,r:[.11,.19,.2,.2,.19,.17,.1],w:.74,nk:[.2,.26,.1,.07],hd:.26,hr:.064,c:"#d8cdb9",p:"#594a3c",mz:7165770,lr:.035,hn:2,bd:1,tl:.12,ta:-1}][i%5],n=new Pt,s=(w,T)=>K(T,{color:new Xt(w),roughness:.92,normalMap:gt(ht.plas,5,5),normalScale:new ot(.9,.9)}),r=s(e.p,"ad"+i),o=t.w||0,a=e.h-e.r[3]*.98,c=Re["ab"+i];if(!c){let w=re(512,256),T=w.getContext("2d"),y=De(i*31+7);if(T.fillStyle=e.c,T.fillRect(0,0,512,256),i===0){T.fillStyle=e.p;for(let v=0;v<9;v++){let I=y()*512,L=y()*256;T.beginPath();for(let F=0;F<=14;F++){let U=F/14*6.283,D=(26+y()*30)*(1+.25*Math.sin(U*3+v));T.lineTo(I+Math.cos(U)*D*1.25,L+Math.sin(U)*D)}T.fill()}}else{let v=T.createLinearGradient(0,0,0,256);v.addColorStop(0,"rgba(255,250,235,.45)"),v.addColorStop(.25,"rgba(255,250,235,0)"),v.addColorStop(.5,"rgba(40,22,10,.32)"),v.addColorStop(.75,"rgba(255,250,235,0)"),v.addColorStop(1,"rgba(255,250,235,.45)"),T.fillStyle=v,T.fillRect(0,0,512,256)}for(let v=0;v<2600;v++){T.strokeStyle=y()<.5?"rgba(30,18,10,.10)":"rgba(255,248,232,.12)";let I=y()*512,L=y()*256;T.beginPath(),T.moveTo(I,L),T.lineTo(I-5-y()*7,L+y()*3),T.stroke()}let m=new me(w);m.colorSpace=se,m.wrapS=m.wrapT=hs,c=Re["ab"+i]=new Jt({map:m,roughness:.94,side:jt,normalMap:e.wl?gt(ht.leaf,3,3):gt(ht.plas,6,6),normalScale:new ot(e.wl?2.4:.7,e.wl?2.4:.7)})}let l=(w,T)=>{let y=T*(w.length-1),m=Math.min(w.length-2,Math.floor(y)),v=y-m,I=v*v*(3-2*v);return w[m]+(w[m+1]-w[m])*I},h=(w,T)=>e.wl?1+.07*Math.sin(w*9+T*23)*Math.sin(T*31+w*4):1;{let w=Ts(30,34,(m,v)=>{let I=.5-.5*Math.cos(v*Math.PI),L=m*6.283-Math.PI/2,F=l(e.r,I)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*I-1),9)),.5)*h(L,I),U=Math.sin(I*3.1)*-.02+(I<.12?-.03:0);return[Math.cos(L)*F*e.w,a+U+Math.sin(L)*F,(.5-I)*e.L]},c),T=new Pt;w.rotation.y=-Math.PI/2,T.add(w),T.scale.x=-1;let y=new Pt;y.add(T),y.rotation.y=0,n.add(y),w.geometry.computeBoundingBox()}let f=(w,T,y,m,v)=>{let I=new k(...T),L=new k(...y),F=L.clone().sub(I),U=new J(new ae(v,m,F.length(),16),w);U.position.copy(I).addScaledVector(F,.5),U.quaternion.setFromUnitVectors(new k(0,1,0),F.normalize()),n.add(U),ft(n,w,m,...T),ft(n,w,v,...y)},u=e.L*.5;[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([w,T],y)=>{let m=t.w?Math.sin(o+(y===0||y===3?0:3.14)):0,v=w*u*.74,I=T*e.r[3]*e.w*.52,L=a-e.r[3]*.35,F=e.leg*.5,U=w<0?-.05*e.h:.01,D=s(i===1?e.p:e.c,(i===1?"ad":"al")+i),V=v+m*e.leg*.26+U*.4,R=v+m*e.leg*.42+U;ft(n,c,e.lr*2.5,v,L+.02,I).scale.set(w<0?1.25:1,1.5,.62),f(D,[v,L,I],[V,F,I],e.lr*1.55,e.lr*.86),f(D,[V,F,I],[R,.09*e.h,I],e.lr*.8,e.lr*.66),f(r,[R,.07*e.h,I],[R+e.lr*.4,e.lr*.55,I],e.lr*.78,e.lr*.95)});let d=[u*.78,a+e.r[5]*.35,0],x=[u*.8+e.nk[0],a+e.r[5]*.4+e.nk[1],0];{let w=Ts(20,12,(T,y)=>{let m=T*6.283,v=e.nk[2]*1.35+(e.nk[3]*1.05-e.nk[2]*1.35)*Math.pow(y,.7),I=d[0]+(x[0]-d[0])*y,L=d[1]+(x[1]-d[1])*(y*y*.35+y*.65),F=x[0]-d[0],U=x[1]-d[1],D=Math.hypot(F,U);return[I-U/D*Math.sin(m)*v,L+F/D*Math.sin(m)*v,Math.cos(m)*v*.72]},c);n.add(w)}let _=i===1?r:i===0?s(e.c,"al0"):c,g=i===0?-.62:i===2?-.18:-.42,p=new Pt;p.position.set(...x),p.rotation.z=g,n.add(p);{let w=i===0?[.7,1.05,1,.84,.76,.8,.66]:i===2?[.7,1.1,1,.66,.52,.46,.3]:[.7,1.05,.98,.78,.62,.54,.38],T=Ts(20,22,(v,I)=>{let L=.5-.5*Math.cos(I*Math.PI),F=v*6.283,U=e.hr*l(w,L)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*L-1),7)),.5);return[-e.hd*.22+L*e.hd,Math.sin(F)*U*1.12,Math.cos(F)*U*.82]},_);p.add(T);let y=K("mz"+i,{color:e.mz,roughness:.55});ft(p,y,e.hr*(i===0?.72:.36),e.hd*.71,i===0?-.01:e.hr*.14,0).scale.set(.55,.85,1);for(let v of[-1,1]){ft(p,B.black(),e.hr*.13,e.hd*.8,e.hr*.12,v*e.hr*.3);let I=ft(p,K("eye",{color:1182728,roughness:.08}),e.hr*.2,e.hd*.2,e.hr*.42,v*e.hr*.72),L=ft(p,_,e.hr*.62,-e.hd*.13,e.hr*.72,v*e.hr*(i===2?.75:1.35));L.scale.set(.4,i===2?1.2:.55,i===2?.5:1.25),i===2&&(L.position.y+=e.hr*.3)}}let A=(w,T,y,m)=>{for(let v=0;v<w.length-1;v++){let I=T+(y-T)*v/(w.length-1),L=T+(y-T)*(v+1)/(w.length-1),F=new k(...w[v]),U=new k(...w[v+1]),D=U.clone().sub(F),V=new J(new ae(L,I,D.length()*1.04,10),m);V.position.copy(F).addScaledVector(D,.5),V.quaternion.setFromUnitVectors(new k(0,1,0),D.normalize()),n.add(V)}},S=K("hornc",{color:13615522,roughness:.45}),[M,E]=[x[0],x[1]+e.hr*.8];for(let w of[-1,1])e.hn===1&&A([[M-.03,E,w*.07],[M,E+.06,w*.17],[M+.05,E+.15,w*.2]],.026,.007,S),e.hn===2&&A([[M-.02,E,w*.03],[M-.06,E+.12,w*.05],[M-.16,E+.2,w*.08],[M-.25,E+.2,w*.1]],.02,.006,S),e.an&&(A([[M-.02,E,w*.04],[M-.1,E+.18,w*.13],[M-.1,E+.36,w*.22],[M+.02,E+.52,w*.24]],.02,.007,S),A([[M-.06,E+.1,w*.09],[M+.08,E+.2,w*.1]],.013,.005,S),A([[M-.1,E+.33,w*.2],[M-.24,E+.46,w*.24]],.012,.005,S));e.bd&&A([[x[0]+e.hd*.45,x[1]-e.hd*.28,0],[x[0]+e.hd*.4,x[1]-e.hd*.62,0]],.03,.006,_);{let w=-u*.93,T=a+e.r[1]*.55;if(e.ta>0){if(A([[w,T,0],[w-.07,T-e.tl*.4,0],[w-.06,T-e.tl,0]],e.lr*.42,e.lr*.28,i===1?c:s(e.c,"al"+i)),i===0){let y=ft(n,r,.05,w-.06,T-e.tl-.06,0);y.scale.y=2}}else A([[w,T,0],[w-e.tl*.45,T+e.tl*.3,0],[w-e.tl*.6,T+e.tl*.75,0]],e.lr*.8,e.lr*.35,c)}i===0&&ft(n,K("udd",{color:14263702,roughness:.7}),.13,-u*.42,a-e.r[2]*.92,0).scale.set(1.2,.8,.9);let b=new Pt;if(t.f){let w=new Pt;w.add(n),n.position.y=-a,w.rotation.x=t.d<0?1.45:-1.45,w.position.y=e.r[3]*e.w*.95;let T=new Pt;return T.add(w),T.rotation.y=t.d<0?Math.PI+.3:.3,b.add(T),b}return n.rotation.y=t.d<0?Math.PI-.35:.35,b.add(n),b},wc:()=>{let i=new Pt,t=K("wcw",{color:9067062,roughness:.9,normalMap:gt(ht.bark,3,1)}),e=K("wcd",{color:7029286,roughness:.9,normalMap:gt(ht.bark,1,3)});for(let h=0;h<7;h++)C(i,h%2?t:e,.21,2.2,.06,-.63+h*.21,1.15,0);for(let h of[-1,1])C(i,e,.07,2.2,1.3,h*.74,1.15,-.65);let n=C(i,K("wcr",{color:8138530,roughness:.7,normalMap:gt(ht.corr,3,1)}),1.8,.08,1.7,0,2.42,-.55);n.rotation.x=.16,C(i,K("wcf",{color:10185282,roughness:.85,normalMap:gt(ht.bark,1,3)}),.82,1.85,.05,0,1,.045);let s=new J(new xe(.09,.012,8,24),B.steel());s.position.set(0,1.62,.075),i.add(s),ft(i,B.steel(),.035,.32,1,.09);let r=re(128,64),o=r.getContext("2d");o.fillStyle="#f3e4c3",o.fillRect(0,0,128,64),o.fillStyle="#1f4e9c",o.font="700 46px AK,Arial,sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("WC",64,34);let a=new me(r);a.colorSpace=se;let c=new J(new ke(.44,.22),new Jt({map:a,roughness:.6}));c.position.set(0,2.08,.04),i.add(c),i.rotation.y=-.3;let l=new Pt;return l.add(i),l},part:(i,t)=>{let e=new Pt,n=t.k,s=K("chr",{color:15133164,roughness:.12,metalness:1}),r=Xe(t.c||"#9aa27e",{side:jt}),o=new Pt,a=.1;if(n==="bumper"){a=.075;let c=(l,h,f)=>{Et(o,s,l,h,f),ft(o,s,f,...l),ft(o,s,f,...h)};for(let l of[-.028,.028])c([-.74,l,0],[-.1,l-.02,.03],.034),c([-.1,l-.02,.03],[.74,l+.03,0],.034),c([.74,l+.03,0],[.86,l+.03,-.12],.034),c([-.74,l,0],[-.88,l,-.05],.034);for(let l of[-.36,.36])c([l,-.08,.04],[l,.09,.04],.03);for(let l of[-.5,.5])C(o,B.dark(),.05,.05,.16,l,0,-.1);for(let l=0;l<5;l++)C(o,B.black(),.05,.004,.002,-.3+l*.13,.03,.064).rotation.z=.5}if(n==="lampL"||n==="lampR"){a=.12;let c=new Pt;c.rotation.x=-.9,c.position.y=.05,o.add(c),C(c,s,.33,.27,.05,0,0,0),C(c,B.black(),.31,.25,.07,0,0,.005);let l=K("am2",{color:14707208,emissive:16738816,emissiveIntensity:.32,roughness:.14}),h=K("rd3",{color:11603218,emissive:14685200,emissiveIntensity:.4,roughness:.14});C(c,l,.28,.1,.03,0,.062,.05),C(c,h,.28,.1,.03,0,-.062,.05),C(c,s,.29,.012,.035,0,0,.05);for(let u of[-1,0,1])Et(c,u?B.red():B.black(),[u*.04,0,-.03],[u*.1+.05,.05,-.22],.007);let f=De(4);for(let u=0;u<14;u++){let d=C(o,u%2?l:h,.02+f()*.03,.006,.02+f()*.02,(f()-.5)*.9,-a+.012,(f()-.3)*.5);d.rotation.y=f()*3}}if(n==="mirror"){a=.09,ft(o,r,.12,0,0,0).scale.set(1.15,.75,.55);let l=new J(new Ln(.095,28),K("mgl",{color:12571358,metalness:1,roughness:.04}));l.scale.y=.68,l.position.z=.067,o.add(l);for(let h=0;h<4;h++)C(o,B.black(),.11,.003,.002,.01,(h-1.5)*.02,.069).rotation.z=h*.8;Et(o,s,[-.12,-.03,0],[-.25,-.08,-.03],.014)}if(n==="door"){a=.07;let c=new ge;c.moveTo(-.5,-.42),c.lineTo(.5,-.42),c.lineTo(.52,.12),c.lineTo(.3,.52),c.lineTo(-.46,.52),c.lineTo(-.5,.12),c.lineTo(-.5,-.42);let l=new gs;l.moveTo(-.42,.15),l.lineTo(.42,.15),l.lineTo(.25,.46),l.lineTo(-.4,.46),l.lineTo(-.42,.15),c.holes.push(l);let h=new J(new Ge(c,{depth:.07,bevelEnabled:!0,bevelSize:.015,bevelThickness:.02,bevelSegments:3}),r),f=new Pt;f.add(h),f.rotation.x=-1.5,o.add(f),C(f,s,.9,.018,.01,0,.02,.098),C(f,s,.14,.028,.03,.36,-.02,.11),C(f,B.black(),.86,.008,.004,0,-.3,.093)}return o.rotation.set(t.r?t.r*.785:0,.55,t.r?t.r*.3:.03),o.position.y=t.r?.45:a,e.add(o),e},wcs:(i,t)=>{let e=new Pt,n=(t.o||0)/8,s=K("wcs1",{color:15328211,roughness:.85,normalMap:gt(ht.plas,3,2)}),r=K("wcs2",{map:(()=>{let x=re(256),_=x.getContext("2d");_.fillStyle="#cfd8d6",_.fillRect(0,0,256,256);let g=De(4);for(let p=0;p<8;p++)for(let A=0;A<8;A++)_.fillStyle=g()<.14?"#2f7f86":g()<.3?"#dfe8e4":"#eef3ef",_.fillRect(p*32+1,A*32+1,30,30);return gt(x,2,1,!0)})(),roughness:.18}),o=K("wcs3",{color:9410460,metalness:.7,roughness:.35}),a=K("wcs4",{color:2056074,roughness:.4}),c=.47;C(e,s,1,2.7,1.6,-1.02,1.35,-.8),C(e,s,.9,2.7,1.6,.97,1.35,-.8),C(e,s,1.05,.55,1.6,0,2.42,-.8),C(e,r,1.02,1.1,.03,-1.02,.55,.012),C(e,r,.92,1.1,.03,.97,.55,.012),C(e,r,1.02,2.15,.03,0,1.08,-1.55);for(let x of[-1,1])C(e,r,.02,2.15,1.5,x*.51,1.08,-.8);C(e,K("wcs5",{color:11092780,roughness:.6,normalMap:gt(ht.corr,5,1)}),3.3,.12,2.1,-.02,2.78,-.65);for(let x of[-1,1])C(e,o,.05,2.15,.1,x*.5,1.08,0);C(e,o,1.05,.05,.1,0,2.15,0);let l=K("porc",{color:16514040,roughness:.1});{ft(e,l,.2,0,.36,-1.05).scale.set(.95,.75,1.25),wt(e,l,.11,.14,.3,0,.15,-1.1,20),C(e,l,.4,.34,.16,0,.72,-1.42);let _=new J(new xe(.17,.03,10,30),l);_.rotation.x=Math.PI/2,_.scale.y=1.25,_.position.set(0,.5,-1.05),e.add(_)}let h=new Pt;h.position.set(-c,0,.02),h.rotation.y=-n*1.75,e.add(h),C(h,a,.93,2.08,.045,.47,1.06,0);for(let x of[.55,1.5])C(h,K("wcs6",{color:2980524,roughness:.4}),.68,.7,.055,.47,x,0);ft(h,o,.035,.85,1.02,.06);let f=Lt(t.d?"dolu":"bos",t.d?12986908:3054154,.4);C(h,f,.1,.045,.02,.83,1.14,.03);let u=(x,_,g,p,A,S,M,E)=>{let b=re(256,Math.round(256*g/_)),w=b.getContext("2d");w.fillStyle=S,w.fillRect(0,0,256,b.height),w.strokeStyle=M,w.lineWidth=6,w.strokeRect(7,7,242,b.height-14),w.fillStyle=M,w.font="700 "+E+"px AK,Arial,sans-serif",w.textAlign="center",w.textBaseline="middle",w.fillText(x,128,b.height/2+4,226);let T=new me(b);T.colorSpace=se;let y=new J(new ke(_,g),new Jt({map:T,roughness:.5}));y.position.set(p,A,.03),e.add(y)};u("WC",.62,.32,0,2.43,"#1f4e9c","#ffffff",104),u("10 \u20BA",.42,.24,.98,1.6,"#f3e4c3","#3a2416",92),e.rotation.y=-.22;let d=new Pt;return d.add(e),d},pump:()=>{let i=new Pt,t=K("pmp1",{color:12727327,roughness:.35}),e=K("pmp2",{color:15983811,roughness:.4}),n=B.steel();C(i,Lt("pmpb",9145743,.9),1.3,.14,.8,0,.07,0),C(i,t,.78,.85,.46,0,.56,0),C(i,e,.78,.72,.46,0,1.33,0),C(i,t,.84,.16,.5,0,1.76,0),C(i,K("pmps",{color:1451036,roughness:.15,emissive:1853994,emissiveIntensity:.7}),.56,.32,.02,0,1.42,.235);let s=re(256,128),r=s.getContext("2d");r.fillStyle="#12241a",r.fillRect(0,0,256,128),r.fillStyle="#9df5a8",r.font="700 46px monospace",r.textAlign="right",r.fillText("0.00 \u20BA",240,52),r.fillText("0.00 L",240,108);let o=new me(s);o.colorSpace=se;let a=new J(new ke(.52,.28),new Jt({map:o,roughness:.4}));a.position.set(0,1.42,.248),i.add(a);let c=new J(new xe(.34,.022,10,30,3.3),B.black());c.position.set(.42,.95,.1),c.rotation.z=-1.65,i.add(c),C(i,B.black(),.07,.24,.1,.43,1.32,.12),i.rotation.y=-.3;let l=new Pt;return l.add(i),l},man:(i,t)=>{let e=new Pt,n=!!t.f,s=K("sk"+t.sk,{color:new Xt(t.sk||"#e0ac7e").multiplyScalar(.8),roughness:.6}),r=K("st"+t.c,{color:new Xt(t.c||"#2f6fb0"),roughness:.92,normalMap:gt(ht.plas,7,7),normalScale:new ot(.8,.8),side:jt}),o=K("pn"+(t.p||0),{color:new Xt(t.p||"#2c3a52"),roughness:.95,normalMap:gt(ht.plas,9,9),normalScale:new ot(1.1,1.1)}),a=K("hr"+t.h,{color:new Xt(t.h||"#2e211a"),roughness:.6,normalMap:gt(ht.bark,5,1),normalScale:new ot(1.3,1.3),side:jt}),c=Lt("sole",15328989,.8),l=Lt("shoe"+(n?1:0),n?11879214:2762276,.55),h=(b,w,T,y,m,v)=>{let I=new k(...T),L=new k(...y),F=L.clone().sub(I),U=new J(new ae(v,m,F.length(),18),w);U.position.copy(I).addScaledVector(F,.5),U.quaternion.setFromUnitVectors(new k(0,1,0),F.normalize()),b.add(U),ft(b,w,m,...T),ft(b,w,v,...y)},f=(b,w)=>{let T=Math.max(0,Math.min(.9999,w))*(b.length-1),y=Math.floor(T),m=T-y,v=b[y],I=b[y+1],L=y?b[y-1]:v,F=y+2<b.length?b[y+2]:I;return .5*(2*v+(I-L)*m+(2*L-5*v+4*I-F)*m*m+(3*v-L-3*I+F)*m*m*m)},u=(b,w,T,y,m,v,I,L)=>{let F=Ts(28,L||26,(U,D)=>{let V=U*6.2832;return[Math.cos(V)*f(T,D),v+(I-v)*D,f(m,D)+Math.sin(V)*f(y,D)]},w);return F.material.side=jt,b.add(F),F},d=t.w||0,x=t.sq||0,_=.92-x*.46,g=n?.92:1;for(let b of[-1,1]){let w=t.rn?1:0,T=t.w?Math.sin(d)*(w?.85:.5)*b+w*.18:0,y=t.w?Math.max(w*.2,-Math.cos(d)*b)*(w?1.5:.7):0,m,v;x?(m=[b*.17,.46,.33],v=[b*.13,.07,.06]):(m=[b*.095,_-.42*Math.cos(T),.42*Math.sin(T)+(t.cr||0)*.3+.012],v=[b*.1,m[1]-.42*Math.cos(T-y),m[2]+.42*Math.sin(T-y)-(t.cr||0)*.3-.012]),h(e,o,[b*.076,_-.02,-x*.12],m,.084*g,.064*g),h(e,o,m,[v[0],v[1]+.03,v[2]],.064*g,.052*g);let I=wt(e,o,.06,.062,.05,v[0],v[1]+.055,v[2],18),L=new Pt;L.position.set(v[0],v[1]-.03,v[2]+.055),L.rotation.x=t.w?(y-T)*.5:0,e.add(L),ft(L,l,.056,0,.022,.03,.72).scale.set(.86,.72,2.1);let U=ft(L,l,.055,0,.045,-.035,.9);ft(L,c,.058,0,-.008,.028,.3).scale.set(.92,.28,2.15)}let p=new Pt;if(p.position.set(0,_,-x*.12),p.rotation.x=(t.b||0)+x*.42,e.add(p),u(p,o,n?[.07,.17,.178,.15]:[.07,.158,.165,.158],n?[.07,.125,.128,.1]:[.07,.112,.115,.105],n?[0,-.012,-.012,0]:[0,-.008,-.004,0],-.09,.09,12),u(p,r,n?[.172,.158,.132,.142,.166,.172,.15,.052]:[.168,.16,.158,.175,.2,.208,.18,.058],n?[.122,.106,.092,.112,.128,.108,.082,.05]:[.114,.108,.106,.118,.126,.114,.086,.054],n?[-.006,0,.004,.012,.016,.004,-.008,-.008]:[-.002,.002,.004,.006,.006,0,-.008,-.008],.03,.545),!t.u){let b=new J(new xe(.062,.011,8,26),r);b.rotation.x=Math.PI/2+.18,b.position.set(0,.54,-.004),p.add(b),C(p,Lt("belt",3810326,.6),.001,.001,.001,0,0,0)}if(t.u){let b=K("vest",{color:15886866,roughness:.8,emissive:5906432,emissiveIntensity:.5,side:jt}),w=K("refl2",{color:15265007,roughness:.3,side:jt});u(p,b,[.176,.17,.17,.186,.21,.214,.19],[.124,.118,.116,.128,.137,.124,.096],[0,.002,.004,.006,.006,0,-.008],.07,.5);for(let T of[.17,.32]){let y=(T-.07)/.43,m=f([.176,.17,.17,.186,.21,.214,.19],y)+.012,v=f([.124,.118,.116,.128,.137,.124,.096],y)+.012;u(p,w,[m,m],[v,v],[.005,.005],T,T+.042,2)}}let A=n?.142:.172,S=n?.86:1;for(let b of[-1,1]){let w=b<0?t.l||0:t.r||0,T=b<0?t.le==null?.25:t.le:t.re==null?.25:t.re,y=(b<0?t.lo:t.ro)||.16,m=[b*A,.462,-.004],v=[m[0]+b*Math.sin(y)*.27,m[1]-Math.cos(w)*Math.cos(y)*.27,Math.sin(w)*.27],I=[v[0]+b*Math.sin(y)*.1,v[1]-Math.cos(w+T)*.235,v[2]+Math.sin(w+T)*.235],L=[m[0]+(v[0]-m[0])*.72,m[1]+(v[1]-m[1])*.72,m[2]+(v[2]-m[2])*.72];h(p,t.u?r:s,m,v,.05*S,.043*S),h(p,r,m,L,.063*S,.057*S),h(p,t.u?r:s,v,I,.042*S,.029*S);let F=t.u?Lt("glv",3817285,.8):s,U=new Pt,D=new k(I[0]-v[0],I[1]-v[1],I[2]-v[2]).normalize();U.position.set(...I),U.quaternion.setFromUnitVectors(new k(0,-1,0),D),p.add(U),ft(U,F,.04,0,-.035,0).scale.set(.58,1.12,1);for(let R=0;R<4;R++){let H=(R-1.5)*.018;h(U,F,[0,-.066,H],[b*-.008,-.108+Math.abs(R-1.3)*.006,H],.0105,.0085)}if(h(U,F,[0,-.03,.034],[b*-.008,-.066,.048],.0115,.0095),t.u&&b>0&&t.tool){let R=C(U,B.steel(),.02,.02,.26,0,-.085,.07)}}h(p,s,[0,.5,-.012],[0,.6,.004],n?.044:.054,n?.043:.052);let M=new Pt;M.position.set(0,.6,.004),M.rotation.set(t.hp||0,t.hy||0,0,"YXZ"),p.add(M);{let b=n?[.008,.034,.056,.068,.073,.0745,.07,.05,.004]:[.008,.046,.066,.074,.077,.078,.073,.053,.004],w=[.008,.045,.076,.089,.094,.097,.092,.068,.004],T=[.055,.045,.02,.01,.006,0,-.006,-.01,-.012],y=u(M,s,b,w,T,0,.252,34);y.material=s,s.side=jt}{let b=new J(new ve(1,14,10),s);b.scale.set(n?.0105:.0135,.026,.016),b.position.set(0,.112,.1),b.rotation.x=-.25,M.add(b);let w=ft(M,s,n?.0125:.0155,0,.094,.107,.78);for(let y of[-1,1]){ft(M,s,.008,y*.011,.093,.1,.8);let m=ft(M,K("eyw",{color:16052714,roughness:.18}),.0145,y*.031,.136,.082,.62);m.scale.x=1.12;let v=ft(M,K("iris",{color:4927260,roughness:.12}),.0072,y*.031,.1355,.0925);v.scale.z=.5;let I=ft(M,Lt("pup",525829,.08),.0038,y*.031,.1355,.0958);I.scale.z=.4;let L=new J(new ve(.0168,16,8,0,6.3,0,1.18),s);if(L.position.set(y*.031,.1375,.0815),L.rotation.x=.42,L.scale.set(1.12,.72,1),M.add(L),n){let U=new J(new xe(.0152,.0016,6,16,2.4),B.black());U.position.set(y*.031,.1375,.0885),U.rotation.z=.37,M.add(U)}for(let U=0;U<4;U++)C(M,a,.0125,n?.0042:.0072,.006,y*(.0155+U*.0102),.1585+Math.sin(U*.9+.4)*.0042-(t.u?(3-U)*.0022:0),.0945-U*U*.0011).rotation.set(-.15,y*U*.13,y*(U<2?.16:-.22));ft(M,s,.022,y*(n?.074:.078),.122,-.004,1.25).scale.set(.38,1.25,.8),n&&ft(M,K("gold2",{color:14725194,metalness:1,roughness:.2}),.005,y*.077,.093,.002)}let T=K(n?"lipf":"lipm",{color:n?12076351:11034702,roughness:n?.3:.55});for(let[y,m,v]of[[.0635,.0045,.0935],[.0565,.0056,.0925]])ft(M,T,1,0,y,v).scale.set(n?.0215:.0235,m,.0065);if(C(M,Lt("mth",4857882,.8),n?.036:.041,.0015,.004,0,.0602,.0975),t.bl)for(let y of[-1,1]){let m=ft(M,K("blush",{color:14698556,transparent:!0,opacity:.42,roughness:.8}),.021,y*.046,.098,.073);m.scale.z=.5}}if(t.u){for(let m of[-1,1]){let v=ft(M,a,1,m*.0155,.0735,.098);v.scale.set(.0185,.0075,.009),v.rotation.z=-m*.22}let b=K("capu",{color:2047331,roughness:.85,side:jt}),w=new J(new ve(.1,28,14,0,6.3,0,1.5),b);w.scale.set(.88,.92,1.08),w.position.set(0,.168,-.006),M.add(w);let T=wt(M,b,.075,.08,.008,0,.176,.085,28);T.rotation.x=.14,T.scale.z=.92;let y=new J(new ve(.094,24,12,0,6.3,.9,1.1),a);y.scale.set(.86,1,1.04),y.position.set(0,.14,-.018),y.rotation.x=-.32,M.add(y)}else if(t.hs!=="b"){let b=new J(new ve(.1,34,20,0,6.3,0,1.62),a);b.scale.set(.875,.98,1.07),b.position.set(0,.156,-.014),b.rotation.x=-.52,M.add(b);let w=De(12);for(let T=0;T<(n?16:22);T++){let y=-1.05+T/(n?15:21)*2.1,m=Math.sin(y)*.068,v=Math.cos(y)*.076+.003,I=.202-Math.abs(y)*.017+w()*.006;h(M,a,[m*.8,.236-Math.abs(y)*.012,v*.52],[m*1.05,I-(n?.002:0),v],.0135,.0075)}for(let T of[-1,1])h(M,a,[T*.074,.175,.012],[T*.077,t.hs==="l"?.1:.118,.008],.013,.006);if(t.hs==="l"){let T=u(M,a,[.045,.075,.088,.094,.092,.086],[.018,.03,.036,.045,.062,.075],[-.085,-.082,-.074,-.062,-.045,-.028],-.13,.2,18);for(let y of[-1,1])h(M,a,[y*.076,.18,0],[y*.09,.05,.006],.021,.02),h(M,a,[y*.09,.05,.006],[y*.084,-.1,.022],.02,.009)}}else{let b=new J(new ve(.096,24,12,0,6.3,1.05,.62),K("stub",{color:new Xt(t.h||"#2e211a"),roughness:.95,transparent:!0,opacity:.28}));b.scale.set(.84,1,1.03),b.position.set(0,.146,-.012),b.rotation.x=-.5,M.add(b)}e.rotation.y=t.y||0;let E=new Pt;return E.add(e),E},bush:i=>{let t=new Pt,e=De(i+60),n=[[0,.24,0,.42,.28,.38],[.36,.17,.1,.28,.2,.28],[-.33,.16,.06,.26,.19,.26]];sr(t,As([10726754,11577189,8364118][i%3]),n,330,.115,i+9);for(let s=0;s<5;s++)Fi(t,cn(),[0,0,0],[(e()-.5)*.7,.35,(e()-.5)*.4],.018,.008);return t}},Lt=(i,t,e,n)=>K("f"+i,Object.assign({color:t,roughness:e??.8},n)),wt=(i,t,e,n,s,r,o,a,c)=>{let l=new J(new ae(e,n,s,c||18),t);return l.position.set(r,o,a),i.add(l),l},ft=(i,t,e,n,s,r,o)=>{let a=new J(new ve(e,16,12),t);return a.scale.y=o||1,a.position.set(n,s,r),i.add(a),a},Se=(i,t,e,n,s,r,o,a)=>{let c=new J(new Js(e,n,a||18),t);return c.position.set(s,r,o),i.add(c),c},$e=()=>K("stone",{color:13087887,roughness:.92,normalMap:gt(ht.tile,2,2),normalScale:new ot(1,1),map:gt(ht.plasC,1,1,!0)}),hi=()=>K("greyst",{color:10130570,roughness:.95,normalMap:gt(ht.bark,1,1),normalScale:new ot(1.2,1.2)}),Qc=()=>Lt("snow",16120060,.7),vo=()=>K("water",{color:3116981,roughness:.08,metalness:.2,normalMap:gt(ht.plas,3,3),normalScale:new ot(1.5,1.5),envMapIntensity:1.4}),jc=(i,t,e)=>{C(i,K("gp"+t,{color:t,roughness:.95,normalMap:gt(ht.leaf,4,3)}),e||6,.12,4.4,0,0,-2.1)},Ms=(i,t,e,n)=>{C(i,K("wood",{color:10843711,roughness:.85,normalMap:gt(ht.bark,1,1)}),.9,.38,.62,t,.25,e);let s=Lt("fr"+n,n,.45),r=De(9);for(let o=0;o<16;o++)ft(i,s,.1,t-.34+o%4*.23,.47+(o>11?.1:0),e-.2+(o>>2)%3*.2+r()*.03)},hl={garden(i,t){jc(i,5077557,6.4);let e=De(5),n=fi(4160052),s=Lt("fl"+t.c,t.c,.5),r=Lt("fl2"+t.c2,t.c2||t.c,.5);for(let a=0;a<5;a++)for(let c=0;c<9;c++){let l=-2.9+c*.72+a%2*.3,h=-.35-a*.8;Ve(i,n,.3,l,.3,h,c+a*9,.8);for(let f=0;f<7;f++){let u=e()*6.3,d=e()*.27;ft(i,f%3?s:r,t.t?.085:.095,l+Math.cos(u)*d,.5+e()*(t.t?.24:.12),h+Math.sin(u)*d+.05,t.t?1.5:.8)}}let o=B.white();for(let a of[-1.3,1.3])Et(i,o,[a,0,.2],[a,2.2,.2],.05);for(let a=0;a<9;a++){let c=a/8*Math.PI,l=-Math.cos(c)*1.3,h=2.2+Math.sin(c)*.9;Ve(i,n,.24,l,h,.2,a),ft(i,s,.13,l+.08,h+.1,.4),ft(i,s,.11,l-.1,h-.06,.4)}return[6.6,3.7]},orchard(i,t){jc(i,7309890,6.4);let e=fi(t.l||5212730),n=Lt("of"+t.c,t.c,.4),s=De(t.c);for(let[r,o,a]of[[-2,-1.2,1],[.5,-2.4,.95],[2.3,-1.1,1.05]]){wt(i,cn(),.1,.17,1.3,r,.65,o),Ve(i,e,.95*a,r,2,o,r*7+20),Ve(i,e,.6,r+.6,1.75,o+.2,5),Ve(i,e,.6,r-.6,1.8,o+.1,8);for(let c=0;c<22;c++){let l=s()*3.14,h=s()*2.2-1;ft(i,n,.12,r+Math.cos(l)*Math.cos(h)*1.12,1.95+Math.sin(h)*.85,o+Math.sin(l)*Math.cos(h)*1+.12)}}return Ms(i,-.9,.1,t.c),Ms(i,.2,.15,t.c),Ms(i,1.2,.05,t.c),[6.6,3.3]},rows(i,t){for(let e=0;e<6;e++){let n=-e*.85,s=e*.38;C(i,Lt("soil",8018488),6.6,.4+s,.85,0,s/2-.05,n-.3);for(let r=0;r<11;r++)Ve(i,fi(t.c),.36,-3+r*.6,s+.4,n-.25,r+e*11,.65)}return Ms(i,0,.35,t.f||6270522),[6.8,3.4]},castle(i,t){let e=$e(),n=[-2.6,2.6];C(i,hi(),7,.9,4,0,.35,-2.2),C(i,e,5.2,2.3,.7,0,1.9,-1.4);for(let r=0;r<9;r++)C(i,e,.36,.35,.72,-2.3+r*.58,3.2,-1.4);for(let r of n){wt(i,e,.85,.95,3.6,r,2.4,-1.3,24);for(let o=0;o<9;o++){let a=o/9*6.28;C(i,e,.28,.35,.28,r+Math.cos(a)*.75,4.35,-1.3+Math.sin(a)*.75)}C(i,B.black(),.14,.6,.1,r,2.9,-.42)}C(i,B.black(),1.1,1.5,.1,0,1.5,-1.03);let s=wt(i,B.black(),.55,.55,.1,0,2.25,-1.03);return s.rotation.x=Math.PI/2,Et(i,B.steel(),[0,3,-1.4],[0,5.3,-1.4],.03),C(i,B.red(),.95,.6,.03,.5,4.95,-1.4),[7.2,5.4]},mosque(i,t){let e=Lt("msq",15130573,.85,{normalMap:gt(ht.plas,2,2)}),n=Lt("dome"+(t.c||0),t.c||6124674,.35,{metalness:.4});C(i,e,4,2.2,3.6,0,1.1,-2.2),ft(i,n,1.6,0,2.2,-2.2);for(let s of[-1.5,1.5])ft(i,n,.55,s,2.2,-.9);Se(i,Lt("gold",14263584,.3,{metalness:.9}),.08,.5,0,4,-2.2);for(let s of t.one?[2.7]:[-2.7,2.7])wt(i,e,.2,.24,4.6,s,2.3,-1.6),wt(i,e,.34,.28,.2,s,3.6,-1.6),Se(i,n,.24,1,s,5.1,-1.6);for(let s=0;s<3;s++){C(i,B.black(),.6,1.1,.06,-1.2+s*1.2,.65,-.38);let r=wt(i,B.black(),.3,.3,.06,-1.2+s*1.2,1.2,-.38);r.rotation.x=Math.PI/2}return t.turq&&Se(i,Lt("turq",2071183,.35),.8,1.6,0,4.1,-2.2,12),[6,5.8]},tower(i,t){let e=t.white?B.white():$e();if(t.k==="clock"){C(i,e,1.9,1.4,1.9,0,.7,-1.2),wt(i,e,.62,.72,2.4,0,2.6,-1.2,8),C(i,e,1.35,1.1,1.35,0,4.3,-1.2);let n=wt(i,B.white(),.42,.42,.08,0,4.3,-.5);n.rotation.x=Math.PI/2,C(i,B.black(),.05,.32,.04,0,4.42,-.44),C(i,B.black(),.24,.05,.04,.1,4.3,-.44),Se(i,Lt("tg",3112308,.4),.95,1.2,0,5.4,-1.2,8);for(let s of[-.95,.95])ft(i,$e(),.32,s,1.6,-.35)}else if(t.k==="light"){wt(i,B.white(),.65,.95,4.2,0,2.1,-1.2,24);for(let n=0;n<2;n++)wt(i,B.red(),.78-n*.12,.84-n*.12,.6,0,1.4+n*1.5,-1.2,24);wt(i,B.dark(),.95,.95,.12,0,4.25,-1.2),wt(i,B.head(),.42,.42,.7,0,4.65,-1.2),Se(i,B.red(),.6,.6,0,5.3,-1.2),C(i,hi(),3.4,.4,3,0,.1,-1.4)}else{wt(i,e,1.15,1.25,4,0,2,-1.4,28);for(let n=0;n<9;n++){let s=n/9*6.28;C(i,B.black(),.24,.5,.24,Math.cos(s)*1.08,3.5,-1.4+Math.sin(s)*1.08)}wt(i,B.dark(),1.38,1.38,.12,0,4.05,-1.4,28),wt(i,e,.95,1,.7,0,4.4,-1.4,24),Se(i,Lt("gt",4940912,.4,{metalness:.4}),1.25,1.9,0,5.7,-1.4,28)}return[4.2,6.8]},ruins(i,t){let e=t.w?Lt("marb",15328214,.6):$e();C(i,e,6.2,.35,3,0,.12,-1.6),[-2.5,-1.25,0,1.25,2.5].forEach((s,r)=>{let o=[3,3,3,1.7,.9][r];wt(i,e,.26,.3,o,s,.3+o/2,-1.2,16),o===3&&C(i,e,.75,.24,.75,s,3.4,-1.2)}),C(i,e,3.4,.5,.8,-1.25,3.75,-1.2);let n=wt(i,e,.28,.28,1.6,1.9,.5,0);return n.rotation.z=1.4,C(i,e,.7,.5,.6,-.4,.45,.1).rotation.y=.5,[6.4,4.4]},gate(i){let t=$e(),e=new ge;e.moveTo(-2.2,0),e.lineTo(-2.2,4.4),e.lineTo(2.2,4.4),e.lineTo(2.2,0),e.lineTo(.85,0),e.lineTo(.85,2.1),e.quadraticCurveTo(.8,2.8,0,3.4),e.quadraticCurveTo(-.8,2.8,-.85,2.1),e.lineTo(-.85,0),e.lineTo(-2.2,0);let n=new Ge(e,{depth:1,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});n.translate(0,0,-1.5),i.add(new J(n,t));for(let s of[-1.5,1.5])for(let r=0;r<5;r++)C(i,r%2?t:hi(),.75,.5,.08,s,.6+r*.75,-.42);for(let s of[-2.6,2.6])wt(i,Lt("brk",10835516,.85,{normalMap:gt(ht.tile,2,4)}),.36,.42,5.4,s,2.7,-1.2),Se(i,Lt("turq",2071183,.35),.4,.7,s,5.7,-1.2);return[6.4,6.2]},chimneys(i,t){let e=Lt("tuff",14466968,.95,{normalMap:gt(ht.bark,1,1),normalScale:new ot(1.4,1.4)}),n=Lt("cap",6113855,.9,{normalMap:gt(ht.bark,1,1)});return(t.n===3?[[-1.7,3.6,-1],[0,4.4,-1.6],[1.8,3.2,-.8]]:[[-2.4,3,-1.2],[-.9,4.4,-2],[.9,3.4,-.9],[2.4,4,-1.9]]).forEach(([s,r,o])=>{Se(i,e,.95,r*1.25,s,r*.6,o,14),Se(i,n,.55,.8,s,r+.25,o,10)}),C(i,B.black(),.4,.7,.1,.9,.9,-.12),ft(i,Lt("bln",14826299,.5),.75,2.6,5.6,-3,1.15),ft(i,Lt("bln2",16761358,.5),.5,-2.7,5.2,-3.4,1.15),C(i,cn(),.3,.22,.3,2.6,4.45,-3),[6.6,6.6]},fall(i,t){let e=hi();for(let n=0;n<9;n++)Ve(i,e,1.1,-3+n*.75,.9+n%3*.2,-2.6,n,1.3);for(let n=0;n<8;n++)Ve(i,e,1,-2.7+n*.8,2.6+n%2*.2,-3,n+20,1.2);for(let n of[-.5,.1,.6])C(i,Lt("fw",15004666,.3,{transparent:!0,opacity:.92}),.55,3.5,.12,n,1.9,-1.5+n*.1);C(i,vo(),6.6,.1,2.6,0,.05,-.4);for(let n=0;n<9;n++)ft(i,Qc(),.24,-.9+n*.24,.18,-1.1,.6);return Ve(i,fi(4885052),.8,-2.8,3.8,-2.4,3),Ve(i,fi(4160828),.8,2.7,3.7,-2.4,6),[6.8,4.8]},lake(i,t){C(i,t.salt?Lt("salda",15986660,.8):Lt("shore",12166010,.9),7,.12,4.4,0,.02,-2),C(i,t.salt?Lt("saldaw",3130582,.08,{normalMap:gt(ht.plas,3,3)}):vo(),6.6,.1,3.2,0,.1,-2.6);for(let a=0;a<7;a++){let c=Lt("hill"+a%2+(t.snow||0),t.snow?14674160:a%2?4155973:5208651);Se(i,c,1.4,1.5+a%3*.6,-3+a,.8,-5,9)}let e=gn.pine(t.snow?4:1);e.position.set(-2.7,0,-.6),e.scale.setScalar(.75),i.add(e);let n=gn.pine(t.snow?4:2);n.position.set(2.8,0,-.9),n.scale.setScalar(.65),i.add(n);let s=new ge;s.moveTo(-.8,0),s.quadraticCurveTo(0,-.3,.8,0),s.lineTo(1,.3),s.lineTo(-1,.3);let r=new Ge(s,{depth:.5,bevelEnabled:!1}),o=new J(r,Lt("boat",12863534,.6));return o.position.set(.3,.25,-2),i.add(o),t.isl&&Ve(i,fi(6986312),.7,-.9,.2,-2.9,4,.3),[7,3.4]},cave(i,t){let e=hi();for(let r=0;r<10;r++)Ve(i,e,1.15,-3+r*.68,.8+r%2*.3,-2.4,r,1.2);for(let r=0;r<8;r++)Ve(i,e,1.05,-2.5+r*.7,2.4,-2.7,r+30,1.1);let n=ft(i,B.black(),1.25,0,.7,-1.2,1.25);n.scale.z=.35;let s=Lt("stl"+(t.c||0),t.c||15324070,.4,{emissive:7031324,emissiveIntensity:.8});for(let r=0;r<7;r++){let o=Se(i,s,.11,.5+r%3*.25,-.75+r*.25,1.65-r%3*.08,-.72);o.rotation.x=Math.PI,Se(i,s,.12,.35+r%2*.2,-.75+r*.25,.2,-.7)}for(let r of[-1.6,1.6])Et(i,cn(),[r,0,0],[r,1.3,0],.05),ft(i,B.head(),.13,r,1.45,0);return[6.8,3.9]},mountain(i,t){let e=hi();Se(i,e,3.3,5.2,.2,2.5,-3.6,9),Se(i,Qc(),1.55,2.4,.2,4,-3.6,9),Se(i,e,1.9,2.8,-2.2,1.3,-2.6,8),Se(i,Qc(),.72,1.05,-2.2,2.25,-2.6,8),Se(i,e,1.6,2.1,2.5,.95,-2.2,8);for(let n=0;n<4;n++){let s=gn.pine(t.snow?4:n);s.scale.setScalar(.42),s.position.set(-2.8+n*1.8,0,-.5-n%2*.4),i.add(s)}return[7,5.4]},heads(i){let t=$e();Se(i,Lt("grv",11050118,.95,{normalMap:gt(ht.bark,3,3)}),3.4,3.4,0,1.6,-3.6,24);for(let[e,n]of[[-2,1],[-.65,1.15],[.75,1.05],[2.1,.95]]){ft(i,t,.5*n,e,.75,-.3,1.25),C(i,t,.16,.34,.2,e,.78,.2);for(let s of[-.17,.17])C(i,B.black(),.13,.05,.03,e+s,.93,.17);C(i,B.black(),.24,.04,.03,e,.48,.17),Se(i,t,.46*n,.8,e,1.65,-.35,12)}return[6,4]},horse(i){let t=K("wood",{color:10843711,roughness:.85,normalMap:gt(ht.bark,1,1)});C(i,t,2.9,1.4,1.3,0,2.5,-1.2);for(let e of[-1.15,1.15])for(let n of[-.75,-1.65])C(i,t,.32,1.9,.32,e,.95,n);C(i,t,.75,1.9,.75,1.5,3.6,-1.2).rotation.z=-.45,C(i,t,1.25,.6,.6,2.25,4.45,-1.2).rotation.z=-.25,C(i,cn(),.2,1.6,.35,1.05,4,-1.2).rotation.z=-.45,C(i,cn(),.16,1.3,.16,-1.6,2.3,-1.2).rotation.z=.35,C(i,t,1.1,.9,1,-.3,3.55,-1.2),C(i,B.black(),.3,.35,.05,-.3,3.6,-.68);for(let e of[-1.15,1.15]){let n=wt(i,cn(),.36,.36,.2,e,.3,-.5);n.rotation.x=Math.PI/2}for(let e=0;e<8;e++)Et(i,t,[-.2,e*.24,.1],[.3,e*.24,.1],.03);return[5.4,5.2]},tpillars(i){let t=$e();C(i,Lt("dirt",11569754,.95),6.6,.12,4,0,.02,-2);for(let e=0;e<9;e++){let n=e/8*3.14;C(i,t,1,.8,.5,Math.cos(n)*2.9,.4,-1.6-Math.sin(n)*1.6).rotation.y=n}for(let[e,n,s]of[[-.8,-1.3,3.4],[.9,-1.3,3.4],[-2.4,-1.2,2.2],[2.5,-1.2,2.2]])C(i,t,.5,s,.32,e,s/2,n),C(i,t,1.35,.6,.4,e,s+.25,n);return[6.6,4.3]},stall(i,t){let e=K("wood",{color:10843711,roughness:.85,normalMap:gt(ht.bark,1,1)}),n=Lt("aw"+t.c,t.c,.7),s=Lt("fd"+t.f,t.f,.4);C(i,e,3.6,.95,1.2,0,.5,-.9),C(i,B.white(),3.75,.08,1.35,0,1,-.9);for(let a of[-1.8,1.8])for(let c of[-.3,-1.6])Et(i,e,[a,0,c],[a,2.6,c],.05);for(let a=0;a<8;a++){let c=C(i,a%2?B.white():n,.5,.06,1.75,-1.75+a*.5,2.65,-.8);c.rotation.x=.28,C(i,a%2?B.white():n,.5,.26,.04,-1.75+a*.5,2.3,.02)}let r=t.k||"pile";if(r==="doner"){Et(i,B.steel(),[0,1,-.8],[0,2.35,-.8],.03);let a=wt(i,s,.4,.22,1,0,1.6,-.8);a.material=Lt("dn",t.f,.5,{normalMap:gt(ht.corr,1,3)}),C(i,Lt("fire",16742944,.5,{emissive:16734736,emissiveIntensity:1.2}),.7,1,.06,0,1.6,-1.35);for(let c of[-1.2,1.2])wt(i,B.white(),.36,.3,.06,c,1.08,-.7),ft(i,s,.2,c,1.16,-.7,.5)}else if(r==="tray")for(let a of[-1.15,0,1.15]){wt(i,B.steel(),.5,.5,.07,a,1.09,-.75,28),wt(i,s,.45,.45,.1,a,1.13,-.75,28);for(let c=0;c<9;c++)ft(i,Lt("top"+(t.t||0),t.t||7319098,.6),.05,a+Math.cos(c*.7)*.28,1.2,-.75+Math.sin(c*.7)*.28)}else if(r==="cup")for(let a=0;a<5;a++)Se(i,Lt("wf",14263386,.8),.15,.4,-1.3+a*.65,1.25,-.6).rotation.x=Math.PI,ft(i,a%2?B.white():s,.19,-1.3+a*.65,1.55,-.6);else for(let a=0;a<3;a++)for(let c=0;c<14;c++)ft(i,s,.13,-1.45+a*1.15+c*.37%.6,1.12+(c>8?.14:0),-1+c*.23%.5);let o=Lt("skin",14262899,.7);return ft(i,o,.2,.9,2,-1.5),wt(i,B.white(),.24,.28,.7,.9,1.5,-1.5),wt(i,B.white(),.21,.17,.2,.9,2.22,-1.5),[4.2,3.2]},market(i,t){return hl.stall(i,{c:t.c,f:t.f}),Ms(i,-1.2,.15,t.f),Ms(i,.1,.2,t.f),[4.2,3.2]},ship(i){C(i,vo(),6.8,.1,3.4,0,.04,-1.6);let t=new ge;t.moveTo(-2.5,.1),t.lineTo(2.3,.1),t.lineTo(3,1.3),t.lineTo(-2.8,1.2);let e=new Ge(t,{depth:1.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.1,bevelSegments:2});e.translate(0,0,-2.1),i.add(new J(e,Lt("hull",1843750,.6))),C(i,B.red(),5,.18,1.2,-.1,.22,-1.55),C(i,B.white(),2.6,.75,.95,-.3,1.6,-1.5),C(i,B.white(),1.1,.6,.85,.5,2.25,-1.5),wt(i,B.black(),.24,.26,1.3,-.6,2.6,-1.5);for(let n of[-2,2])Et(i,cn(),[n,1.2,-1.5],[n,3.9,-1.5],.05);for(let n=0;n<5;n++){let s=wt(i,B.glass(),.12,.12,.05,-1.2+n*.5,1.6,-1);s.rotation.x=Math.PI/2}return C(i,B.red(),.6,.38,.03,2.35,3.65,-1.5),[6.8,4.1]},cat(i){let t=B.white();wt(i,$e(),1.5,1.6,.6,0,.3,-1),ft(i,t,.85,0,1.4,-1,1.15),ft(i,t,.62,0,2.55,-.8,.92);for(let n of[-.36,.36])Se(i,t,.22,.45,n,3.15,-.85,4),ft(i,Lt(n<0?"eb":"ea",n<0?3120096:15771676,.15,{emissive:n<0?1400992:9067008,emissiveIntensity:.5}),.13,n*.72,2.62,-.28),wt(i,t,.16,.18,.9,n,.95,-.35);ft(i,Lt("nose",15241116,.5),.07,0,2.42,-.2);let e=new J(new xe(.75,.16,10,20,2.6),t);return e.position.set(.9,1.2,-1.2),i.add(e),[4,3.6]},rooster(i){wt(i,$e(),1.4,1.5,.6,0,.3,-1);let t=Lt("rb",2761760,.5),e=B.red(),n=Lt("rn",15261896,.6);for(let s of[-.2,.25])wt(i,B.yellow(),.05,.05,.7,s,.95,-1);ft(i,t,.8,0,1.8,-1,.85),wt(i,n,.2,.42,1.1,-.65,2.6,-1).rotation.z=.35,ft(i,n,.27,-.9,3.2,-1),Se(i,B.yellow(),.1,.3,-1.2,3.18,-1).rotation.z=1.57;for(let s=0;s<4;s++)ft(i,e,.12,-1.05+s*.13,3.5-Math.abs(s-1.5)*.05,-1,1.4);ft(i,e,.1,-1.05,2.95,-.95,1.5);for(let s=0;s<6;s++){let r=new J(new xe(.7+s*.08,.06,6,14,2),s%2?Lt("tf",2059605,.35):t);r.position.set(.55,1.6+s*.07,-1+(s-3)*.05),r.rotation.z=-.3,i.add(r)}return[4,3.9]},terraces(i){let t=Lt("trv",16052714,.7,{normalMap:gt(ht.plas,3,3),normalScale:new ot(2,2)}),e=Lt("trw",7327974,.08);for(let n=0;n<5;n++)for(let s=0;s<4-(n>2?1:0);s++){let r=-2.4+s*1.6+n%2*.6,o=.3+n*.55,a=-.3-n*.8,c=.95;wt(i,t,c,c*.75,.55+o,r,o/2,a,20),wt(i,e,c*.86,c*.86,.06,r,o+.29,a,20)}return[7,3.6]},beach(i,t){C(i,Lt("sand",15127456,.95),7,.12,1.8,0,.02,-.5),C(i,Lt("sea",2074048,.08,{normalMap:gt(ht.plas,3,3)}),7,.1,3,0,.03,-2.8);for(let n=0;n<5;n++)Ve(i,hi(),1,-3.2+(n>2?n*1.35:n*.7),.9,-4.1,n,1.6);for(let[n,s]of[[-1.4,15022139],[1.5,16761358]]){Et(i,B.white(),[n,0,-.5],[n,2,-.5],.04);let r=Se(i,Lt("um"+s,s,.7,{side:jt}),1.05,.5,n,2.05,-.5,10);r.rotation.z=.08,C(i,B.white(),.5,.12,1.3,n+.5,.3,-.3)}let e=gn.palm(1);return e.scale.setScalar(.85),e.position.set(2.9,0,-1.2),i.add(e),[7,4.6]},house(i,t){for(let[e,n]of[[-1.7,0],[1.75,1]]){let s=Lt("sfw",15854816,.9),r=Lt("sfb",6109732,.8),o=Lt("sfr",10831919,.75,{normalMap:gt(ht.tile,2,1)});C(i,$e(),2.7,1.3,2.6,e,.65,-1.7),C(i,s,3.1,2.4,2.9,e,2.5,-1.6);let a=Se(i,o,2.5,1.1,e,4.2,-1.6,4);a.rotation.y=Math.PI/4;for(let c=0;c<2;c++)for(let l=0;l<4;l++)C(i,r,.5,.86,.06,e-1.1+l*.73,2+c*1.05,-.14),C(i,B.glass(),.38,.72,.08,e-1.1+l*.73,2+c*1.05,-.13);C(i,r,.8,1.2,.06,e,.6,-.38)}return[7,4.8]},bridge(i){let t=$e(),e=new ge;e.moveTo(-3.3,0),e.lineTo(-3.3,1),e.lineTo(0,2.6),e.lineTo(3.3,1),e.lineTo(3.3,0),e.lineTo(1.7,0),e.absarc(0,0,1.7,0,Math.PI,!1),e.lineTo(-3.3,0);let n=new Ge(e,{depth:1.2,bevelEnabled:!1});n.translate(0,0,-2),i.add(new J(n,t)),C(i,vo(),7,.08,2.6,0,.04,-.9);for(let s of[-2.6,2.6])wt(i,t,.2,.24,2.2,s,2.3,-.9);return Ve(i,fi(6065982),.7,-3.1,.4,-.2,2),Ve(i,hi(),.5,2.6,.1,0,2),[7,3.7]},tombs(i){let t=Lt("ahl",10902076,.9,{normalMap:gt(ht.tile,1,3)});jc(i,8358474,6.6);for(let e=0;e<3;e++)for(let n=0;n<5;n++){let s=2.4-e*.2+(n*7+e)%3*.35;C(i,t,.62,s,.2,-2.6+n*1.3+e%2*.4,s/2,-.3-e*1.3),C(i,$e(),.4,s*.6,.03,-2.6+n*1.3+e%2*.4,s*.5,-.18-e*1.3)}return[6.8,3.4]},pool(i,t){C(i,$e(),6,.6,3.6,0,.3,-1.8),C(i,Lt("plw",5749193,.06),5.2,.06,2.8,0,.61,-1.8);for(let e=0;e<9;e++)ft(i,Lt("stm",16777215,1,{transparent:!0,opacity:.35}),.4+e%3*.16,-2+e*.5,1.1+e%3*.4,-1.8-e%2*.6);for(let e of[-2.6,2.6])wt(i,$e(),.2,.24,2.4,e,1.4,-3.3);return C(i,$e(),6,.4,.5,0,2.8,-3.3),[6.4,3.2]},pots(i,t){let e=K("wood",{color:10843711,roughness:.85});for(let n=0;n<3;n++){C(i,e,4.6,.1,.8,0,.5+n*1.05,-.8);for(let s=0;s<5;s++){let r=Lt("pt"+t.c+s%2,s%2?15921386:t.c,.2),o=-1.8+s*.9,a=.85+n*1.05;if((s+n)%3===0){let c=wt(i,r,.36,.36,.06,o,a+.05,-.75,24);c.rotation.x=1.35,ft(i,Lt("ptc",13187630,.3),.12,o,a+.05,-.68,.9)}else ft(i,r,.24,o,a,-.8,1.15),wt(i,r,.12,.09,.26,o,a+.33,-.8)}}for(let n of[-2.3,2.3])C(i,e,.12,3.4,.8,n,1.7,-.8);return[5,3.6]}},n0=(i,t,e,n,s,r,o,a,c,l)=>{let h=re(512,Math.round(512*n/e)),f=h.getContext("2d"),u=h.height;f.fillStyle=a,f.fillRect(0,0,512,u),f.strokeStyle=c,f.lineWidth=6,f.strokeRect(9,9,494,u-18),f.fillStyle=c;let d=u*.58;f.font="700 "+d+"px OS,AK,Georgia,serif";let x=f.measureText(t).width;x>440&&(f.font="700 "+d*440/x+"px OS,AK,Georgia,serif"),f.textAlign="center",f.textBaseline="middle",f.fillText(t,256,u*.54);let _=new me(h);_.colorSpace=se,_.anisotropy=4;let g=new J(new ke(e,n),new Jt({map:_,roughness:.6,emissive:16777215,emissiveMap:_,emissiveIntensity:ln?.75:0}));g.position.set(s,r,o),i.add(g),C(i,K("wood3",{color:5913122,roughness:.8}),e+.12,n+.12,.06,s,r,o-.04)},ar=()=>K("wood3",{color:5913122,roughness:.8}),Ro=()=>K("wood4",{color:11041608,roughness:.75,normalMap:gt(ht.corr,3,1),normalScale:new ot(.6,.6)});function rl(i,t,e,n){let s=ar();for(let r of[-1,1])for(let o of[-1,1])Et(i,s,[t+r*.15,0,e+o*.15],[t+r*.11,.42,e+o*.11],.018);C(i,Ro(),.36,.045,.36,t,.43,e),C(i,K("kilim"+(n||0),{color:[11022890,3108728,13208095][n||0],roughness:.95,normalMap:gt(ht.corr,4,1)}),.34,.04,.34,t,.465,e)}function ol(i,t,e,n){let s=Re.tgl||(Re.tgl=new We({color:11023119,roughness:.05,transparent:!0,opacity:.88,clearcoat:1}));wt(i,K("porc",{color:16514040,roughness:.1}),.055,.045,.012,t,e+.008,n,24),wt(i,s,.024,.02,.03,t,e+.03,n,18),wt(i,s,.019,.024,.02,t,e+.054,n,18),wt(i,s,.027,.019,.032,t,e+.08,n,18);let r=new J(new xe(.027,.002,6,20),B.white());r.rotation.x=Math.PI/2,r.position.set(t,e+.098,n),i.add(r)}function rg(i,t,e,n,s,r){let o=K("porc",{color:16514040,roughness:.1}),a=K("yem"+r,{color:new Xt(r),roughness:.45,normalMap:gt(ht.bark,2,2),normalScale:new ot(.8,.8)}),c=K("grn",{color:6064702,roughness:.9}),l=K("domt",{color:13185574,roughness:.3});if(s==="c"){let h=new J(new ve(.105,26,12,0,6.3,1.57,1.57),o);h.position.set(t,e+.085,n),h.scale.y=.8,h.material.side=jt,i.add(h),wt(i,a,.097,.097,.006,t,e+.074,n,26);for(let f=0;f<5;f++)ft(i,f%2?c:l,.009,t+Math.cos(f*1.3)*.05,e+.079,n+Math.sin(f*1.3)*.05);wt(i,o,.13,.11,.012,t,e+.006,n,26);return}if(wt(i,o,.165,.12,.02,t,e+.01,n,32),s==="t")for(let h=0;h<6;h++){let f=C(i,a,.062,.042,.062,t-.07+h%3*.07,e+.043,n-.035+Math.floor(h/3)*.07);f.rotation.y=.4,ft(i,c,.011,t-.07+h%3*.07,e+.067,n-.035+Math.floor(h/3)*.07)}else if(s==="b"){let h=ft(i,a,.13,t,e+.028,n,.2);h.scale.x=1.15;for(let f=0;f<9;f++)ft(i,f%3?l:c,.013,t+Math.cos(f*2.4)*.07,e+.052,n+Math.sin(f*2.4)*.05)}else if(s==="p")ft(i,a,.1,t-.02,e+.025,n,.55),ft(i,K("pilav",{color:15854290,roughness:.9,normalMap:gt(ht.bark,4,4)}),.06,t+.09,e+.03,n+.02,.7),ft(i,c,.02,t,e+.085,n);else{for(let f=0;f<3;f++){let u=new J(new ae(.021,.021,.2,14),a);u.rotation.set(0,.25,Math.PI/2),u.position.set(t-.015,e+.04,n-.05+f*.045),i.add(u)}ft(i,K("pilav",{color:15854290,roughness:.9,normalMap:gt(ht.bark,4,4)}),.045,t+.09,e+.03,n+.06,.7);for(let[f,u]of[[-.09,.09],[-.05,.11]])ft(i,l,.026,t+f,e+.032,n+u,.8);let h=ft(i,c,.016,t+.1,e+.035,n-.06,.7);h.scale.x=3}}function ws(i,t,e,n){n=n||{};let s=ar();for(let a of[-1,1])for(let c of[-1,1])Et(i,s,[t+a*.34,0,e+c*.34],[t+a*.32,.7,e+c*.32],.026);C(i,Ro(),.86,.04,.86,t,.71,e);let r=Re.ekose||(Re.ekose=(()=>{let a=re(128),c=a.getContext("2d");c.fillStyle="#f4efe2",c.fillRect(0,0,128,128),c.fillStyle="rgba(178,40,32,.55)";for(let l=0;l<8;l+=2)c.fillRect(l*16,0,16,128),c.fillRect(0,l*16,128,16);return new Jt({map:gt(a,1,1,!0),roughness:.9})})());if(C(i,r,.9,.014,.9,t,.737,e),n.cl!==0)for(let a of[-1,1])C(i,r,.9,.16,.008,t,.66,e+a*.45),C(i,r,.008,.16,.9,t+a*.45,.66,e);let o=.744;if(n.t&&(ol(i,t-.2,o,e+.16),n.t>1&&ol(i,t+.26,o,e+.18)),n.d){rg(i,t-.02,o,e+.06,n.d,n.dc||"#a8502a");let a=K("ekmek",{color:13208133,roughness:.85});C(i,Ro(),.2,.05,.14,t+.28,o+.025,e-.2);for(let c=0;c<4;c++){let l=ft(i,a,.05,t+.22+c*.04,o+.07,e-.2,1);l.scale.x=.35}}wt(i,K("tuz",{color:15263972,roughness:.2}),.016,.02,.06,t+.05,o+.03,e-.3,12)}Object.assign(hl,{kahve(i,t){let e=ar(),n=Ro();C(i,K("tas",{color:11049862,roughness:.95,normalMap:gt(ht.tile,5,3)}),7.4,.08,4.4,0,0,-1.6);for(let a of[-3.3,0,3.3])for(let c of[.1,-3.4])C(i,e,.14,2.9,.14,a,1.45,c);for(let a of[.1,-3.4])C(i,e,7.2,.16,.16,0,2.95,a);for(let a=0;a<12;a++)C(i,e,.08,.1,4,-3.3+a*.6,3.08,-1.65);let s=[];for(let a=0;a<9;a++)s.push([-3.3+a*.83,3.25+a%2*.1,-.5-a%3*1.1,.62,.22,.7]);s.push([-3.35,2.2,.1,.28,.95,.28],[3.35,2.4,.1,.28,.75,.28]),sr(i,As(8826194),s,900,.17,5);let r=Lt("uzum",5909084,.35);for(let a=0;a<7;a++)for(let c=0;c<9;c++)ft(i,r,.04,-2.8+a*.95+c*7%3*.035-.03,2.82-Math.floor(c/3)*.06,-.3-a%3*.7);C(i,new Jt({color:15326400,map:gt(ht.wallC,1,1,!0),roughness:.95}),3,2.5,.2,1.7,1.25,-3.3),C(i,n,2.6,1,.6,1.7,.52,-2.5);let o=K("bakir",{color:12876346,metalness:.9,roughness:.25});wt(i,o,.2,.16,.5,1.1,1.27,-2.5,28),ft(i,o,.2,1.1,1.52,-2.5,.6),wt(i,B.white(),.1,.12,.16,1.1,1.72,-2.5,20);for(let a=0;a<6;a++)ol(i,1.6+a*.16,1.03,-2.4);ws(i,-2,-.9,{t:2}),ws(i,.2,-1.5,{t:1}),ws(i,-1.2,-2.6,{});for(let[a,c,l]of[[-2.75,-.9,0],[-1.25,-.8,1],[-.5,-1.5,2],[.95,-1.4,0],[-1.9,-2.6,1],[-.45,-2.6,2]])rl(i,a,c,l);for(let a=0;a<14;a++)ft(i,K("ampul",{color:16773312,emissive:16762976,emissiveIntensity:1.6}),.045,-3.2+a*.49,2.72-Math.sin(a/13*Math.PI*2)*.05-.06,.16);return n0(i,t.t||"\xC7ay Bah\xE7esi",2.6,.62,0,3.5,.2,"#2f6b45","#f3e4c3"),[7.4,4.1]},lokanta(i,t){let e=new Jt({color:15124378,map:gt(ht.wallC,1,1,!0),normalMap:gt(ht.plas,3,2),roughness:.95}),n=K("kirem",{color:11882798,roughness:.8,map:gt(ht.tileC,4,2,!0),normalMap:gt(ht.tile,4,2),normalScale:new ot(1.6,1.6)}),s=K(ln?"winL":"winD",ln?{color:16767370,emissive:16762206,emissiveIntensity:1.6}:{color:2505288,roughness:.08,metalness:.3,envMapIntensity:1.4});C(i,e,6.6,3,3.6,0,1.5,-3);for(let c of[-1,1]){let l=C(i,n,7.3,.12,2.5,0,3.55,-3+c*1.05);l.rotation.x=c*.5}C(i,K("brick",{color:10116936,roughness:.9,normalMap:gt(ht.tile,2,2)}),.5,1.6,.5,2.3,4.2,-3.6);for(let c of[-2.1,2])C(i,B.white(),1.9,1.5,.1,c,1.6,-1.18),C(i,s,1.7,1.3,.1,c,1.6,-1.15),C(i,B.white(),.05,1.3,.05,c,1.6,-1.08);C(i,ar(),1,2.1,.1,0,1.05,-1.16),C(i,s,.6,.9,.05,0,1.45,-1.1);let r=K("tent2",{color:11875372,roughness:.9,normalMap:gt(ht.corr,6,1)}),o=C(i,r,6.7,.05,1.5,0,2.62,-.55);o.rotation.x=.3,C(i,K("tas",{color:11049862,roughness:.95,normalMap:gt(ht.tile,5,3)}),7.2,.08,2.6,0,0,.1),ws(i,-2.2,.35,{d:"k",dc:"#8a4424",t:1}),ws(i,2.1,.3,{d:"c",dc:"#d88a2a",t:1});for(let[c,l,h]of[[-2.95,.3,0],[-1.45,.35,1],[1.35,.3,2],[2.85,.3,0]])rl(i,c,l,h);let a=[];for(let c of[-3.2,.75,3.3])wt(i,Lt("saksi",11031598,.85),.2,.15,.36,c,.2,-.75,18),a.push([c,.62,-.75,.26,.28,.26]);return sr(i,As(9417818),a,160,.12,8),n0(i,t.t||"Lokanta",3,.7,0,3.4,.25,"#b5342c","#f8e8c4"),[7.4,5.2]}});var og={masa(i,t){return ws(i,0,0,t),[.75,1.15]},tabure(i,t){return rl(i,0,0,t.c||0),[.35,.6]},cadir(i,t){let e=(t.p==null?8:t.p)/8,n=K("cadirb",{color:13136938,roughness:.9,side:jt,normalMap:gt(ht.plas,4,3),normalScale:new ot(1.2,1.2)}),s=K("cadiri",{color:3809296,roughness:1,side:jt}),r=.12+1.42*e,o=1.35,a=2.3,c=[],l=(g,p,A)=>c.push(...g,...p,...A),h=9;for(let g of[-1,1])for(let p=0;p<h;p++)for(let A=0;A<h;A++){let S=(T,y)=>{let m=Math.sin(T*Math.PI)*Math.sin(y*Math.PI)*.09*(1.4-e);return[g*o*(1-y)-g*m,r*y-m*.6+.01,-a*T]},M=S(p/h,A/h),E=S((p+1)/h,A/h),b=S((p+1)/h,(A+1)/h),w=S(p/h,(A+1)/h);l(M,E,b),l(M,b,w)}let f=new ye;f.setAttribute("position",new Zt(new Float32Array(c),3)),f.setAttribute("uv",new Zt(new Float32Array(c.length/3*2).map((g,p)=>c[Math.floor(p/2)*3+(p%2?1:2)]*.6),2)),f.computeVertexNormals(),i.add(new J(f,n));let u=[],d=[-o,.01,-a,o,.01,-a,0,r,-a];u.push(...d,-o,.01,0,-.42,.01,.02,0,r,0,o,.01,0,.42,.01,.02,0,r,0);let x=new ye;x.setAttribute("position",new Zt(new Float32Array(u),3)),x.setAttribute("uv",new Zt(new Float32Array(18),2)),x.computeVertexNormals(),i.add(new J(x,n));let _=new ye;if(_.setAttribute("position",new Zt(new Float32Array([-.42,.01,-.05,.42,.01,-.05,0,r*.985,-.05]),3)),_.computeVertexNormals(),i.add(new J(_,s)),e>.4){Et(i,ar(),[0,0,.03],[0,r+.12,.03],.022);for(let g of[-1,1])Et(i,B.white(),[0,r,0],[g*1.75,0,.7],.007),Et(i,B.steel(),[g*1.75,0,.7],[g*1.8,.14,.74],.014)}return i.rotation.y=-.5,[2.3,1.95]},odun(i){let t=cn();for(let e=0;e<11;e++){let n=e/11*6.283,s=ft(i,K("tas2",{color:9143160,roughness:.95,normalMap:gt(ht.bark,1,1)}),.11,Math.cos(n)*.46,.05,Math.sin(n)*.46,.75);s.rotation.y=e}for(let e=0;e<6;e++){let n=e/6*6.283;Fi(i,t,[Math.cos(n)*.36,.05,Math.sin(n)*.36],[Math.cos(n)*.03,.4,Math.sin(n)*.03],.055,.04)}return ft(i,Lt("kor",16738840,.6,{emissive:16730632,emissiveIntensity:1.6}),.2,0,.05,0,.45),[.62,.6]},demlik(i){let t=K("emaye",{color:3104646,roughness:.25});for(let n of[-1,1])Et(i,B.dark(),[n*.5,0,0],[0,1.15,0],.016);Et(i,B.dark(),[0,0,-.4],[0,1.15,0],.016),Et(i,B.dark(),[0,1.1,0],[0,.82,0],.006),ft(i,t,.14,0,.62,0,.92),wt(i,t,.07,.09,.05,0,.75,0,20),ft(i,B.black(),.02,0,.79,0),Et(i,t,[.11,.6,0],[.24,.72,0],.02);let e=new J(new xe(.11,.009,8,24,3.14),B.black());return e.position.set(0,.74,0),i.add(e),[.6,1.25]},kutuk(i){let t=new J(new ae(.2,.22,1.3,20),cn());t.rotation.z=Math.PI/2,t.position.set(0,.2,0),i.add(t);for(let e of[-1,1]){let n=new J(new Ln(.2,22),K("kesit",{color:13212258,roughness:.85}));n.rotation.y=e*Math.PI/2,n.position.set(e*.652,.2,0),i.add(n)}return[.8,.5]}};gn.sm=(i,t)=>{let e=new Pt;return e.userData.E=og[t.k](e,t),e};var ag={};gn.scene=(i,t)=>{let e=new Pt,n=hl[t.k](e,t.o||{});return ag[t.k]=n,e.userData.W=5,e.userData.S=n,e};var i0={canavar:{d:1513498,t:9314074,l:15131352},emektar:{d:2827812,t:8014376,l:14208436},sport:{d:1381655,t:10361631,l:1842464},cabrio:{d:1776154,t:9067062,l:2237221},bus:{d:3817544,t:5857900,l:13225168},van:{d:3027254,t:5002075,l:12895944},def:{d:2303273,t:7304572,l:12434098}};function cg(i,t,e,n,s,r){let o=s||-1,a=new Pt,c=new Ii;c.environment=or,c.environmentIntensity=n?.35:.8;let l=new ci(16773336,n?.12:2.1);l.position.set(-2,5,-3),c.add(l);let h=new ci(16771532,n?.1:.55);h.position.set(1,1.5,4),c.add(h),c.add(new Ui(13624063,4865072,n?.12:.5));let f=.577,u=(R,H)=>R*f*i*H,d=(R,H)=>R*f*H,x=K("chr",{color:15133164,roughness:.12,metalness:1}),_=K("ivory",{color:15327172,roughness:.35}),g=Xe(e,{roughness:.38}),p=new Jt({color:2892059,roughness:.62,normalMap:gt(ht.plas,14,5),normalScale:new ot(2.2,2.2)}),A=new Jt({color:14273970,roughness:.95,normalMap:gt(ht.plas,10,10),normalScale:new ot(1.4,1.4)}),S=re(1024,128),M=S.getContext("2d");M.fillStyle="#6b3c1e",M.fillRect(0,0,1024,128);let E=De(31);for(let R=0;R<150;R++){let H=E()*128,W=E()*6;M.strokeStyle=E()<.55?"rgba(38,17,7,"+(.12+E()*.3)+")":"rgba(190,120,66,"+(.08+E()*.2)+")",M.lineWidth=.6+E()*2.2,M.beginPath();for(let G=0;G<=1024;G+=16)M.lineTo(G,H+Math.sin(G*.006+W)*7+Math.sin(G*.021+W*2)*2.2);M.stroke()}for(let R=0;R<4;R++){let H=E()*1024,W=30+E()*70;for(let G=9;G>0;G--)M.strokeStyle="rgba(40,18,8,.32)",M.beginPath(),M.ellipse(H,W,G*4.6,G*1.9,.05,0,7),M.stroke()}let b=new me(S);b.colorSpace=se;let w=new We({map:b,roughness:.34,clearcoat:1,clearcoatRoughness:.12}),T=4.6,y=(R,H,W,G,ct,yt,X)=>{let et=new J(new ke(H,W),R);return et.position.set(G,ct,yt),et.rotation.x=X||0,a.add(et),et};{let R=new ge;R.moveTo(1.1,-.37),R.quadraticCurveTo(2,-.35,2.55,-.6),R.lineTo(1.1,-.9);let H=xn(R,1.72,.1,6);a.add(new J(H,g)),C(a,x,.014,.012,1.25,0,-.352,-1.75).rotation.x=-.05;for(let W of[-.75,.2])Et(a,B.black(),[W,-.36,-1.32],[W+.62,-.31,-1.3],.007);for(let W=0;W<26;W++)C(a,B.black(),.05,.004,.05,-1.05+W*.084,-.372,-1.16)}let m=a;{let R=new Pt;R.position.y=.13,m.add(R);let H=(W,G,ct,yt,X,et,nt)=>{let tt=new J(new ke(G,ct),W);return tt.position.set(yt,X,et),tt.rotation.x=nt||0,R.add(tt),tt};{let W=new ge;W.moveTo(1.06,-.47),W.quadraticCurveTo(1,-.405,.88,-.39),W.quadraticCurveTo(.755,-.38,.745,-.415),W.quadraticCurveTo(.74,-.448,.775,-.452),W.lineTo(1.06,-.6),R.add(new J(xn(W,T,.02,3),p));let G=new ge;G.moveTo(1,-.44),G.lineTo(.775,-.445),G.lineTo(.755,-.6),G.quadraticCurveTo(.75,-.66,.8,-.68),G.lineTo(1,-.72),R.add(new J(xn(G,T,.01,2),g))}C(R,w,T,.062,.012,0,-.507,-.758).rotation.x=.13;for(let W of[-.472,-.543])C(R,x,T,.0055,.016,0,W,-.754).rotation.x=.13;for(let W=0;W<130;W++)C(R,_,.016,.003,.004,-2.2+W*.034,-.4,-.742);{let W=-o*.2,G=-.507,ct=-.738,yt=re(512,128),X=yt.getContext("2d"),et=X.createLinearGradient(0,0,0,128);et.addColorStop(0,"#f6e8bd"),et.addColorStop(1,"#e2c27c"),X.fillStyle=et,X.fillRect(0,0,512,128),X.fillStyle="#3a2a16",X.font="700 30px AK,Arial,sans-serif",X.textAlign="center",["55","70","90","110","140","160"].forEach((vt,pt)=>X.fillText(vt,50+pt*82,44)),["88","92","96","100","104","108"].forEach((vt,pt)=>X.fillText(vt,50+pt*82,112));for(let vt=0;vt<50;vt++)X.fillRect(14+vt*10,58,2,vt%5?8:16);X.fillStyle="#c22018",X.fillRect(318,6,5,116);let nt=new me(yt);nt.colorSpace=se;let tt=new Pt;tt.position.set(W,G,ct),tt.rotation.x=.13-.13,R.add(tt),C(tt,x,.33,.088,.02,0,0,0),C(tt,K("rface",{color:1381135,roughness:.4}),.318,.076,.024,0,0,0);let xt=new J(new ke(.168,.036),new Jt({map:nt,emissive:16777215,emissiveMap:nt,emissiveIntensity:n?.75:.12,roughness:.3}));xt.position.set(0,.014,.0135),tt.add(xt);for(let vt=0;vt<5;vt++)C(tt,_,.027,.014,.014,-.066+vt*.033,-.022,.016);for(let vt of[-1,1]){let pt=wt(tt,x,.022,.025,.022,vt*.124,0,.022,28);pt.rotation.x=Math.PI/2;let Dt=wt(tt,_,.013,.014,.034,vt*.124,0,.022,20);Dt.rotation.x=Math.PI/2}}for(let W=0;W<4;W++){let G=-o*.2-.11+W*.075,ct=wt(R,x,.007,.007,.03,G,-.595,-.74,12);ct.rotation.x=Math.PI/2;let yt=wt(R,W===3?B.black():_,.0145,.0125,.017,G,-.595,-.718,20);yt.rotation.x=Math.PI/2}{C(R,B.black(),.62,.003,.004,1.05,-.565,-.749),C(R,B.black(),.003,.09,.004,.74,-.61,-.748);let W=wt(R,x,.017,.017,.016,1.05,-.6,-.742,24);W.rotation.x=Math.PI/2;let G=re(512,128),ct=G.getContext("2d");ct.font="italic 700 92px Georgia,'Times New Roman',serif",ct.textAlign="center",ct.textBaseline="middle",ct.fillStyle="#f3f5f6",ct.strokeStyle="#4c5358",ct.lineWidth=5;let yt=r==="tosba"?"Tosba\u011Fa":"Emektar";ct.strokeText(yt,256,64),ct.fillText(yt,256,64);let X=new me(G);X.colorSpace=se,H(new Jt({map:X,transparent:!0,metalness:.6,roughness:.25}),.2,.05,.86,-.507,-.744)}for(let W of[-o*.5,o*.95]){let G=new Pt;G.position.set(W,-.507,-.742),R.add(G);let ct=new J(new xe(.036,.006,10,36),x);G.add(ct);let yt=wt(G,B.black(),.034,.034,.012,0,0,-.002,30);yt.rotation.x=Math.PI/2;for(let X=-2;X<=2;X++)C(G,K("vfin",{color:3882819,roughness:.4,metalness:.6}),2*Math.sqrt(.00116-X*X*15e-5),.003,.01,0,X*.012,.006)}{let W=re(256),G=W.getContext("2d");G.translate(128,128),G.strokeStyle=G.fillStyle="#fffdf5",G.lineWidth=5;for(let X of[30,62,92])G.beginPath(),G.arc(0,0,X,0,7),G.stroke();for(let X=0;X<18;X++){let et=X/18*6.283;G.beginPath(),G.moveTo(Math.cos(et)*30,Math.sin(et)*30),G.lineTo(Math.cos(et)*92,Math.sin(et)*92),G.stroke(),G.beginPath(),G.arc(Math.cos(et)*105,Math.sin(et)*105,15,0,7),G.stroke(),G.beginPath(),G.arc(Math.cos(et)*77,Math.sin(et)*77,7,0,7),G.fill()}G.beginPath(),G.arc(0,0,20,0,7),G.fill();let ct=new me(W);ct.colorSpace=se;let yt=H(new Jt({map:ct,transparent:!0,roughness:.95,side:jt}),.34,.24,-.62,-.383,-.87,-1.4)}ft(R,B.yellow(),.024,-.62,-.362,-.87,.85),ft(R,Lt("duck",16761358,.4),.016,-.62,-.33,-.862);{let W=Se(R,B.amber(),.007,.016,-.62,-.331,-.844);W.rotation.x=1.57}}{let R=a;{let H=new Pt;H.position.x=o*.26*f*i*.735,R.add(H);{let G=d(-.71,.735),ct=new ge;ct.moveTo(-.225,-.088),ct.lineTo(-.222,.045),ct.quadraticCurveTo(-.215,.094,-.16,.096),ct.lineTo(.16,.096),ct.quadraticCurveTo(.215,.094,.222,.045),ct.lineTo(.225,-.088),ct.lineTo(-.225,-.088);let yt=new Ge(ct,{depth:.2,bevelEnabled:!0,bevelSize:.01,bevelThickness:.012,bevelSegments:4,curveSegments:14}),X=new J(yt,p);X.position.set(0,G,-.735-.19),H.add(X);let et=new J(yt.clone(),new Jt({color:1709330,roughness:.5,normalMap:gt(ht.plas,8,8)}));et.scale.set(.93,.88,.02),et.position.set(0,G,-.735+.024),H.add(et);let nt=f*.735,tt=.02*nt;for(let[xt,vt]of[[0,7.4],[-15.5,6.2],[15.5,6.2]]){let pt=new J(new xe(vt*tt*1.02,.0042,10,56),x);pt.position.set(xt*tt,G,-.735+.03),H.add(pt)}for(let xt of[-7.9,7.9])for(let vt of[6.3,-6.2]){let pt=wt(H,x,.0036,.0036,.004,xt*tt*1,G+vt*tt,-.705,12);pt.rotation.x=Math.PI/2}}for(let W of[-1,1])Et(H,x,[W*.1,-.4,-.7],[W*.29,-.345,-.66],.006),ft(H,_,.014,W*.295,-.344,-.659)}}for(let R of[-1,1]){let H=C(a,g,.1,.05,1.1,R*u(1,.62),-.33,-.35);H.rotation.y=R*-.35;let W=C(a,p,.12,.2,1.1,R*u(1.04,.62),-.455,-.35);W.rotation.y=R*-.35;let G=C(a,x,.012,.008,.9,R*u(.94,.62),-.305,-.35);G.rotation.y=R*-.35}let v=1,I=u(.95,v),L=u(.84,.62);for(let R of[-1,1])Et(a,g,[R*I,-.45,-v-.02],[R*L,.4,-.64],.027),Et(a,A,[R*I*1.03,-.45,-v+.03],[R*L*1.03,.4,-.6],.03),Et(a,B.black(),[R*I*.985,-.42,-v-.03],[R*L*.985,.37,-.66],.008);{let R=C(a,A,5,.05,.7,0,d(1.035,.62),-.45);R.rotation.x=.05,C(a,x,5,.006,.01,0,d(.985,.7),-.7);for(let H of[-1,1]){let W=new J(new Ne(.4,.016,.13),A);W.position.set(H*.34,d(.965,.66),-.66),W.rotation.x=-.3,a.add(W),Et(a,x,[H*.14,d(.99,.68),-.7],[H*.54,d(.99,.68),-.7],.004)}}Et(a,x,[0,.42,-.8],[0,d(.83,.8),-.8],.008),c.add(a);let F=Math.min(1e3,t),U=Math.round(F*i);Ce.setSize(U,F,!1),Ce.setClearColor(0,0);let D=new ze(60,i,.05,20);D.updateMatrixWorld(),Ce.render(c,D);let V=re(U,F);return V.getContext("2d").drawImage(Ce.domElement,0,0),Qe(a),V}function lg(i,t,e,n,s,r){if(e==="emektar"||e==="tosba"||e==="canavar")return cg(i,t,n,s,r,e);let o=new Pt,a=i0[e]||i0.def,c=new Ii;c.environment=or,c.environmentIntensity=s?.5:.75;let l=new ci(16773336,s?.15:1.9);l.position.set(-2,5,-4),c.add(l),c.add(new Ui(13624063,4208687,s?.12:.55));let h=.577,f=(m,v)=>m*h*i*v,u=(m,v)=>m*h*v,d=new Jt({color:a.d,roughness:.82,normalMap:gt(ht.plas,10,4),normalScale:new ot(1.6,1.6)}),x=e==="emektar"?new We({color:a.t,roughness:.35,clearcoat:.8,normalMap:gt(ht.bark,.4,4),normalScale:new ot(.3,.3)}):new Jt({color:a.t,roughness:.32,metalness:e==="sport"?.2:.75}),_=new Jt({color:a.l,roughness:.95,normalMap:gt(ht.plas,8,8)}),g=e==="bus",p=4.6;if(!g){let m=Xe(n),v=new ge,I=e==="van"?.5:1;v.moveTo(1.1,-.36),v.lineTo(1.25,-.34),v.quadraticCurveTo(1.9,-.36,1.25+1.35*I,-.62),v.lineTo(1.1,-.9);let L=xn(v,1.75,.1,5);o.add(new J(L,m));for(let F of[-.42,.42]){let U=C(o,m,.05,.03,1*I,F,-.345,-1.25-.5*I);U.rotation.x=-.1}}{let m=new ge;m.moveTo(1.3,-.44),m.quadraticCurveTo(1,-.36,.86,-.355),m.quadraticCurveTo(.76,-.36,.74,-.42),m.lineTo(.72,-.5),m.lineTo(.62,-.56),m.lineTo(.6,-1.4),m.lineTo(1.3,-1.4);let v=xn(m,p,.02,2);o.add(new J(v,d))}C(o,x,p,.035,.02,0,-.475,-.722);let A=g?1.15:1;{let I=u(-.7,.76),L=new ge;L.moveTo(-.215*A,-.09),L.lineTo(-.2*A,.05),L.quadraticCurveTo(-.17*A,.1,0,.105),L.quadraticCurveTo(.17*A,.1,.2*A,.05),L.lineTo(.215*A,-.09),L.lineTo(-.215*A,-.09);let F=new Ge(L,{depth:.2,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:3}),U=new J(F,d);U.position.set(0,I,-.76-.17),o.add(U);let D=new J(F.clone(),new Jt({color:461067,roughness:.25}));D.scale.set(.9,.84,.02),D.position.set(0,I-.003,-.76+.045),o.add(D)}for(let m of[-1,1]){Et(o,B.black(),[m*.1,-.47,-.7],[m*.335,-.42,-.66],.011);let v=wt(o,B.dark(),.016,.016,.05,m*.325,-.422,-.662);v.rotation.z=1.35*m}for(let m of[-.62,.36,.86,-1.05]){C(o,x,.2,.085,.02,m,-.535,-.68).rotation.x=-.9;for(let v=0;v<4;v++)C(o,B.black(),.18,.011,.024,m,-.518-v*.012,-.694+v*.017).rotation.x=-.9}for(let m=0;m<46;m++)C(o,B.black(),.028,.004,.06,-1.6+m*.071,-.392,-1.12);{let m=new Jt({color:e==="sport"?12723755:e==="emektar"?13281655:9146518,roughness:.8});for(let v=0;v<110;v++)C(o,m,.022,.004,.005,-2+v*.0365,-.43,-.735)}{let m=xn((()=>{let v=new ge;return v.moveTo(.4,-.72),v.lineTo(.7,-.6),v.lineTo(.7,-1.4),v.lineTo(.4,-1.4),v})(),.5,.02,2);m.translate(.52,0,0),o.add(new J(m,d))}for(let m of[-.75,.2])Et(o,B.black(),[m,-.36,-1.32],[m+.62,-.32,-1.3],.008);for(let m of[-1,1]){let v=C(o,d,.12,.1,1.1,m*f(1.02,.62),-.44,-.35);v.rotation.y=m*-.35;let I=C(o,x,.02,.02,.8,m*f(.93,.62),-.4,-.35);I.rotation.y=m*-.35}{C(o,B.trim(),.3,.075,.02,.36,-.5,-.69).rotation.x=-.35;for(let v=0;v<5;v++)C(o,v===2?B.red():B.dark(),.035,.028,.012,.26+v*.05,-.498,-.69+.014).rotation.x=-.35}C(o,x,.55,.012,.01,.95,-.64,-.6);for(let m=0;m<3;m++){let v=wt(o,B.steel(),.028,.03,.03,.27+m*.09,-.6,-.605);v.rotation.x=Math.PI/2}let S=1,M=f(.93,S),E=f(.8,.62);for(let m of[-1,1])Et(o,_,[m*M,-.45,-S],[m*E,.4,-.62],g?.05:.038),Et(o,d,[m*M,-.45,-S+.02],[m*f(1.25,.7),-.42,-.45],.06);{let m=C(o,_,5,.05,.7,0,u(1.03,.62),-.45);m.rotation.x=.05;for(let v of[-1,1]){let I=C(o,_,.42,.016,.16,v*.3,u(.965,.66),-.66);I.rotation.x=-.35}}if(Et(o,B.black(),[0,.42,-.8],[0,u(.83,.8),-.8],.012),e==="emektar")for(let m of[-.5]){let v=ft(o,B.yellow(),.02,m,-.335,-.95);ft(o,Lt("duck",16761358,.4),.014,m,-.309,-.945);let I=Se(o,B.amber(),.006,.014,m,-.31,-.93);I.rotation.x=1.57}c.add(o);let b=Math.min(900,t),w=Math.round(b*i);Ce.setSize(w,b,!1),Ce.setClearColor(0,0);let T=new ze(60,i,.05,20);T.position.set(0,0,0),T.updateMatrixWorld(),Ce.render(c,T);let y=re(w,b);return y.getContext("2d").drawImage(Ce.domElement,0,0),Qe(o),y}function hg(i,t,e,n){let s=new Pt,r=new Ii;r.environment=or,r.environmentIntensity=n?.25:.8;let o=new ci(16773336,n?.2:2);o.position.set(-2,5,4),r.add(o),r.add(new Ui(13624063,4208687,n?.15:.6));let a=i==="emektar"||i==="tosba"||i==="canavar",c=i==="bus",l=new Jt({color:a?1973017:1710878,roughness:.55,normalMap:gt(ht.plas,24,2),normalScale:new ot(1.5,1.5)}),h=B.steel(),f=new Jt({color:a?2827812:2105894,roughness:.5});if(a){let g=new We({color:1380623,roughness:.28,clearcoat:.8}),p=K("chr",{color:15133164,roughness:.12,metalness:1});s.add(new J(new xe(1,.046,18,90),g));for(let y=0;y<40;y++){let m=y/40*6.283,v=new J(new ve(.03,10,8),g);v.position.set(Math.cos(m)*.972,Math.sin(m)*.972,-.022),s.add(v)}for(let y of[-.16,Math.PI+.16]){for(let v of[-.035,.035]){let I=C(s,p,.94,.03,.03,Math.cos(y)*.5-Math.sin(y)*v,Math.sin(y)*.5+Math.cos(y)*v,-.05);I.rotation.z=y}let m=C(s,g,.16,.12,.05,Math.cos(y)*.92,Math.sin(y)*.92,-.03);m.rotation.z=y}let A=new J(new xe(.56,.02,12,60,Math.PI*1.16),p);A.rotation.z=Math.PI-.25,A.position.z=.01,s.add(A);let S=wt(s,g,.21,.25,.13,0,0,0,44);S.rotation.x=Math.PI/2;let M=new J(new xe(.2,.016,10,48),p);M.position.z=.068,s.add(M);let E=re(128),b=E.getContext("2d");b.fillStyle="#8f1a1c",b.fillRect(0,0,128,128),b.fillStyle="#f2efe6",b.font="italic 700 92px Georgia,serif",b.textAlign="center",b.textBaseline="middle",i==="tosba"?(b.font="700 44px AK,Arial,sans-serif",b.fillText("YMY",64,68)):b.fillText("E",60,68);let w=new me(E);w.colorSpace=se;let T=new J(new Ln(.185,40),new We({map:w,roughness:.25,clearcoat:1}));T.position.z=.068,s.add(T)}if(!a){s.add(new J(new xe(1,a?.055:.085,16,72),l));let g=a?[.12,Math.PI-.12,-Math.PI/2]:c?[.35,Math.PI-.35,-.7,Math.PI+.7]:[.05,Math.PI-.05,-Math.PI/2];for(let p of g){let A=C(s,a?h:f,.98,a?.075:.17,.05,Math.cos(p)*.5,Math.sin(p)*.5,-.03);A.rotation.z=p}{let p=wt(s,f,a?.24:.33,a?.28:.37,.14,0,0,.02,40);p.rotation.x=Math.PI/2;let A=new J(new xe(a?.24:.33,.018,8,40),h);A.position.z=.09,s.add(A)}C(s,i==="sport"?B.red():B.white(),.05,.12,.17,0,1,.02);{let p=K("badge",{color:14212578,metalness:1,roughness:.2}),A=new ge;A.moveTo(0,.1),A.lineTo(.075,-.07),A.lineTo(.035,-.07),A.lineTo(0,.02),A.lineTo(-.035,-.07),A.lineTo(-.075,-.07),A.lineTo(0,.1);let S=new Ge(A,{depth:.02,bevelEnabled:!1}),M=new J(S,p);if(M.position.z=.1,s.add(M),!a)for(let E of[-.56,.56]){C(s,B.black(),.2,.11,.05,E,.02,.02);for(let b=0;b<2;b++)C(s,p,.05,.02,.06,E-.045+b*.09,.02,.025)}}}let u=new Jt({color:new Xt(t),roughness:.6}),d=new Jt({color:new Xt(e),roughness:.9,normalMap:gt(ht.plas,4,4)});for(let g of[-1,1]){let p=g<0?Math.PI-.42:.42,A=Math.cos(p),S=Math.sin(p),M=-Math.sin(p)*g,E=Math.cos(p)*g,b=new J(new ve(.17,20,14),u);b.position.set(A*1.08,S*1.08-.05,.02),b.scale.set(.95,1.25,.8),s.add(b);for(let T=0;T<4;T++){let y=(T-1.5)*.092,m=new J(new ve(.06,12,10),u);m.scale.set(1.9,.82,1.05),m.rotation.z=p,m.position.set(A*1+M*y,S*1+E*y,.115),s.add(m)}let w=new J(new ve(.055,12,10),u);w.scale.set(.95,2.2,.95),w.rotation.z=p-g*.9,w.position.set(A*.86,S*.86+.1,.09),s.add(w)}r.add(s),Ce.setSize(512,512,!1),Ce.setClearColor(0,0);let x=new ze(20,1,.1,40);x.position.set(0,0,7.6),x.lookAt(0,0,0),x.updateMatrixWorld(),Ce.render(r,x);let _=re(512,512);return _.getContext("2d").drawImage(Ce.domElement,0,0),Qe(s),_}var ui={},s0={cab(i,t,e,n,s){let r="c"+i.toFixed(2)+t+e+n+ln+s;if(ui.ck!==r)try{ui.c=lg(i,t,e,n,ln,s),ui.ck=r}catch(o){return console.error("cab",o),null}return ui.c},wheel(i,t,e){let n="w"+i+t+e+ln;if(ui.wk!==n)try{ui.w=hg(i,t,e,ln),ui.wk=n}catch(s){return console.error("wheel",s),null}return ui.w}},Oi=new Map,Ss=new Map,Ao=0,al=0,ln=!1;function mn(i,t,e,n,s,r,o,a,c){let l=new Pt;if(l.scale.setScalar(1/t),l.add(i),l.rotation.y=r+(c?Math.PI:0),Yn.add(l),c){let v=i.userData.L;i.position.z=v}else i.position.z=0;let h=9,f=e*2,u=n+s,d=window.AK_HQ&&a>=180?1100:512,x=window.AK_HQ&&a>=180?1.8:1,_=Math.min(d,Math.round(a*x*f)),g=Math.min(d,Math.round(a*x*u));Tn.position.set(0,Math.sin(o)*h,Math.cos(o)*h),Tn.up.set(0,1,0),Tn.lookAt(0,0,0);let p=1;Tn.projectionMatrix.makePerspective(-e*p/h,e*p/h,s*p/h,-n*p/h,p,60),Tn.projectionMatrixInverse.copy(Tn.projectionMatrix).invert(),Tn.near=p,Tn.updateMatrixWorld(),ir.position.set(5,9,7),ir.intensity=ln?.35:2.6,nl.intensity=ln?.4:.55,Yn.environmentIntensity=ln?.42:.95;for(let[v,I,L]of[["tail",.55,2.4],["vmstop",.5,2.4],["head",1.1,4],["vmfar",.9,4],["winL",1.6,2.6],["lbR",1.1,3],["lbB",1.3,3.4],["yellow",.5,1.5]])Re[v]&&(Re[v].emissiveIntensity=ln?L:I);Ce.setSize(_,g,!1),Ce.setClearColor(0,0),Ce.render(Yn,Tn);let A=re(_,g);A.getContext("2d").drawImage(Ce.domElement,0,0);let M=v=>{let I=new k(...v).applyMatrix4(i.matrixWorld).project(Tn);return[I.x*e,(I.y+1)/2*u-n]},E=i.userData,b={c:A,ext:e,lo:n,hi:s,px:a*x};if(!c&&E.tl){b.tl=[M([-E.tl[0],E.tl[1],E.tl[2]]),M([E.tl[0],E.tl[1],E.tl[2]])],b.pl=M(E.pl),b.ex=M(E.ex);let v=M([E.pl[0]+.26,E.pl[1],E.pl[2]]);b.pw=Math.abs(v[0]-b.pl[0])*2}!c&&E.ta&&(b.ta=[-1,1].map(v=>M([v*E.ta[0],E.ta[1],E.ta[2]]))),E.fl&&(b.fl=[1].map(v=>{let[I,L,F]=E.fl;return[M([v*I,L,F]),M([v*I,L-.25,F]),M([v*(I+.42),L,F+.22])]})),E.lb&&(b.lb=[M([-E.lb[0],E.lb[1],E.lb[2]]),M(E.lb)]),Yn.remove(l),l.remove(i);let w=re(Math.max(8,_>>2),Math.max(8,g>>2)),T=w.getContext("2d"),y=re(_>>1,g>>1);return y.getContext("2d").drawImage(A,0,0,y.width,y.height),T.drawImage(y,0,0,w.width,w.height),b.s=w,b.m=y,b}var r0=0,o0={},ug=i=>o0[i]||(o0[i]=Object.assign(i==="cyl"?new ae(.5,.5,1,14):i==="sph"?new ve(.5,14,10):i==="cone"?new Js(.5,1,14):i==="pris"?fg():new Ne(1,1,1),{keep:!0}));function fg(){let i=new ge;i.moveTo(-.5,0),i.lineTo(.5,0),i.lineTo(0,1),i.closePath();let t=new Ge(i,{depth:1,bevelEnabled:!1});return t.translate(0,0,-.5),t}var dg={duvar:()=>K("k_duvar",{color:16777215,roughness:.93,map:gt(ht.wallC,1,1,!0),normalMap:gt(ht.plas,3,2),normalScale:new ot(.7,.7)}),tugla:()=>K("k_tugla",{color:16777215,roughness:.9,map:gt(ht.tileC,4,3,!0),normalMap:gt(ht.tile,5,4),normalScale:new ot(.9,.9)}),kiremit:()=>K("k_kiremit",{color:16777215,roughness:.8,map:gt(ht.tileC,3,2,!0),normalMap:gt(ht.tile,3,2),normalScale:new ot(1.6,1.6)}),cam:()=>K("k_cam",{color:16777215,roughness:.08,metalness:.35,envMapIntensity:1.4}),isik:()=>Re.k_isik||(Re.k_isik=new Ri({color:16777215})),mat:()=>K("k_mat",{color:16777215,roughness:.85}),metal:()=>K("k_metal",{color:16777215,roughness:.35,metalness:.85}),kumas:()=>K("k_kumas",{color:16777215,roughness:.92,normalMap:gt(ht.corr,2,1)})};function p0(){let i=new Map,t=new Xt;return{add:(s,r,o,a,c,l,h,f,u)=>{let d=s+"|"+(u&&u.g||"box"),x=i.get(d);x||i.set(d,x=[]),x.push([o,a,c,l,h,f,r,u&&u.rx||0,u&&u.ry||0,u&&u.rz||0])},done:s=>{let r=new le,o=new k,a=new k,c=new dn,l=[new k(1,0,0),new k(0,1,0),new k(0,0,1)],h=new dn,f=0;for(let[u,d]of i){let[x,_]=u.split("|"),g=new ms(ug(_),dg[x](),d.length);d.forEach((p,A)=>{c.identity();for(let S=0;S<3;S++)p[7+S]&&c.multiply(h.setFromAxisAngle(l[S],p[7+S]));g.setMatrixAt(A,r.compose(o.set(p[3],p[4],p[5]),c,a.set(p[0],p[1],p[2]))),g.setColorAt(A,t.set(p[6]))}),g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0,g.frustumCulled=!1,s.add(g),f+=d.length}return s.userData.inst=[i.size,f],s}}}var pg=["#d9c7a6","#c98a6b","#a9bcc6","#e6dcc0","#b5624a","#c5cfae","#8fa7a0","#e0b98a","#cfc8c2","#d69a9a","#93a3bd","#e7d28c","#b7a58f","#a8543e","#dfe3de","#7f9a86"],mg=["#8a5a3c","#efe4d2","#55707e","#a34f38","#ecdcc4","#66805a","#e2e4da","#7c5238","#5f6d78","#f1e6de","#e4e6ea","#7d6b34","#e9e0d0","#e8d2b4","#5b6a72","#ecead8"],gg=[[4,8,7],[3,4,5.6],[8,12,8],[4,6,7.4],[9,12,6.4],[3,6,6.2]];function m0(i){let t=i%6,e=i/6|0,[n,s,r]=gg[t],o=s-n+1,a=n+(e*3+t)%o,c=(i*5+e)%16,l=t===3?3.2:2.85;return{t,q:e,fl:a,W:r,c,h:l,H:a*l}}var a0=["BAKKAL","BERBER","FIRIN","ECZANE","TERZ\u0130","KASAP","MANAV","KIRTAS\u0130YE","\xC7AY OCA\u011EI","T\xDCP\xC7\xDC","LOKANTA","KURUYEM\u0130\u015E","SAAT\xC7\u0130","\xC7\u0130\xC7EK\xC7\u0130","NALBUR","PASTANE","G\xD6ZL\xDCK\xC7\xDC","TUHAF\u0130YE","KAHVEHANE","FOTO\u011ERAF\xC7I","P\u0130DEC\u0130","AYAKKABICI","HALICI","TERL\u0130K\xC7\u0130"],c0=["#b5342c","#1f6e8c","#2f7d4f","#d08a1e","#5a3a6a","#24405e","#8a2f4a","#3c3c3c"];function tl(i,t,e,n,s,r,o){let a=re(256,56),c=a.getContext("2d");c.fillStyle=e,c.fillRect(0,0,256,56),c.fillStyle="#fff8e6",c.font="700 38px AK,Arial,sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(t,128,31,236);let l=new me(a);l.colorSpace=se;let h=new J(new ke(r,.52),new Jt({map:l,roughness:.6,emissive:o?16777215:0,emissiveMap:o?l:null,emissiveIntensity:.75}));h.position.set(n,s,.2),i.add(h)}gn.bina=(i,t)=>{let e=new Pt,{t:n,q:s,fl:r,W:o,c:a,h:c,H:l}=m0(i),h=De(i*97+31),f=p0(),u=f.add,d=6,x=pg[a],_=mg[a],g=n===5?"tugla":"duvar",p="#dedad0",A=n===1?"#5a3f2c":n===3?"#3a4147":"#f1f0ea",S="#3a3d41",M=t.lit,E=["#ffd894","#ffcb7a","#ffe6b8","#f7b560","#cfe0ff","#ffdca0","#e99b4c"],b=["#2c4252","#33495a","#26394a","#3c5360","#2f4048"],w=U=>U[Math.floor(h()*U.length)],T=[];for(let U=0;U<=r;U++)T.push(n===3?h()<.22?.85:.04:.2+h()*.55);let y=(U,D,V,R,H,W,G)=>{let ct=M&&h()<T[W],yt=G?.12:.08;return u(ct?"isik":"cam",ct?n===3?"#e6efff":w(E):w(b),G?yt:R,H,G?R:yt,U,D,V),ct},m=(U,D,V,R,H,W)=>{let G=W||0;u("mat",A,V+.16,R+.16,.12,U,D,G+.02);let ct=y(U,D,G+.05,V,R,H),yt=h();if(yt<.7){let X=ct?["#ffe9c0","#f3c98a","#ffd9d0"][Math.floor(yt*4)]||"#ffe9c0":["#d8d0be","#b8a58a","#9fb0b4"][Math.floor(yt*4)]||"#d8d0be";for(let et of[-1,1]){let nt=V*(.14+h()*.2);u(ct?"isik":"mat",ct?"#"+new Xt(X).multiplyScalar(.72).getHexString():X,nt,R*.96,.01,U+et*(V/2-nt/2),D,G+.1)}}else yt<.8&&n!==3&&u("mat","#c9c4b8",V,R*(.3+h()*.5),.02,U,D+R*.3,G+.1);u("mat",A,.05,R,.04,U,D,G+.11),u("mat",p,V+.3,.08,.24,U,D-R/2-.1,G+.1)},v=(U,D,V)=>{let R=h();if(R<.24){u("metal","#c8ccd0",1.7,.02,.02,U,D+.75,V+.1);for(let H=0;H<5;H++){let W=.35+h()*.4;u("mat",["#e9e6df","#b5382c","#3f6f9a","#e0b23a","#8a6a9a","#5f8f6a"][Math.floor(h()*6)],.26,W,.015,U-.66+H*.33,D+.74-W/2,V+.1)}}else if(R<.45)for(let H=0;H<4;H++)u("mat","#a8542e",.2,.18,.2,U-.6+H*.4,D+.1,V-.2,{g:"cyl"}),u("mat",["#5f8f42","#4c7a3a","#c8455a"][Math.floor(h()*3)],.32,.34,.32,U-.6+H*.4,D+.32,V-.2,{g:"sph"});else R<.6?sl(e,U+.4,D+.35,.06):R<.72&&rr(e,U-.7,D+1.1,V+.02,.32)},I=(U,D,V,R,H)=>{if(u("mat",p,V,.14,R,U,D,R/2),H===0){u("metal",S,V,.05,.05,U,D+.95,R-.04),u("metal",S,V,.03,.03,U,D+.14,R-.04);let W=Math.round(V/.15);for(let G=0;G<=W;G++)u("metal",S,.022,.82,.022,U-V/2+G*V/W,D+.54,R-.04);for(let G of[-1,1])u("metal",S,.03,.05,R,U+G*V/2,D+.95,R/2)}else if(H===1){u(g,_,V,.9,.09,U,D+.5,R-.05);for(let W of[-1,1])u(g,_,.09,.9,R,U+W*(V/2-.05),D+.5,R/2);u("mat",p,V+.06,.07,.16,U,D+.98,R-.05)}else{u("cam","#7fa3ad",V,.8,.03,U,D+.5,R-.04),u("metal","#c9ced2",V,.05,.06,U,D+.95,R-.04);for(let W of[-1,1])u("cam","#7fa3ad",.03,.8,R,U+W*(V/2-.02),D+.5,R/2)}v(U,D,R)},L=n===1||n===5&&s%2===0;for(let U=0;U<r;U++){let D=new Xt(U===0&&n!==4?n===3?"#4a4f55":_:x).multiplyScalar(.97+h()*.05);u(U===0?"duvar":g,"#"+D.getHexString(),o,c,d,0,(U+.5)*c,-d/2),n!==5&&u("mat","#a9a49b",o+.07,.11,d+.07,0,(U+1)*c-.03,-d/2)}if(n===0){u(g,_,1.7,l-c,.2,0,c+(l-c)/2,.07);for(let U=1;U<r;U++){let D=U*c;for(let V of[-2.3,2.3])m(V-.4,D+1.2,.85,1.75,U),m(V+.55,D+1.45,.7,1.15,U),I(V,D+.08,2.05,1.05,(i+(V>0&&s%2?1:0))%2),h()<.2&&u("kumas",["#c7772e","#3f7a6a","#9a3a34","#d9c48a"][s],2,.05,1.15,V,D+2.45,.6,{rx:.35});m(0,D+1.5,.9,1.1,U,.16)}}if(n===1)for(let U=1;U<r;U++){let D=U*c;u(g,x,2.9,c*.96,.8,0,D+c/2,.4),u("mat",A,3.05,.14,.95,0,D+.03,.42),u("mat",A,3.05,.12,.95,0,D+c-.05,.42);for(let V of[-1,1]){u("mat",A,.14,c,.14,V*1.42,D+c/2,.8),u("mat",A,.1,.1,.9,V*1.1,D-.32,.36,{rx:-.8}),m(V*.68,D+1.42,.78,1.5,U,.82),m(V*2.15,D+1.42,.72,1.45,U);for(let R of[-1,1])u("kumas",["#3f6a45","#7a3f2a","#355a80","#2f6b6a"][s],.3,1.5,.05,V*2.15+R*.54,D+1.42,.09)}}if(n===2){let U=s%2;for(let D of U?[-1.35,1.35]:[0])u(g,_,U?.7:2,l-c,.14,D,c+(l-c)/2,.05);for(let D=1;D<r;D++){let V=D*c;for(let R of[-3.2,-2.1,-.55,.55,2.1,3.2])m(R,V+1.45,.72,1.2,D,Math.abs(R)<1&&!U?.1:0);if((D+i)%3!==0)for(let R of[-2.65,2.65])I(R,V+.08,2.1,.75,1+s%2)}}if(n===3){for(let U=1;U<r;U++){let D=U*c+1.65,V=6,R=(o-.5)/V;for(let H=0;H<V;H++)y(-o/2+.25+R*(H+.5),D,.06,R-.07,1.85,U),h()<.35&&u("mat","#c4c2ba",R-.1,.4+h()*.9,.02,-o/2+.25+R*(H+.5),D+.5,.11);u("metal",_,o+.06,.28,.14,0,D+1.1,.06),h()<.75&&tl(e,["AVUKAT","D\u0130\u015E HEK\u0130M\u0130","S\u0130GORTA","MUHASEBE","KURS","EMLAK","M\u0130MARLIK","TERC\xDCME"][Math.floor(h()*8)],c0[Math.floor(h()*8)],(h()-.5)*4,D-1.2,2,M&&h()<.5)}for(let U of[-1,1])u("metal",_,.22,l-c,.25,U*(o/2-.1),c+(l-c)/2,.06)}if(n===4){u(g,_,o*.42,l+.5,.22,(s%2?1:-1)*o*.29,(l+.5)/2,.06);let U=s%2?1:-1;for(let D=1;D<r;D++){let V=D*c;m(U*1.45,V+1.45,1,1.25,D,.17),m(U*2.55,V+1.45,.6,1.25,D,.17),m(0,V+1.5,.55,.9,D),m(-U*1.55,V+1.22,1.5,1.85,D),I(-U*1.95,V+.08,2.4,1.15,s<2?2:0)}}if(n===5){for(let U=1;U<r;U++){let D=U*c;for(let V of[-2.2,0,2.2])m(V,D+1.45,.95,1.5,U),u("mat",_,1.3,.2,.2,V,D+2.38,.07),(U===1||V===0&&s%2)&&I(V,D+.08,1.5,.6,0);u("mat",_,o+.12,.12,.16,0,D+.02,.05)}for(let U of[-1,1])for(let D=.3;D<l;D+=.6)u("mat",_,D%1.2<.6?.42:.28,.42,.1,U*(o/2-.16),D,.03)}for(let U=1;U<r;U++)for(let D of[-1,1])for(let V of[-1.5,-4.2])h()<.12||(u("mat",A,.09,1.34,1.2,D*o/2,U*c+1.45,V),y(D*o/2,U*c+1.45,V,1.05,1.2,U,!0));if(L){let V=["#a5492f","#8f3f2a","#b5583a","#7c4030"][s],R=Math.atan2(1.7,d/2),H=Math.hypot(d/2+.45,1.7*(1+.45/(d/2)));for(let W of[-1,1])u("kiremit",V,o+.9,.14,H,0,l+1.7-Math.sin(R)*H/2+.06,-d/2+W*Math.cos(R)*H/2,{rx:W*R});for(let W of[-1,1])u(g,x,d,1.7,.12,W*(o/2-.07),l,-d/2,{g:"pris",ry:Math.PI/2});u("tugla","#9a5f48",.55,1.5,.55,o*.28,l+1.7*.9,-d*.62),u("mat",p,.7,.1,.7,o*.28,l+1.7*.9+.78,-d*.62)}else{for(let[D,V,R,H]of[[o+.2,.16,0,0],[.16,d,-o/2,-d/2],[.16,d,o/2,-d/2]])u(g,n===3?"#5a6066":x,D,.75,V,R,l+.37,H),u("mat","#8b8781",D+.1,.08,V+.1,R,l+.77,H);let U=(s%2?-1:1)*o*.24;u(g,_,2,2.1,2,U,l+1.05,-3.8),u("mat","#8b8781",2.2,.12,2.2,U,l+2.15,-3.8),h()<.75&&To(e,-U-.6,l+.35,-1.6,.95),h()<.5&&u("metal","#cfd4d8",1.1,1.3,1.1,-U*.4,l+.9,-4,{g:"cyl"});for(let D=0;D<1+s;D++){let V=U*.2+D*.5;u("metal",S,.04,1.8+h(),.04,V,l+1.2,-3);for(let R=0;R<4;R++)u("metal",S,.8-R*.12,.02,.02,V,l+1.9-R*.16,-3)}(n===2||n===4)&&(u("metal",S,.07,3,.07,U,l+3.6,-3.8),u("isik",M?"#ff3a28":"#8a2018",.2,.2,.2,U,l+5.1,-3.8,{g:"sph"})),n===2&&s%2&&tl(e,["","OTEL","","REZ\u0130DANS"][s],"#24405e",0,l+.4,3.4,M),rr(e,-U,l+1.1,-.1,.4)}u("mat","#5b5752",o+.05,.34,.12,0,.17,.03);let F=o*.5-1.35;for(let U of[-1,1]){let D=U*F,V=(i*2+(U>0?1:0))%a0.length,R=c0[(i*3+(U>0?5:0))%8],H=h()<(M?.45:.12);if(u("mat",S,2.3,2,.12,D,1.17,.02),H)u("kumas","#a9adb0",2.1,1.85,.08,D,1.12,.08,{rz:0});else{let W=M?"isik":"cam";u(W,M?w(["#ffe9c4","#fff4dc","#ffd9a0"]):"#33495a",1.38,1.7,.08,D-.38,1.14,.06),u(W,M?"#ffe2b0":"#2c4252",.62,1.76,.08,D+.74,1.1,.06);for(let G=0;G<6;G++)u("mat",w(["#d89a3a","#b5382c","#5f8f42","#e9e6df","#3f6f9a"]),.17,.2+h()*.3,.03,D-.94+G*.22,.5,.12);u("kumas",R,2.3,.05,1.1,D,2.02,.6,{rx:.35})}u("mat",S,2.36,.58,.12,D,2.44,.12),tl(e,a0[V],R,D,2.44,2.3,M&&!H)}return o>6&&(u("mat",S,1.1,2.2,.12,0,1.1,.03),u(M?"isik":"cam",M?"#ffd894":"#3c5360",.92,1.95,.08,0,1.05,.08),u("metal","#c9ced2",.04,1.95,.05,0,1.05,.13),u("mat",p,1.45,.1,.9,0,2.4,.45)),e.userData.W=o,e.userData.H=L?l+2.4:l+(n===2||n===4?5.4:2.8),f.done(u0(e))};gn.lamba=(i,t)=>{let e=new Pt,n=p0(),s=n.add,r=i%4,o=t.s||1,a=t.on,c=a?r===1?"#ffd58a":r===3?"#eaf2ff":"#ffdf9c":"#e9e6da",l=a?"isik":"mat";if(r===0){s("metal","#8c949a",.3,.5,.3,0,.25,0,{g:"cyl"}),s("metal","#9aa2a8",.14,6.2,.14,0,3.1,0,{g:"cyl"});for(let h=0;h<7;h++){let f=h/6*1.35,u=(h+1)/6*1.35,d=1.5,x=d-Math.cos(f)*d,_=Math.sin(f)*d,g=d-Math.cos(u)*d,p=Math.sin(u)*d;s("metal","#9aa2a8",.1,Math.hypot(g-x,p-_)+.05,.1,o*(x+g)/2,6.2+(_+p)/2,0,{g:"cyl",rz:-o*Math.atan2(g-x,p-_)})}s("metal","#6f777d",.85,.14,.3,o*1.95,7.68,0),s(l,c,.7,.06,.24,o*1.95,7.59,0)}if(r===1){let h="#23302c";s("mat",h,.5,.35,.5,0,.17,0,{g:"cyl"}),s("mat",h,.3,.7,.3,0,.6,0,{g:"cyl"}),s("mat",h,.13,3.6,.13,0,2.6,0,{g:"cyl"});for(let f of[1,2.4,4.2])s("mat",h,.24,.1,.24,0,f,0,{g:"cyl"});s("mat",h,1.7,.07,.07,0,4.3,0);for(let f of[-.8,.8])s("mat",h,.22,.12,.22,f,4.42,0,{g:"cyl"}),s(l,c,.44,.5,.44,f,4.72,0,{g:"sph"}),s("mat",h,.4,.24,.4,f,5.04,0,{g:"cone"});s("mat",h,.2,.5,.2,0,4.6,0,{g:"cone"})}if(r===2){s("metal","#8c949a",.34,.5,.34,0,.25,0,{g:"cyl"}),s("metal","#a3abb0",.16,7.6,.16,0,3.8,0,{g:"cyl"});for(let h of[-1,1])s("metal","#a3abb0",.08,2,.08,h*.93,7.85,0,{g:"cyl",rz:-h*1.3}),s("metal","#6f777d",.85,.13,.3,h*2.1,8.1,0),s(l,c,.7,.06,.24,h*2.1,8.02,0)}return r===3&&(s("mat","#b3aea3",.3,7.2,.24,0,3.6,0),s("mat","#a09b90",.42,.5,.36,0,.25,0),s("metal","#7d858b",1.5,.07,.07,o*.75,6.9,0,{rz:o*.12}),s("metal","#3a4046",.75,.08,.3,o*1.7,7.02,0),s(l,c,.65,.04,.24,o*1.7,6.96,0),s("mat","#d8d4c8",.34,.46,.06,0,1.9,.15)),e.userData.H=8.4,n.done(e)};function g0(i,t){i+=ln?"N":"";let e=Ss.get(i);if(e)return e.t=al,e;if(Ao<=0||Ao<2&&performance.now()<r0)return null;Ao--;let n=performance.now();try{e=t()}catch(s){return console.error("m3d",s),Zn=!0,null}{let s=performance.now();r0=s+Math.min(260,(s-n)*4)}if(e.t=al,Ss.set(i,e),Ss.size>230){let s=[...Ss.entries()].sort((r,o)=>r[1].t-o[1].t);for(let r=0;r<50;r++)Ss.delete(s[r][0])}return e}var xg={emektar:4.4,tosba:3.7,sedan:4.3,taxi:4.3,police:4.3,canavar:4.05,bus:10,coach:10.5,truck:9,tanker:9,garbage:7.5,fire:8,van:5,minibus:5.8,ambulance:5.8,pickup:5.2,suv:4.7,hatch:3.9,sport:4.4,cabrio:4.3},_g={emektar:2.25,canavar:1.75,bus:3.2,coach:3.7,truck:4,tanker:3.6,garbage:3.5,fire:3.4,van:2.4,minibus:2.75,ambulance:2.9,suv:2.05,pickup:1.95};function Qe(i){i.traverse(t=>{t.geometry&&t.geometry!==bo&&!t.geometry.keep&&t.geometry.dispose(),t.isInstancedMesh&&t.dispose()})}function Cs(i,t){let e=window.__akDef;if(!e)return!0;let n=(((t?8:0)*3+1)*4+(i>0?3:0))*3;return Math.hypot(e.D[n],e.D[n+2])>.2}function yg(i,t){let e=t.D,n=t.W,s=t.L,r=t.H,o=4,a=3,c=9,l=(T,y)=>T<0?0:T>y?y:T,h=(T,y,m,v)=>{let I=l((T/n+.5)*(o-1),o-1),L=l((y-.2)/(r-.2)*(a-1),a-1),F=l(-m/s*(c-1),c-1),U=Math.min(o-2,I|0),D=Math.min(a-2,L|0),V=Math.min(c-2,F|0),R=I-U,H=L-D,W=F-V,G=0,ct=0,yt=0,X=0,et=0;for(let xt=0;xt<8;xt++){let vt=xt&1,pt=xt>>1&1,Dt=xt>>2,at=(vt?R:1-R)*(pt?H:1-H),mt=at*(Dt?W:1-W),z=(((V+Dt)*a+D+pt)*o+U+vt)*3;G+=e[z]*mt,ct+=e[z+1]*mt,yt+=e[z+2]*mt,Dt?et+=e[z+2]*at:X+=e[z+2]*at}let nt=Math.max(0,(X-et)/(s/(c-1))),tt=Math.min(.04,nt*.075);tt>.002&&(G+=tt*Math.sin(m*34+y*11)*(T>0?1:-1)*Math.min(1,Math.abs(T)*2),ct+=tt*Math.sin(m*27+T*6+1)*Math.min(1,Math.max(0,y-.3)*2.5)),v[0]=T+G,v[1]=y+ct,v[2]=m-yt};i.updateMatrixWorld(!0);let f=[],u=[0,0,0],d=[0,0,0],x=[0,0,0],_=new k,g=new k,p=new k,A=new k,S=new le,M=new Qt;i.traverse(T=>T.isMesh&&f.push(T));let E=(T,y,m,v)=>(h(T,y,m,u),_.set(u[0]-T,u[1]-y,u[2]-m).applyMatrix3(M.setFromMatrix4(v)));for(let T of f){if(T.isInstancedMesh){let nt=new le,tt=S.copy(T.matrixWorld).invert().clone();for(let xt=0;xt<T.count;xt++)T.getMatrixAt(xt,nt),g.setFromMatrixPosition(nt).applyMatrix4(T.matrixWorld),E(g.x,Math.max(.35,g.y),g.z,tt),nt.elements[12]+=_.x,nt.elements[13]+=_.y,nt.elements[14]+=_.z,T.setMatrixAt(xt,nt);T.instanceMatrix.needsUpdate=!0;continue}let y=T.geometry,m=y.index,v=y.attributes.position,I=m?m.count:v.count;if(!y.boundingSphere||v.count>I*1.5){let nt=1e9,tt=-1e9,xt=1e9,vt=-1e9,pt=1e9,Dt=-1e9;for(let at=0;at<I;at++){let mt=m?m.getX(at):at,z=v.getX(mt),zt=v.getY(mt),dt=v.getZ(mt);z<nt&&(nt=z),z>tt&&(tt=z),zt<xt&&(xt=zt),zt>vt&&(vt=zt),dt<pt&&(pt=dt),dt>Dt&&(Dt=dt)}T.userData.c=[(nt+tt)/2,(xt+vt)/2,(pt+Dt)/2,Math.hypot(tt-nt,vt-xt,Dt-pt)/2]}else{let nt=y.boundingSphere;T.userData.c=[nt.center.x,nt.center.y,nt.center.z,nt.radius]}let L=T.userData.c,F=T.matrixWorld.getMaxScaleOnAxis();if(g.set(L[0],L[1],L[2]).applyMatrix4(T.matrixWorld),L[3]*F<.24){let nt=T.parent?T.parent.matrixWorld:S.identity();E(g.x,g.y,g.z,S.copy(nt).invert()),T.position.add(_);continue}let U=new Int32Array(v.count).fill(-1),D=[],V=new Uint32Array(I);for(let nt=0;nt<I;nt++){let tt=m?m.getX(nt):nt;U[tt]<0&&(U[tt]=D.length,D.push(tt)),V[nt]=U[tt]}if(T.matrixWorld.determinant()<0)for(let nt=0;nt<I;nt+=3){let tt=V[nt];V[nt]=V[nt+1],V[nt+1]=tt}let R=D.length,H=new Float32Array(R*3),W=new Float32Array(R*3),G=y.attributes.normal;M.getNormalMatrix(T.matrixWorld);let ct=M.clone(),yt=.012;for(let nt=0;nt<R;nt++){let tt=D[nt];_.set(v.getX(tt),v.getY(tt),v.getZ(tt)).applyMatrix4(T.matrixWorld),h(_.x,_.y,_.z,u),H[nt*3]=u[0],H[nt*3+1]=u[1],H[nt*3+2]=u[2],G&&(g.set(G.getX(tt),G.getY(tt),G.getZ(tt)).applyMatrix3(ct).normalize(),Math.abs(g.y)<.9?p.set(0,1,0):p.set(1,0,0),A.crossVectors(g,p).normalize(),p.crossVectors(A,g),h(_.x+p.x*yt,_.y+p.y*yt,_.z+p.z*yt,d),h(_.x+A.x*yt,_.y+A.y*yt,_.z+A.z*yt,x),p.set(d[0]-u[0],d[1]-u[1],d[2]-u[2]),A.set(x[0]-u[0],x[1]-u[1],x[2]-u[2]),g.crossVectors(p,A).normalize(),W[nt*3]=g.x,W[nt*3+1]=g.y,W[nt*3+2]=g.z)}let X=new ye;X.setAttribute("position",new Zt(H,3)),G&&X.setAttribute("normal",new Zt(W,3));for(let nt in y.attributes){if(nt==="position"||nt==="normal")continue;let tt=y.attributes[nt],xt=tt.itemSize,vt=new Float32Array(R*xt);for(let pt=0;pt<R;pt++){let Dt=D[pt];vt[pt*xt]=tt.getX(Dt),xt>1&&(vt[pt*xt+1]=tt.getY(Dt)),xt>2&&(vt[pt*xt+2]=tt.getZ(Dt)),xt>3&&(vt[pt*xt+3]=tt.getW(Dt))}X.setAttribute(nt,new Zt(vt,xt))}X.setIndex(new Zt(V,1));for(let nt of y.groups)X.addGroup(nt.start,nt.count,nt.materialIndex);G||X.computeVertexNormals();let et=new J(X,T.material);T.userData.wh&&(et.userData.wh=1),et.renderOrder=T.renderOrder,T.parent.remove(T),i.add(et)}let b=i.userData,w=(T,y)=>(h(T[0]*y,T[1],T[2],u),[u[0]*y,u[1],u[2]]);for(let T of["tl","pl","ex","fl","ta","lb"])b[T]&&(b[T]=w(b[T],1))}var Mo=null;function vg(i,t,e){if(!t)return e();Mo||(Mo=new Ri({side:jt}),Mo.colorWrite=!1);let n=[];i.traverse(s=>{if(!s.isMesh)return;let r=!!s.userData.wh;t==="b"?r&&(n.push([s,null,s.visible]),s.visible=!1):r||(n.push([s,s.material,s.visible,s.renderOrder]),s.material=Mo,s.renderOrder=-9)});try{return e()}finally{for(let[s,r,o,a]of n)r&&(s.material=r,s.renderOrder=a),s.visible=o}}function Mg(i,t,e,n,s,r,o){let a=ig[i];if(!a||Zn||i==="emektar"&&!Dn.img||i==="canavar"&&window.AKCAN&&Object.values(AKCAN.im).some(l=>!Eo(l).rdy))return null;let c="v"+i+t+(e?"f":"r")+n+"p"+(s||0)+(r?"B":"")+(o||"");return g0(c,()=>{let l=i+t+(s||0),h=Oi.get(l);if(!h&&(h=a(t,s),h.userData.L=xg[i]||4.5,window.__akDef&&typeof s=="string"&&/"d":("|[1-9])/.test(s)&&yg(h,window.__akDef),Oi.set(l,h),Oi.size>40)){let g=Oi.keys().next().value;Qe(Oi.get(g)),Oi.delete(g)}let f=h.userData.W,u=h.userData.L/f,d=(_g[i]||1.75)/f,x=n*.13,_=r?.2:.13;return vg(h,o,()=>mn(h,f,.68+u*Math.sin(Math.abs(x))*.98,.12,d+u*Math.sin(_)*.8+.06,x,_,r?300:130,e))})}function bg(i,t,e,n){if(Zn)return null;let s="p"+i+t+e+JSON.stringify(n||0);return g0(s,()=>{let r=i==="apt"||i==="house"?u0(gn[i](t,n||{})):gn[i](t,n||{}),o=r.userData.W,a=o||1;if(i==="bina"){let h=mn(r,a,1.08,.12,r.userData.H/a+.1,e*.42,.06,180,!1);return h.inst=r.userData.inst,Qe(r),h}if(i==="lamba"){let h=mn(r,1,2.7,.15,8.6,0,.03,40,!1);return Qe(r),h}if(i==="sm"){let h=r.userData.E,f=mn(r,1,h[0],.15,h[1],0,.16,h[0]>1.5?220:340,!1);return Qe(r),f}if(i==="wcs"){let h=mn(r,1,1.95,.2,3,0,.1,190,!1);return Qe(r),h}if(i==="pump"){let h=mn(r,1,.95,.2,2,0,.1,170,!1);return Qe(r),h}if(i==="wc"){let h=mn(r,1,1.3,.12,2.9,0,.08,220,!1);return Qe(r),h}if(i==="part"){let h=mn(r,1,1.05,.25,1.1,0,.3,190,!1);return Qe(r),h}if(i==="obs"||i==="animal"){let h=mn(r,1,n&&n.k==="jers"?.75:1.6,.35,i==="animal"?2:n.k==="rsign"?2.55:1.6,(n&&n.k==="jers",0),.16,150,!1);return Qe(r),h}if(i==="man"){let h=mn(r,1,.62,.12,1.9,0,.05,270,!1);return Qe(r),h}if(i==="scene"){let h=r.userData.S,f=mn(r,a,(h[0]/2+1.2)/a,.14,h[1]/a+.25,e*.3,.1,200,!1);return Qe(r),f}let c=i==="apt"?((4+t%5)*2.8+2)/7:i==="house"?1.3:i==="palm"?4.6:i==="pine"?4.1:i==="tree"?3.6:1.2,l=mn(r,a,o?1.15:i==="rock"||i==="bush"?1.4:1.9,.12,c,o?e*.42:0,.06,o?180:110,!1);return Qe(r),l})}function wg(i,t,e,n,s,r){let o=t.ext*2*s,a=(t.lo+t.hi)*s,c=s*(i.__k||1)/t.px,l=c<.3?t.s:c<.62?t.m:t.c;i.drawImage(l,e-o/2,n-t.hi*s,o,a)}function l0(i,t,e,n,s,r){let o=Ni(i,t,e),a=re(i),c=a.getContext("2d"),l=c.createImageData(i,i),h=.5,f=-.45,u=.74;for(let d=0;d<i;d++)for(let x=0;x<i;x++){let _=o[d*i+(x+i-1)%i],g=o[d*i+(x+1)%i],p=o[(d+i-1)%i*i+x],A=o[(d+1)%i*i+x],S=(_-g)*n,M=(p-A)*n,E=Math.hypot(S,M,1),b=(S*h+M*f+u)/E-u+(o[d*i+x]-.5)*.5,w=(d*i+x)*4,T=Math.max(-1,Math.min(1,b*s));l.data[w]=l.data[w+1]=l.data[w+2]=T>0?255:0,T>0&&r&&(l.data[w]=r[0],l.data[w+1]=r[1],l.data[w+2]=r[2]),l.data[w+3]=Math.abs(T)*255}return c.putImageData(l,0,0),a}var el=null,h0=null,Sg={ok:()=>!Zn&&!!Ce,init:W1,cab:(...i)=>Zn?null:s0.cab(...i),wheel:(...i)=>Zn?null:s0.wheel(...i),vehicle:Mg,prop:bg,put:wg,frame(i,t){Ao=i,ln=!!t,al++},road(){if(el)return el;let i=l0(256,3,7,5,.3),t=i.getContext("2d"),e=De(8);t.lineCap="round";for(let n=0;n<5;n++){t.strokeStyle="rgba(10,10,12,.34)",t.lineWidth=1+e();let s=e()*256,r=e()*256;t.beginPath(),t.moveTo(s,r);for(let o=0;o<9;o++)s+=(e()-.5)*26,r+=e()*18,t.lineTo(s,r);t.stroke()}for(let n of[.2,.34,.6,.73]){let s=t.createLinearGradient(n*256-16,0,n*256+16,0);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(.5,"rgba(8,8,10,.17)"),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(n*256-16,0,32,256)}return el=i},ground(){return h0||(h0=l0(256,14,7,7,.42,[255,250,190]))},binaS:m0,stats:()=>({spr:Ss.size,mdl:Oi.size,dead:Zn})};window.AK3D=Sg;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
