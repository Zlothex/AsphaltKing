(()=>{var u0=0,ml=1,f0=2;var Th=1,d0=2,Vn=3,oi=0,tn=1,ee=2,si=0,ns=1,gl=2,xl=3,_l=4,p0=5,Mi=100,m0=101,g0=102,x0=103,_0=104,y0=200,v0=201,M0=202,b0=203,aa=204,ca=205,S0=206,w0=207,T0=208,E0=209,A0=210,C0=211,R0=212,I0=213,P0=214,la=0,ha=1,ua=2,os=3,fa=4,da=5,pa=6,ma=7,Eh=0,L0=1,D0=2,ri=0,U0=1,N0=2,F0=3,Lc=4,O0=5,B0=6,z0=7;var Ah=300,as=301,cs=302,Vs=303,ga=304,ao=306,ls=1e3,wi=1001,xa=1002,on=1003,k0=1004;var or=1005;var Tn=1006,Ao=1007;var Ti=1008;var Wn=1009,Ch=1010,Rh=1011,Hs=1012,Dc=1013,Ei=1014,En=1015,$s=1016,Uc=1017,Nc=1018,hs=1020,Ih=35902,Ph=1021,Lh=1022,vn=1023,Dh=1024,Uh=1025,is=1026,us=1027,Fc=1028,Oc=1029,Nh=1030,Bc=1031;var zc=1033,Lr=33776,Dr=33777,Ur=33778,Nr=33779,_a=35840,ya=35841,va=35842,Ma=35843,ba=36196,Sa=37492,wa=37496,Ta=37808,Ea=37809,Aa=37810,Ca=37811,Ra=37812,Ia=37813,Pa=37814,La=37815,Da=37816,Ua=37817,Na=37818,Fa=37819,Oa=37820,Ba=37821,Fr=36492,za=36494,ka=36495,Fh=36283,Va=36284,Ha=36285,Ga=36286;var Or=2300,Wa=2301,Co=2302,yl=2400,vl=2401,Ml=2402;var V0=3200,H0=3201;var Oh=0,W0=1,ii="",se="srgb",gs="srgb-linear",co="linear",ge="srgb";var zi=7680;var bl=519,X0=512,q0=513,Y0=514,Bh=515,Z0=516,J0=517,$0=518,K0=519,Sl=35044;var wl="300 es",Hn=2e3,Br=2001,ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ro=Math.PI/180,Xa=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function Q0(i,t){return(i%t+t)%t}function Io(i,t,e){return(1-e)*i+e*t}function Cs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var st=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],x=s[3],p=s[6],S=s[1],w=s[4],M=s[7],I=s[2],b=s[5],T=s[8];return r[0]=o*v+a*S+c*I,r[3]=o*x+a*w+c*b,r[6]=o*p+a*M+c*T,r[1]=l*v+h*S+u*I,r[4]=l*x+h*w+u*b,r[7]=l*p+h*M+u*T,r[2]=f*v+d*S+g*I,r[5]=f*x+d*w+g*b,r[8]=f*p+d*M+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Po.makeScale(t,e)),this}rotate(t){return this.premultiply(Po.makeRotation(-t)),this}translate(t,e){return this.premultiply(Po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Po=new te;function zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function j0(){let i=zr("canvas");return i.style.display="block",i}var Tl={};function Ns(i){i in Tl||(Tl[i]=!0,console.warn(i))}function tu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function eu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var le={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=Gn(i.r),i.g=Gn(i.g),i.b=Gn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?co:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var El=[.64,.33,.3,.6,.15,.06],Al=[.2126,.7152,.0722],Cl=[.3127,.329],Rl=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[gs]:{primaries:El,whitePoint:Cl,transfer:co,toXYZ:Rl,fromXYZ:Il,luminanceCoefficients:Al,workingColorSpaceConfig:{unpackColorSpace:se},outputColorSpaceConfig:{drawingBufferColorSpace:se}},[se]:{primaries:El,whitePoint:Cl,transfer:ge,toXYZ:Rl,fromXYZ:Il,luminanceCoefficients:Al,outputColorSpaceConfig:{drawingBufferColorSpace:se}}});var ki,qa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ki===void 0&&(ki=zr("canvas")),ki.width=t.width,ki.height=t.height;let n=ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},iu=0,kr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lo(s[o].image)):r.push(Lo(s[o]))}else r=Lo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var su=0,en=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=Tn,o=Ti,a=vn,c=Wn,l=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=xs(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Ah;en.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],x=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(d+1)/2,I=(p+1)/2,b=(h+f)/4,T=(u+v)/4,E=(g+x)/4;return w>M&&w>I?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=T/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=E/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=T/r,s=E/r),this.set(n,s,r,e),this}let S=Math.sqrt((x-g)*(x-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new kr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let x=1-a,p=c*f+l*d+h*g+u*v,S=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let I=Math.sqrt(w),b=Math.atan2(I,p*S);x=Math.sin(x*b)/I,a=Math.sin(a*b)/I}let M=a*S;if(c=c*x+f*M,l=l*x+d*M,h=h*x+g*M,u=u*x+v*M,x===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Do=new z,Pl=new An,qn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),cr.subVectors(this.max,Rs),Vi.subVectors(t.a,Rs),Hi.subVectors(t.b,Rs),Gi.subVectors(t.c,Rs),Kn.subVectors(Hi,Vi),Qn.subVectors(Gi,Hi),pi.subVectors(Vi,Gi);let e=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-pi.z,pi.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,pi.z,0,-pi.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-pi.y,pi.x,0];return!Uo(e,Vi,Hi,Gi,cr)||(e=[1,0,0,0,1,0,0,0,1],!Uo(e,Vi,Hi,Gi,cr))?!1:(lr.crossVectors(Kn,Qn),e=[lr.x,lr.y,lr.z],Uo(e,Vi,Hi,Gi,cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fn=[new z,new z,new z,new z,new z,new z,new z,new z],xn=new z,ar=new qn,Vi=new z,Hi=new z,Gi=new z,Kn=new z,Qn=new z,pi=new z,Rs=new z,cr=new z,lr=new z,mi=new z;function Uo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mi.fromArray(i,r);let a=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),c=t.dot(mi),l=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ru=new qn,Is=new z,No=new z,Ai=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ru.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);let e=Is.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(No.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(No)),this.expandByPoint(Is.copy(t.center).sub(No))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},On=new z,Fo=new z,hr=new z,jn=new z,Oo=new z,ur=new z,Bo=new z,Hr=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fo.copy(t).add(e).multiplyScalar(.5),hr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Fo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(hr),a=jn.dot(this.direction),c=-jn.dot(hr),l=jn.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fo).addScaledVector(hr,f),d}intersectSphere(t,e){On.subVectors(t.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){Oo.subVectors(e,t),ur.subVectors(n,t),Bo.crossVectors(Oo,ur);let o=this.direction.dot(Bo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let c=a*this.direction.dot(ur.crossVectors(jn,ur));if(c<0)return null;let l=a*this.direction.dot(Oo.cross(jn));if(l<0||c+l>o)return null;let h=-a*jn.dot(Bo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,x)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,v,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),o=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ou,t,au)}lookAt(t,e,n){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ti.crossVectors(n,sn),ti.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ti.crossVectors(n,sn)),ti.normalize(),fr.crossVectors(sn,ti),s[0]=ti.x,s[4]=fr.x,s[8]=sn.x,s[1]=ti.y,s[5]=fr.y,s[9]=sn.y,s[2]=ti.z,s[6]=fr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],x=n[10],p=n[14],S=n[3],w=n[7],M=n[11],I=n[15],b=s[0],T=s[4],E=s[8],_=s[12],m=s[1],y=s[5],R=s[9],P=s[13],F=s[2],k=s[6],B=s[10],Q=s[14],D=s[3],W=s[7],q=s[11],Y=s[15];return r[0]=o*b+a*m+c*F+l*D,r[4]=o*T+a*y+c*k+l*W,r[8]=o*E+a*R+c*B+l*q,r[12]=o*_+a*P+c*Q+l*Y,r[1]=h*b+u*m+f*F+d*D,r[5]=h*T+u*y+f*k+d*W,r[9]=h*E+u*R+f*B+d*q,r[13]=h*_+u*P+f*Q+d*Y,r[2]=g*b+v*m+x*F+p*D,r[6]=g*T+v*y+x*k+p*W,r[10]=g*E+v*R+x*B+p*q,r[14]=g*_+v*P+x*Q+p*Y,r[3]=S*b+w*m+M*F+I*D,r[7]=S*T+w*y+M*k+I*W,r[11]=S*E+w*R+M*B+I*q,r[15]=S*_+w*P+M*Q+I*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],x=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+x*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],x=t[14],p=t[15],S=u*x*l-v*f*l+v*c*d-a*x*d-u*c*p+a*f*p,w=g*f*l-h*x*l-g*c*d+o*x*d+h*c*p-o*f*p,M=h*v*l-g*u*l+g*a*d-o*v*d-h*a*p+o*u*p,I=g*u*c-h*v*c-g*a*f+o*v*f+h*a*x-o*u*x,b=e*S+n*w+s*M+r*I;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=S*T,t[1]=(v*f*r-u*x*r-v*s*d+n*x*d+u*s*p-n*f*p)*T,t[2]=(a*x*r-v*c*r+v*s*l-n*x*l-a*s*p+n*c*p)*T,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*T,t[4]=w*T,t[5]=(h*x*r-g*f*r+g*s*d-e*x*d-h*s*p+e*f*p)*T,t[6]=(g*c*r-o*x*r-g*s*l+e*x*l+o*s*p-e*c*p)*T,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*T,t[8]=M*T,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*T,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*T,t[12]=I*T,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*x+e*u*x)*T,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*x-e*a*x)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,v=o*h,x=o*u,p=a*u,S=c*l,w=c*h,M=c*u,I=n.x,b=n.y,T=n.z;return s[0]=(1-(v+p))*I,s[1]=(d+M)*I,s[2]=(g-w)*I,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+p))*b,s[6]=(x+S)*b,s[7]=0,s[8]=(g+w)*T,s[9]=(x-S)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Wi.set(s[0],s[1],s[2]).length(),o=Wi.set(s[4],s[5],s[6]).length(),a=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let l=1/r,h=1/o,u=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===Hn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Br)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,g,v;if(a===Hn)g=(o+r)*u,v=-2*u;else if(a===Br)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wi=new z,_n=new ue,ou=new z(0,0,0),au=new z(1,1,1),ti=new z,fr=new z,sn=new z,Ll=new ue,Dl=new An,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dl.setFromEuler(this),this.setFromQuaternion(Dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cu=0,Ul=new z,Xi=new An,Bn=new ue,dr=new z,Ps=new z,lu=new z,hu=new An,Nl=new z(1,0,0),Fl=new z(0,1,0),Ol=new z(0,0,1),Bl={type:"added"},uu={type:"removed"},qi={type:"childadded",child:null},zo={type:"childremoved",child:null},$e=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Cn,n=new An,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new te}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Nl,t)}rotateY(t){return this.rotateOnAxis(Fl,t)}rotateZ(t){return this.rotateOnAxis(Ol,t)}translateOnAxis(t,e){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nl,t)}translateY(t){return this.translateOnAxis(Fl,t)}translateZ(t){return this.translateOnAxis(Ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ps,dr,this.up):Bn.lookAt(dr,Ps,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bl),qi.child=t,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uu),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bl),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new z(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new z,zn=new z,ko=new z,kn=new z,Yi=new z,Zi=new z,zl=new z,Vo=new z,Ho=new z,Go=new z,Wo=new Pe,Xo=new Pe,qo=new Pe,bi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),zn.subVectors(n,e),ko.subVectors(t,e);let o=yn.dot(yn),a=yn.dot(zn),c=yn.dot(ko),l=zn.dot(zn),h=zn.dot(ko),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(o,kn.y),c.addScaledVector(a,kn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Wo.fromBufferAttribute(t,e),Xo.fromBufferAttribute(t,n),qo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wo,r.x),o.addScaledVector(Xo,r.y),o.addScaledVector(qo,r.z),o}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),zn.subVectors(t,e),yn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),yn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Yi.subVectors(s,n),Zi.subVectors(r,n),Vo.subVectors(t,n);let c=Yi.dot(Vo),l=Zi.dot(Vo);if(c<=0&&l<=0)return e.copy(n);Ho.subVectors(t,s);let h=Yi.dot(Ho),u=Zi.dot(Ho);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Yi,o);Go.subVectors(t,r);let d=Yi.dot(Go),g=Zi.dot(Go);if(g>=0&&d<=g)return e.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Zi,a);let x=h*g-d*u;if(x<=0&&u-h>=0&&d-g>=0)return zl.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(zl,a);let p=1/(x+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(Yi,o).addScaledVector(Zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Yo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Q0(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yo(o,r,t+1/3),this.g=Yo(o,r,t),this.b=Yo(o,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=se){let n=kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=se){return le.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Ve(Ye.r*255,0,255))*65536+Math.round(Ve(Ye.g*255,0,255))*256+Math.round(Ve(Ye.b*255,0,255))}getHexString(t=se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Ye.copy(this),e);let n=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=se){le.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,s=Ye.b;return t!==se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(pr);let n=Io(ei.h,pr.h,e),s=Io(ei.s,pr.s,e),r=Io(ei.l,pr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Xt;Xt.NAMES=kh;var fu=0,Ci=class extends ai{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=xs(),this.name="",this.blending=ns,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=ca,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==aa&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gr=class extends Ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new z,mr=new st,Kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mr.fromBufferAttribute(this,e),mr.applyMatrix3(t),this.setXY(e,mr.x,mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cs(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cs(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cs(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sl&&(t.usage=this.usage),t}};var Wr=class extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xr=class extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},du=0,un=new ue,Zo=new $e,Ji=new z,rn=new qn,Ls=new qn,Oe=new z,be=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zh(t)?Xr:Wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Zo.lookAt(t),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(rn.min,Ls.min),rn.expandByPoint(Oe),Oe.addVectors(rn.max,Ls.max),rn.expandByPoint(Oe)):(rn.expandByPoint(Ls.min),rn.expandByPoint(Ls.max))}rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Oe.fromBufferAttribute(a,l),c&&(Ji.fromBufferAttribute(t,l),Oe.add(Ji)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new z,c[E]=new z;let l=new z,h=new z,u=new z,f=new st,d=new st,g=new st,v=new z,x=new z;function p(E,_,m){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,m),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,m),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let y=1/(d.x*g.y-g.x*d.y);isFinite(y)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(y),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(y),a[E].add(v),a[_].add(v),a[m].add(v),c[E].add(x),c[_].add(x),c[m].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,_=S.length;E<_;++E){let m=S[E],y=m.start,R=m.count;for(let P=y,F=y+R;P<F;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let w=new z,M=new z,I=new z,b=new z;function T(E){I.fromBufferAttribute(s,E),b.copy(I);let _=a[E];w.copy(_),w.sub(I.multiplyScalar(I.dot(_))).normalize(),M.crossVectors(b,_);let y=M.dot(c[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,y)}for(let E=0,_=S.length;E<_;++E){let m=S[E],y=m.start,R=m.count;for(let P=y,F=y+R;P<F;P+=3)T(t.getX(P+0)),T(t.getX(P+1)),T(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,x=c.length;v<x;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kl=new ue,gi=new Hr,gr=new Ai,Vl=new z,xr=new z,_r=new z,yr=new z,Jo=new z,vr=new z,Hl=new z,Mr=new z,Z=class extends $e{constructor(t=new be,e=new Gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Jo.fromBufferAttribute(u,t),o?vr.addScaledVector(Jo,h):vr.addScaledVector(Jo.sub(e),h))}e.add(vr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(gr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(gr,Vl)===null||gi.origin.distanceToSquared(Vl)>(t.far-t.near)**2))&&(kl.copy(r).invert(),gi.copy(t.ray).applyMatrix4(kl),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let x=f[g],p=o[x.materialIndex],S=Math.max(x.start,d.start),w=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let M=S,I=w;M<I;M+=3){let b=a.getX(M),T=a.getX(M+1),E=a.getX(M+2);s=br(this,p,t,n,l,h,u,b,T,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let x=g,p=v;x<p;x+=3){let S=a.getX(x),w=a.getX(x+1),M=a.getX(x+2);s=br(this,o,t,n,l,h,u,S,w,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let x=f[g],p=o[x.materialIndex],S=Math.max(x.start,d.start),w=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let M=S,I=w;M<I;M+=3){let b=M,T=M+1,E=M+2;s=br(this,p,t,n,l,h,u,b,T,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let x=g,p=v;x<p;x+=3){let S=x,w=x+1,M=x+2;s=br(this,o,t,n,l,h,u,S,w,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function pu(i,t,e,n,s,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===oi,a),c===null)return null;Mr.copy(a),Mr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Mr);return l<e.near||l>e.far?null:{distance:l,point:Mr.clone(),object:i}}function br(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,xr),i.getVertexPosition(c,_r),i.getVertexPosition(l,yr);let h=pu(i,t,e,n,xr,_r,yr,Hl);if(h){let u=new z;bi.getBarycoord(Hl,xr,_r,yr,u),s&&(h.uv=bi.getInterpolatedAttribute(s,a,c,l,u,new st)),r&&(h.uv1=bi.getInterpolatedAttribute(r,a,c,l,u,new st)),o&&(h.normal=bi.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};bi.getNormal(xr,_r,yr,f.normal),h.face=f,h.barycoord=u}return h}var ze=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function g(v,x,p,S,w,M,I,b,T,E,_){let m=M/T,y=I/E,R=M/2,P=I/2,F=b/2,k=T+1,B=E+1,Q=0,D=0,W=new z;for(let q=0;q<B;q++){let Y=q*y-P;for(let ht=0;ht<k;ht++){let Rt=ht*m-R;W[v]=Rt*S,W[x]=Y*w,W[p]=F,l.push(W.x,W.y,W.z),W[v]=0,W[x]=0,W[p]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(ht/T),u.push(1-q/E),Q+=1}}for(let q=0;q<E;q++)for(let Y=0;Y<T;Y++){let ht=f+Y+k*q,Rt=f+Y+k*(q+1),H=f+(Y+1)+k*(q+1),et=f+(Y+1)+k*q;c.push(ht,Rt,et),c.push(Rt,H,et),D+=6}a.addGroup(d,D,_),d+=D,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function mu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var gu={clone:fs,merge:Je},xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=mu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qr=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new z,Gl=new st,Wl=new st,Be=class extends qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,Gl,Wl),e.subVectors(Wl,Gl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$i=-90,Ki=1,Ja=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be($i,Ki,t,e);s.layers=this.layers,this.add(s);let r=new Be($i,Ki,t,e);r.layers=this.layers,this.add(r);let o=new Be($i,Ki,t,e);o.layers=this.layers,this.add(o);let a=new Be($i,Ki,t,e);a.layers=this.layers,this.add(a);let c=new Be($i,Ki,t,e);c.layers=this.layers,this.add(c);let l=new Be($i,Ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yr=class extends en{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:as,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$a=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:si});r.uniforms.tEquirect.value=e;let o=new Z(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=Tn),new Ja(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$o=new z,yu=new z,vu=new te,fn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$o.subVectors(n,e).cross(yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vu.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xi=new Ai,Sr=new z,Ws=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],x=s[11],p=s[12],S=s[13],w=s[14],M=s[15];if(n[0].setComponents(c-r,f-l,x-d,M-p).normalize(),n[1].setComponents(c+r,f+l,x+d,M+p).normalize(),n[2].setComponents(c+o,f+h,x+g,M+S).normalize(),n[3].setComponents(c-o,f-h,x-g,M-S).normalize(),n[4].setComponents(c-a,f-u,x-v,M-w).normalize(),e===Hn)n[5].setComponents(c+a,f+u,x+v,M+w).normalize();else if(e===Br)n[5].setComponents(a,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sr.x=s.normal.x>0?t.max.x:t.min.x,Sr.y=s.normal.y>0?t.max.y:t.min.y,Sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mu(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var He=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],v=[],x=[];for(let p=0;p<h;p++){let S=p*f-o;for(let w=0;w<l;w++){let M=w*u-r;g.push(M,-S,0),v.push(0,0,1),x.push(w/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let w=S+l*p,M=S+l*(p+1),I=S+1+l*(p+1),b=S+1+l*p;d.push(w,M,b),d.push(M,I,b)}this.setIndex(d),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Su=`#ifdef USE_ALPHAHASH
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
#endif`,wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Au=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cu=`#ifdef USE_AOMAP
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
#endif`,Ru=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iu=`#ifdef USE_BATCHING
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
#endif`,Pu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Du=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nu=`#ifdef USE_IRIDESCENCE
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
#endif`,Fu=`#ifdef USE_BUMPMAP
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
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xu=`#define PI 3.141592653589793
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
} // validated`,qu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yu=`vec3 transformedNormal = objectNormal;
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
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$u=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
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
}`,uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pf=`uniform bool receiveShadow;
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
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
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
#endif`,Mf=`struct PhysicalMaterial {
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
}`,bf=`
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
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lf=`#if defined( USE_POINTS_UV )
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
#endif`,Df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ed=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,id=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,od=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ad=`float getShadowMask() {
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
}`,cd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ld=`#ifdef USE_SKINNING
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
#endif`,hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ud=`#ifdef USE_SKINNING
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
#endif`,fd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,md=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gd=`#ifdef USE_TRANSMISSION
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
#endif`,xd=`#ifdef USE_TRANSMISSION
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
#endif`,_d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sd=`uniform sampler2D t2D;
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
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Td=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ad=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cd=`#include <common>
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
}`,Rd=`#if DEPTH_PACKING == 3200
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
}`,Id=`#define DISTANCE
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
}`,Pd=`#define DISTANCE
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
}`,Ld=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`uniform float scale;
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
}`,Nd=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,Od=`uniform vec3 diffuse;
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
}`,Bd=`#define LAMBERT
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
}`,zd=`#define LAMBERT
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
}`,kd=`#define MATCAP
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
}`,Vd=`#define MATCAP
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
}`,Hd=`#define NORMAL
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
}`,Gd=`#define NORMAL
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
}`,Wd=`#define PHONG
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
}`,Xd=`#define PHONG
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
}`,qd=`#define STANDARD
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
}`,Yd=`#define STANDARD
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
}`,Zd=`#define TOON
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
}`,Jd=`#define TOON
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
}`,$d=`uniform float size;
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
}`,Kd=`uniform vec3 diffuse;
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
}`,Qd=`#include <common>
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
}`,jd=`uniform vec3 color;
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
}`,tp=`uniform float rotation;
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
}`,ep=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:bu,alphahash_pars_fragment:Su,alphamap_fragment:wu,alphamap_pars_fragment:Tu,alphatest_fragment:Eu,alphatest_pars_fragment:Au,aomap_fragment:Cu,aomap_pars_fragment:Ru,batching_pars_vertex:Iu,batching_vertex:Pu,begin_vertex:Lu,beginnormal_vertex:Du,bsdfs:Uu,iridescence_fragment:Nu,bumpmap_pars_fragment:Fu,clipping_planes_fragment:Ou,clipping_planes_pars_fragment:Bu,clipping_planes_pars_vertex:zu,clipping_planes_vertex:ku,color_fragment:Vu,color_pars_fragment:Hu,color_pars_vertex:Gu,color_vertex:Wu,common:Xu,cube_uv_reflection_fragment:qu,defaultnormal_vertex:Yu,displacementmap_pars_vertex:Zu,displacementmap_vertex:Ju,emissivemap_fragment:$u,emissivemap_pars_fragment:Ku,colorspace_fragment:Qu,colorspace_pars_fragment:ju,envmap_fragment:tf,envmap_common_pars_fragment:ef,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:mf,envmap_vertex:rf,fog_vertex:of,fog_pars_vertex:af,fog_fragment:cf,fog_pars_fragment:lf,gradientmap_pars_fragment:hf,lightmap_pars_fragment:uf,lights_lambert_fragment:ff,lights_lambert_pars_fragment:df,lights_pars_begin:pf,lights_toon_fragment:gf,lights_toon_pars_fragment:xf,lights_phong_fragment:_f,lights_phong_pars_fragment:yf,lights_physical_fragment:vf,lights_physical_pars_fragment:Mf,lights_fragment_begin:bf,lights_fragment_maps:Sf,lights_fragment_end:wf,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:Ef,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:Cf,map_fragment:Rf,map_pars_fragment:If,map_particle_fragment:Pf,map_particle_pars_fragment:Lf,metalnessmap_fragment:Df,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Nf,morphcolor_vertex:Ff,morphnormal_vertex:Of,morphtarget_pars_vertex:Bf,morphtarget_vertex:zf,normal_fragment_begin:kf,normal_fragment_maps:Vf,normal_pars_fragment:Hf,normal_pars_vertex:Gf,normal_vertex:Wf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:Yf,clearcoat_pars_fragment:Zf,iridescence_pars_fragment:Jf,opaque_fragment:$f,packing:Kf,premultiplied_alpha_fragment:Qf,project_vertex:jf,dithering_fragment:td,dithering_pars_fragment:ed,roughnessmap_fragment:nd,roughnessmap_pars_fragment:id,shadowmap_pars_fragment:sd,shadowmap_pars_vertex:rd,shadowmap_vertex:od,shadowmask_pars_fragment:ad,skinbase_vertex:cd,skinning_pars_vertex:ld,skinning_vertex:hd,skinnormal_vertex:ud,specularmap_fragment:fd,specularmap_pars_fragment:dd,tonemapping_fragment:pd,tonemapping_pars_fragment:md,transmission_fragment:gd,transmission_pars_fragment:xd,uv_pars_fragment:_d,uv_pars_vertex:yd,uv_vertex:vd,worldpos_vertex:Md,background_vert:bd,background_frag:Sd,backgroundCube_vert:wd,backgroundCube_frag:Td,cube_vert:Ed,cube_frag:Ad,depth_vert:Cd,depth_frag:Rd,distanceRGBA_vert:Id,distanceRGBA_frag:Pd,equirect_vert:Ld,equirect_frag:Dd,linedashed_vert:Ud,linedashed_frag:Nd,meshbasic_vert:Fd,meshbasic_frag:Od,meshlambert_vert:Bd,meshlambert_frag:zd,meshmatcap_vert:kd,meshmatcap_frag:Vd,meshnormal_vert:Hd,meshnormal_frag:Gd,meshphong_vert:Wd,meshphong_frag:Xd,meshphysical_vert:qd,meshphysical_frag:Yd,meshtoon_vert:Zd,meshtoon_frag:Jd,points_vert:$d,points_frag:Kd,shadow_vert:Qd,shadow_frag:jd,sprite_vert:tp,sprite_frag:ep},vt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},wn={basic:{uniforms:Je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Je([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Je([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Je([vt.points,vt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Je([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Je([vt.common,vt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Je([vt.sprite,vt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Je([vt.common,vt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Je([vt.lights,vt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};wn.physical={uniforms:Je([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var wr={r:0,b:0,g:0},_i=new Cn,np=new ue;function ip(i,t,e,n,s,r,o){let a=new Xt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(S){let w=S.isScene===!0?S.background:null;return w&&w.isTexture&&(w=(S.backgroundBlurriness>0?e:t).get(w)),w}function v(S){let w=!1,M=g(S);M===null?p(a,c):M&&M.isColor&&(p(M,1),w=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,w){let M=g(w);M&&(M.isCubeTexture||M.mapping===ao)?(h===void 0&&(h=new Z(new ze(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:fs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_i.copy(w.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(np.makeRotationFromEuler(_i)),h.material.toneMapped=le.getTransfer(M.colorSpace)!==ge,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Z(new He(2,2),new Rn({name:"BackgroundMaterial",uniforms:fs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=le.getTransfer(M.colorSpace)!==ge,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,w){S.getRGB(wr,Vh(i)),n.buffers.color.setClear(wr.r,wr.g,wr.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:x}}function sp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(m,y,R,P,F){let k=!1,B=u(P,R,y);r!==B&&(r=B,l(r.object)),k=d(m,P,R,F),k&&g(m,P,R,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(m,y,R,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(m){return i.bindVertexArray(m)}function h(m){return i.deleteVertexArray(m)}function u(m,y,R){let P=R.wireframe===!0,F=n[m.id];F===void 0&&(F={},n[m.id]=F);let k=F[y.id];k===void 0&&(k={},F[y.id]=k);let B=k[P];return B===void 0&&(B=f(c()),k[P]=B),B}function f(m){let y=[],R=[],P=[];for(let F=0;F<e;F++)y[F]=0,R[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:R,attributeDivisors:P,object:m,attributes:{},index:null}}function d(m,y,R,P){let F=r.attributes,k=y.attributes,B=0,Q=R.getAttributes();for(let D in Q)if(Q[D].location>=0){let q=F[D],Y=k[D];if(Y===void 0&&(D==="instanceMatrix"&&m.instanceMatrix&&(Y=m.instanceMatrix),D==="instanceColor"&&m.instanceColor&&(Y=m.instanceColor)),q===void 0||q.attribute!==Y||Y&&q.data!==Y.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(m,y,R,P){let F={},k=y.attributes,B=0,Q=R.getAttributes();for(let D in Q)if(Q[D].location>=0){let q=k[D];q===void 0&&(D==="instanceMatrix"&&m.instanceMatrix&&(q=m.instanceMatrix),D==="instanceColor"&&m.instanceColor&&(q=m.instanceColor));let Y={};Y.attribute=q,q&&q.data&&(Y.data=q.data),F[D]=Y,B++}r.attributes=F,r.attributesNum=B,r.index=P}function v(){let m=r.newAttributes;for(let y=0,R=m.length;y<R;y++)m[y]=0}function x(m){p(m,0)}function p(m,y){let R=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;R[m]=1,P[m]===0&&(i.enableVertexAttribArray(m),P[m]=1),F[m]!==y&&(i.vertexAttribDivisor(m,y),F[m]=y)}function S(){let m=r.newAttributes,y=r.enabledAttributes;for(let R=0,P=y.length;R<P;R++)y[R]!==m[R]&&(i.disableVertexAttribArray(R),y[R]=0)}function w(m,y,R,P,F,k,B){B===!0?i.vertexAttribIPointer(m,y,R,F,k):i.vertexAttribPointer(m,y,R,P,F,k)}function M(m,y,R,P){v();let F=P.attributes,k=R.getAttributes(),B=y.defaultAttributeValues;for(let Q in k){let D=k[Q];if(D.location>=0){let W=F[Q];if(W===void 0&&(Q==="instanceMatrix"&&m.instanceMatrix&&(W=m.instanceMatrix),Q==="instanceColor"&&m.instanceColor&&(W=m.instanceColor)),W!==void 0){let q=W.normalized,Y=W.itemSize,ht=t.get(W);if(ht===void 0)continue;let Rt=ht.buffer,H=ht.type,et=ht.bytesPerElement,Mt=H===i.INT||H===i.UNSIGNED_INT||W.gpuType===Dc;if(W.isInterleavedBufferAttribute){let rt=W.data,Ut=rt.stride,wt=W.offset;if(rt.isInstancedInterleavedBuffer){for(let xt=0;xt<D.locationSize;xt++)p(D.location+xt,rt.meshPerAttribute);m.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let xt=0;xt<D.locationSize;xt++)x(D.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let xt=0;xt<D.locationSize;xt++)w(D.location+xt,Y/D.locationSize,H,q,Ut*et,(wt+Y/D.locationSize*xt)*et,Mt)}else{if(W.isInstancedBufferAttribute){for(let rt=0;rt<D.locationSize;rt++)p(D.location+rt,W.meshPerAttribute);m.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let rt=0;rt<D.locationSize;rt++)x(D.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let rt=0;rt<D.locationSize;rt++)w(D.location+rt,Y/D.locationSize,H,q,Y*et,Y/D.locationSize*rt*et,Mt)}}else if(B!==void 0){let q=B[Q];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(D.location,q);break;case 3:i.vertexAttrib3fv(D.location,q);break;case 4:i.vertexAttrib4fv(D.location,q);break;default:i.vertexAttrib1fv(D.location,q)}}}}S()}function I(){E();for(let m in n){let y=n[m];for(let R in y){let P=y[R];for(let F in P)h(P[F].object),delete P[F];delete y[R]}delete n[m]}}function b(m){if(n[m.id]===void 0)return;let y=n[m.id];for(let R in y){let P=y[R];for(let F in P)h(P[F].object),delete P[F];delete y[R]}delete n[m.id]}function T(m){for(let y in n){let R=n[y];if(R[m.id]===void 0)continue;let P=R[m.id];for(let F in P)h(P[F].object),delete P[F];delete R[m.id]}}function E(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function rp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function op(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==vn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Wn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==En&&!E)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:I,maxSamples:b}}function ap(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fn,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):l();else{let S=r?0:n,w=S*4,M=p.clippingState||null;c.value=M,M=h(g,f,w,d);for(let I=0;I!==w;++I)M[I]=e[I];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=c.value,g!==!0||x===null){let p=d+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let w=0,M=d;w!==v;++w,M+=4)o.copy(u[w]).applyMatrix4(S,a),o.normal.toArray(x,M),x[M+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}function cp(i){let t=new WeakMap;function e(o,a){return a===Vs?o.mapping=as:a===ga&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vs||a===ga)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $a(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zr=class extends qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ts=4,Xl=[.125,.215,.35,.446,.526,.582],Si=20,Ko=new Zr,ql=new Xt,Qo=null,jo=0,ta=0,ea=!1,vi=(1+Math.sqrt(5))/2,Qi=1/vi,Yl=[new z(-vi,Qi,0),new z(vi,Qi,0),new z(-Qi,0,vi),new z(Qi,0,vi),new z(0,vi,-Qi),new z(0,vi,Qi),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],ds=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,jo,ta),this._renderer.xr.enabled=ea,t.scissorTest=!1,Tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),ta=this._renderer.getActiveMipmapLevel(),ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:$s,format:vn,colorSpace:gs,depthBuffer:!1},s=Zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lp(r)),this._blurMaterial=hp(r,t,e)}return s}_compileMaterial(t){let e=new Z(this._lodPlanes[0],t);this._renderer.compile(e,Ko)}_sceneToCubeUV(t,e,n,s){let a=new Be(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ql),h.toneMapping=ri,h.autoClear=!1;let d=new Gr({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new Z(new ze,d),v=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,v=!0):(d.color.copy(ql),v=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let w=this._cubeSize;Tr(s,S*w,p>2?w:0,w,w),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===as||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$l()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Z(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Tr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ko)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yl[(s-r-1)%Yl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Z(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Si-1),v=r/g,x=isFinite(r)?1+Math.floor(h*v):Si;x>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Si}`);let p=[],S=0;for(let T=0;T<Si;++T){let E=T/v,_=Math.exp(-E*E/2);p.push(_),T===0?S+=_:T<x&&(S+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let M=this._sizeLods[s],I=3*M*(s>w-ts?s-w+ts:0),b=4*(this._cubeSize-M);Tr(e,I,b,3*M,2*M),c.setRenderTarget(e),c.render(u,Ko)}};function lp(i){let t=[],e=[],n=[],s=i,r=i-ts+1+Xl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ts?c=Xl[o-i+ts-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,x=2,p=1,S=new Float32Array(v*g*d),w=new Float32Array(x*g*d),M=new Float32Array(p*g*d);for(let b=0;b<d;b++){let T=b%3*2/3-1,E=b>2?0:-1,_=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];S.set(_,v*g*b),w.set(f,x*g*b);let m=[b,b,b,b,b,b];M.set(m,p*g*b)}let I=new be;I.setAttribute("position",new Kt(S,v)),I.setAttribute("uv",new Kt(w,x)),I.setAttribute("faceIndex",new Kt(M,p)),t.push(I),s>ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zl(i,t,e){let n=new Xn(i,t,e);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hp(i,t,e){let n=new Float32Array(Si),s=new z(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Jl(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function $l(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}function up(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Vs||c===ga,h=c===as||c===cs;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ds(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ds(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function fp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dp(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let x=0,p=v.length;x<p;x++)t.remove(v[x])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let x=0,p=v.length;x<p;x++)t.update(v[x],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let S=d.array;v=d.version;for(let w=0,M=S.length;w<M;w+=3){let I=S[w+0],b=S[w+1],T=S[w+2];f.push(I,b,b,T,T,I)}}else if(g!==void 0){let S=g.array;v=g.version;for(let w=0,M=S.length/3-1;w<M;w+=3){let I=w+0,b=w+1,T=w+2;f.push(I,b,b,T,T,I)}}else return;let x=new(zh(f)?Xr:Wr)(f,1);x.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function pp(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let x=0;for(let p=0;p<g;p++)x+=d[p];e.update(x,n,1)}function u(f,d,g,v){if(g===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*v[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gp(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let _=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let M=a.attributes.position.count*w,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*I*4*u),T=new Vr(b,M,I,u);T.type=En,T.needsUpdate=!0;let E=w*4;for(let m=0;m<u;m++){let y=x[m],R=p[m],P=S[m],F=M*I*4*m;for(let k=0;k<y.count;k++){let B=k*E;d===!0&&(s.fromBufferAttribute(y,k),b[F+B+0]=s.x,b[F+B+1]=s.y,b[F+B+2]=s.z,b[F+B+3]=0),g===!0&&(s.fromBufferAttribute(R,k),b[F+B+4]=s.x,b[F+B+5]=s.y,b[F+B+6]=s.z,b[F+B+7]=0),v===!0&&(s.fromBufferAttribute(P,k),b[F+B+8]=s.x,b[F+B+9]=s.y,b[F+B+10]=s.z,b[F+B+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new st(M,I)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function xp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Jr=class extends en{constructor(t,e,n,s,r,o,a,c,l,h=is){if(h!==is&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===is&&(n=Ei),n===void 0&&h===us&&(n=hs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gh=new en,Kl=new Jr(1,1),Wh=new Vr,Xh=new Za,qh=new Yr,Ql=[],jl=[],th=new Float32Array(16),eh=new Float32Array(9),nh=new Float32Array(4);function _s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ql[s];if(r===void 0&&(r=new Float32Array(s),Ql[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lo(i,t){let e=jl[t];e===void 0&&(e=new Int32Array(t),jl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _p(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function bp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),Fe(e,n)}}function Sp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;eh.set(n),i.uniformMatrix3fv(this.addr,!1,eh),Fe(e,n)}}function wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;th.set(n),i.uniformMatrix4fv(this.addr,!1,th),Fe(e,n)}}function Tp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Rp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Dp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=Bh,r=Kl):r=Gh,e.setTexture2D(t||r,s)}function Up(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xh,s)}function Np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qh,s)}function Fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wh,s)}function Op(i){switch(i){case 5126:return _p;case 35664:return yp;case 35665:return vp;case 35666:return Mp;case 35674:return bp;case 35675:return Sp;case 35676:return wp;case 5124:case 35670:return Tp;case 35667:case 35671:return Ep;case 35668:case 35672:return Ap;case 35669:case 35673:return Cp;case 5125:return Rp;case 36294:return Ip;case 36295:return Pp;case 36296:return Lp;case 35678:case 36198:case 36298:case 36306:case 35682:return Dp;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return Fp}}function Bp(i,t){i.uniform1fv(this.addr,t)}function zp(i,t){let e=_s(t,this.size,2);i.uniform2fv(this.addr,e)}function kp(i,t){let e=_s(t,this.size,3);i.uniform3fv(this.addr,e)}function Vp(i,t){let e=_s(t,this.size,4);i.uniform4fv(this.addr,e)}function Hp(i,t){let e=_s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gp(i,t){let e=_s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wp(i,t){let e=_s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xp(i,t){i.uniform1iv(this.addr,t)}function qp(i,t){i.uniform2iv(this.addr,t)}function Yp(i,t){i.uniform3iv(this.addr,t)}function Zp(i,t){i.uniform4iv(this.addr,t)}function Jp(i,t){i.uniform1uiv(this.addr,t)}function $p(i,t){i.uniform2uiv(this.addr,t)}function Kp(i,t){i.uniform3uiv(this.addr,t)}function Qp(i,t){i.uniform4uiv(this.addr,t)}function jp(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gh,r[o])}function tm(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xh,r[o])}function em(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qh,r[o])}function nm(i,t,e){let n=this.cache,s=t.length,r=lo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wh,r[o])}function im(i){switch(i){case 5126:return Bp;case 35664:return zp;case 35665:return kp;case 35666:return Vp;case 35674:return Hp;case 35675:return Gp;case 35676:return Wp;case 5124:case 35670:return Xp;case 35667:case 35671:return qp;case 35668:case 35672:return Yp;case 35669:case 35673:return Zp;case 5125:return Jp;case 36294:return $p;case 36295:return Kp;case 36296:return Qp;case 35678:case 36198:case 36298:case 36306:case 35682:return jp;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return nm}}var Ka=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Op(e.type)}},Qa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=im(e.type)}},ja=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},na=/(\w+)(\])?(\[|\.)?/g;function ih(i,t){i.seq.push(t),i.map[t.id]=t}function sm(i,t,e){let n=i.name,s=n.length;for(na.lastIndex=0;;){let r=na.exec(n),o=na.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ih(e,l===void 0?new Ka(a,i,t):new Qa(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ja(a),ih(e,u)),e=u}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function sh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rm=37297,om=0;function am(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var rh=new te;function cm(i){le._getMatrix(rh,le.workingColorSpace,i);let t=`mat3( ${rh.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case co:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function oh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+am(i.getShaderSource(t),o)}else return s}function lm(i,t){let e=cm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hm(i,t){let e;switch(t){case U0:e="Linear";break;case N0:e="Reinhard";break;case F0:e="Cineon";break;case Lc:e="ACESFilmic";break;case B0:e="AgX";break;case z0:e="Neutral";break;case O0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Er=new z;function um(){le.getLuminanceCoefficients(Er);let i=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function dm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fs(i){return i!==""}function ah(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(i){return i.replace(mm,xm)}var gm=new Map;function xm(i,t){let e=ie[t];if(e===void 0){let n=gm.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tc(e)}var _m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(i){return i.replace(_m,ym)}function ym(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function vm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===d0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case cs:t="ENVMAP_TYPE_CUBE";break;case ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cs&&(t="ENVMAP_MODE_REFRACTION"),t}function Sm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eh:t="ENVMAP_BLENDING_MULTIPLY";break;case L0:t="ENVMAP_BLENDING_MIX";break;case D0:t="ENVMAP_BLENDING_ADD";break}return t}function wm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=vm(e),l=Mm(e),h=bm(e),u=Sm(e),f=wm(e),d=fm(e),g=dm(r),v=s.createProgram(),x,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(x=[hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?ie.tonemapping_pars_fragment:"",e.toneMapping!==ri?hm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,lm("linearToOutputTexel",e.outputColorSpace),um(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),o=tc(o),o=ah(o,e),o=ch(o,e),a=tc(a),a=ah(a,e),a=ch(a,e),o=lh(o),a=lh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=S+x+o,M=S+p+a,I=sh(s,s.VERTEX_SHADER,w),b=sh(s,s.FRAGMENT_SHADER,M);s.attachShader(v,I),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(y){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(v).trim(),P=s.getShaderInfoLog(I).trim(),F=s.getShaderInfoLog(b).trim(),k=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,b);else{let Q=oh(s,I,"vertex"),D=oh(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+R+`
`+Q+`
`+D)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(P===""||F==="")&&(B=!1);B&&(y.diagnostics={runnable:k,programLog:R,vertexShader:{log:P,prefix:x},fragmentShader:{log:F,prefix:p}})}s.deleteShader(I),s.deleteShader(b),E=new rs(s,v),_=pm(s,v)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let m=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=s.getProgramParameter(v,rm)),m},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=om++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=b,this}var Em=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nc(t),e.set(t,n)),n}},nc=class{constructor(t){this.id=Em++,this.code=t,this.usedTimes=0}};function Am(i,t,e,n,s,r,o){let a=new Gs,c=new ec,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,m,y,R,P){let F=R.fog,k=P.geometry,B=_.isMeshStandardMaterial?R.environment:null,Q=(_.isMeshStandardMaterial?e:t).get(_.envMap||B),D=Q&&Q.mapping===ao?Q.image.height:null,W=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Y=q!==void 0?q.length:0,ht=0;k.morphAttributes.position!==void 0&&(ht=1),k.morphAttributes.normal!==void 0&&(ht=2),k.morphAttributes.color!==void 0&&(ht=3);let Rt,H,et,Mt;if(W){let pe=wn[W];Rt=pe.vertexShader,H=pe.fragmentShader}else Rt=_.vertexShader,H=_.fragmentShader,c.update(_),et=c.getVertexShaderID(_),Mt=c.getFragmentShaderID(_);let rt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),wt=P.isInstancedMesh===!0,xt=P.isBatchedMesh===!0,Wt=!!_.map,at=!!_.matcap,pt=!!Q,O=!!_.aoMap,Ht=!!_.lightMap,ft=!!_.bumpMap,Nt=!!_.normalMap,_t=!!_.displacementMap,qt=!!_.emissiveMap,Lt=!!_.metalnessMap,U=!!_.roughnessMap,C=_.anisotropy>0,$=_.clearcoat>0,nt=_.dispersion>0,ct=_.iridescence>0,it=_.sheen>0,Bt=_.transmission>0,bt=C&&!!_.anisotropyMap,Dt=$&&!!_.clearcoatMap,oe=$&&!!_.clearcoatNormalMap,dt=$&&!!_.clearcoatRoughnessMap,Ft=ct&&!!_.iridescenceMap,Yt=ct&&!!_.iridescenceThicknessMap,Jt=it&&!!_.sheenColorMap,Ot=it&&!!_.sheenRoughnessMap,ae=!!_.specularMap,ne=!!_.specularColorMap,ye=!!_.specularIntensityMap,V=Bt&&!!_.transmissionMap,St=Bt&&!!_.thicknessMap,tt=!!_.gradientMap,ot=!!_.alphaMap,Ct=_.alphaTest>0,Et=!!_.alphaHash,Qt=!!_.extensions,Ie=ri;_.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let Xe={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:Rt,fragmentShader:H,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:Mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:xt,batchingColor:xt&&P._colorsTexture!==null,instancing:wt,instancingColor:wt&&P.instanceColor!==null,instancingMorph:wt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:gs,alphaToCoverage:!!_.alphaToCoverage,map:Wt,matcap:at,envMap:pt,envMapMode:pt&&Q.mapping,envMapCubeUVHeight:D,aoMap:O,lightMap:Ht,bumpMap:ft,normalMap:Nt,displacementMap:f&&_t,emissiveMap:qt,normalMapObjectSpace:Nt&&_.normalMapType===W0,normalMapTangentSpace:Nt&&_.normalMapType===Oh,metalnessMap:Lt,roughnessMap:U,anisotropy:C,anisotropyMap:bt,clearcoat:$,clearcoatMap:Dt,clearcoatNormalMap:oe,clearcoatRoughnessMap:dt,dispersion:nt,iridescence:ct,iridescenceMap:Ft,iridescenceThicknessMap:Yt,sheen:it,sheenColorMap:Jt,sheenRoughnessMap:Ot,specularMap:ae,specularColorMap:ne,specularIntensityMap:ye,transmission:Bt,transmissionMap:V,thicknessMap:St,gradientMap:tt,opaque:_.transparent===!1&&_.blending===ns&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:Ct,alphaHash:Et,combine:_.combine,mapUv:Wt&&v(_.map.channel),aoMapUv:O&&v(_.aoMap.channel),lightMapUv:Ht&&v(_.lightMap.channel),bumpMapUv:ft&&v(_.bumpMap.channel),normalMapUv:Nt&&v(_.normalMap.channel),displacementMapUv:_t&&v(_.displacementMap.channel),emissiveMapUv:qt&&v(_.emissiveMap.channel),metalnessMapUv:Lt&&v(_.metalnessMap.channel),roughnessMapUv:U&&v(_.roughnessMap.channel),anisotropyMapUv:bt&&v(_.anisotropyMap.channel),clearcoatMapUv:Dt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&v(_.sheenRoughnessMap.channel),specularMapUv:ae&&v(_.specularMap.channel),specularColorMapUv:ne&&v(_.specularColorMap.channel),specularIntensityMapUv:ye&&v(_.specularIntensityMap.channel),transmissionMapUv:V&&v(_.transmissionMap.channel),thicknessMapUv:St&&v(_.thicknessMap.channel),alphaMapUv:ot&&v(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Nt||C),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(Wt||ot),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:P.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ht,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Wt&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:qt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ee,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function p(_){let m=[];if(_.shaderID?m.push(_.shaderID):(m.push(_.customVertexShaderID),m.push(_.customFragmentShaderID)),_.defines!==void 0)for(let y in _.defines)m.push(y),m.push(_.defines[y]);return _.isRawShaderMaterial===!1&&(S(m,_),w(m,_),m.push(i.outputColorSpace)),m.push(_.customProgramCacheKey),m.join()}function S(_,m){_.push(m.precision),_.push(m.outputColorSpace),_.push(m.envMapMode),_.push(m.envMapCubeUVHeight),_.push(m.mapUv),_.push(m.alphaMapUv),_.push(m.lightMapUv),_.push(m.aoMapUv),_.push(m.bumpMapUv),_.push(m.normalMapUv),_.push(m.displacementMapUv),_.push(m.emissiveMapUv),_.push(m.metalnessMapUv),_.push(m.roughnessMapUv),_.push(m.anisotropyMapUv),_.push(m.clearcoatMapUv),_.push(m.clearcoatNormalMapUv),_.push(m.clearcoatRoughnessMapUv),_.push(m.iridescenceMapUv),_.push(m.iridescenceThicknessMapUv),_.push(m.sheenColorMapUv),_.push(m.sheenRoughnessMapUv),_.push(m.specularMapUv),_.push(m.specularColorMapUv),_.push(m.specularIntensityMapUv),_.push(m.transmissionMapUv),_.push(m.thicknessMapUv),_.push(m.combine),_.push(m.fogExp2),_.push(m.sizeAttenuation),_.push(m.morphTargetsCount),_.push(m.morphAttributeCount),_.push(m.numDirLights),_.push(m.numPointLights),_.push(m.numSpotLights),_.push(m.numSpotLightMaps),_.push(m.numHemiLights),_.push(m.numRectAreaLights),_.push(m.numDirLightShadows),_.push(m.numPointLightShadows),_.push(m.numSpotLightShadows),_.push(m.numSpotLightShadowsWithMaps),_.push(m.numLightProbes),_.push(m.shadowMapType),_.push(m.toneMapping),_.push(m.numClippingPlanes),_.push(m.numClipIntersection),_.push(m.depthPacking)}function w(_,m){a.disableAll(),m.supportsVertexTextures&&a.enable(0),m.instancing&&a.enable(1),m.instancingColor&&a.enable(2),m.instancingMorph&&a.enable(3),m.matcap&&a.enable(4),m.envMap&&a.enable(5),m.normalMapObjectSpace&&a.enable(6),m.normalMapTangentSpace&&a.enable(7),m.clearcoat&&a.enable(8),m.iridescence&&a.enable(9),m.alphaTest&&a.enable(10),m.vertexColors&&a.enable(11),m.vertexAlphas&&a.enable(12),m.vertexUv1s&&a.enable(13),m.vertexUv2s&&a.enable(14),m.vertexUv3s&&a.enable(15),m.vertexTangents&&a.enable(16),m.anisotropy&&a.enable(17),m.alphaHash&&a.enable(18),m.batching&&a.enable(19),m.dispersion&&a.enable(20),m.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),m.fog&&a.enable(0),m.useFog&&a.enable(1),m.flatShading&&a.enable(2),m.logarithmicDepthBuffer&&a.enable(3),m.reverseDepthBuffer&&a.enable(4),m.skinning&&a.enable(5),m.morphTargets&&a.enable(6),m.morphNormals&&a.enable(7),m.morphColors&&a.enable(8),m.premultipliedAlpha&&a.enable(9),m.shadowMapEnabled&&a.enable(10),m.doubleSided&&a.enable(11),m.flipSided&&a.enable(12),m.useDepthPacking&&a.enable(13),m.dithering&&a.enable(14),m.transmission&&a.enable(15),m.sheen&&a.enable(16),m.opaque&&a.enable(17),m.pointsUvs&&a.enable(18),m.decodeVideoTexture&&a.enable(19),m.decodeVideoTextureEmissive&&a.enable(20),m.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let m=g[_.type],y;if(m){let R=wn[m];y=gu.clone(R.uniforms)}else y=_.uniforms;return y}function I(_,m){let y;for(let R=0,P=h.length;R<P;R++){let F=h[R];if(F.cacheKey===m){y=F,++y.usedTimes;break}}return y===void 0&&(y=new Tm(i,m,_,r),h.push(y)),y}function b(_){if(--_.usedTimes===0){let m=h.indexOf(_);h[m]=h[h.length-1],h.pop(),_.destroy()}}function T(_){c.remove(_)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:E}}function Cm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,v,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=x),t++,p}function a(u,f,d,g,v,x){let p=o(u,f,d,g,v,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,v,x){let p=o(u,f,d,g,v,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Rm),n.length>1&&n.sort(f||uh),s.length>1&&s.sort(f||uh)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Im(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new fh,i.set(n,[o])):s>=r.length?(o=new fh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Xt};break;case"SpotLight":e={position:new z,direction:new z,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function Lm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Dm=0;function Um(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nm(i){let t=new Pm,e=Lm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new ue,o=new ue;function a(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,v=0,x=0,p=0,S=0,w=0,M=0,I=0,b=0,T=0;l.sort(Um);for(let _=0,m=l.length;_<m;_++){let y=l[_],R=y.color,P=y.intensity,F=y.distance,k=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=R.r*P,u+=R.g*P,f+=R.b*P;else if(y.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(y.sh.coefficients[B],P);T++}else if(y.isDirectionalLight){let B=t.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let Q=y.shadow,D=e.get(y);D.shadowIntensity=Q.intensity,D.shadowBias=Q.bias,D.shadowNormalBias=Q.normalBias,D.shadowRadius=Q.radius,D.shadowMapSize=Q.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=y.shadow.matrix,S++}n.directional[d]=B,d++}else if(y.isSpotLight){let B=t.get(y);B.position.setFromMatrixPosition(y.matrixWorld),B.color.copy(R).multiplyScalar(P),B.distance=F,B.coneCos=Math.cos(y.angle),B.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),B.decay=y.decay,n.spot[v]=B;let Q=y.shadow;if(y.map&&(n.spotLightMap[I]=y.map,I++,Q.updateMatrices(y),y.castShadow&&b++),n.spotLightMatrix[v]=Q.matrix,y.castShadow){let D=e.get(y);D.shadowIntensity=Q.intensity,D.shadowBias=Q.bias,D.shadowNormalBias=Q.normalBias,D.shadowRadius=Q.radius,D.shadowMapSize=Q.mapSize,n.spotShadow[v]=D,n.spotShadowMap[v]=k,M++}v++}else if(y.isRectAreaLight){let B=t.get(y);B.color.copy(R).multiplyScalar(P),B.halfWidth.set(y.width*.5,0,0),B.halfHeight.set(0,y.height*.5,0),n.rectArea[x]=B,x++}else if(y.isPointLight){let B=t.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),B.distance=y.distance,B.decay=y.decay,y.castShadow){let Q=y.shadow,D=e.get(y);D.shadowIntensity=Q.intensity,D.shadowBias=Q.bias,D.shadowNormalBias=Q.normalBias,D.shadowRadius=Q.radius,D.shadowMapSize=Q.mapSize,D.shadowCameraNear=Q.camera.near,D.shadowCameraFar=Q.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=y.shadow.matrix,w++}n.point[g]=B,g++}else if(y.isHemisphereLight){let B=t.get(y);B.skyColor.copy(y.color).multiplyScalar(P),B.groundColor.copy(y.groundColor).multiplyScalar(P),n.hemi[p]=B,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==x||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==w||E.numSpotShadows!==M||E.numSpotMaps!==I||E.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=x,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+I-b,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=x,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=w,E.numSpotShadows=M,E.numSpotMaps=I,E.numLightProbes=T,n.version=Dm++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,x=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let w=l[p];if(w.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(w.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),d++}else if(w.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(x),f++}else if(w.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(x),v++}}}return{setup:a,setupView:c,state:n}}function dh(i){let t=new Nm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Fm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dh(i),t.set(s,[a])):r>=o.length?(a=new dh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ic=class extends Ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sc=class extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bm=`uniform sampler2D shadow_pass;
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
}`;function zm(i,t,e){let n=new Ws,s=new st,r=new st,o=new Pe,a=new ic({depthPacking:H0}),c=new sc,l={},h=e.maxTextureSize,u={[oi]:tn,[tn]:oi,[ee]:ee},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Om,fragmentShader:Bm}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Z(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let p=this.type;this.render=function(b,T,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;let _=i.getRenderTarget(),m=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),R=i.state;R.setBlending(si),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=p!==Vn&&this.type===Vn,F=p===Vn&&this.type!==Vn;for(let k=0,B=b.length;k<B;k++){let Q=b[k],D=Q.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let W=D.getFrameExtents();if(s.multiply(W),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,D.mapSize.y=r.y)),D.map===null||P===!0||F===!0){let Y=this.type!==Vn?{minFilter:on,magFilter:on}:{};D.map!==null&&D.map.dispose(),D.map=new Xn(s.x,s.y,Y),D.map.texture.name=Q.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let q=D.getViewportCount();for(let Y=0;Y<q;Y++){let ht=D.getViewport(Y);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),R.viewport(o),D.updateMatrices(Q,Y),n=D.getFrustum(),M(T,E,D.camera,Q,this.type)}D.isPointLightShadow!==!0&&this.type===Vn&&S(D,E),D.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(_,m,y)};function S(b,T){let E=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,E,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,E,d,v,null)}function w(b,T,E,_){let m=null,y=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(y!==void 0)m=y;else if(m=E.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let R=m.uuid,P=T.uuid,F=l[R];F===void 0&&(F={},l[R]=F);let k=F[P];k===void 0&&(k=m.clone(),F[P]=k,T.addEventListener("dispose",I)),m=k}if(m.visible=T.visible,m.wireframe=T.wireframe,_===Vn?m.side=T.shadowSide!==null?T.shadowSide:T.side:m.side=T.shadowSide!==null?T.shadowSide:u[T.side],m.alphaMap=T.alphaMap,m.alphaTest=T.alphaTest,m.map=T.map,m.clipShadows=T.clipShadows,m.clippingPlanes=T.clippingPlanes,m.clipIntersection=T.clipIntersection,m.displacementMap=T.displacementMap,m.displacementScale=T.displacementScale,m.displacementBias=T.displacementBias,m.wireframeLinewidth=T.wireframeLinewidth,m.linewidth=T.linewidth,E.isPointLight===!0&&m.isMeshDistanceMaterial===!0){let R=i.properties.get(m);R.light=E}return m}function M(b,T,E,_,m){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&m===Vn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let P=t.update(b),F=b.material;if(Array.isArray(F)){let k=P.groups;for(let B=0,Q=k.length;B<Q;B++){let D=k[B],W=F[D.materialIndex];if(W&&W.visible){let q=w(b,W,_,m);b.onBeforeShadow(i,b,T,E,P,q,D),i.renderBufferDirect(E,null,P,q,b,D),b.onAfterShadow(i,b,T,E,P,q,D)}}}else if(F.visible){let k=w(b,F,_,m);b.onBeforeShadow(i,b,T,E,P,k,null),i.renderBufferDirect(E,null,P,k,b,null),b.onAfterShadow(i,b,T,E,P,k,null)}}let R=b.children;for(let P=0,F=R.length;P<F;P++)M(R[P],T,E,_,m)}function I(b){b.target.removeEventListener("dispose",I);for(let E in l){let _=l[E],m=b.target.uuid;m in _&&(_[m].dispose(),delete _[m])}}}var km={[la]:ha,[ua]:pa,[fa]:ma,[os]:da,[ha]:la,[pa]:ua,[ma]:fa,[da]:os};function Vm(i,t){function e(){let V=!1,St=new Pe,tt=null,ot=new Pe(0,0,0,0);return{setMask:function(Ct){tt!==Ct&&!V&&(i.colorMask(Ct,Ct,Ct,Ct),tt=Ct)},setLocked:function(Ct){V=Ct},setClear:function(Ct,Et,Qt,Ie,Xe){Xe===!0&&(Ct*=Ie,Et*=Ie,Qt*=Ie),St.set(Ct,Et,Qt,Ie),ot.equals(St)===!1&&(i.clearColor(Ct,Et,Qt,Ie),ot.copy(St))},reset:function(){V=!1,tt=null,ot.set(-1,0,0,0)}}}function n(){let V=!1,St=!1,tt=null,ot=null,Ct=null;return{setReversed:function(Et){if(St!==Et){let Qt=t.get("EXT_clip_control");St?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);let Ie=Ct;Ct=null,this.setClear(Ie)}St=Et},getReversed:function(){return St},setTest:function(Et){Et?rt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(Et){tt!==Et&&!V&&(i.depthMask(Et),tt=Et)},setFunc:function(Et){if(St&&(Et=km[Et]),ot!==Et){switch(Et){case la:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=Et}},setLocked:function(Et){V=Et},setClear:function(Et){Ct!==Et&&(St&&(Et=1-Et),i.clearDepth(Et),Ct=Et)},reset:function(){V=!1,tt=null,ot=null,Ct=null,St=!1}}}function s(){let V=!1,St=null,tt=null,ot=null,Ct=null,Et=null,Qt=null,Ie=null,Xe=null;return{setTest:function(pe){V||(pe?rt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(pe){St!==pe&&!V&&(i.stencilMask(pe),St=pe)},setFunc:function(pe,mn,Un){(tt!==pe||ot!==mn||Ct!==Un)&&(i.stencilFunc(pe,mn,Un),tt=pe,ot=mn,Ct=Un)},setOp:function(pe,mn,Un){(Et!==pe||Qt!==mn||Ie!==Un)&&(i.stencilOp(pe,mn,Un),Et=pe,Qt=mn,Ie=Un)},setLocked:function(pe){V=pe},setClear:function(pe){Xe!==pe&&(i.clearStencil(pe),Xe=pe)},reset:function(){V=!1,St=null,tt=null,ot=null,Ct=null,Et=null,Qt=null,Ie=null,Xe=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,x=null,p=null,S=null,w=null,M=null,I=null,b=null,T=new Xt(0,0,0),E=0,_=!1,m=null,y=null,R=null,P=null,F=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(D)[1]),B=Q>=1):D.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),B=Q>=2);let W=null,q={},Y=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),Rt=new Pe().fromArray(Y),H=new Pe().fromArray(ht);function et(V,St,tt,ot){let Ct=new Uint8Array(4),Et=i.createTexture();i.bindTexture(V,Et),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<tt;Qt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(St+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Et}let Mt={};Mt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(os),ft(!1),Nt(ml),rt(i.CULL_FACE),O(si);function rt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Ut(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function wt(V,St){return u[V]!==St?(i.bindFramebuffer(V,St),u[V]=St,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=St),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=St),!0):!1}function xt(V,St){let tt=d,ot=!1;if(V){tt=f.get(St),tt===void 0&&(tt=[],f.set(St,tt));let Ct=V.textures;if(tt.length!==Ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Qt=Ct.length;Et<Qt;Et++)tt[Et]=i.COLOR_ATTACHMENT0+Et;tt.length=Ct.length,ot=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(tt)}function Wt(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let at={[Mi]:i.FUNC_ADD,[m0]:i.FUNC_SUBTRACT,[g0]:i.FUNC_REVERSE_SUBTRACT};at[x0]=i.MIN,at[_0]=i.MAX;let pt={[y0]:i.ZERO,[v0]:i.ONE,[M0]:i.SRC_COLOR,[aa]:i.SRC_ALPHA,[A0]:i.SRC_ALPHA_SATURATE,[T0]:i.DST_COLOR,[S0]:i.DST_ALPHA,[b0]:i.ONE_MINUS_SRC_COLOR,[ca]:i.ONE_MINUS_SRC_ALPHA,[E0]:i.ONE_MINUS_DST_COLOR,[w0]:i.ONE_MINUS_DST_ALPHA,[C0]:i.CONSTANT_COLOR,[R0]:i.ONE_MINUS_CONSTANT_COLOR,[I0]:i.CONSTANT_ALPHA,[P0]:i.ONE_MINUS_CONSTANT_ALPHA};function O(V,St,tt,ot,Ct,Et,Qt,Ie,Xe,pe){if(V===si){v===!0&&(Ut(i.BLEND),v=!1);return}if(v===!1&&(rt(i.BLEND),v=!0),V!==p0){if(V!==x||pe!==_){if((p!==Mi||M!==Mi)&&(i.blendEquation(i.FUNC_ADD),p=Mi,M=Mi),pe)switch(V){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gl:i.blendFunc(i.ONE,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _l:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,w=null,I=null,b=null,T.set(0,0,0),E=0,x=V,_=pe}return}Ct=Ct||St,Et=Et||tt,Qt=Qt||ot,(St!==p||Ct!==M)&&(i.blendEquationSeparate(at[St],at[Ct]),p=St,M=Ct),(tt!==S||ot!==w||Et!==I||Qt!==b)&&(i.blendFuncSeparate(pt[tt],pt[ot],pt[Et],pt[Qt]),S=tt,w=ot,I=Et,b=Qt),(Ie.equals(T)===!1||Xe!==E)&&(i.blendColor(Ie.r,Ie.g,Ie.b,Xe),T.copy(Ie),E=Xe),x=V,_=!1}function Ht(V,St){V.side===ee?Ut(i.CULL_FACE):rt(i.CULL_FACE);let tt=V.side===tn;St&&(tt=!tt),ft(tt),V.blending===ns&&V.transparent===!1?O(si):O(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let ot=V.stencilWrite;a.setTest(ot),ot&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),qt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(V){m!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),m=V)}function Nt(V){V!==u0?(rt(i.CULL_FACE),V!==y&&(V===ml?i.cullFace(i.BACK):V===f0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),y=V}function _t(V){V!==R&&(B&&i.lineWidth(V),R=V)}function qt(V,St,tt){V?(rt(i.POLYGON_OFFSET_FILL),(P!==St||F!==tt)&&(i.polygonOffset(St,tt),P=St,F=tt)):Ut(i.POLYGON_OFFSET_FILL)}function Lt(V){V?rt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function U(V){V===void 0&&(V=i.TEXTURE0+k-1),W!==V&&(i.activeTexture(V),W=V)}function C(V,St,tt){tt===void 0&&(W===null?tt=i.TEXTURE0+k-1:tt=W);let ot=q[tt];ot===void 0&&(ot={type:void 0,texture:void 0},q[tt]=ot),(ot.type!==V||ot.texture!==St)&&(W!==tt&&(i.activeTexture(tt),W=tt),i.bindTexture(V,St||Mt[V]),ot.type=V,ot.texture=St)}function $(){let V=q[W];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ft(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Jt(V){Rt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Rt.copy(V))}function Ot(V){H.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),H.copy(V))}function ae(V,St){let tt=l.get(St);tt===void 0&&(tt=new WeakMap,l.set(St,tt));let ot=tt.get(V);ot===void 0&&(ot=i.getUniformBlockIndex(St,V.name),tt.set(V,ot))}function ne(V,St){let ot=l.get(St).get(V);c.get(St)!==ot&&(i.uniformBlockBinding(St,ot,V.__bindingPointIndex),c.set(St,ot))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,q={},u={},f=new WeakMap,d=[],g=null,v=!1,x=null,p=null,S=null,w=null,M=null,I=null,b=null,T=new Xt(0,0,0),E=0,_=!1,m=null,y=null,R=null,P=null,F=null,Rt.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Ut,bindFramebuffer:wt,drawBuffers:xt,useProgram:Wt,setBlending:O,setMaterial:Ht,setFlipSided:ft,setCullFace:Nt,setLineWidth:_t,setPolygonOffset:qt,setScissorTest:Lt,activeTexture:U,bindTexture:C,unbindTexture:$,compressedTexImage2D:nt,compressedTexImage3D:ct,texImage2D:Ft,texImage3D:Yt,updateUBOMapping:ae,uniformBlockBinding:ne,texStorage2D:oe,texStorage3D:dt,texSubImage2D:it,texSubImage3D:Bt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Dt,scissor:Jt,viewport:Ot,reset:ye}}function ph(i,t,e,n){let s=Hm(n);switch(e){case Ph:return i*t;case Dh:return i*t;case Uh:return i*t*2;case Fc:return i*t/s.components*s.byteLength;case Oc:return i*t/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case Bc:return i*t*2/s.components*s.byteLength;case Lh:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case zc:return i*t*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:case Ma:return Math.max(i,16)*Math.max(t,8)/4;case _a:case va:return Math.max(i,8)*Math.max(t,8)/2;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fr:case za:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fh:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hm(i){switch(i){case Wn:case Ch:return{byteLength:1,components:1};case Hs:case Rh:case $s:return{byteLength:2,components:1};case Uc:case Nc:return{byteLength:2,components:4};case Ei:case Dc:case En:return{byteLength:4,components:1};case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Gm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,C){return d?new OffscreenCanvas(U,C):zr("canvas")}function v(U,C,$){let nt=1,ct=Lt(U);if((ct.width>$||ct.height>$)&&(nt=$/Math.max(ct.width,ct.height)),nt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let it=Math.floor(nt*ct.width),Bt=Math.floor(nt*ct.height);u===void 0&&(u=g(it,Bt));let bt=C?g(it,Bt):u;return bt.width=it,bt.height=Bt,bt.getContext("2d").drawImage(U,0,0,it,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+it+"x"+Bt+")."),bt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),U;return U}function x(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(U,C,$,nt,ct=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let it=C;if(C===i.RED&&($===i.FLOAT&&(it=i.R32F),$===i.HALF_FLOAT&&(it=i.R16F),$===i.UNSIGNED_BYTE&&(it=i.R8)),C===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.R8UI),$===i.UNSIGNED_SHORT&&(it=i.R16UI),$===i.UNSIGNED_INT&&(it=i.R32UI),$===i.BYTE&&(it=i.R8I),$===i.SHORT&&(it=i.R16I),$===i.INT&&(it=i.R32I)),C===i.RG&&($===i.FLOAT&&(it=i.RG32F),$===i.HALF_FLOAT&&(it=i.RG16F),$===i.UNSIGNED_BYTE&&(it=i.RG8)),C===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RG8UI),$===i.UNSIGNED_SHORT&&(it=i.RG16UI),$===i.UNSIGNED_INT&&(it=i.RG32UI),$===i.BYTE&&(it=i.RG8I),$===i.SHORT&&(it=i.RG16I),$===i.INT&&(it=i.RG32I)),C===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGB8UI),$===i.UNSIGNED_SHORT&&(it=i.RGB16UI),$===i.UNSIGNED_INT&&(it=i.RGB32UI),$===i.BYTE&&(it=i.RGB8I),$===i.SHORT&&(it=i.RGB16I),$===i.INT&&(it=i.RGB32I)),C===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),$===i.UNSIGNED_INT&&(it=i.RGBA32UI),$===i.BYTE&&(it=i.RGBA8I),$===i.SHORT&&(it=i.RGBA16I),$===i.INT&&(it=i.RGBA32I)),C===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),C===i.RGBA){let Bt=ct?co:le.getTransfer(nt);$===i.FLOAT&&(it=i.RGBA32F),$===i.HALF_FLOAT&&(it=i.RGBA16F),$===i.UNSIGNED_BYTE&&(it=Bt===ge?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(U,C){let $;return U?C===null||C===Ei||C===hs?$=i.DEPTH24_STENCIL8:C===En?$=i.DEPTH32F_STENCIL8:C===Hs&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ei||C===hs?$=i.DEPTH_COMPONENT24:C===En?$=i.DEPTH_COMPONENT32F:C===Hs&&($=i.DEPTH_COMPONENT16),$}function I(U,C){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==on&&U.minFilter!==Tn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function b(U){let C=U.target;C.removeEventListener("dispose",b),E(C),C.isVideoTexture&&h.delete(C)}function T(U){let C=U.target;C.removeEventListener("dispose",T),m(C)}function E(U){let C=n.get(U);if(C.__webglInit===void 0)return;let $=U.source,nt=f.get($);if(nt){let ct=nt[C.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&_(U),Object.keys(nt).length===0&&f.delete($)}n.remove(U)}function _(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let $=U.source,nt=f.get($);delete nt[C.__cacheKey],o.memory.textures--}function m(U){let C=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(C.__webglFramebuffer[nt]))for(let ct=0;ct<C.__webglFramebuffer[nt].length;ct++)i.deleteFramebuffer(C.__webglFramebuffer[nt][ct]);else i.deleteFramebuffer(C.__webglFramebuffer[nt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[nt])}else{if(Array.isArray(C.__webglFramebuffer))for(let nt=0;nt<C.__webglFramebuffer.length;nt++)i.deleteFramebuffer(C.__webglFramebuffer[nt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let nt=0;nt<C.__webglColorRenderbuffer.length;nt++)C.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[nt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let $=U.textures;for(let nt=0,ct=$.length;nt<ct;nt++){let it=n.get($[nt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove($[nt])}n.remove(U)}let y=0;function R(){y=0}function P(){let U=y;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),y+=1,U}function F(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function k(U,C){let $=n.get(U);if(U.isVideoTexture&&_t(U),U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){let nt=U.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H($,U,C);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+C)}function B(U,C){let $=n.get(U);if(U.version>0&&$.__version!==U.version){H($,U,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+C)}function Q(U,C){let $=n.get(U);if(U.version>0&&$.__version!==U.version){H($,U,C);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+C)}function D(U,C){let $=n.get(U);if(U.version>0&&$.__version!==U.version){et($,U,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+C)}let W={[ls]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},q={[on]:i.NEAREST,[k0]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Y={[X0]:i.NEVER,[K0]:i.ALWAYS,[q0]:i.LESS,[Bh]:i.LEQUAL,[Y0]:i.EQUAL,[$0]:i.GEQUAL,[Z0]:i.GREATER,[J0]:i.NOTEQUAL};function ht(U,C){if(C.type===En&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Tn||C.magFilter===Ao||C.magFilter===or||C.magFilter===Ti||C.minFilter===Tn||C.minFilter===Ao||C.minFilter===or||C.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,W[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,W[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,W[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,q[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,q[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Y[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===on||C.minFilter!==or&&C.minFilter!==Ti||C.type===En&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Rt(U,C){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",b));let nt=C.source,ct=f.get(nt);ct===void 0&&(ct={},f.set(nt,ct));let it=F(C);if(it!==U.__cacheKey){ct[it]===void 0&&(ct[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ct[it].usedTimes++;let Bt=ct[U.__cacheKey];Bt!==void 0&&(ct[U.__cacheKey].usedTimes--,Bt.usedTimes===0&&_(C)),U.__cacheKey=it,U.__webglTexture=ct[it].texture}return $}function H(U,C,$){let nt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(nt=i.TEXTURE_3D);let ct=Rt(U,C),it=C.source;e.bindTexture(nt,U.__webglTexture,i.TEXTURE0+$);let Bt=n.get(it);if(it.version!==Bt.__version||ct===!0){e.activeTexture(i.TEXTURE0+$);let bt=le.getPrimaries(le.workingColorSpace),Dt=C.colorSpace===ii?null:le.getPrimaries(C.colorSpace),oe=C.colorSpace===ii||bt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let dt=v(C.image,!1,s.maxTextureSize);dt=qt(C,dt);let Ft=r.convert(C.format,C.colorSpace),Yt=r.convert(C.type),Jt=w(C.internalFormat,Ft,Yt,C.colorSpace,C.isVideoTexture);ht(nt,C);let Ot,ae=C.mipmaps,ne=C.isVideoTexture!==!0,ye=Bt.__version===void 0||ct===!0,V=it.dataReady,St=I(C,dt);if(C.isDepthTexture)Jt=M(C.format===us,C.type),ye&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Jt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Jt,dt.width,dt.height,0,Ft,Yt,null));else if(C.isDataTexture)if(ae.length>0){ne&&ye&&e.texStorage2D(i.TEXTURE_2D,St,Jt,ae[0].width,ae[0].height);for(let tt=0,ot=ae.length;tt<ot;tt++)Ot=ae[tt],ne?V&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Ot.width,Ot.height,Ft,Yt,Ot.data):e.texImage2D(i.TEXTURE_2D,tt,Jt,Ot.width,Ot.height,0,Ft,Yt,Ot.data);C.generateMipmaps=!1}else ne?(ye&&e.texStorage2D(i.TEXTURE_2D,St,Jt,dt.width,dt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Ft,Yt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Jt,dt.width,dt.height,0,Ft,Yt,dt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ne&&ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Jt,ae[0].width,ae[0].height,dt.depth);for(let tt=0,ot=ae.length;tt<ot;tt++)if(Ot=ae[tt],C.format!==vn)if(Ft!==null)if(ne){if(V)if(C.layerUpdates.size>0){let Ct=ph(Ot.width,Ot.height,C.format,C.type);for(let Et of C.layerUpdates){let Qt=Ot.data.subarray(Et*Ct/Ot.data.BYTES_PER_ELEMENT,(Et+1)*Ct/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Et,Ot.width,Ot.height,1,Ft,Qt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Ot.width,Ot.height,dt.depth,Ft,Ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Jt,Ot.width,Ot.height,dt.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Ot.width,Ot.height,dt.depth,Ft,Yt,Ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Jt,Ot.width,Ot.height,dt.depth,0,Ft,Yt,Ot.data)}else{ne&&ye&&e.texStorage2D(i.TEXTURE_2D,St,Jt,ae[0].width,ae[0].height);for(let tt=0,ot=ae.length;tt<ot;tt++)Ot=ae[tt],C.format!==vn?Ft!==null?ne?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,Ot.width,Ot.height,Ft,Ot.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Jt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?V&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Ot.width,Ot.height,Ft,Yt,Ot.data):e.texImage2D(i.TEXTURE_2D,tt,Jt,Ot.width,Ot.height,0,Ft,Yt,Ot.data)}else if(C.isDataArrayTexture)if(ne){if(ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Jt,dt.width,dt.height,dt.depth),V)if(C.layerUpdates.size>0){let tt=ph(dt.width,dt.height,C.format,C.type);for(let ot of C.layerUpdates){let Ct=dt.data.subarray(ot*tt/dt.data.BYTES_PER_ELEMENT,(ot+1)*tt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,dt.width,dt.height,1,Ft,Yt,Ct)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ft,Yt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,dt.width,dt.height,dt.depth,0,Ft,Yt,dt.data);else if(C.isData3DTexture)ne?(ye&&e.texStorage3D(i.TEXTURE_3D,St,Jt,dt.width,dt.height,dt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ft,Yt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,dt.width,dt.height,dt.depth,0,Ft,Yt,dt.data);else if(C.isFramebufferTexture){if(ye)if(ne)e.texStorage2D(i.TEXTURE_2D,St,Jt,dt.width,dt.height);else{let tt=dt.width,ot=dt.height;for(let Ct=0;Ct<St;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Jt,tt,ot,0,Ft,Yt,null),tt>>=1,ot>>=1}}else if(ae.length>0){if(ne&&ye){let tt=Lt(ae[0]);e.texStorage2D(i.TEXTURE_2D,St,Jt,tt.width,tt.height)}for(let tt=0,ot=ae.length;tt<ot;tt++)Ot=ae[tt],ne?V&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Ft,Yt,Ot):e.texImage2D(i.TEXTURE_2D,tt,Jt,Ft,Yt,Ot);C.generateMipmaps=!1}else if(ne){if(ye){let tt=Lt(dt);e.texStorage2D(i.TEXTURE_2D,St,Jt,tt.width,tt.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,Yt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Jt,Ft,Yt,dt);x(C)&&p(nt),Bt.__version=it.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function et(U,C,$){if(C.image.length!==6)return;let nt=Rt(U,C),ct=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+$);let it=n.get(ct);if(ct.version!==it.__version||nt===!0){e.activeTexture(i.TEXTURE0+$);let Bt=le.getPrimaries(le.workingColorSpace),bt=C.colorSpace===ii?null:le.getPrimaries(C.colorSpace),Dt=C.colorSpace===ii||Bt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let oe=C.isCompressedTexture||C.image[0].isCompressedTexture,dt=C.image[0]&&C.image[0].isDataTexture,Ft=[];for(let ot=0;ot<6;ot++)!oe&&!dt?Ft[ot]=v(C.image[ot],!0,s.maxCubemapSize):Ft[ot]=dt?C.image[ot].image:C.image[ot],Ft[ot]=qt(C,Ft[ot]);let Yt=Ft[0],Jt=r.convert(C.format,C.colorSpace),Ot=r.convert(C.type),ae=w(C.internalFormat,Jt,Ot,C.colorSpace),ne=C.isVideoTexture!==!0,ye=it.__version===void 0||nt===!0,V=ct.dataReady,St=I(C,Yt);ht(i.TEXTURE_CUBE_MAP,C);let tt;if(oe){ne&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,ae,Yt.width,Yt.height);for(let ot=0;ot<6;ot++){tt=Ft[ot].mipmaps;for(let Ct=0;Ct<tt.length;Ct++){let Et=tt[Ct];C.format!==vn?Jt!==null?ne?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,0,0,Et.width,Et.height,Jt,Et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,ae,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,0,0,Et.width,Et.height,Jt,Ot,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,ae,Et.width,Et.height,0,Jt,Ot,Et.data)}}}else{if(tt=C.mipmaps,ne&&ye){tt.length>0&&St++;let ot=Lt(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,ae,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(dt){ne?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ft[ot].width,Ft[ot].height,Jt,Ot,Ft[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ae,Ft[ot].width,Ft[ot].height,0,Jt,Ot,Ft[ot].data);for(let Ct=0;Ct<tt.length;Ct++){let Qt=tt[Ct].image[ot].image;ne?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,0,0,Qt.width,Qt.height,Jt,Ot,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,ae,Qt.width,Qt.height,0,Jt,Ot,Qt.data)}}else{ne?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Jt,Ot,Ft[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ae,Jt,Ot,Ft[ot]);for(let Ct=0;Ct<tt.length;Ct++){let Et=tt[Ct];ne?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,0,0,Jt,Ot,Et.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,ae,Jt,Ot,Et.image[ot])}}}x(C)&&p(i.TEXTURE_CUBE_MAP),it.__version=ct.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Mt(U,C,$,nt,ct,it){let Bt=r.convert($.format,$.colorSpace),bt=r.convert($.type),Dt=w($.internalFormat,Bt,bt,$.colorSpace),oe=n.get(C),dt=n.get($);if(dt.__renderTarget=C,!oe.__hasExternalTextures){let Ft=Math.max(1,C.width>>it),Yt=Math.max(1,C.height>>it);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,it,Dt,Ft,Yt,C.depth,0,Bt,bt,null):e.texImage2D(ct,it,Dt,Ft,Yt,0,Bt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Nt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ct,dt.__webglTexture,0,ft(C)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ct,dt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(U,C,$){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let nt=C.depthTexture,ct=nt&&nt.isDepthTexture?nt.type:null,it=M(C.stencilBuffer,ct),Bt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=ft(C);Nt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,it,C.width,C.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,it,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,it,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,U)}else{let nt=C.textures;for(let ct=0;ct<nt.length;ct++){let it=nt[ct],Bt=r.convert(it.format,it.colorSpace),bt=r.convert(it.type),Dt=w(it.internalFormat,Bt,bt,it.colorSpace),oe=ft(C);$&&Nt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Dt,C.width,C.height):Nt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Dt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(C.depthTexture);nt.__renderTarget=C,(!nt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),k(C.depthTexture,0);let ct=nt.__webglTexture,it=ft(C);if(C.depthTexture.format===is)Nt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(C.depthTexture.format===us)Nt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function wt(U){let C=n.get(U),$=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let nt=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),nt){let ct=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,nt.removeEventListener("dispose",ct)};nt.addEventListener("dispose",ct),C.__depthDisposeCallback=ct}C.__boundDepthTexture=nt}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Ut(C.__webglFramebuffer,U)}else if($){C.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[nt]),C.__webglDepthbuffer[nt]===void 0)C.__webglDepthbuffer[nt]=i.createRenderbuffer(),rt(C.__webglDepthbuffer[nt],U,!1);else{let ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=C.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),rt(C.__webglDepthbuffer,U,!1);else{let nt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(U,C,$){let nt=n.get(U);C!==void 0&&Mt(nt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&wt(U)}function Wt(U){let C=U.texture,$=n.get(U),nt=n.get(C);U.addEventListener("dispose",T);let ct=U.textures,it=U.isWebGLCubeRenderTarget===!0,Bt=ct.length>1;if(Bt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=C.version,o.memory.textures++),it){$.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer[bt]=[];for(let Dt=0;Dt<C.mipmaps.length;Dt++)$.__webglFramebuffer[bt][Dt]=i.createFramebuffer()}else $.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer=[];for(let bt=0;bt<C.mipmaps.length;bt++)$.__webglFramebuffer[bt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let bt=0,Dt=ct.length;bt<Dt;bt++){let oe=n.get(ct[bt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Nt(U)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let bt=0;bt<ct.length;bt++){let Dt=ct[bt];$.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[bt]);let oe=r.convert(Dt.format,Dt.colorSpace),dt=r.convert(Dt.type),Ft=w(Dt.internalFormat,oe,dt,Dt.colorSpace,U.isXRRenderTarget===!0),Yt=ft(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Ft,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,$.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),rt($.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),ht(i.TEXTURE_CUBE_MAP,C);for(let bt=0;bt<6;bt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Dt=0;Dt<C.mipmaps.length;Dt++)Mt($.__webglFramebuffer[bt][Dt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Dt);else Mt($.__webglFramebuffer[bt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);x(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let bt=0,Dt=ct.length;bt<Dt;bt++){let oe=ct[bt],dt=n.get(oe);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),ht(i.TEXTURE_2D,oe),Mt($.__webglFramebuffer,U,oe,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),x(oe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(bt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,nt.__webglTexture),ht(bt,C),C.mipmaps&&C.mipmaps.length>0)for(let Dt=0;Dt<C.mipmaps.length;Dt++)Mt($.__webglFramebuffer[Dt],U,C,i.COLOR_ATTACHMENT0,bt,Dt);else Mt($.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,bt,0);x(C)&&p(bt),e.unbindTexture()}U.depthBuffer&&wt(U)}function at(U){let C=U.textures;for(let $=0,nt=C.length;$<nt;$++){let ct=C[$];if(x(ct)){let it=S(U),Bt=n.get(ct).__webglTexture;e.bindTexture(it,Bt),p(it),e.unbindTexture()}}}let pt=[],O=[];function Ht(U){if(U.samples>0){if(Nt(U)===!1){let C=U.textures,$=U.width,nt=U.height,ct=i.COLOR_BUFFER_BIT,it=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(U),bt=C.length>1;if(bt)for(let Dt=0;Dt<C.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Dt=0;Dt<C.length;Dt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Dt]);let oe=n.get(C[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,$,nt,0,0,$,nt,ct,i.NEAREST),c===!0&&(pt.length=0,O.length=0,pt.push(i.COLOR_ATTACHMENT0+Dt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(pt.push(it),O.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Dt=0;Dt<C.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Dt]);let oe=n.get(C[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ft(U){return Math.min(s.maxSamples,U.samples)}function Nt(U){let C=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function _t(U){let C=o.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function qt(U,C){let $=U.colorSpace,nt=U.format,ct=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==gs&&$!==ii&&(le.getTransfer($)===ge?(nt!==vn||ct!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),C}function Lt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=k,this.setTexture2DArray=B,this.setTexture3D=Q,this.setTextureCube=D,this.rebindTextures=xt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Nt}function Wm(i,t){function e(n,s=ii){let r,o=le.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.BYTE;if(n===Rh)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===$s)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Lh)return i.RGB;if(n===vn)return i.RGBA;if(n===Dh)return i.LUMINANCE;if(n===Uh)return i.LUMINANCE_ALPHA;if(n===is)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===Lr||n===Dr||n===Ur||n===Nr)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===ya||n===va||n===Ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Sa||n===wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===Sa)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ta)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Aa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ca)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Da)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ua)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ba)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fr||n===za||n===ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fr)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Va||n===Ha||n===Ga)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var rc=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Pt=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,n),p=this._getHandJoint(l,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ym=`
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

}`,oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Rn({vertexShader:qm,fragmentShader:Ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ac=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=new oc,x=e.getContextAttributes(),p=null,S=null,w=[],M=[],I=new st,b=null,T=new Be;T.viewport=new Pe;let E=new Be;E.viewport=new Pe;let _=[T,E],m=new rc,y=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let et=w[H];return et===void 0&&(et=new Os,w[H]=et),et.getTargetRaySpace()},this.getControllerGrip=function(H){let et=w[H];return et===void 0&&(et=new Os,w[H]=et),et.getGripSpace()},this.getHand=function(H){let et=w[H];return et===void 0&&(et=new Os,w[H]=et),et.getHandSpace()};function P(H){let et=M.indexOf(H.inputSource);if(et===-1)return;let Mt=w[et];Mt!==void 0&&(Mt.update(H.inputSource,H.frame,l||o),Mt.dispatchEvent({type:H.type,data:H.inputSource}))}function F(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",k);for(let H=0;H<w.length;H++){let et=M[H];et!==null&&(M[H]=null,w[H].disconnect(et))}y=null,R=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,S=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",F),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let et={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Xn(d.framebufferWidth,d.framebufferHeight,{format:vn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let et=null,Mt=null,rt=null;x.depth&&(rt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=x.stencil?us:is,Mt=x.stencil?hs:Ei);let Ut={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Xn(f.textureWidth,f.textureHeight,{format:vn,type:Wn,depthTexture:new Jr(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(H){for(let et=0;et<H.removed.length;et++){let Mt=H.removed[et],rt=M.indexOf(Mt);rt>=0&&(M[rt]=null,w[rt].disconnect(Mt))}for(let et=0;et<H.added.length;et++){let Mt=H.added[et],rt=M.indexOf(Mt);if(rt===-1){for(let wt=0;wt<w.length;wt++)if(wt>=M.length){M.push(Mt),rt=wt;break}else if(M[wt]===null){M[wt]=Mt,rt=wt;break}if(rt===-1)break}let Ut=w[rt];Ut&&Ut.connect(Mt)}}let B=new z,Q=new z;function D(H,et,Mt){B.setFromMatrixPosition(et.matrixWorld),Q.setFromMatrixPosition(Mt.matrixWorld);let rt=B.distanceTo(Q),Ut=et.projectionMatrix.elements,wt=Mt.projectionMatrix.elements,xt=Ut[14]/(Ut[10]-1),Wt=Ut[14]/(Ut[10]+1),at=(Ut[9]+1)/Ut[5],pt=(Ut[9]-1)/Ut[5],O=(Ut[8]-1)/Ut[0],Ht=(wt[8]+1)/wt[0],ft=xt*O,Nt=xt*Ht,_t=rt/(-O+Ht),qt=_t*-O;if(et.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(qt),H.translateZ(_t),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Ut[10]===-1)H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Lt=xt+_t,U=Wt+_t,C=ft-qt,$=Nt+(rt-qt),nt=at*Wt/U*Lt,ct=pt*Wt/U*Lt;H.projectionMatrix.makePerspective(C,$,nt,ct,Lt,U),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function W(H,et){et===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(et.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let et=H.near,Mt=H.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(Mt=v.depthFar)),m.near=E.near=T.near=et,m.far=E.far=T.far=Mt,(y!==m.near||R!==m.far)&&(s.updateRenderState({depthNear:m.near,depthFar:m.far}),y=m.near,R=m.far),T.layers.mask=H.layers.mask|2,E.layers.mask=H.layers.mask|4,m.layers.mask=T.layers.mask|E.layers.mask;let rt=H.parent,Ut=m.cameras;W(m,rt);for(let wt=0;wt<Ut.length;wt++)W(Ut[wt],rt);Ut.length===2?D(m,T,E):m.projectionMatrix.copy(T.projectionMatrix),q(H,m,rt)};function q(H,et,Mt){Mt===null?H.matrix.copy(et.matrixWorld):(H.matrix.copy(Mt.matrixWorld),H.matrix.invert(),H.matrix.multiply(et.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Xa*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(m)};let Y=null;function ht(H,et){if(h=et.getViewerPose(l||o),g=et,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let rt=!1;Mt.length!==m.cameras.length&&(m.cameras.length=0,rt=!0);for(let wt=0;wt<Mt.length;wt++){let xt=Mt[wt],Wt=null;if(d!==null)Wt=d.getViewport(xt);else{let pt=u.getViewSubImage(f,xt);Wt=pt.viewport,wt===0&&(t.setRenderTargetTextures(S,pt.colorTexture,f.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(S))}let at=_[wt];at===void 0&&(at=new Be,at.layers.enable(wt),at.viewport=new Pe,_[wt]=at),at.matrix.fromArray(xt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(xt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),wt===0&&(m.matrix.copy(at.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),rt===!0&&m.cameras.push(at)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let wt=u.getDepthInformation(Mt[0]);wt&&wt.isValid&&wt.texture&&v.init(t,wt,s.renderState)}}for(let Mt=0;Mt<w.length;Mt++){let rt=M[Mt],Ut=w[Mt];rt!==null&&Ut!==void 0&&Ut.update(rt,et,l||o)}Y&&Y(H,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let Rt=new Hh;Rt.setAnimationLoop(ht),this.setAnimationLoop=function(H){Y=H},this.dispose=function(){}}},yi=new Cn,Zm=new ue;function Jm(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Vh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),v(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,S,w):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===tn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===tn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let S=t.get(p),w=S.envMap,M=S.envMapRotation;w&&(x.envMap.value=w,yi.copy(M),yi.x*=-1,yi.y*=-1,yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),x.envMapRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(yi)),x.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,S,w){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=w*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){let S=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $m(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,w){let M=w.program;n.uniformBlockBinding(S,M)}function l(S,w){let M=s[S.id];M===void 0&&(g(S),M=h(S),s[S.id]=M,S.addEventListener("dispose",x));let I=w.program;n.updateUBOMapping(S,I);let b=t.render.frame;r[S.id]!==b&&(f(S),r[S.id]=b)}function h(S){let w=u();S.__bindingPointIndex=w;let M=i.createBuffer(),I=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let w=s[S.id],M=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,T=M.length;b<T;b++){let E=Array.isArray(M[b])?M[b]:[M[b]];for(let _=0,m=E.length;_<m;_++){let y=E[_];if(d(y,b,_,I)===!0){let R=y.__offset,P=Array.isArray(y.value)?y.value:[y.value],F=0;for(let k=0;k<P.length;k++){let B=P[k],Q=v(B);typeof B=="number"||typeof B=="boolean"?(y.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,R+F,y.__data)):B.isMatrix3?(y.__data[0]=B.elements[0],y.__data[1]=B.elements[1],y.__data[2]=B.elements[2],y.__data[3]=0,y.__data[4]=B.elements[3],y.__data[5]=B.elements[4],y.__data[6]=B.elements[5],y.__data[7]=0,y.__data[8]=B.elements[6],y.__data[9]=B.elements[7],y.__data[10]=B.elements[8],y.__data[11]=0):(B.toArray(y.__data,F),F+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,w,M,I){let b=S.value,T=w+"_"+M;if(I[T]===void 0)return typeof b=="number"||typeof b=="boolean"?I[T]=b:I[T]=b.clone(),!0;{let E=I[T];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return I[T]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(S){let w=S.uniforms,M=0,I=16;for(let T=0,E=w.length;T<E;T++){let _=Array.isArray(w[T])?w[T]:[w[T]];for(let m=0,y=_.length;m<y;m++){let R=_[m],P=Array.isArray(R.value)?R.value:[R.value];for(let F=0,k=P.length;F<k;F++){let B=P[F],Q=v(B),D=M%I,W=D%Q.boundary,q=D+W;M+=W,q!==0&&I-q<Q.storage&&(M+=I-q),R.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=M,M+=Q.storage}}}let b=M%I;return b>0&&(M+=I-b),S.__size=M,S.__cache={},this}function v(S){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function x(S){let w=S.target;w.removeEventListener("dispose",x);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var $r=class{constructor(t={}){let{canvas:e=j0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),x=null,p=null,S=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=se,this.toneMapping=ri,this.toneMappingExposure=1;let M=this,I=!1,b=0,T=0,E=null,_=-1,m=null,y=new Pe,R=new Pe,P=null,F=new Xt(0),k=0,B=e.width,Q=e.height,D=1,W=null,q=null,Y=new Pe(0,0,B,Q),ht=new Pe(0,0,B,Q),Rt=!1,H=new Ws,et=!1,Mt=!1,rt=new ue,Ut=new ue,wt=new z,xt=new Pe,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function pt(){return E===null?D:1}let O=n;function Ht(L,G){return e.getContext(L,G)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Et,!1),O===null){let G="webgl2";if(O=Ht(G,L),O===null)throw Ht(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ft,Nt,_t,qt,Lt,U,C,$,nt,ct,it,Bt,bt,Dt,oe,dt,Ft,Yt,Jt,Ot,ae,ne,ye,V;function St(){ft=new fp(O),ft.init(),ne=new Wm(O,ft),Nt=new op(O,ft,t,ne),_t=new Vm(O,ft),Nt.reverseDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),qt=new mp(O),Lt=new Cm,U=new Gm(O,ft,_t,Lt,Nt,ne,qt),C=new cp(M),$=new up(M),nt=new Mu(O),ye=new sp(O,nt),ct=new dp(O,nt,qt,ye),it=new xp(O,ct,nt,qt),Jt=new gp(O,Nt,U),dt=new ap(Lt),Bt=new Am(M,C,$,ft,Nt,ye,dt),bt=new Jm(M,Lt),Dt=new Im,oe=new Fm(ft),Yt=new ip(M,C,$,_t,it,d,c),Ft=new zm(M,it,Nt),V=new $m(O,qt,Nt,_t),Ot=new rp(O,ft,qt),ae=new pp(O,ft,qt),qt.programs=Bt.programs,M.capabilities=Nt,M.extensions=ft,M.properties=Lt,M.renderLists=Dt,M.shadowMap=Ft,M.state=_t,M.info=qt}St();let tt=new ac(M,O);this.xr=tt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let L=ft.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ft.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(L){L!==void 0&&(D=L,this.setSize(B,Q,!1))},this.getSize=function(L){return L.set(B,Q)},this.setSize=function(L,G,K=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,Q=G,e.width=Math.floor(L*D),e.height=Math.floor(G*D),K===!0&&(e.style.width=L+"px",e.style.height=G+"px"),this.setViewport(0,0,L,G)},this.getDrawingBufferSize=function(L){return L.set(B*D,Q*D).floor()},this.setDrawingBufferSize=function(L,G,K){B=L,Q=G,D=K,e.width=Math.floor(L*K),e.height=Math.floor(G*K),this.setViewport(0,0,L,G)},this.getCurrentViewport=function(L){return L.copy(y)},this.getViewport=function(L){return L.copy(Y)},this.setViewport=function(L,G,K,j){L.isVector4?Y.set(L.x,L.y,L.z,L.w):Y.set(L,G,K,j),_t.viewport(y.copy(Y).multiplyScalar(D).round())},this.getScissor=function(L){return L.copy(ht)},this.setScissor=function(L,G,K,j){L.isVector4?ht.set(L.x,L.y,L.z,L.w):ht.set(L,G,K,j),_t.scissor(R.copy(ht).multiplyScalar(D).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(L){_t.setScissorTest(Rt=L)},this.setOpaqueSort=function(L){W=L},this.setTransparentSort=function(L){q=L},this.getClearColor=function(L){return L.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(L=!0,G=!0,K=!0){let j=0;if(L){let X=!1;if(E!==null){let mt=E.texture.format;X=mt===zc||mt===Bc||mt===Oc}if(X){let mt=E.texture.type,At=mt===Wn||mt===Ei||mt===Hs||mt===hs||mt===Uc||mt===Nc,zt=Yt.getClearColor(),kt=Yt.getClearAlpha(),$t=zt.r,jt=zt.g,Vt=zt.b;At?(g[0]=$t,g[1]=jt,g[2]=Vt,g[3]=kt,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=$t,v[1]=jt,v[2]=Vt,v[3]=kt,O.clearBufferiv(O.COLOR,0,v))}else j|=O.COLOR_BUFFER_BIT}G&&(j|=O.DEPTH_BUFFER_BIT),K&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Dt.dispose(),oe.dispose(),Lt.dispose(),C.dispose(),$.dispose(),it.dispose(),ye.dispose(),V.dispose(),Bt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",al),tt.removeEventListener("sessionend",cl),di.stop()};function ot(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let L=qt.autoReset,G=Ft.enabled,K=Ft.autoUpdate,j=Ft.needsUpdate,X=Ft.type;St(),qt.autoReset=L,Ft.enabled=G,Ft.autoUpdate=K,Ft.needsUpdate=j,Ft.type=X}function Et(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Qt(L){let G=L.target;G.removeEventListener("dispose",Qt),Ie(G)}function Ie(L){Xe(L),Lt.remove(L)}function Xe(L){let G=Lt.get(L).programs;G!==void 0&&(G.forEach(function(K){Bt.releaseProgram(K)}),L.isShaderMaterial&&Bt.releaseShaderCache(L))}this.renderBufferDirect=function(L,G,K,j,X,mt){G===null&&(G=Wt);let At=X.isMesh&&X.matrixWorld.determinant()<0,zt=c0(L,G,K,j,X);_t.setMaterial(j,At);let kt=K.index,$t=1;if(j.wireframe===!0){if(kt=ct.getWireframeAttribute(K),kt===void 0)return;$t=2}let jt=K.drawRange,Vt=K.attributes.position,he=jt.start*$t,ve=(jt.start+jt.count)*$t;mt!==null&&(he=Math.max(he,mt.start*$t),ve=Math.min(ve,(mt.start+mt.count)*$t)),kt!==null?(he=Math.max(he,0),ve=Math.min(ve,kt.count)):Vt!=null&&(he=Math.max(he,0),ve=Math.min(ve,Vt.count));let Te=ve-he;if(Te<0||Te===1/0)return;ye.setup(X,j,zt,K,kt);let Qe,fe=Ot;if(kt!==null&&(Qe=nt.get(kt),fe=ae,fe.setIndex(Qe)),X.isMesh)j.wireframe===!0?(_t.setLineWidth(j.wireframeLinewidth*pt()),fe.setMode(O.LINES)):fe.setMode(O.TRIANGLES);else if(X.isLine){let Gt=j.linewidth;Gt===void 0&&(Gt=1),_t.setLineWidth(Gt*pt()),X.isLineSegments?fe.setMode(O.LINES):X.isLineLoop?fe.setMode(O.LINE_LOOP):fe.setMode(O.LINE_STRIP)}else X.isPoints?fe.setMode(O.POINTS):X.isSprite&&fe.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)fe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))fe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Gt=X._multiDrawStarts,Nn=X._multiDrawCounts,de=X._multiDrawCount,gn=kt?nt.get(kt).bytesPerElement:1,Bi=Lt.get(j).currentProgram.getUniforms();for(let nn=0;nn<de;nn++)Bi.setValue(O,"_gl_DrawID",nn),fe.render(Gt[nn]/gn,Nn[nn])}else if(X.isInstancedMesh)fe.renderInstances(he,Te,X.count);else if(K.isInstancedBufferGeometry){let Gt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Nn=Math.min(K.instanceCount,Gt);fe.renderInstances(he,Te,Nn)}else fe.render(he,Te)};function pe(L,G,K){L.transparent===!0&&L.side===ee&&L.forceSinglePass===!1?(L.side=tn,L.needsUpdate=!0,rr(L,G,K),L.side=oi,L.needsUpdate=!0,rr(L,G,K),L.side=ee):rr(L,G,K)}this.compile=function(L,G,K=null){K===null&&(K=L),p=oe.get(K),p.init(G),w.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),L!==K&&L.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let zt=mt[At];pe(zt,K,X),j.add(zt)}else pe(mt,K,X),j.add(mt)}),w.pop(),p=null,j},this.compileAsync=function(L,G,K=null){let j=this.compile(L,G,K);return new Promise(X=>{function mt(){if(j.forEach(function(At){Lt.get(At).currentProgram.isReady()&&j.delete(At)}),j.size===0){X(L);return}setTimeout(mt,10)}ft.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let mn=null;function Un(L){mn&&mn(L)}function al(){di.stop()}function cl(){di.start()}let di=new Hh;di.setAnimationLoop(Un),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(L){mn=L,tt.setAnimationLoop(L),L===null?di.stop():di.start()},tt.addEventListener("sessionstart",al),tt.addEventListener("sessionend",cl),this.render=function(L,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(G),G=tt.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,G,E),p=oe.get(L,w.length),p.init(G),w.push(p),Ut.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),H.setFromProjectionMatrix(Ut),Mt=this.localClippingEnabled,et=dt.init(this.clippingPlanes,Mt),x=Dt.get(L,S.length),x.init(),S.push(x),tt.enabled===!0&&tt.isPresenting===!0){let mt=M.xr.getDepthSensingMesh();mt!==null&&Eo(mt,G,-1/0,M.sortObjects)}Eo(L,G,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(W,q),at=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,at&&Yt.addToRenderList(x,L),this.info.render.frame++,et===!0&&dt.beginShadows();let K=p.state.shadowsArray;Ft.render(K,L,G),et===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=x.opaque,X=x.transmissive;if(p.setupLights(),G.isArrayCamera){let mt=G.cameras;if(X.length>0)for(let At=0,zt=mt.length;At<zt;At++){let kt=mt[At];hl(j,X,L,kt)}at&&Yt.render(L);for(let At=0,zt=mt.length;At<zt;At++){let kt=mt[At];ll(x,L,kt,kt.viewport)}}else X.length>0&&hl(j,X,L,G),at&&Yt.render(L),ll(x,L,G);E!==null&&(U.updateMultisampleRenderTarget(E),U.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(M,L,G),ye.resetDefaultState(),_=-1,m=null,w.pop(),w.length>0?(p=w[w.length-1],et===!0&&dt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Eo(L,G,K,j){if(L.visible===!1)return;if(L.layers.test(G.layers)){if(L.isGroup)K=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(G);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||H.intersectsSprite(L)){j&&xt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ut);let At=it.update(L),zt=L.material;zt.visible&&x.push(L,At,zt,K,xt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||H.intersectsObject(L))){let At=it.update(L),zt=L.material;if(j&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),xt.copy(L.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),xt.copy(At.boundingSphere.center)),xt.applyMatrix4(L.matrixWorld).applyMatrix4(Ut)),Array.isArray(zt)){let kt=At.groups;for(let $t=0,jt=kt.length;$t<jt;$t++){let Vt=kt[$t],he=zt[Vt.materialIndex];he&&he.visible&&x.push(L,At,he,K,xt.z,Vt)}}else zt.visible&&x.push(L,At,zt,K,xt.z,null)}}let mt=L.children;for(let At=0,zt=mt.length;At<zt;At++)Eo(mt[At],G,K,j)}function ll(L,G,K,j){let X=L.opaque,mt=L.transmissive,At=L.transparent;p.setupLightsView(K),et===!0&&dt.setGlobalState(M.clippingPlanes,K),j&&_t.viewport(y.copy(j)),X.length>0&&sr(X,G,K),mt.length>0&&sr(mt,G,K),At.length>0&&sr(At,G,K),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function hl(L,G,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Xn(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?$s:Wn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let mt=p.state.transmissionRenderTarget[j.id],At=j.viewport||y;mt.setSize(At.z,At.w);let zt=M.getRenderTarget();M.setRenderTarget(mt),M.getClearColor(F),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),at&&Yt.render(K);let kt=M.toneMapping;M.toneMapping=ri;let $t=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),et===!0&&dt.setGlobalState(M.clippingPlanes,j),sr(L,K,j),U.updateMultisampleRenderTarget(mt),U.updateRenderTargetMipmap(mt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Vt=0,he=G.length;Vt<he;Vt++){let ve=G[Vt],Te=ve.object,Qe=ve.geometry,fe=ve.material,Gt=ve.group;if(fe.side===ee&&Te.layers.test(j.layers)){let Nn=fe.side;fe.side=tn,fe.needsUpdate=!0,ul(Te,K,j,Qe,fe,Gt),fe.side=Nn,fe.needsUpdate=!0,jt=!0}}jt===!0&&(U.updateMultisampleRenderTarget(mt),U.updateRenderTargetMipmap(mt))}M.setRenderTarget(zt),M.setClearColor(F,k),$t!==void 0&&(j.viewport=$t),M.toneMapping=kt}function sr(L,G,K){let j=G.isScene===!0?G.overrideMaterial:null;for(let X=0,mt=L.length;X<mt;X++){let At=L[X],zt=At.object,kt=At.geometry,$t=j===null?At.material:j,jt=At.group;zt.layers.test(K.layers)&&ul(zt,G,K,kt,$t,jt)}}function ul(L,G,K,j,X,mt){L.onBeforeRender(M,G,K,j,X,mt),L.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(M,G,K,j,L,mt),X.transparent===!0&&X.side===ee&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,M.renderBufferDirect(K,G,j,X,L,mt),X.side=oi,X.needsUpdate=!0,M.renderBufferDirect(K,G,j,X,L,mt),X.side=ee):M.renderBufferDirect(K,G,j,X,L,mt),L.onAfterRender(M,G,K,j,X,mt)}function rr(L,G,K){G.isScene!==!0&&(G=Wt);let j=Lt.get(L),X=p.state.lights,mt=p.state.shadowsArray,At=X.state.version,zt=Bt.getParameters(L,X.state,mt,G,K),kt=Bt.getProgramCacheKey(zt),$t=j.programs;j.environment=L.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(L.isMeshStandardMaterial?$:C).get(L.envMap||j.environment),j.envMapRotation=j.environment!==null&&L.envMap===null?G.environmentRotation:L.envMapRotation,$t===void 0&&(L.addEventListener("dispose",Qt),$t=new Map,j.programs=$t);let jt=$t.get(kt);if(jt!==void 0){if(j.currentProgram===jt&&j.lightsStateVersion===At)return dl(L,zt),jt}else zt.uniforms=Bt.getUniforms(L),L.onBeforeCompile(zt,M),jt=Bt.acquireProgram(zt,kt),$t.set(kt,jt),j.uniforms=zt.uniforms;let Vt=j.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Vt.clippingPlanes=dt.uniform),dl(L,zt),j.needsLights=h0(L),j.lightsStateVersion=At,j.needsLights&&(Vt.ambientLightColor.value=X.state.ambient,Vt.lightProbe.value=X.state.probe,Vt.directionalLights.value=X.state.directional,Vt.directionalLightShadows.value=X.state.directionalShadow,Vt.spotLights.value=X.state.spot,Vt.spotLightShadows.value=X.state.spotShadow,Vt.rectAreaLights.value=X.state.rectArea,Vt.ltc_1.value=X.state.rectAreaLTC1,Vt.ltc_2.value=X.state.rectAreaLTC2,Vt.pointLights.value=X.state.point,Vt.pointLightShadows.value=X.state.pointShadow,Vt.hemisphereLights.value=X.state.hemi,Vt.directionalShadowMap.value=X.state.directionalShadowMap,Vt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Vt.spotShadowMap.value=X.state.spotShadowMap,Vt.spotLightMatrix.value=X.state.spotLightMatrix,Vt.spotLightMap.value=X.state.spotLightMap,Vt.pointShadowMap.value=X.state.pointShadowMap,Vt.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=jt,j.uniformsList=null,jt}function fl(L){if(L.uniformsList===null){let G=L.currentProgram.getUniforms();L.uniformsList=rs.seqWithValue(G.seq,L.uniforms)}return L.uniformsList}function dl(L,G){let K=Lt.get(L);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function c0(L,G,K,j,X){G.isScene!==!0&&(G=Wt),U.resetTextureUnits();let mt=G.fog,At=j.isMeshStandardMaterial?G.environment:null,zt=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:gs,kt=(j.isMeshStandardMaterial?$:C).get(j.envMap||At),$t=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,jt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Vt=!!K.morphAttributes.position,he=!!K.morphAttributes.normal,ve=!!K.morphAttributes.color,Te=ri;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Te=M.toneMapping);let Qe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,fe=Qe!==void 0?Qe.length:0,Gt=Lt.get(j),Nn=p.state.lights;if(et===!0&&(Mt===!0||L!==m)){let hn=L===m&&j.id===_;dt.setState(j,L,hn)}let de=!1;j.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Nn.state.version||Gt.outputColorSpace!==zt||X.isBatchedMesh&&Gt.batching===!1||!X.isBatchedMesh&&Gt.batching===!0||X.isBatchedMesh&&Gt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Gt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Gt.instancing===!1||!X.isInstancedMesh&&Gt.instancing===!0||X.isSkinnedMesh&&Gt.skinning===!1||!X.isSkinnedMesh&&Gt.skinning===!0||X.isInstancedMesh&&Gt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Gt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Gt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Gt.instancingMorph===!1&&X.morphTexture!==null||Gt.envMap!==kt||j.fog===!0&&Gt.fog!==mt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==dt.numPlanes||Gt.numIntersection!==dt.numIntersection)||Gt.vertexAlphas!==$t||Gt.vertexTangents!==jt||Gt.morphTargets!==Vt||Gt.morphNormals!==he||Gt.morphColors!==ve||Gt.toneMapping!==Te||Gt.morphTargetsCount!==fe)&&(de=!0):(de=!0,Gt.__version=j.version);let gn=Gt.currentProgram;de===!0&&(gn=rr(j,G,X));let Bi=!1,nn=!1,Es=!1,Ee=gn.getUniforms(),Sn=Gt.uniforms;if(_t.useProgram(gn.program)&&(Bi=!0,nn=!0,Es=!0),j.id!==_&&(_=j.id,nn=!0),Bi||m!==L){_t.buffers.depth.getReversed()?(rt.copy(L.projectionMatrix),eu(rt),nu(rt),Ee.setValue(O,"projectionMatrix",rt)):Ee.setValue(O,"projectionMatrix",L.projectionMatrix),Ee.setValue(O,"viewMatrix",L.matrixWorldInverse);let Jn=Ee.map.cameraPosition;Jn!==void 0&&Jn.setValue(O,wt.setFromMatrixPosition(L.matrixWorld)),Nt.logarithmicDepthBuffer&&Ee.setValue(O,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ee.setValue(O,"isOrthographic",L.isOrthographicCamera===!0),m!==L&&(m=L,nn=!0,Es=!0)}if(X.isSkinnedMesh){Ee.setOptional(O,X,"bindMatrix"),Ee.setOptional(O,X,"bindMatrixInverse");let hn=X.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ee.setValue(O,"boneTexture",hn.boneTexture,U))}X.isBatchedMesh&&(Ee.setOptional(O,X,"batchingTexture"),Ee.setValue(O,"batchingTexture",X._matricesTexture,U),Ee.setOptional(O,X,"batchingIdTexture"),Ee.setValue(O,"batchingIdTexture",X._indirectTexture,U),Ee.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Ee.setValue(O,"batchingColorTexture",X._colorsTexture,U));let As=K.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&Jt.update(X,K,gn),(nn||Gt.receiveShadow!==X.receiveShadow)&&(Gt.receiveShadow=X.receiveShadow,Ee.setValue(O,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Sn.envMap.value=kt,Sn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(Sn.envMapIntensity.value=G.environmentIntensity),nn&&(Ee.setValue(O,"toneMappingExposure",M.toneMappingExposure),Gt.needsLights&&l0(Sn,Es),mt&&j.fog===!0&&bt.refreshFogUniforms(Sn,mt),bt.refreshMaterialUniforms(Sn,j,D,Q,p.state.transmissionRenderTarget[L.id]),rs.upload(O,fl(Gt),Sn,U)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(rs.upload(O,fl(Gt),Sn,U),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ee.setValue(O,"center",X.center),Ee.setValue(O,"modelViewMatrix",X.modelViewMatrix),Ee.setValue(O,"normalMatrix",X.normalMatrix),Ee.setValue(O,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let hn=j.uniformsGroups;for(let Jn=0,$n=hn.length;Jn<$n;Jn++){let pl=hn[Jn];V.update(pl,gn),V.bind(pl,gn)}}return gn}function l0(L,G){L.ambientLightColor.needsUpdate=G,L.lightProbe.needsUpdate=G,L.directionalLights.needsUpdate=G,L.directionalLightShadows.needsUpdate=G,L.pointLights.needsUpdate=G,L.pointLightShadows.needsUpdate=G,L.spotLights.needsUpdate=G,L.spotLightShadows.needsUpdate=G,L.rectAreaLights.needsUpdate=G,L.hemisphereLights.needsUpdate=G}function h0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,G,K){Lt.get(L.texture).__webglTexture=G,Lt.get(L.depthTexture).__webglTexture=K;let j=Lt.get(L);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,G){let K=Lt.get(L);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(L,G=0,K=0){E=L,b=G,T=K;let j=!0,X=null,mt=!1,At=!1;if(L){let kt=Lt.get(L);if(kt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(O.FRAMEBUFFER,null),j=!1;else if(kt.__webglFramebuffer===void 0)U.setupRenderTarget(L);else if(kt.__hasExternalTextures)U.rebindTextures(L,Lt.get(L.texture).__webglTexture,Lt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Vt=L.depthTexture;if(kt.__boundDepthTexture!==Vt){if(Vt!==null&&Lt.has(Vt)&&(L.width!==Vt.image.width||L.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(L)}}let $t=L.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(At=!0);let jt=Lt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(jt[G])?X=jt[G][K]:X=jt[G],mt=!0):L.samples>0&&U.useMultisampledRTT(L)===!1?X=Lt.get(L).__webglMultisampledFramebuffer:Array.isArray(jt)?X=jt[K]:X=jt,y.copy(L.viewport),R.copy(L.scissor),P=L.scissorTest}else y.copy(Y).multiplyScalar(D).floor(),R.copy(ht).multiplyScalar(D).floor(),P=Rt;if(_t.bindFramebuffer(O.FRAMEBUFFER,X)&&j&&_t.drawBuffers(L,X),_t.viewport(y),_t.scissor(R),_t.setScissorTest(P),mt){let kt=Lt.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,kt.__webglTexture,K)}else if(At){let kt=Lt.get(L.texture),$t=G||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.__webglTexture,K||0,$t)}_=-1},this.readRenderTargetPixels=function(L,G,K,j,X,mt,At){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(zt=zt[At]),zt){_t.bindFramebuffer(O.FRAMEBUFFER,zt);try{let kt=L.texture,$t=kt.format,jt=kt.type;if(!Nt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=L.width-j&&K>=0&&K<=L.height-X&&O.readPixels(G,K,j,X,ne.convert($t),ne.convert(jt),mt)}finally{let kt=E!==null?Lt.get(E).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(L,G,K,j,X,mt,At){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(zt=zt[At]),zt){let kt=L.texture,$t=kt.format,jt=kt.type;if(!Nt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=L.width-j&&K>=0&&K<=L.height-X){_t.bindFramebuffer(O.FRAMEBUFFER,zt);let Vt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Vt),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),O.readPixels(G,K,j,X,ne.convert($t),ne.convert(jt),0);let he=E!==null?Lt.get(E).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,he);let ve=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await tu(O,ve,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Vt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.deleteBuffer(Vt),O.deleteSync(ve),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,G=null,K=0){L.isTexture!==!0&&(Ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,L=arguments[1]);let j=Math.pow(2,-K),X=Math.floor(L.image.width*j),mt=Math.floor(L.image.height*j),At=G!==null?G.x:0,zt=G!==null?G.y:0;U.setTexture2D(L,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,At,zt,X,mt),_t.unbindTexture()},this.copyTextureToTexture=function(L,G,K=null,j=null,X=0){L.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,L=arguments[1],G=arguments[2],X=arguments[3]||0,K=null);let mt,At,zt,kt,$t,jt,Vt,he,ve,Te=L.isCompressedTexture?L.mipmaps[X]:L.image;K!==null?(mt=K.max.x-K.min.x,At=K.max.y-K.min.y,zt=K.isBox3?K.max.z-K.min.z:1,kt=K.min.x,$t=K.min.y,jt=K.isBox3?K.min.z:0):(mt=Te.width,At=Te.height,zt=Te.depth||1,kt=0,$t=0,jt=0),j!==null?(Vt=j.x,he=j.y,ve=j.z):(Vt=0,he=0,ve=0);let Qe=ne.convert(G.format),fe=ne.convert(G.type),Gt;G.isData3DTexture?(U.setTexture3D(G,0),Gt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(U.setTexture2DArray(G,0),Gt=O.TEXTURE_2D_ARRAY):(U.setTexture2D(G,0),Gt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let Nn=O.getParameter(O.UNPACK_ROW_LENGTH),de=O.getParameter(O.UNPACK_IMAGE_HEIGHT),gn=O.getParameter(O.UNPACK_SKIP_PIXELS),Bi=O.getParameter(O.UNPACK_SKIP_ROWS),nn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,kt),O.pixelStorei(O.UNPACK_SKIP_ROWS,$t),O.pixelStorei(O.UNPACK_SKIP_IMAGES,jt);let Es=L.isDataArrayTexture||L.isData3DTexture,Ee=G.isDataArrayTexture||G.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Sn=Lt.get(L),As=Lt.get(G),hn=Lt.get(Sn.__renderTarget),Jn=Lt.get(As.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,hn.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let $n=0;$n<zt;$n++)Es&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(L).__webglTexture,X,jt+$n),L.isDepthTexture?(Ee&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(G).__webglTexture,X,ve+$n),O.blitFramebuffer(kt,$t,mt,At,Vt,he,mt,At,O.DEPTH_BUFFER_BIT,O.NEAREST)):Ee?O.copyTexSubImage3D(Gt,X,Vt,he,ve+$n,kt,$t,mt,At):O.copyTexSubImage2D(Gt,X,Vt,he,ve+$n,kt,$t,mt,At);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ee?L.isDataTexture||L.isData3DTexture?O.texSubImage3D(Gt,X,Vt,he,ve,mt,At,zt,Qe,fe,Te.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Gt,X,Vt,he,ve,mt,At,zt,Qe,Te.data):O.texSubImage3D(Gt,X,Vt,he,ve,mt,At,zt,Qe,fe,Te):L.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,X,Vt,he,mt,At,Qe,fe,Te.data):L.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,X,Vt,he,Te.width,Te.height,Qe,Te.data):O.texSubImage2D(O.TEXTURE_2D,X,Vt,he,mt,At,Qe,fe,Te);O.pixelStorei(O.UNPACK_ROW_LENGTH,Nn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de),O.pixelStorei(O.UNPACK_SKIP_PIXELS,gn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Bi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,nn),X===0&&G.generateMipmaps&&O.generateMipmap(Gt),_t.unbindTexture()},this.copyTextureToTexture3D=function(L,G,K=null,j=null,X=0){return L.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,L=arguments[2],G=arguments[3],X=arguments[4]||0),Ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,G,K,j,X)},this.initRenderTarget=function(L){Lt.get(L).__webglFramebuffer===void 0&&U.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?U.setTextureCube(L,0):L.isData3DTexture?U.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?U.setTexture2DArray(L,0):U.setTexture2D(L,0),_t.unbindTexture()},this.resetState=function(){b=0,T=0,E=null,_t.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Ri=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var cc=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,c,l=on,h=on,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends Kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ji=new ue,mh=new ue,Ar=[],gh=new qn,Km=new ue,Ds=new Z,Us=new Ai,Xs=class extends Z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Km)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),gh.copy(t.boundingBox).applyMatrix4(ji),this.boundingBox.union(gh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Us.copy(t.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),t.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),mh.multiplyMatrices(n,ji),Ds.matrixWorld=mh,Ds.raycast(t,Ar);for(let o=0,a=Ar.length;o<a;o++){let c=Ar[o];c.instanceId=r,c.object=this,e.push(c)}Ar.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(s*this.count),s,this.count,Fc,En));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var xe=class extends en{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new st:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,s=[],r=[],o=[],a=new z,c=new ue;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qs=class extends dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new st){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lc=class extends qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Cr=new z,ia=new Vc,sa=new Vc,ra=new Vc,hc=class extends dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Cr.subVectors(s[0],s[1]).add(s[0]),l=Cr);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Cr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),x<1e-4&&(x=v),ia.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,x),sa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,x),ra.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,x)}else this.curveType==="catmullrom"&&(ia.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),sa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ra.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ia.calc(c),sa.calc(c),ra.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Qm(i,t){let e=1-i;return e*e*t}function jm(i,t){return 2*(1-i)*i*t}function tg(i,t){return i*i*t}function Bs(i,t,e,n){return Qm(i,t)+jm(i,e)+tg(i,n)}function eg(i,t){let e=1-i;return e*e*e*t}function ng(i,t){let e=1-i;return 3*e*e*i*t}function ig(i,t){return 3*(1-i)*i*i*t}function sg(i,t){return i*i*i*t}function zs(i,t,e,n,s){return eg(i,t)+ng(i,e)+ig(i,n)+sg(i,s)}var Qr=class extends dn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uc=class extends dn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y),zs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jr=class extends dn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends dn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends dn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(t,s.x,r.x,o.x),Bs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dc=class extends dn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(t,s.x,r.x,o.x),Bs(t,s.y,r.y,o.y),Bs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(xh(a,c.x,l.x,h.x,u.x),xh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},pc=Object.freeze({__proto__:null,ArcCurve:lc,CatmullRomCurve3:hc,CubicBezierCurve:Qr,CubicBezierCurve3:uc,EllipseCurve:qs,LineCurve:jr,LineCurve3:fc,QuadraticBezierCurve:to,QuadraticBezierCurve3:dc,SplineCurve:eo}),mc=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pc[s.type]().fromJSON(s))}return this}},ps=class extends mc{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jr(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new to(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Qr(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new qs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var In=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,h=new st;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(a,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ce=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],x=n/2,p=0;S(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(d,2));function S(){let M=new z,I=new z,b=0,T=(e-t)/n;for(let E=0;E<=r;E++){let _=[],m=E/r,y=m*(e-t)+t;for(let R=0;R<=s;R++){let P=R/s,F=P*c+a,k=Math.sin(F),B=Math.cos(F);I.x=y*k,I.y=-m*n+x,I.z=y*B,u.push(I.x,I.y,I.z),M.set(k,T,B).normalize(),f.push(M.x,M.y,M.z),d.push(P,1-m),_.push(g++)}v.push(_)}for(let E=0;E<s;E++)for(let _=0;_<r;_++){let m=v[_][E],y=v[_+1][E],R=v[_+1][E+1],P=v[_][E+1];(t>0||_!==0)&&(h.push(m,y,P),b+=3),(e>0||_!==r-1)&&(h.push(y,R,P),b+=3)}l.addGroup(p,b,0),p+=b}function w(M){let I=g,b=new st,T=new z,E=0,_=M===!0?t:e,m=M===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,x*m,0),f.push(0,m,0),d.push(.5,.5),g++;let y=g;for(let R=0;R<=s;R++){let F=R/s*c+a,k=Math.cos(F),B=Math.sin(F);T.x=_*B,T.y=x*m,T.z=_*k,u.push(T.x,T.y,T.z),f.push(0,m,0),b.x=k*.5+.5,b.y=B*.5*m+.5,d.push(b.x,b.y),g++}for(let R=0;R<s;R++){let P=I+R,F=y+R;M===!0?h.push(F,F+1,P):h.push(F+1,F,P),E+=3}l.addGroup(p,E,M===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},no=class i extends ce{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gc=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let w=new z,M=new z,I=new z;for(let b=0;b<e.length;b+=3)d(e[b+0],w),d(e[b+1],M),d(e[b+2],I),c(w,M,I,S)}function c(S,w,M,I){let b=I+1,T=[];for(let E=0;E<=b;E++){T[E]=[];let _=S.clone().lerp(M,E/b),m=w.clone().lerp(M,E/b),y=b-E;for(let R=0;R<=y;R++)R===0&&E===b?T[E][R]=_:T[E][R]=_.clone().lerp(m,R/y)}for(let E=0;E<b;E++)for(let _=0;_<2*(b-E)-1;_++){let m=Math.floor(_/2);_%2===0?(f(T[E][m+1]),f(T[E+1][m]),f(T[E][m])):(f(T[E][m+1]),f(T[E+1][m+1]),f(T[E+1][m]))}}function l(S){let w=new z;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(S),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let S=new z;for(let w=0;w<r.length;w+=3){S.x=r[w+0],S.y=r[w+1],S.z=r[w+2];let M=x(S)/2/Math.PI+.5,I=p(S)/Math.PI+.5;o.push(M,1-I)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let w=o[S+0],M=o[S+2],I=o[S+4],b=Math.max(w,M,I),T=Math.min(w,M,I);b>.9&&T<.1&&(w<.2&&(o[S+0]+=1),M<.2&&(o[S+2]+=1),I<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,w){let M=S*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function g(){let S=new z,w=new z,M=new z,I=new z,b=new st,T=new st,E=new st;for(let _=0,m=0;_<r.length;_+=9,m+=6){S.set(r[_+0],r[_+1],r[_+2]),w.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),b.set(o[m+0],o[m+1]),T.set(o[m+2],o[m+3]),E.set(o[m+4],o[m+5]),I.copy(S).add(w).add(M).divideScalar(3);let y=x(I);v(b,m+0,S,y),v(T,m+2,w,y),v(E,m+4,M,y)}}function v(S,w,M,I){I<0&&S.x===1&&(o[w]=S.x-1),M.x===0&&M.z===0&&(o[w]=I/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var _e=class extends ps{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ps().fromJSON(s))}return this}},rg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Yh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=hg(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Ys(r,o,e,a,c,d,0),o}};function Yh(i,t,e,n,s){let r,o;if(s===Mg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=_h(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=_h(r,i[r],i[r+1],o);return o&&ho(o,o.next)&&(Js(o),o=o.next),o}function Ii(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ho(e,e.next)||Re(e.prev,e,e.next)===0)){if(Js(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ys(i,t,e,n,s,r,o){if(!i)return;!o&&r&&mg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?ag(i,n,s,r):og(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Js(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=cg(Ii(i),t,e),Ys(i,t,e,n,s,r,2)):o===2&&lg(i,t,e,n,s,r):Ys(Ii(i),t,e,n,s,r,1);break}}}function og(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&es(s,a,r,c,o,l,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ag(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,x=h>u?h>f?h:f:u>f?u:f,p=xc(d,g,t,e,n),S=xc(v,x,t,e,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=p&&M&&M.z<=S;){if(w.x>=d&&w.x<=v&&w.y>=g&&w.y<=x&&w!==s&&w!==o&&es(a,h,c,u,l,f,w.x,w.y)&&Re(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=v&&M.y>=g&&M.y<=x&&M!==s&&M!==o&&es(a,h,c,u,l,f,M.x,M.y)&&Re(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=v&&w.y>=g&&w.y<=x&&w!==s&&w!==o&&es(a,h,c,u,l,f,w.x,w.y)&&Re(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=x&&M!==s&&M!==o&&es(a,h,c,u,l,f,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ho(s,r)&&Zh(s,n,n.next,r)&&Zs(s,r)&&Zs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Js(n),Js(n.next),n=i=r),n=n.next}while(n!==i);return Ii(n)}function lg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_g(o,a)){let c=Jh(o,a);o=Ii(o,o.next),c=Ii(c,c.next),Ys(o,t,e,n,s,r,0),Ys(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hg(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Yh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(xg(l));for(s.sort(ug),r=0;r<s.length;r++)e=fg(s[r],e);return e}function ug(i,t){return i.x-t.x}function fg(i,t){let e=dg(i,t);if(!e)return t;let n=Jh(e,i);return Ii(n,n.next),Ii(e,e.next)}function dg(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&es(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Zs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&pg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function pg(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function mg(i,t,e,n){let s=i;do s.z===0&&(s.z=xc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gg(s)}function gg(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function xc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function es(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function _g(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!yg(i,t)&&(Zs(i,t)&&Zs(t,i)&&vg(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||ho(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ho(i,t){return i.x===t.x&&i.y===t.y}function Zh(i,t,e,n){let s=Ir(Re(i,t,e)),r=Ir(Re(i,t,n)),o=Ir(Re(e,n,i)),a=Ir(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&Rr(i,e,t)||r===0&&Rr(i,n,t)||o===0&&Rr(e,i,n)||a===0&&Rr(e,t,n))}function Rr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ir(i){return i>0?1:i<0?-1:0}function yg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zs(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function vg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jh(i,t){let e=new _c(i.i,i.x,i.y),n=new _c(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _h(i,t,e,n){let s=new _c(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _c(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yh(t),vh(n,t);let o=t.length;e.forEach(yh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,vh(n,e[c]);let a=rg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function yh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ze=class i extends be{constructor(t=new _e([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:bg,w,M=!1,I,b,T,E;p&&(w=p.getSpacedPoints(h),M=!0,f=!1,I=p.computeFrenetFrames(h,!1),b=new z,T=new z,E=new z),f||(x=0,d=0,g=0,v=0);let _=a.extractPoints(l),m=_.shape,y=_.holes;if(!ks.isClockWise(m)){m=m.reverse();for(let at=0,pt=y.length;at<pt;at++){let O=y[at];ks.isClockWise(O)&&(y[at]=O.reverse())}}let P=ks.triangulateShape(m,y),F=m;for(let at=0,pt=y.length;at<pt;at++){let O=y[at];m=m.concat(O)}function k(at,pt,O){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(pt,O)}let B=m.length,Q=P.length;function D(at,pt,O){let Ht,ft,Nt,_t=at.x-pt.x,qt=at.y-pt.y,Lt=O.x-at.x,U=O.y-at.y,C=_t*_t+qt*qt,$=_t*U-qt*Lt;if(Math.abs($)>Number.EPSILON){let nt=Math.sqrt(C),ct=Math.sqrt(Lt*Lt+U*U),it=pt.x-qt/nt,Bt=pt.y+_t/nt,bt=O.x-U/ct,Dt=O.y+Lt/ct,oe=((bt-it)*U-(Dt-Bt)*Lt)/(_t*U-qt*Lt);Ht=it+_t*oe-at.x,ft=Bt+qt*oe-at.y;let dt=Ht*Ht+ft*ft;if(dt<=2)return new st(Ht,ft);Nt=Math.sqrt(dt/2)}else{let nt=!1;_t>Number.EPSILON?Lt>Number.EPSILON&&(nt=!0):_t<-Number.EPSILON?Lt<-Number.EPSILON&&(nt=!0):Math.sign(qt)===Math.sign(U)&&(nt=!0),nt?(Ht=-qt,ft=_t,Nt=Math.sqrt(C)):(Ht=_t,ft=qt,Nt=Math.sqrt(C/2))}return new st(Ht/Nt,ft/Nt)}let W=[];for(let at=0,pt=F.length,O=pt-1,Ht=at+1;at<pt;at++,O++,Ht++)O===pt&&(O=0),Ht===pt&&(Ht=0),W[at]=D(F[at],F[O],F[Ht]);let q=[],Y,ht=W.concat();for(let at=0,pt=y.length;at<pt;at++){let O=y[at];Y=[];for(let Ht=0,ft=O.length,Nt=ft-1,_t=Ht+1;Ht<ft;Ht++,Nt++,_t++)Nt===ft&&(Nt=0),_t===ft&&(_t=0),Y[Ht]=D(O[Ht],O[Nt],O[_t]);q.push(Y),ht=ht.concat(Y)}for(let at=0;at<x;at++){let pt=at/x,O=d*Math.cos(pt*Math.PI/2),Ht=g*Math.sin(pt*Math.PI/2)+v;for(let ft=0,Nt=F.length;ft<Nt;ft++){let _t=k(F[ft],W[ft],Ht);rt(_t.x,_t.y,-O)}for(let ft=0,Nt=y.length;ft<Nt;ft++){let _t=y[ft];Y=q[ft];for(let qt=0,Lt=_t.length;qt<Lt;qt++){let U=k(_t[qt],Y[qt],Ht);rt(U.x,U.y,-O)}}}let Rt=g+v;for(let at=0;at<B;at++){let pt=f?k(m[at],ht[at],Rt):m[at];M?(T.copy(I.normals[0]).multiplyScalar(pt.x),b.copy(I.binormals[0]).multiplyScalar(pt.y),E.copy(w[0]).add(T).add(b),rt(E.x,E.y,E.z)):rt(pt.x,pt.y,0)}for(let at=1;at<=h;at++)for(let pt=0;pt<B;pt++){let O=f?k(m[pt],ht[pt],Rt):m[pt];M?(T.copy(I.normals[at]).multiplyScalar(O.x),b.copy(I.binormals[at]).multiplyScalar(O.y),E.copy(w[at]).add(T).add(b),rt(E.x,E.y,E.z)):rt(O.x,O.y,u/h*at)}for(let at=x-1;at>=0;at--){let pt=at/x,O=d*Math.cos(pt*Math.PI/2),Ht=g*Math.sin(pt*Math.PI/2)+v;for(let ft=0,Nt=F.length;ft<Nt;ft++){let _t=k(F[ft],W[ft],Ht);rt(_t.x,_t.y,u+O)}for(let ft=0,Nt=y.length;ft<Nt;ft++){let _t=y[ft];Y=q[ft];for(let qt=0,Lt=_t.length;qt<Lt;qt++){let U=k(_t[qt],Y[qt],Ht);M?rt(U.x,U.y+w[h-1].y,w[h-1].x+O):rt(U.x,U.y,u+O)}}}H(),et();function H(){let at=s.length/3;if(f){let pt=0,O=B*pt;for(let Ht=0;Ht<Q;Ht++){let ft=P[Ht];Ut(ft[2]+O,ft[1]+O,ft[0]+O)}pt=h+x*2,O=B*pt;for(let Ht=0;Ht<Q;Ht++){let ft=P[Ht];Ut(ft[0]+O,ft[1]+O,ft[2]+O)}}else{for(let pt=0;pt<Q;pt++){let O=P[pt];Ut(O[2],O[1],O[0])}for(let pt=0;pt<Q;pt++){let O=P[pt];Ut(O[0]+B*h,O[1]+B*h,O[2]+B*h)}}n.addGroup(at,s.length/3-at,0)}function et(){let at=s.length/3,pt=0;Mt(F,pt),pt+=F.length;for(let O=0,Ht=y.length;O<Ht;O++){let ft=y[O];Mt(ft,pt),pt+=ft.length}n.addGroup(at,s.length/3-at,1)}function Mt(at,pt){let O=at.length;for(;--O>=0;){let Ht=O,ft=O-1;ft<0&&(ft=at.length-1);for(let Nt=0,_t=h+x*2;Nt<_t;Nt++){let qt=B*Nt,Lt=B*(Nt+1),U=pt+Ht+qt,C=pt+ft+qt,$=pt+ft+Lt,nt=pt+Ht+Lt;wt(U,C,$,nt)}}}function rt(at,pt,O){c.push(at),c.push(pt),c.push(O)}function Ut(at,pt,O){xt(at),xt(pt),xt(O);let Ht=s.length/3,ft=S.generateTopUV(n,s,Ht-3,Ht-2,Ht-1);Wt(ft[0]),Wt(ft[1]),Wt(ft[2])}function wt(at,pt,O,Ht){xt(at),xt(pt),xt(Ht),xt(pt),xt(O),xt(Ht);let ft=s.length/3,Nt=S.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Wt(Nt[0]),Wt(Nt[1]),Wt(Nt[3]),Wt(Nt[1]),Wt(Nt[2]),Wt(Nt[3])}function xt(at){s.push(c[at*3+0]),s.push(c[at*3+1]),s.push(c[at*3+2])}function Wt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pc[s.type]().fromJSON(s)),new i(n,t.options)}},bg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new st(r,o),new st(a,c),new st(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new st(o,1-c),new st(l,1-u),new st(f,1-g),new st(v,1-p)]:[new st(a,1-c),new st(h,1-u),new st(d,1-g),new st(x,1-p)]}};function Sg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var io=class i extends gc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Se=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,d=[],g=[],v=[],x=[];for(let p=0;p<=n;p++){let S=[],w=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){let b=I/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),x.push(b+M,1-w),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let w=h[p][S+1],M=h[p][S],I=h[p+1][S],b=h[p+1][S+1];(p!==0||o>0)&&d.push(w,M,b),(p!==n-1||c<Math.PI)&&d.push(M,I,b)}this.setIndex(d),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var me=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new z,u=new z,f=new z;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,x=d/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(v),u.y=(t+e*Math.cos(x))*Math.sin(v),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,x=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(v,x,S),o.push(x,p,S)}this.setIndex(o),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zt=class extends Ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ge=class extends Zt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Pr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vl:r=t,a=2*e-n;break;case Ml:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vl:o=t,c=2*n-e;break;case Ml:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,x=v*g,p=-f*x+2*f*v-f*g,S=(1+f)*x+(-1.5-2*f)*v+(-.5+f)*g+1,w=(-1-d)*x+(1.5+d)*v+.5*g,M=d*x-d*v;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+S*o[l+I]+w*o[c+I]+M*o[u+I];return r}},vc=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Mc=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Co}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&wg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Wa;var Pi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Or;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Mn{};bc.prototype.ValueTypeName="color";var Sc=class extends Mn{};Sc.prototype.ValueTypeName="number";var wc=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)An.slerpFlat(r,0,o,l-a,o,l,c);return r}},so=class extends Mn{InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Mn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Or;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends Mn{};Tc.prototype.ValueTypeName="vector";var Ec=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Tg=new Ec,Ac=class{constructor(t){this.manager=t!==void 0?t:Tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Di=class extends ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},oa=new ue,Mh=new z,bh=new z,Cc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Rc=class extends Cc{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ci=class extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Rc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Hc="\\[\\]\\.:\\/",Eg=new RegExp("["+Hc+"]","g"),Gc="[^"+Hc+"]",Ag="[^"+Hc.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",Gc),Rg=/(WCOD+)?/.source.replace("WCOD",Ag),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),Pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),Lg=new RegExp("^"+Cg+Rg+Ig+Pg+"$"),Dg=["material","materials","bones","map"],Ic=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(t){let e=Lg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Ic;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l1=new Float32Array(1);var Sh=new ue,oo=class{constructor(t,e,n=0,s=1/0){this.ray=new Hr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sh),this}intersectObject(t,e=!0,n=[]){return Pc(t,this,n,e),n.sort(wh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Pc(t[s],this,n,e);return n.sort(wh),n}};function wh(i,t){return i.distance-t.distance}function Pc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Pc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ce=null,Yn,bn,tr,jc,nr,Zn=!1,Ue=i=>{let t=i>>>0||1;return()=>(t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296)},re=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t||i,e};function Ui(i,t,e){let n=Ue(t),s=new Float32Array(i*i),r=1,o=0;for(let a=0,c=4;a<e;a++,c*=2,r*=.55){let l=new Float32Array(c*c).map(()=>n());o+=r;for(let h=0;h<i;h++)for(let u=0;u<i;u++){let f=u/i*c,d=h/i*c,g=f|0,v=d|0,x=f-g,p=d-v,S=x*x*(3-2*x),w=p*p*(3-2*p),M=(I,b)=>l[(v+b)%c*c+(g+I)%c];s[h*i+u]+=r*((M(0,0)*(1-S)+M(1,0)*S)*(1-w)+(M(0,1)*(1-S)+M(1,1)*S)*w)}}return s.map(a=>a/o)}function li(i,t,e){let n=re(t),s=n.getContext("2d"),r=s.createImageData(t,t),o=r.data;for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=i[a*t+(c+t-1)%t],h=i[a*t+(c+1)%t],u=i[(a+t-1)%t*t+c],f=i[(a+1)%t*t+c],d=(l-h)*e,g=(f-u)*e,v=1,x=Math.hypot(d,g,v),p=(a*t+c)*4;o[p]=(d/x*.5+.5)*255,o[p+1]=(g/x*.5+.5)*255,o[p+2]=(v/x*.5+.5)*255,o[p+3]=255}return s.putImageData(r,0,0),n}var uo=(i,t)=>{let e=new Float32Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++)e[n*i+s]=t(s/i,n/i,s,n);return e},gt=(i,t,e,n)=>{let s=new xe(i);return s.wrapS=s.wrapT=ls,s.repeat.set(t||1,e||1),n&&(s.colorSpace=se),s.anisotropy=4,s},Ks=(i,t)=>{let e=re(i),n=e.getContext("2d"),s=n.createImageData(i,i);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=t(o/i,r/i,o,r),c=(r*i+o)*4;s.data[c]=a[0],s.data[c+1]=a[1],s.data[c+2]=a[2],s.data[c+3]=a[3]==null?255:a[3]}return n.putImageData(s,0,0),e},ut={};function Ug(){let i=Ui(128,7,5),t=Ui(128,21,4);ut.corr=li(uo(128,n=>{let s=n*8%1;return Math.min(1,Math.max(0,Math.min(s*5,(.62-s)*5+1e-4)))}),128,2.6),ut.tile=li(uo(128,(n,s)=>{let r=Math.floor(s*8),o=(n*8+r%2*.5)%1;return Math.sin(o*Math.PI)*.7+s*8%1*.6}),128,3.2),ut.plas=li(Ui(128,7,7),128,1.6),ut.bark=li(t,128,8),ut.leaf=li(Ui(128,33,7),128,6),ut.tread=li(uo(64,(n,s)=>(n*8+Math.abs(s-.5)*3)%1<.28||Math.abs(s-.5)<.05?0:1),64,2),ut.flake=li(Ui(128,91,7),128,.5),ut.grille=li(uo(64,(n,s)=>s*8%1<.5?1:0),64,3);let e=Ui(128,5,5);ut.tileC=Ks(128,(n,s,r,o)=>{let a=.72+e[o*128+r]*.5-(s*8%1<.12?.25:0);return[255*a,255*a,255*a]}),ut.plasC=Ks(128,(n,s,r,o)=>{let a=.93+i[o*128+r]*.1;return[255*a,255*a,255*a]}),ut.wallC=Ks(256,(n,s,r,o)=>{let a=i[o%128*128+r%128],c=e[(o>>4)%128*128+r*3%128],l=Math.max(0,s-.82)*1.7,h=.97+a*.09-Math.max(0,c-.62)*.42*(1-s*.5)-l*(.3+a*.5);return[255*h,253*h,247*h]}),ut.mudR=Ks(256,(n,s,r,o)=>{let a=e[o%128*128+r%128],c=i[o*2%128*128+r*2%128],l=.55+a*.35+c*.25;return[255,255*Math.min(1,l),255]}),ut.leafC=Ks(128,(n,s,r,o)=>{let a=.55+e[o*128+r]*.8;return[235*a,255*a,215*a]})}function Ng(){try{let i=re(512,512);Ce=new $r({canvas:i,alpha:!0,antialias:!0,powerPreference:"low-power"}),Ce.outputColorSpace=se,Ce.toneMapping=Lc,Ce.toneMappingExposure=1.12,Ce.localClippingEnabled=!0,Ce.setPixelRatio(1),i.addEventListener("webglcontextlost",()=>{Zn=!0}),Yn=new Ri,bn=new Be(30,1,.5,60);let t=re(512,256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#5d8fce"),n.addColorStop(.36,"#bcd6ee"),n.addColorStop(.49,"#fdf8ea"),n.addColorStop(.5,"#6a6a62"),n.addColorStop(.62,"#45464a"),n.addColorStop(1,"#2b2c30"),e.fillStyle=n,e.fillRect(0,0,512,256);let s=Ue(4);e.fillStyle="rgba(255,255,255,.75)";for(let a=0;a<26;a++)e.beginPath(),e.ellipse(s()*512,40+s()*60,20+s()*46,5+s()*8,0,0,7),e.fill();e.fillStyle="rgba(255,255,255,.5)";for(let a=0;a<9;a++)e.fillRect(a*60+s()*20,70+s()*22,26+s()*40,3);for(let a=0;a<34;a++){let c=6+s()*26;e.fillStyle=["#8b8377","#a79a88","#6f7a80","#94705c"][a%4],e.fillRect(s()*512,126-c,7+s()*12,c)}e.fillStyle="#4d5a45";for(let a=0;a<60;a++)e.fillRect(s()*512,116+s()*6,8+s()*18,14);e.fillStyle="#fff",e.beginPath(),e.arc(330,62,13,0,7),e.fill();let r=new xe(t);return r.colorSpace=se,r.mapping=Vs,nr=new ds(Ce).fromEquirectangular(r).texture,Yn.environment=nr,Yn.environmentIntensity=.95,tr=new ci(16773850,2.6),tr.position.set(5,9,7),Yn.add(tr),jc=new Di(12376319,5591114,.55),Yn.add(jc),Ug(),Wg(),window.AKCAN&&Object.values(AKCAN.im).forEach(a=>So(a)),!0}catch{return Zn=!0,!1}}var Le={},J=(i,t)=>Le[i]||(Le[i]=new Zt(t)),N={glass:()=>Le.glass||(Le.glass=new Ge({color:791579,roughness:.06,metalness:.1,clearcoat:1,envMapIntensity:1.5})),black:()=>J("black",{color:1513498,roughness:.75}),trim:()=>J("trim",{color:2500651,roughness:.55}),steel:()=>J("steel",{color:12172738,roughness:.28,metalness:.95}),dark:()=>J("dark",{color:3816769,roughness:.5,metalness:.6}),tyre:()=>J("tyre",{color:1710619,roughness:.92,normalMap:gt(ut.tread,6,1),normalScale:new st(1,1)}),tail:()=>J("tail",{color:10685709,emissive:16718352,emissiveIntensity:.55,roughness:.2}),amber:()=>J("amber",{color:14252544,emissive:16747008,emissiveIntensity:.25,roughness:.25}),head:()=>J("head",{color:16777215,emissive:16774096,emissiveIntensity:1.1,roughness:.1}),plate:()=>J("plate",{color:16053226,roughness:.5}),grille:()=>J("grille",{color:1842720,roughness:.4,metalness:.6,normalMap:gt(ut.grille,1,1),normalScale:new st(2,2)}),red:()=>J("red",{color:13180703,roughness:.4}),white:()=>J("white",{color:15921902,roughness:.4}),blue:()=>J("blue",{color:1527728,roughness:.35}),yellow:()=>J("yellow",{color:16761358,emissive:8016384,emissiveIntensity:.5,roughness:.4}),lbR:()=>J("lbR",{color:13635616,emissive:16715824,emissiveIntensity:1.1,roughness:.2}),lbB:()=>J("lbB",{color:1065168,emissive:1593599,emissiveIntensity:1.3,roughness:.2})};function Ts(i,t,e,n){let s=new Xs(t,e,n.length),r=new ue,o=new An,a=new z,c=new z,l=new z(0,1,0);return n.forEach((h,u)=>{c.set(h[0],h[1],h[2]),o.setFromAxisAngle(l,h[3]||0);let f=h[4]||1;a.set(f,h[5]||f,f),s.setMatrixAt(u,r.compose(c,o,a))}),s.instanceMatrix.needsUpdate=!0,s.frustumCulled=!1,i.add(s),s}var yo=null;function Fg(i){yo=yo||new ze(1,1,1);let t=new ue,e=new Map;i.updateMatrixWorld(!0),t.copy(i.matrixWorld).invert(),i.traverse(s=>{s.isMesh&&!s.isInstancedMesh&&s.geometry.type==="BoxGeometry"&&!Array.isArray(s.material)&&!s.children.length&&(e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(s))});let n=new ue;for(let[s,r]of e){if(r.length<3)continue;let o=new Xs(yo,s,r.length);r.forEach((a,c)=>{let l=a.geometry.parameters;n.makeScale(l.width,l.height,l.depth),o.setMatrixAt(c,new ue().multiplyMatrices(t,a.matrixWorld).multiply(n)),a.geometry.dispose(),a.parent.remove(a)}),o.frustumCulled=!1,i.add(o)}return i}var Wc={};function r0(i,t){if(Wc[i])return Wc[i];if(!t)return null;let e=atob(t.b),n=new Uint8Array(e.length);for(let x=0;x<e.length;x++)n[x]=e.charCodeAt(x);let s=t.n,r=n.buffer,o=0,a=new Int16Array(r,0,s*3),c=new Float32Array(s*3);for(let x=0;x<s*3;x++)c[x]=a[x]/6e3;o=s*6;let l=new Int8Array(r,o,s*3);o+=s*3;let h=new Uint8Array(r,o,s),u=new Float32Array(s*3);for(let x=0;x<s;x++){let p=c[x*3+1],S=.3+.7*Math.pow(h[x]/255,.8),w=Math.max(0,1-p/.42)*.38;u[x*3]=S*(1-w*.72),u[x*3+1]=S*(1-w*.8),u[x*3+2]=S*(1-w*.92)}o+=s,o+=o%2;let f={position:new Kt(c,3),normal:new Kt(l,3,!0),color:new Kt(u,3)};t.uv&&(f.uv=new Kt(new Uint16Array(r,o,s*2),2,!0),o+=s*4);let d;t.w?(o+=(4-o%4)%4,d=new Uint32Array(r,o)):d=new Uint16Array(r,o);let g=0,v=t.g.map(x=>{let[p,S,w,M]=x.length>2?x:[x[0],x[0],x[1],0],I=new be;for(let b in f)I.setAttribute(b,f[b]);return I.setIndex(new Kt(d.subarray(g,g+w),1)),g+=w,{name:p,mat:S,wh:M,g:I}});return Wc[i]=v}var Xc={},So=(i,t)=>{if(Xc[i])return Xc[i];let e=re(4),n=new xe(e),s=new Image;return n.colorSpace=se,s.onload=()=>{n.rdy=1;let r=re(s.width,s.height);r.getContext("2d").drawImage(s,0,0),n.dispose(),n.image=r,n.needsUpdate=!0},s.src=i,n.anisotropy=4,Xc[i]=n},o0=i=>{let t=re(512,112),e=t.getContext("2d");e.fillStyle="#f6f5ee",e.fillRect(0,0,512,112),e.fillStyle="#0b3f9c",e.fillRect(0,0,52,112),e.fillStyle="#fff",e.font="700 26px AK,Arial,sans-serif",e.textAlign="center",e.fillText("TR",26,98),e.fillStyle="#111",e.font="700 88px AK,Arial,sans-serif",e.textBaseline="middle",e.fillText(i,284,60,430);let n=new xe(t);return n.colorSpace=se,n.anisotropy=4,n},$h={siyah:[1776670,.62,0],krom:[15133164,.12,1],stop:[10685709,.16,0,16718352,.5],sinyal:[14252544,.2,0,16747008,.25],far:[16777215,.08,0,16774096,.9],plaka:[16053226,.5,0],geri:[15263972,.15,0],dos:[3811868,.9,0],disk:[5593437,.42,.9],jant:[12172995,.24,.95],lastik:[1710619,.88,0]},tl=i=>{if(i==="cam")return Le.vcam||(Le.vcam=new Ge({color:791579,roughness:.05,metalness:.1,clearcoat:1,envMapIntensity:1.6,side:ee}));let t=$h[i]||$h.siyah;return J("vm"+i,{color:t[0],roughness:t[1],metalness:t[2],emissive:t[3]||0,emissiveIntensity:t[4]||1,vertexColors:!0,side:ee,envMapIntensity:1.1})},We=(i,t)=>new Ge(Object.assign({color:new Xt(i),roughness:.42,metalness:.28,clearcoat:1,clearcoatRoughness:.09,clearcoatRoughnessMap:gt(ut.mudR,1,1),normalMap:gt(ut.flake,1,1),normalScale:new st(.25,.25),envMapIntensity:1.1},t)),A=(i,t,e,n,s,r,o,a)=>{let c=new Z(new ze(e,n,s),t);return c.position.set(r,o,a),i.add(c),c},pn=(i,t,e,n)=>{let s=new Ze(i,{depth:t-e*2,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:n||4,curveSegments:14});return s.translate(0,0,-(t-e*2)/2),s.rotateY(Math.PI/2),s};function wo(i,t,e,n){i.lineTo(t-e,n),i.absarc(t,n+.02,e,Math.PI,0,!0),i.lineTo(t+e,n)}function Oi(i,t,e,n,s,r){for(let o of[-1,1]){let a=new Z(new ce(n,n,s,28),[N.tyre(),N.black(),N.black()]);a.rotation.z=Math.PI/2,a.position.set(o*(t-s/2),n,e),i.add(a);let c=new Z(new ce(n*.62,n*.62,s+.03,20),N.steel());c.rotation.z=Math.PI/2,c.position.copy(a.position),i.add(c);let l=new Z(new ce(n*.17,n*.2,s+.075,16),N.steel());l.rotation.z=Math.PI/2,l.position.copy(a.position),i.add(l);let h=o*(t+.012);for(let f=0;f<10;f++){let d=f/10*6.283,g=new Z(new ce(n*.07,n*.07,.012,10),N.black());g.rotation.z=Math.PI/2,g.position.set(h,n+Math.sin(d)*n*.42,e+Math.cos(d)*n*.42),i.add(g)}let u=new Z(new me(n*.62,n*.045,8,30),N.steel());if(u.rotation.y=Math.PI/2,u.position.set(h,n,e),i.add(u),r){let f=a.clone();f.position.x=o*(t-s*1.65),i.add(f)}}}function Og(i){let t=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]],e=[];for(let s of t)for(let r of[0,1,2,0,2,3])e.push(...i[s[r]]);let n=new be;return n.setAttribute("position",new Kt(new Float32Array(e),3)),n.computeVertexNormals(),n}function Tt(i,t,e,n,s){let r=new z(...e),o=new z(...n),a=o.clone().sub(r),c=new Z(new ce(s,s,a.length()+s,8),t);c.position.copy(r).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new z(0,1,0),a.normalize()),i.add(c)}function Bg(i,t,e,n,s,r,o,a,c,l,h){let u=e/2-.06,f=e/2-l,d=[[-u,n,-r],[u,n,-r],[u,n,-c],[-u,n,-c],[-f,s,-o],[f,s,-o],[f,s,-a],[-f,s,-a]];i.add(new Z(Og(d),N.glass()));for(let w=0;w<4;w++)Tt(i,t,d[w],d[w+4],.045);let g=(w,M,I)=>w.map((b,T)=>b+(M[T]-b)*I);Tt(i,t,g(d[1],d[2],.46),g(d[5],d[6],.44),.04),Tt(i,t,g(d[0],d[3],.46),g(d[4],d[7],.44),.04);let v=new _e;v.moveTo(o-.06,s-.03),v.lineTo(a+.06,s-.03),v.quadraticCurveTo(a-.1,s+.06,(o+a)/2,s+.075),v.quadraticCurveTo(o+.1,s+.06,o-.06,s-.03),i.add(new Z(pn(v,f*2+.06,.03,4),h||t));let x=J("chr",{color:15133164,roughness:.12,metalness:1}),p=N.black(),S=(w,M,I,b)=>g(g(d[w],d[w+1],I),g(d[M],d[M+1],I),b);for(let w of[0,1]){let M=w?d[1]:d[0],I=w?d[2]:d[3];Tt(i,x,[M[0],M[1]+.012,M[2]],[I[0],I[1]+.012,I[2]],.011)}{let w=[d[0],d[1],d[5],d[4]],M=w.reduce((b,T)=>b.map((E,_)=>E+T[_]/4),[0,0,0]),I=w.map(b=>g(M,b,.93));for(let b=0;b<4;b++)Tt(i,p,[I[b][0],I[b][1],I[b][2]+.012],[I[(b+1)%4][0],I[(b+1)%4][1],I[(b+1)%4][2]+.012],.014)}{let w=d[3],M=d[2];for(let I of[.22,.58]){let b=g(w,M,I);Tt(i,p,[b[0],b[1]+.03,b[2]-.03],[b[0]+.42,b[1]+.12,b[2]+.03],.009)}}}function sl(i,t,e,n){n=n||{};let s=n.w||.34,r=n.h||.14,o=n.z==null?.035:n.z;for(let a of[-1,1])A(i,N.tail(),s,r,.09,a*(t/2-s/2-.05),e,o-.02),A(i,N.amber(),s*.34,r*.42,.1,a*(t/2-s*.2-.05),e-r*.15,o-.017);i.userData.tl=[t/2-s/2-.05,e,o]}function zg(i,t,e,n){let{W:s,L:r,r:o,xr:a,xf:c,y0:l,yb:h,yd:u,yh:f}=n,d=s/2,g=o+.055,v=[];for(let D=0;D<=96;D++)v.push(D/96*r);for(let D of[a,c])for(let W of[-1,1])v.push(D+W*g*.999,D+W*g*1.001);v.push(.015,.05,r-.015,r-.05),v.sort((D,W)=>D-W);let x=(D,W,q)=>{let Y=Math.max(0,Math.min(1,(q-D)/(W-D)));return Y*Y*(3-2*Y)},p=(D,W)=>D>=W?1:Math.sqrt(Math.max(0,1-Math.pow(1-D/W,2))),S=e.rb||.5,w=e.cb||r*.7,M=D=>{let W=D<S?u+(h-u)*x(S*.5,S,D):D<w?h:h-.02-(h-.02-f)*Math.pow((D-w)/(r-w),1.25);return W-=.1*(1-p(D,.12))+.17*(1-p(r-D,.32)),W},I=D=>d*(1-.07*(1-p(D,.5))-.1*(1-p(r-D,.75))),b=D=>{let W=l+.02+.1*(1-p(D,.2))+.06*(1-p(r-D,.2)),q=0;for(let Y of[a,c]){let ht=Math.abs(D-Y);ht<g&&(W=Math.max(W,o+Math.sqrt(g*g-ht*ht)),q=1)}return W},T=26,E=[],_=[],m=[],y=(D,W)=>{let q=M(D),Y=I(D),ht=Math.min(b(D),q-.12),Rt=q-.085,H=[],et=xt=>{let Wt=(xt-l)/(Rt-l);return Y*(.955+.045*Math.sin(Math.PI*Math.min(1,Math.max(0,Wt*.95+.12)))-(Wt>.7&&Wt<.78?.006:0)-.03*x(.75,1,Wt))};for(let xt=0;xt<=14;xt++){let Wt=ht+(Rt-ht)*(xt/14);H.push([et(Wt),Wt])}let Mt=et(Rt);for(let xt=1;xt<=6;xt++){let Wt=xt/6*Math.PI/2;H.push([Mt-.1*(1-Math.cos(Wt)),Rt+.085*Math.sin(Wt)*.86])}let rt=H[H.length-1][0],Ut=H[H.length-1][1];for(let xt=1;xt<=5;xt++){let Wt=xt/5;H.push([rt*(1-Wt),Ut+.014*Math.sin(Wt*1.57)])}let wt=H.map(xt=>xt.slice()).concat(H.slice(0,-1).reverse().map(xt=>[-xt[0],xt[1]]));if(W!=null){let xt=(ht+q)/2;for(let Wt of wt)Wt[0]*=W,Wt[1]=xt+(Wt[1]-xt)*W}return wt},R=(D,W)=>{let q=y(D,W);for(let Y=0;Y<q.length;Y++)E.push(q[Y][0],q[Y][1],-D),m.push(D/2,Y/q.length);return q.length},P=0,F=0;for(let D of[0,.5,.985])P=R(0,D),F++;for(let D of v)R(D),F++;for(let D of[.985,.5,0])R(r,D),F++;for(let D=0;D<F-1;D++)for(let W=0;W<P-1;W++){let q=D*P+W,Y=q+P;_.push(q,Y,q+1,Y,Y+1,q+1)}let k=new be;k.setAttribute("position",new Kt(new Float32Array(E),3)),k.setAttribute("uv",new Kt(new Float32Array(m),2)),k.setIndex(_),k.computeVertexNormals();let B=t.clone();B.side=ee,i.add(new Z(k,B));let Q=J("chr",{color:15133164,roughness:.12,metalness:1});for(let D of[a,c]){let W=new Z(new ce(g,g,s-.16,28,1,!0,0,6.3),J("wellb",{color:723724,roughness:1,side:ee}));W.rotation.z=Math.PI/2,W.position.set(0,o,-D),W.scale.set(1,1,1),i.add(W);for(let q of[-1,1]){let Y=new Z(new me(g+.012,.014,8,30,Math.PI),B);Y.rotation.y=Math.PI/2,Y.position.set(q*(I(D)*.985),o,-D),i.add(Y)}}for(let D of[-1,1]){let W=D*(d*.992+.004);A(i,N.black(),.02,.035,r-1.5,W,l+(h-l)*.42,-r/2),A(i,Q,.024,.01,r-1.5,W,l+(h-l)*.42+.02,-r/2);for(let q of[(S+w)/2-.12,w-.92])q>S&&A(i,Q,.03,.028,.15,W-D*.01,h-.17,-q);A(i,N.amber(),.02,.045,.1,W-D*.012,h-.24,-(c-g-.12)),A(i,N.black(),.03,.09,c-a-g*2-.04,D*(d*.955),l+.05,-(a+c)/2)}}function vs(i,t,e){let n=new Pt,s=i.W||1.8,r=i.L,o=i.r||.34,a=i.xr||.86,c=r-(i.xo||.86),l=i.y0||.24,h=i.yb,u=i.yd||h,f=i.yh||h-.1,d=We(t,i.mat),g=new _e;if(g.moveTo(.12,l+.06),wo(g,a,o+.06,l),wo(g,c,o+.06,l),g.lineTo(r-.14,l+.02),g.quadraticCurveTo(r,l+.08,r,l+.24),g.lineTo(r-.02,f-.2),g.quadraticCurveTo(r-.06,f-.05,r-.4,f),g.lineTo(i.cb,h),g.lineTo(i.rb,u+.01),g.lineTo(.16,u),g.quadraticCurveTo(.02,u-.01,.02,u-.12),g.lineTo(0,l+.2),g.quadraticCurveTo(0,l+.08,.12,l+.06),zg(n,d,i,{W:s,L:r,r:o,xr:a,xf:c,y0:l,yb:h,yd:u,yh:f}),e===1)for(let v of[-.2,.2]){let x=pn(g,.2,.07,3);x.scale(1,1.006,1.002),x.translate(v,0,.005),n.add(new Z(x,N.white()))}if(e===2||e===3||e===4){let v=e===2?.2:u-.26,x=e===2?u-.28:u-.17,p=We(e===4?"#ff7a00":e===3?"#f4f4f4":"#1b1c1f",{side:ee});p.clippingPlanes=[new fn(new z(0,1,0),-v),new fn(new z(0,-1,0),x)];let S=G0.clone();S.scale(1.004,1,1.002),n.add(new Z(S,p))}A(n,N.black(),s-.16,.3,r-.5,0,l+.14,-r/2),Oi(n,s/2+.005,-a,o,.22),Oi(n,s/2+.005,-c,o,.22),i.roof!==0&&Bg(n,d,s,h-.02,i.H,i.rb,i.rt,i.ft,i.cb,i.inT||.27,i.roofM&&i.roofM()),A(n,N.trim(),s-.1,.13,.1,0,l+.17,0),sl(n,s,i.ty||u-.17,i.tl),A(n,N.plate(),.5,.12,.05,0,i.py||l+.34,.02),n.userData.pl=[0,i.py||l+.34,.05];for(let v of i.ex||[.5]){let x=new Z(new ce(.035,.035,.16,10),N.steel());x.rotation.x=Math.PI/2,x.position.set(v,l+.06,.02),n.add(x)}n.userData.ex=[(i.ex||[.5])[0],l+.06,.1];for(let v of[-1,1]){A(n,N.head(),.36,.13,.1,v*(s/2-.26),f-.2,-r+.01);let x=new Z(new Se(.1,10,8),d);x.scale.set(1.1,.75,.6),x.position.set(v*(s/2+.05),h+.08,-i.cb+.28),n.add(x)}A(n,N.grille(),s*.46,.14,.08,0,f-.22,-r+.01),A(n,N.trim(),s-.12,.16,.08,0,l+.14,-r+.02),A(n,N.plate(),.5,.11,.04,0,l+.26,-r-.03);for(let v of[-1,1])for(let x of[i.rb+.55,(i.rb+i.cb)/2+.2,i.cb-.05])A(n,N.black(),.004,h-l-.22,.014,v*(s/2+.0015),(h+l)/2+.06,-x);return i.extra&&i.extra(n,s,d),n.userData.W=s,n}function Qs(i,t,e){let n=new Pt,s=i.W,r=i.L,o=i.H,a=i.r,c=i.xr,l=r-i.xo,h=i.y0,u=We(t),f=new _e;if(f.moveTo(.06,h),wo(f,c,a+.07,h),wo(f,l,a+.07,h),f.lineTo(r-.05,h),f.lineTo(r,h+.35),f.lineTo(r-(i.nose||.05),i.wb||o*.45),f.lineTo(r-(i.nose||.05)-i.rake,o-.12),f.quadraticCurveTo(r-(i.nose||.05)-i.rake-.06,o,r-(i.nose||.05)-i.rake-.3,o),f.lineTo(.16,o),f.quadraticCurveTo(0,o,0,o-.16),f.lineTo(0,h+.08),f.lineTo(.06,h),n.add(new Z(pn(f,s,.09,4),u)),e===1)for(let v of[-.22,.22]){let x=pn(f,.2,.09,2);x.scale(1,1.004,1.001),x.translate(v,0,.005),n.add(new Z(x,N.white()))}A(n,N.black(),s-.2,.3,r-.6,0,h+.05,-r/2),Oi(n,s/2+.005,-c,a,i.ww||.24,i.dual),Oi(n,s/2+.005,-l,a,i.ww||.24);let d=(i.w0+i.w1)/2,g=i.w1-i.w0;if(i.side){let v=i.side,x=.45,p=r-(i.nose||0)-i.rake-.55,S=(p-x)/v;for(let w=0;w<v;w++)for(let M of[-1,1])A(n,N.glass(),.02,g,S-.1,M*(s/2+.002),d,-(x+S*(w+.5)))}else for(let v of[-1,1])A(n,N.glass(),.02,g,.85,v*(s/2+.002),d,-(r-(i.nose||0)-i.rake-.75));i.rw!==0&&A(n,N.glass(),s-.36,g*(i.rwh||1),.03,0,i.rwy||d,.005);{let v=i.wb||o*.45,x=r-(i.nose||.05),p=x-i.rake,S=o-.16,w=Math.atan2(x-p,S-v),M=Math.hypot(x-p,S-v),I=new Z(new ze(s-.26,M*.9,.03),N.glass());I.position.set(0,(v+S)/2,-(x+p)/2-.02),I.rotation.x=w,n.add(I)}A(n,N.black(),.012,o*.62,.02,0,o*.52,.004),A(n,N.trim(),s-.06,.2,.12,0,h+.1,0),sl(n,s,i.ty,{w:i.tw||.18,h:i.th||.36,z:.03}),A(n,N.plate(),.5,.12,.04,0,h+.32,.015),n.userData.pl=[0,h+.32,.045];for(let v of[-1,1])A(n,N.head(),.34,.18,.08,v*(s/2-.28),h+.5,-r+0),A(n,N.trim(),.1,.28,.12,v*(s/2+.12),i.w0+.2,-r+i.rake*.5+.2);return A(n,N.grille(),s*.5,.2,.06,0,h+.5,-r),A(n,N.trim(),s-.08,.2,.1,0,h+.12,-r+.03),A(n,N.plate(),.5,.11,.04,0,h+.2,-r-.04),n.userData.ex=[-s*.3,h,.05],i.extra&&i.extra(n,s,u),n.userData.W=s,n}function kg(i,t,e,n,s){let r=new _e,o=n-2.1;r.moveTo(o,.75),r.lineTo(n-.05,.5),r.lineTo(n,.8),r.lineTo(n-.06,s*.52),r.lineTo(n-.32,s-.2),r.quadraticCurveTo(n-.4,s,n-.8,s),r.lineTo(o,s),r.lineTo(o,.75),i.add(new Z(pn(r,e-.05,.1,4),t));let a=new Z(new ze(e-.4,s*.34,.12),N.glass());a.position.set(0,s*.7,-(n-.13)),a.rotation.x=.21,i.add(a);for(let c of[-1,1])A(i,N.glass(),.02,s*.26,.9,c*(e/2-.018),s*.7,-(n-1.05)),A(i,N.head(),.4,.18,.06,c*(e/2-.36),.85,-n),A(i,N.trim(),.12,.5,.12,c*(e/2+.16),s*.7,-(n-.3));A(i,N.grille(),e*.6,.6,.06,0,1.25,-n+.02),A(i,N.trim(),e,.32,.12,0,.55,-n+.03)}function fo(i,t,e){let n=new Pt,s=2.5;A(n,N.dark(),1,.25,t-1,0,.8,-t/2),Oi(n,s/2,-1.1,.5,.3,1),Oi(n,s/2,-2.25,.5,.3,1),Oi(n,s/2,-(t-1.3),.5,.3),kg(n,We(e||i),s,t,3),n.userData.W=s,A(n,N.steel(),s-.1,.12,.08,0,.52,.02);for(let r=0;r<10;r++)A(n,r%2?N.white():N.red(),(s-.1)/10,.1,.02,-s/2+.05+(r+.5)*(s-.1)/10,.52,.07);for(let r of[-1,1])A(n,N.black(),.5,.45,.03,r*(s/2-.32),.42,-.45);return sl(n,s,.74,{w:.46,h:.15,z:.05}),A(n,N.plate(),.52,.12,.04,0,.74,.03),n.userData.pl=[0,.74,.06],n.userData.ex=[-.9,.5,.1],n}var qc=(i,t)=>(e,n)=>{A(e,N.trim(),1.2,.05,.28,0,i,t),A(e,N.lbR(),.54,.13,.24,-.31,i+.08,t),A(e,N.lbB(),.54,.13,.24,.31,i+.08,t),e.userData.lb=[.31,i+.08,t+.1]},po=(i,t,e,n)=>(s,r)=>{for(let o of[-1,1])A(s,i,.012,e,n-.7,o*(r/2+.003),t,-n/2)},Vg={L:4.5,H:1.45,yb:.94,yd:.98,yh:.86,rb:.72,rt:1.35,ft:2.45,cb:3.2};function Ss(i,t,e,n){let s=[],r=[],o=[];for(let c=0;c<=t;c++)for(let l=0;l<=i;l++)s.push(...e(l/i,c/t)),r.push(c/t,l/i);for(let c=0;c<t;c++)for(let l=0;l<i;l++){let h=c*(i+1)+l,u=h+i+1;o.push(h,u,h+1,u,u+1,h+1)}let a=new be;return a.setAttribute("position",new Kt(new Float32Array(s),3)),a.setAttribute("uv",new Kt(new Float32Array(r),2)),a.setIndex(o),a.computeVertexNormals(),new Z(a,n)}var mo=(i,t)=>Math.sign(i)*Math.pow(Math.abs(i),t);function Kh(i){let t=new Pt,e=J("chr",{color:15133164,roughness:.12,metalness:1}),n=Le.enam||(Le.enam=new Ge({color:797522,roughness:.18,metalness:.35,clearcoat:1,clearcoatRoughness:.03})),s=(h,u)=>{let f=new _e;for(let d=0;d<6;d++){let g=d*Math.PI/3,v=g+Math.PI/3,x=[Math.cos(g)*h,Math.sin(g)*h*u],p=[Math.cos(v)*h,Math.sin(v)*h*u],S=.16,w=[x[0]+(p[0]-x[0])*S,x[1]+(p[1]-x[1])*S],M=[p[0]-(p[0]-x[0])*S,p[1]-(p[1]-x[1])*S],I=(d+1)*Math.PI/3+Math.PI/3,b=[Math.cos(I)*h,Math.sin(I)*h*u];d||f.moveTo(...w),f.lineTo(...M),f.quadraticCurveTo(...p,p[0]+(b[0]-p[0])*S,p[1]+(b[1]-p[1])*S)}return f},r=(h,u,f,d,g)=>{let v=new Z(new Ze(h,{depth:u,bevelEnabled:!0,bevelSize:f,bevelThickness:f,bevelSegments:4,curveSegments:10}),d);v.position.z=g,t.add(v)},o=s(1,.96);o.holes.push(s(.84,.96)),r(o,.1,.035,e,0),r(s(.86,.96),.03,.01,n,0);let a=(h,u,f,d,g)=>{let v=Math.atan2(d-u,f-h),x=-Math.sin(v)*g,p=Math.cos(v)*g,S=new _e;S.moveTo(h+x,u+p),S.lineTo(f+x,d+p),S.lineTo(f-x,d-p),S.lineTo(h-x,u-p),S.closePath(),r(S,.05,.018,l,.045)},c=.05,l=J("ylt",{color:16054008,roughness:.22,metalness:.55,emissive:9278618,emissiveIntensity:.35});for(let h of[-1,1])a(h*.68,.36,h*.48,.02,c),a(h*.31,.36,h*.48,.02,c),a(h*.48,.02,h*.48,-.4,c),a(h*.21,-.4,h*.21,.36,c),a(h*.21,.36,0,-.06,c);return t.scale.setScalar(i),t}function Hg(i,t,e,n,s){let r=J("chr",{color:15133164,roughness:.12,metalness:1}),o=new Pt;o.position.set(t,e,n),i.add(o);let a=(h,u,f,d,g)=>{let v=new Z(new ce(h,u,f,36),g);v.rotation.x=-Math.PI/2,v.position.z=d,o.add(v)};a(s*1.08,s*1.2,s*.9,s*.35,r),a(s*.96,s*.96,.01,-s*.1,J("refl",{color:15922422,metalness:1,roughness:.18})),lt(o,J("bulb",{color:16777215,emissive:16771504,emissiveIntensity:2.4}),s*.26,0,0,-s*.12);let c=new Z(new Se(s*.96,30,14,0,6.3,0,1.57),Le.lens||(Le.lens=new Ge({color:16055295,emissive:16773320,emissiveIntensity:.28,transparent:!0,opacity:.5,roughness:.04,clearcoat:1,envMapIntensity:1.8})));c.rotation.x=-Math.PI/2,c.scale.y=.42,c.position.z=-s*.1,o.add(c);let l=new Z(new me(s*1.02,s*.1,10,44),r);l.position.z=-s*.1,o.add(l)}function Gg(i,t){let e={};try{e=typeof t=="string"?JSON.parse(t):{}}catch{}let n=b=>(e.x||"").includes(b),s=new Pt,r=3.75,o=We(i,{side:ee}),a=J("chr",{color:15133164,roughness:.12,metalness:1}),c=J("rub",{color:1316118,roughness:.85}),l=b=>.5+.37*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*b-1),3.4)),.55)*(1-.1*b),h=b=>.63*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*b-1),4.5)),.42);s.add(Ss(48,60,(b,T)=>{let E=.5-.5*Math.cos(T*Math.PI),_=b*6.2832,m=l(E),y=.27+.2*Math.pow(Math.abs(2*E-1),5);return[Math.max(.001,h(E))*mo(Math.cos(_),.72),(m+y)/2+(m-y)/2*mo(Math.sin(_),.72),-r*E]},o)),A(s,N.black(),1.1,.16,2.9,0,.27,-r/2);let u=re(1024),f=u.getContext("2d"),d=re(512),g=d.getContext("2d");f.fillStyle=i,f.fillRect(0,0,1024,1024),g.fillStyle="rgb(0,95,30)",g.fillRect(0,0,512,512);let v=b=>{let T=(_,m)=>{_.beginPath();let y=b.length;for(let R=0;R<y;R++){let P=b[R],F=b[(R+1)%y],k=[(P[0]+F[0])/2,(P[1]+F[1])/2],B=b[(R+y-1)%y],Q=[(P[0]*1.7+B[0]*.3)/2,(P[1]*1.7+B[1]*.3)/2],D=[(P[0]*1.7+F[0]*.3)/2,(P[1]*1.7+F[1]*.3)/2];R?_.lineTo(Q[0]*m,Q[1]*m):_.moveTo(Q[0]*m,Q[1]*m),_.quadraticCurveTo(P[0]*m,P[1]*m,D[0]*m,D[1]*m)}_.closePath()};f.lineJoin="round",T(f,1024),f.strokeStyle="#0f1011",f.lineWidth=26,f.stroke(),f.strokeStyle="#dfe3e6",f.lineWidth=9,f.stroke();let E=f.createLinearGradient(0,0,1024,0);E.addColorStop(0,"#1a2730"),E.addColorStop(1,"#2b3d49"),f.fillStyle=E,f.fill(),T(g,512),g.fillStyle="rgb(0,12,0)",g.fill()},x=b=>b.map(T=>[T[0],1-T[1]]),p=[[.3,.09],[.3,.2],[.36,.3],[.5,.315],[.5,.075]],S=[[.535,.075],[.535,.315],[.7,.3],[.8,.12],[.8,.075]];for(let b of[p,S])v(b),v(x(b));v([[.84,.15],[.765,.34],[.765,.66],[.84,.85],[.945,.88],[.955,.5],[.945,.12]]),v([[.11,.25],[.095,.5],[.11,.75],[.225,.71],[.25,.5],[.225,.29]]),f.strokeStyle="rgba(0,0,0,.35)",f.lineWidth=3;let w=74;for(let[b,T]of[[.44,.5],[.6,.5],[.52,.42],[.52,.58]]){f.beginPath();for(let E=0;E<=6;E++){let _=E*Math.PI/3;f.lineTo(b*1024+Math.cos(_)*w*.75,T*1024+Math.sin(_)*w*.55)}f.stroke()}let M=new xe(u),I=new xe(d);M.colorSpace=se,M.flipY=I.flipY=!1,M.anisotropy=4,s.add(Ss(56,64,(b,T)=>{let E=.5-.5*Math.cos(T*Math.PI)*1,_=b*Math.PI,m=.68*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(E,1.22))),.72),y=.58*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(E,1.05))),.3),R=Math.pow(Math.sin(_),.7);return[y*mo(Math.cos(_),.62)*(1-.2*R*R),.8+m*R,-(.34+2.36*E)]},new Ge({map:M,roughnessMap:I,metalnessMap:I,roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1,side:ee})));for(let b of[-1,1]){for(let[_,m,y]of[[-.78,.56,0],[-2.98,.58,1]]){let R=new Se(1,40,26),P=R.attributes.position;for(let Q=0;Q<P.count;Q++){let D=P.getX(Q),W=P.getY(Q),q=P.getZ(Q),Y=y?-q:q;D=mo(D,.7)*.19;let ht=Y<0?1.28:.92;W=W>0?Math.pow(W,.85)*.37:W*.2,P.setXYZ(Q,D,W,q*m*ht)}R.computeVertexNormals();let F=new Z(R,o);F.position.set(b*.625,.39,_),s.add(F);let k=yt(s,c,.325,.325,.02,b*.808,.31,_,36);k.rotation.z=Math.PI/2;let B=new Z(new me(.33,.014,8,40,Math.PI),o);B.rotation.y=Math.PI/2,B.position.set(b*.81,.31,_),s.add(B),rl(s,b,b*.765,.3,_,.3,F.r?F.r:1)}A(s,c,.17,.035,1.45,b*.69,.27,-1.88),A(s,a,.012,.03,1.45,b*.778,.275,-1.88),A(s,a,.01,.014,2.5,b*.632,.69,-1.85);for(let _ of[-1.42,-2.42])A(s,c,.006,.42,.008,b*.629,.55,_);let T=A(s,a,.025,.022,.13,b*.645,.74,-1.56);if(!n(b>0?"lampR":"lampL"))Hg(s,b*.625,.62,-3.47,.115);else{let _=yt(s,N.black(),.12,.12,.08,b*.625,.62,-3.46,28);_.rotation.x=Math.PI/2}{let _=lt(s,N.amber(),.04,b*.625,.79,-3.2,.7);_.scale.z=1.6}if(!n(b>0?"lampR":"lampL")){let _=new Pt;_.position.set(b*.64,.58,-.2),s.add(_);let m=(y,R,P,F,k)=>{let B=new Z(new ce(1,1,.06,32),y);B.rotation.x=Math.PI/2,B.scale.set(R,1,P),B.position.set(0,k||0,F),_.add(B)};m(a,.078,.125,0),m(N.tail(),.062,.062,.012,-.045),m(N.amber(),.055,.045,.013,.06)}if(b<0&&n("mirror"))continue;let E=new Z(new Se(.075,18,12),a);E.scale.z=.45,E.position.set(b*.76,1,-2.36),s.add(E),Tt(s,a,[b*.57,.88,-2.3],[b*.75,.98,-2.35],.01)}if(!n("bumper"))for(let[b,T]of[[.06,1],[-r-.06,-1]]){let E=(_,m,y)=>{Tt(s,a,_,m,y),lt(s,a,y,..._),lt(s,a,y,...m)};for(let _ of[.35,.4]){E([-.62,_,b],[.62,_,b],.032);for(let m of[-1,1])E([m*.62,_,b],[m*.8,_,b-T*.16],.032)}for(let _ of[-.34,.34])E([_,.3,b+T*.02],[_,.47,b+T*.02],.03)}for(let b=0;b<7;b++)A(s,c,.42,.01,.03,0,.845-b*.004,-.3-b*.03).rotation.x=-.3;if(A(s,c,.5,.13,.03,0,.55,0),A(s,N.plate(),.46,.105,.035,0,.55,.004),e.p){let b=re(512,112),T=b.getContext("2d");T.fillStyle="#f6f5ee",T.fillRect(0,0,512,112),T.fillStyle="#0b3f9c",T.fillRect(0,0,52,112),T.fillStyle="#111",T.font="700 88px AK,Arial,sans-serif",T.textAlign="center",T.textBaseline="middle",T.fillText(e.p,284,60,430);let E=new xe(b);E.colorSpace=se;let _=new Zt({map:E,roughness:.5}),m=new Z(new He(.46,.105),_);m.position.set(0,.55,.0225),s.add(m);let y=m.clone();y.position.set(0,.47,-r-.03),y.rotation.y=Math.PI,s.add(y)}if(e.f!==0&&e.p&&(Tt(s,a,[.62,.76,-3.05],[.62,1.26,-3.05],.008),lt(s,a,.018,.62,1.27,-3.05),s.userData.fl=[.62,1.25,-3.05]),e.h){let b=[0,-.05,-.09,.07][e.h]||0;for(let T of s.children)T.type==="Group"&&Math.abs(T.position.y-.3)<.01||(T.position.y+=b)}{let b=Kh(.12);b.position.set(0,.73,-.085),b.rotation.x=-.62,s.add(b);let T=Kh(.15);T.position.set(0,.68,-r+.045),T.rotation.set(.32,Math.PI,0,"YXZ"),s.add(T)}A(s,a,.018,.012,.8,0,.845,-3.1).rotation.x=.06;for(let b of[-.28,.12])Tt(s,c,[b,.93,-2.66],[b+.3,1.02,-2.6],.008);return s.userData.pl=[0,.55,.04],s.userData.tl=[.64,.535,-.15],s.userData.ex=[.3,.25,.05],s.userData.W=1.62,s}var Ln={ax:[-1.24,1.24]};function Wg(){let i=window.AKCAR;if(!i)return;let t=atob(i.b),e=new Uint8Array(t.length);for(let d=0;d<t.length;d++)e[d]=t.charCodeAt(d);let n=new DataView(e.buffer),s=n.getUint32(0,!0),r=n.getUint32(4,!0),o=new Float32Array(s*3),a=new Float32Array(s*2),c=new Float32Array(s*3),l=new Uint16Array(r),h=8;for(let d=0;d<s*3;d++,h+=2)o[d]=n.getInt16(h,!0)/32767*2.4;for(let d=0;d<s*2;d++,h+=2)a[d]=n.getUint16(h,!0)/65535;for(let d=0;d<s;d++,h+=4)for(let g=0;g<3;g++)c[d*3+g]=(g===1?-1:1)*(n.getInt8(h+g)/127);for(let d=0;d<r;d++,h+=2)l[d]=n.getUint16(h,!0);for(let d=0;d<s;d++)o[d*3]*=-1,o[d*3+2]*=-1;for(let d=0;d<r;d+=3){let g=l[d]*3,v=l[d+1]*3,x=l[d+2]*3,p=[0,1,2].map(w=>o[v+w]-o[g+w]),S=[0,1,2].map(w=>o[x+w]-o[g+w]);if((p[1]*S[2]-p[2]*S[1])*(c[g]+c[v]+c[x])+(p[2]*S[0]-p[0]*S[2])*(c[g+1]+c[v+1]+c[x+1])+(p[0]*S[1]-p[1]*S[0])*(c[g+2]+c[v+2]+c[x+2])<0){let w=l[d+1];l[d+1]=l[d+2],l[d+2]=w}}let u=new be;u.setAttribute("position",new Kt(o,3)),u.setAttribute("normal",new Kt(c,3)),u.setAttribute("uv",new Kt(a,2)),u.setIndex(new Kt(l,1)),Ln.geo=u;let f=new Image;f.onload=()=>{Ln.img=f},f.src=i.t}function Xg(i,t,e,n,s){let r=s||Math.min(Ln.img.width,2048),o=re(r),a=o.getContext("2d",{willReadFrequently:!0});a.drawImage(Ln.img,0,0,r,r);let c=a.getImageData(0,0,r,r),l=c.data,h=re(r),u=h.getContext("2d"),f=u.createImageData(r,r),d=f.data,g=parseInt(i.slice(1),16),v=g>>16,x=g>>8&255,p=g&255,S=[[74,92,102],[34,42,48],[9,10,12]][e|0];for(let I=0;I<r;I++)for(let b=0;b<r;b++){let T=(I*r+b)*4,E=l[T],_=l[T+1],m=l[T+2],y=Math.max(E,_,m),R=Math.min(E,_,m),P=.4,F=I/r,k=b/r%.5;if(y<90&&(F>.783&&F<.868&&k>.087&&k<.146||F>.781&&F<.947&&k<.08||F>.868&&F<.947&&k>.25&&k<.37)){l[T]=v,l[T+1]=x,l[T+2]=p,d[T+1]=105,d[T+3]=255;continue}if(y<62)if(I>r*.6&&I<r*.782){let B=.8+.4*((I/r-.6)/.18);l[T]=S[0]*B,l[T+1]=S[1]*B,l[T+2]=S[2]*B,P=.06}else P=.8;else if(R>158)P=.2;else if(E>_+14&&E>m+24)t?(l[T]=v,l[T+1]=x,l[T+2]=p):P=.95;else{let B=(E*.3+_*.59+m*.11)/141;t&&(B=1+(B-1)*.25),l[T]=Math.min(255,v*B),l[T+1]=Math.min(255,x*B),l[T+2]=Math.min(255,p*B),t||(P=.5)}d[T]=0,d[T+1]=P*255,d[T+2]=0,d[T+3]=255}if(n)for(let I=Math.round(r*.338);I<r*.503;I++)for(let b=Math.round(r*.352);b<r*.636;b++){let T=(I*r+b)*4,E=16+14*Math.sin(I*.07);l[T]=E+8,l[T+1]=E+3,l[T+2]=E,d[T+1]=235}a.putImageData(c,0,0),u.putImageData(f,0,0),a.fillStyle=i,a.fillRect(0,r*.94,r*.215,r*.06);let w=new xe(o),M=new xe(h);return w.colorSpace=se,w.flipY=M.flipY=!1,w.anisotropy=4,[w,M]}var qg=()=>J("gold",{color:13210927,roughness:.3,metalness:.9}),vo=()=>J("gun",{color:2829875,roughness:.32,metalness:.9}),js=()=>J("chr",{color:15133164,roughness:.12,metalness:1});function rl(i,t,e,n,s,r,o){let a=new Pt,c=.2,l=new Z(new me(r-.075,.078,12,40),N.tyre());l.scale.z=1.25,a.add(l);let h=new Z(new ce(r,r,c*.72,40,1,!0),N.tyre());h.rotation.x=Math.PI/2,a.add(h);let u=r-.115,f=[N.steel(),js(),J("alu",{color:12896718,roughness:.25,metalness:.9}),qg(),vo(),N.white()][o]||N.steel(),d=.07,g=new Z(new In(u,32),N.black());g.position.z=.02,a.add(g);let v=new Z(new me(u,.014,8,40),o===3?js():f);v.position.z=d+.012,a.add(v);let x=new Z(new ce(u,u*.96,.09,40,1,!0),new Zt({color:o===4?2435116:10133670,metalness:.9,roughness:.35,side:ee}));x.rotation.x=Math.PI/2,x.position.z=.045,a.add(x);let p=(S,w,M,I)=>{let b=new Z(new ce(S,w,M,28),I);b.rotation.x=Math.PI/2,b.position.z=d+M/2-.02,a.add(b)};if(o<2){let S=new Z(new In(u,40),o?js():J("jt",{color:9278104,roughness:.45,metalness:.7}));S.position.z=d-.01,a.add(S);for(let M=0;M<(o?24:10);M++){let I=M/(o?24:10)*6.283,b=A(a,N.black(),o?.008:.034,o?.05:.026,.006,Math.cos(I)*u*.82,Math.sin(I)*u*.82,d-.004);b.rotation.z=I-Math.PI/2}let w=new Z(new Se(u*.52,28,14,0,6.3,0,1.57),js());w.rotation.x=Math.PI/2,w.scale.y=.4,w.position.z=d,a.add(w)}else{let S=o===2||o===5?5:o===4?10:14;for(let w=0;w<S;w++){let M=w/S*6.283;if(o===3)for(let I of[-1,1]){let b=A(a,f,.012,u*.98,.022,Math.cos(M)*u*.52,Math.sin(M)*u*.52,d);b.rotation.z=M-Math.PI/2+I*.32}else{let I=A(a,f,o===4?.022:.052,u*.98,.03,Math.cos(M)*u*.5,Math.sin(M)*u*.5,d);I.rotation.z=M-Math.PI/2}}p(u*.24,u*.28,.045,f),p(u*.12,u*.12,.055,N.dark())}a.rotation.y=t*Math.PI/2,a.position.set(e,n,s),i.add(a)}function Yg(i,t){let e={};try{e=typeof t=="string"?JSON.parse(t):{}}catch{}let n=new Pt,s=new Pt;s.rotation.y=Math.PI,s.position.z=-2.19,n.add(s);let r=Ln.l=Ln.l||[];for(;r.length>(e.q?5:3);)r.shift().forEach(m=>m.dispose());let o=[0,-.05,-.1,.07][e.h|0]||0,[a,c]=Xg(i,e.w,e.t,(e.x||"").includes("door"),e.q),l=(r.push([a,c]),0||new Ge({map:a,roughnessMap:c,roughness:1,metalness:.08,clearcoat:e.w?1:.35,clearcoatRoughness:e.w?.05:.3,envMapIntensity:1.1})),h=m=>(e.x||"").includes(m),u=Ln.geo.clone();if(h("mirror")){let m=u.index.array,y=u.attributes.position,R=[];for(let P=0;P<m.length;P+=3)[0,1,2].every(F=>y.getX(m[P+F])>.7&&y.getY(m[P+F])>.88&&y.getZ(m[P+F])>.1)||R.push(m[P],m[P+1],m[P+2]);u.setIndex(R)}let f=new Pt;f.position.y=o,s.add(f);let d=new Z(u,l);f.add(d),d.updateMatrixWorld(!0);let g=new oo,v=(m,y)=>(g.set(new z(m[0],m[1]+o,m[2]),new z(...y)),d.raycast(g,v.h=[]),v.h.sort((R,P)=>R.distance-P.distance),v.h[0]&&v.h[0].point);f.updateMatrix(),d.matrixWorld.makeTranslation(0,o,0);let x=js(),p=We(i),S=.6,w=.645,M=v([S,w,4],[0,0,-1]),I=M?M.z:2.08;for(let m of[-1,1]){if(h(m>0?"lampL":"lampR")){let Q=yt(f,N.black(),.13,.11,.05,m*S,w,I+.004,30);Q.rotation.x=Math.PI/2,Tt(f,N.red(),[m*S,w,I+.02],[m*S-.04,w-.12,I+.06],.006);continue}let y=new Pt;y.position.set(m*S,w,I),f.add(y);let R=(Q,D,W,q,Y)=>{let ht=new Z(new ce(Q,D,W,40),Y);return ht.rotation.x=Math.PI/2,ht.position.z=q,y.add(ht),ht};R(.135,.15,.13,-.03,x),R(.118,.118,.02,.028,J("refl",{color:15922422,metalness:1,roughness:.18}));let P=new Z(new Se(.034,16,12),J("bulb",{color:16777215,emissive:16771504,emissiveIntensity:2.4}));P.position.z=.04,y.add(P);let F=new Z(new Se(.118,32,16,0,6.3,0,1.57),Le.lens||(Le.lens=new Ge({color:16055295,emissive:16773320,emissiveIntensity:.28,transparent:!0,opacity:.5,roughness:.04,clearcoat:1,envMapIntensity:1.8})));F.rotation.x=Math.PI/2,F.scale.y=.42,F.position.z=.034,y.add(F);for(let Q=-4;Q<=4;Q++)A(y,N.white(),.003,2*Math.sqrt(.0125-Q*Q*6e-4),.004,Q*.024,0,.036);let k=new Z(new me(.127,.014,10,48),x);k.position.z=.036,y.add(k);let B=v([m*.62,.44,4],[0,0,-1]);B&&(A(f,x,.2,.062,.03,m*.6,.462,B.z+.004),A(f,N.amber(),.18,.045,.04,m*.6,.462,B.z+.008))}{let m=v([0,w,4],[0,0,-1]),y=Math.max(I,m?m.z:0)+.02;A(f,N.black(),.92,.2,.05,0,w,y-.02);for(let F=0;F<6;F++)A(f,x,.9,.009,.02,0,w-.085+F*.034,y+.008);for(let F of[-.104,.104])A(f,x,.94,.016,.04,0,w+F,y);for(let F of[-.465,.465])A(f,x,.014,.22,.04,F,w,y);let R=new Z(new ce(.045,.045,.02,24),N.red());R.rotation.x=Math.PI/2,R.position.set(0,w,y+.02),f.add(R);let P=new Z(new me(.047,.007,8,28),x);P.position.set(0,w,y+.03),f.add(P)}let b=.735,T=v([.52,b,-4],[0,0,1]),E=T?T.z:-2.12;for(let m of[-1,1]){let y=new Pt,R=v([m*.48,b,-4],[0,0,1]),P=v([m*.7,b,-4],[0,0,1]);if(y.position.set(m*.6,b,R&&P?(R.z+P.z)/2-.008:E),y.rotation.y=R&&P?-Math.atan2((P.z-R.z)*m,.22):0,f.add(y),h(m>0?"lampL":"lampR")){A(y,N.black(),.3,.24,.03,0,0,.004),Tt(y,N.red(),[.02,0,-.01],[.06,-.15,-.05],.006),Tt(y,N.yellow(),[-.03,.02,-.01],[-.05,-.12,-.04],.006);continue}let F=J("tlb",{color:1052947,roughness:.35}),k=.32,B=.262,Q=(D,W,q,Y,ht)=>{let Rt=new _e,H=.022;Rt.moveTo(-D/2+H,-W/2),Rt.lineTo(D/2-H,-W/2),Rt.quadraticCurveTo(D/2,-W/2,D/2,-W/2+H),Rt.lineTo(D/2,W/2-H),Rt.quadraticCurveTo(D/2,W/2,D/2-H,W/2),Rt.lineTo(-D/2+H,W/2),Rt.quadraticCurveTo(-D/2,W/2,-D/2,W/2-H),Rt.lineTo(-D/2,-W/2+H),Rt.quadraticCurveTo(-D/2,-W/2,-D/2+H,-W/2);let et=new Z(new Ze(Rt,{depth:q,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:3}),Y);et.position.z=ht-q,y.add(et)};Q(k,B,.06,x,.012),Q(k-.022,B-.022,.07,F,.012),A(y,x,k-.03,.012,.02,0,.002,-.066);for(let[D,W]of[[1,J("am2",{color:14707208,emissive:16738816,emissiveIntensity:.32,roughness:.14})],[-1,J("rd3",{color:11603218,emissive:14685200,emissiveIntensity:.4,roughness:.14})]]){let q=D*.0605,Y=k-.04,ht=.1;A(y,W,Y,ht,.03,0,q,-.064);for(let H=1;H<7;H++)A(y,W,Y,.004,.007,0,q-ht/2+H*ht/7,-.081);let Rt=lt(y,new Zt({color:D>0?16756832:16734794,emissive:D>0?16751152:16724e3,emissiveIntensity:.5,roughness:.3}),.032,m*-.02,q,-.066);Rt.scale.z=.5;for(let H of[-1,1]){let et=yt(y,x,.006,.006,.01,H*Y/2-H*.014,q,-.082,10);et.rotation.x=Math.PI/2}}}{let m=v([0,.82,-4],[0,0,1]);m&&A(f,x,.62,.018,.02,0,.83,m.z-.004)}{let m=v([0,.62,-4],[0,0,1]),y=(m?m.z:E)-.012;A(f,x,.54,.132,.014,0,.62,y);let R=re(512,112),P=R.getContext("2d");P.fillStyle="#f6f5ee",P.fillRect(0,0,512,112),P.fillStyle="#0b3f9c",P.fillRect(0,0,52,112),P.fillStyle="#fff",P.font="700 26px sans-serif",P.textAlign="center",P.fillText("TR",26,98),P.fillStyle="#111",P.font="700 88px AK,Arial,sans-serif",P.textBaseline="middle",P.fillText(e.p||"34 QS 124",284,60,430);let F=new xe(R);F.colorSpace=se,F.anisotropy=8;let k=new Zt({map:F,roughness:.5});{let B=new Z(new He(.52,.114),k);B.position.set(0,.62,y-.018),B.rotation.y=Math.PI,f.add(B);let Q=v([0,.5,4],[0,0,-1]),D=new Z(new He(.5,.11),k);D.position.set(0,.475,Math.max(2.24,(Q?Q.z:2.1)+.03)),f.add(D)}Ln.pz=-y-0,n.userData.pl=[0,.62+o,-2.19-y+.02],n.userData.tl=[.6,b-.06+o,-2.19-E+.03],n.userData.ta=[.6,b+.06+o,-2.19-E+.03]}if(!e.b&&!h("bumper"))for(let[m,y]of[[2.19,1],[-2.2,-1]]){let R=(P,F,k)=>{Tt(f,x,P,F,k);for(let B of[P,F])lt(f,x,k,...B)};for(let P of[.35,.405]){R([-.74,P,m],[.74,P,m],.034);for(let F of[-1,1])R([F*.74,P,m],[F*.845,P,m-y*.09],.034),R([F*.845,P,m-y*.09],[F*.86,P,m-y*.36],.032)}A(f,N.black(),1.46,.016,.02,0,.378,m+y*.028);for(let P of[-.36,.36])R([P,.31,m+y*.02],[P,.47,m+y*.02],.032)}if(e.b===1&&!h("bumper"))for(let[m,y]of[[2.17,1],[-2.18,-1]])A(f,p,1.66,.2,.13,0,.37,m),A(f,N.black(),1.1,.075,.14,0,.36,m+y*.004),A(f,p,1.72,.03,.24,0,.255,m+y*.04);if(e.b===2&&!h("bumper"))for(let[m,y]of[[2.17,1],[-2.18,-1]]){for(let R of[.34,.5])Tt(f,vo(),[-.62,R,m+y*.05],[.62,R,m+y*.05],.03);for(let R of[-.55,-.2,.2,.55])Tt(f,vo(),[R,.3,m+y*.05],[R,y>0?.62:.52,m+y*.05],.022)}{let m=e.e>=2?[-.5,-.4,.4,.5]:e.e===1?[.4,.5]:[.45],y=e.e?.045:.028;for(let R of m){let P=new Z(new ce(y,y,.22,20,1,!0),new Zt({color:13817562,metalness:1,roughness:.2,side:ee}));P.rotation.x=Math.PI/2,P.position.set(-R,.235,-2.2),f.add(P);let F=new Z(new In(y*.9,18),N.black());F.rotation.y=Math.PI,F.position.set(-R,.235,-2.28),f.add(F)}n.userData.ex=[m[m.length-1],.235+o,.12]}if(e.s===1){let m=A(f,p,1.34,.035,.2,0,.985,-2.03);m.rotation.x=.28}if(e.s===2){let m=A(f,p,1.5,.035,.3,0,1.2,-2);m.rotation.x=.12;for(let y of[-.52,.52])A(f,vo(),.03,.26,.16,y,1.07,-1.97);for(let y of[-.76,.76])A(f,p,.025,.14,.32,y,1.2,-2)}if(e.o){A(f,N.black(),1.2,.03,.95,0,.9+.02,.98+.47),A(f,N.dark(),.5,.12,.6,.05,.9+.06,.98+.45),A(f,N.red(),.32,.06,.4,.05,.9+.14,.98+.42);let R=yt(f,N.trim(),.13,.13,.07,-.05,.9+.2,.98+.45,24);A(f,N.blue(),.2,.13,.16,-.42,.9+.07,.98+.25),Tt(f,N.black(),[.25,.9+.1,.98+.2],[.45,.9+.08,.98+.8],.022);let P=new Pt;P.position.set(0,.9+.03,.98),P.rotation.x=-.95,f.add(P),A(P,p,1.24,.03,1,0,0,.5),A(P,N.black(),1.12,.01,.88,0,-.022,.5),Tt(f,N.steel(),[.5,.9,.98+.75],[.5,.9+.62,.98+.5],.01)}let _=1.41;if(e.k){let m=N.steel();for(let y of[-.5,.5]){A(f,m,.03,.03,1.15,y,_+.09,.15);for(let R of[-.35,.65])A(f,m,.03,.12,.03,y,_+.03,R)}for(let y=0;y<6;y++)A(f,m,1,.02,.03,0,_+.09,-.4+y*.22)}if(e.k===2){let m=N.steel();A(f,J("suit1",{color:8011554,roughness:.6,normalMap:gt(ut.plas,2,1)}),.62,.24,.42,.14,_+.22,-.1);for(let R of[-.04,.32])A(f,m,.026,.25,.44,R,_+.22,-.1);A(f,J("suit2",{color:3104099,roughness:.6}),.46,.18,.36,.1,_+.43,-.1);let y=new Z(new ce(.11,.11,.8,18),J("mat",{color:13209391,roughness:.9}));y.rotation.z=Math.PI/2,y.position.set(0,_+.21,.36),f.add(y)}if(e.f!==0){let y=.86,R=.66,P=new z;g.set(new z(R,3,1.72),new z(0,-1,0)),v.h=[],d.raycast(g,v.h),v.h.sort((F,k)=>F.distance-k.distance),v.h[0]&&(y=v.h[0].point.y-o);for(let F of[-1])Tt(f,x,[F*R,y-.02,1.72],[F*R,y+.5,1.72],.008),lt(f,x,.018,F*R,y+.51,1.72),yt(f,x,.02,.028,.03,F*R,y+.01,1.72);n.userData.fl=[R,y+o+.49,-2.19-1.72]}for(let m of[-1,1])for(let y of Ln.ax)rl(s,m,m*.735,.3,y,.3,e.r|0);{let m=new Z(new ze(1.45,.12,3.6),N.black());m.position.set(0,.28,0),f.add(m)}return n.userData.W=1.72,n}function Mo(i,t,e){let n=r0("sed",window.AKSED);if(!n)return vs(Vg,i,t);let s=new Pt,r=1.72,o=We(i,{vertexColors:!0,side:ee});for(let u of n)s.add(new Z(u.g,u.mat==="boya"?o:tl(u.mat)));let a=7;for(let u of i)a=(a*31+u.charCodeAt(0))%99991;let c=["34","06","35","16","07","32","09"][a%7]+" "+"ABDEFGHKLMN"[a%11]+"AKRTZ"[a%5]+" "+(100+a%890),l=new Z(new He(.5,.11),new Zt({map:o0(c),roughness:.5}));l.position.set(0,.62,.034),s.add(l);let h=l.clone();if(h.rotation.y=Math.PI,h.position.set(0,.4,-4.452),s.add(h),t===1)for(let u of[-.2,.2])A(s,N.white(),.16,.004,.62,u,.862,-.4);return e&&e(s,r),s.userData.tl=[.555,.665,.05],s.userData.ta=[.685,.665,.05],s.userData.pl=[0,.62,.04],s.userData.ex=[.46,.235,.12],s.userData.W=r,s}function Zg(i,t){let e=window.AKCAN,n=r0("can",e);if(!n)return Mo(i);let s={};try{s=typeof t=="string"?JSON.parse(t):{}}catch{}let r=g=>(s.x||"").includes(g),o=new Pt,a=new Pt,c=1.76,l=We(i,{vertexColors:!0,side:ee,clearcoatRoughness:.04});o.add(a),a.position.y=[0,-.05,-.08,.07][s.h|0]||0;let h=[.725,.725,.715,.715],u=[[1,-.83],[-1,-.83],[1,-3.24],[-1,-3.24]],f=u.map(([g,v],x)=>[g*h[x],.315,v,g>0?0:Math.PI]),d=(g,v)=>Le["ci"+g]||(Le["ci"+g]=new Zt(Object.assign({map:So(e.im[g]),roughness:.3,side:ee,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:!1},v)));for(let g of n){let v=g.name;if(g.wh){s.r|0||Ts(o,g.g,tl(g.mat),f);continue}if(r("bumper")&&v.startsWith("tampon")||r("mirror")&&/^ayna.*L$/.test(v)||r("lampL")&&/^(stop|far_cam)L$/.test(v)||r("lampR")&&/^(stop|far_cam)R$/.test(v)||r("door")&&v==="kapi_sol")continue;let x=g.mat==="boya"?l:g.mat==="numara"||g.mat==="serit"?d(g.mat):g.mat==="plaka"?new Zt({map:s.p?o0(s.p):So(e.im.plaka),roughness:.4,side:ee}):tl(g.mat);a.add(new Z(g.g,x))}if(s.r|0)for(let[g,v]of u)rl(o,g,g*.725,.315,v,.315,s.r|0);if(s.f!==0&&s.p){let g=J("chr",{color:15133164,roughness:.12,metalness:1});Tt(a,g,[.66,.76,-3.2],[.66,1.26,-3.2],.008),lt(a,g,.018,.66,1.27,-3.2),o.userData.fl=[.66,1.25+a.position.y,-3.2]}return o.userData.tl=[.44,.69,-.03],o.userData.pl=[0,.475,.03],o.userData.ex=[.48,.275,.02],o.userData.W=c,o}var Jg={sedan:(i,t)=>Mo(i,t),canavar:(i,t)=>Zg(i,t),emektar:(i,t)=>Yg(i,t),tosba:(i,t)=>Gg(i,t),taxi:(i,t)=>Mo(i,t,e=>{let n=re(256,80),s=n.getContext("2d");s.fillStyle="#ffc20e",s.fillRect(0,0,256,80),s.fillStyle="#111",s.font="700 64px AK,Arial,sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("TAKS\u0130",128,44);let r=new xe(n);r.colorSpace=se;let o=new Zt({map:r,emissive:16777215,emissiveMap:r,emissiveIntensity:.55});A(e,N.black(),.6,.03,.2,0,1.44,-1.85);let a=A(e,o,.54,.17,.14,0,1.54,-1.85),c=[],l=[],h=[];for(let u=0;u<40;u++)for(let f of[-1,1])for(let d of[0,1])((u+d)%2?l:h).push([f*.845,.565+d*.05,-1.32-u*.0425]);Ts(e,new ze(.012,.05,.0425),N.black(),l),Ts(e,new ze(.012,.05,.0425),N.yellow(),h)}),police:(i,t)=>Mo(i,t,e=>{qc(1.46,-1.9)(e,1.7);for(let n of[-1,1])A(e,N.blue(),.012,.13,1.66,n*.845,.61,-2.16);A(e,N.blue(),.6,.004,.62,0,.862,-.4)}),hatch:(i,t)=>vs({L:3.9,W:1.72,H:1.47,yb:.94,yd:.96,yh:.88,rb:.16,rt:.55,ft:2,cb:2.8,xr:.68,xo:.76,ty:.86,tl:{w:.24,h:.24}},i,t),sport:(i,t)=>vs({L:4.4,W:1.9,H:1.2,y0:.2,yb:.8,yd:.86,yh:.68,rb:.5,rt:1.55,ft:2.2,cb:3.05,r:.35,inT:.34,ty:.72,tl:{w:.6,h:.07},ex:[-.42,-.3,.3,.42],extra:(e,n,s)=>{A(e,s,n-.16,.04,.26,0,1.03,-.14);for(let r of[-.6,.6])A(e,N.black(),.05,.16,.12,r,.94,-.16);A(e,N.black(),n-.4,.12,.12,0,.27,.03)}},i,t),cabrio:(i,t)=>vs({L:4.3,W:1.86,H:1.25,y0:.21,yb:.84,yd:.88,yh:.74,rb:1.2,rt:1,ft:1,cb:3,roof:0,ty:.74,tl:{w:.5,h:.09},ex:[-.45,.45],extra:(e,n)=>{A(e,N.black(),n-.3,.06,1.75,0,.86,-2.05);for(let r of[-.4,.4]){let o=J("seat",{color:9067062,roughness:.6});A(e,o,.52,.42,.16,r,1.03,-1.6),A(e,o,.28,.16,.12,r,1.3,-1.58)}let s=new Z(new ze(n-.3,.42,.03),new Ge({color:10469588,transparent:!0,opacity:.45,roughness:.05}));s.position.set(0,1.03,-2.95),s.rotation.x=-.55,e.add(s)}},i,t),suv:(i,t)=>vs({L:4.7,W:1.92,H:1.82,y0:.36,yb:1.12,yd:1.14,yh:1.06,rb:.12,rt:.35,ft:2.45,cb:3.25,r:.4,xr:.9,xo:.92,inT:.2,ty:1,tl:{w:.2,h:.4},extra:(e,n)=>{for(let r of[-.62,.62])A(e,N.steel(),.05,.05,1.9,r,1.95,-1.4);let s=new Z(new ce(.34,.34,.2,24),[N.tyre(),N.dark(),N.dark()]);s.rotation.x=Math.PI/2,s.position.set(0,.98,.12),e.add(s)}},i,t),pickup:(i,t)=>vs({L:5.2,W:1.9,H:1.78,y0:.36,yb:1.08,yd:1.1,yh:1.02,rb:1.95,rt:2.05,ft:3,cb:3.75,r:.4,xr:1.05,xo:.95,inT:.2,ty:.92,tl:{w:.18,h:.32},extra:(e,n)=>{A(e,N.black(),n-.3,.05,1.6,0,1.11,-1.02);let s=J("cargo",{color:10119996,roughness:.8,normalMap:gt(ut.bark,1,1)});A(e,s,.8,.45,.7,-.3,1.32,-1.4),A(e,s,.55,.3,.55,.5,1.25,-1)}},i,t),van:(i,t)=>Qs({L:5,W:2,H:2.3,r:.36,xr:.95,xo:.95,y0:.32,rake:.75,nose:.65,wb:1.2,w0:1.35,w1:1.92,ty:1.15,th:.5},i,t),minibus:(i,t)=>Qs({L:5.8,W:2.05,H:2.5,r:.38,xr:1.2,xo:1,y0:.34,rake:.7,nose:.4,wb:1.25,w0:1.4,w1:2.1,side:4,ty:1.1,th:.5,extra:(e,n)=>{po(N.blue(),1,.1,5.8)(e,n),A(e,N.yellow(),.9,.18,.1,0,2.56,-5)}},i,t),ambulance:(i,t)=>Qs({L:5.8,W:2.1,H:2.6,r:.38,xr:1.1,xo:1,y0:.34,rake:.7,nose:.55,wb:1.25,w0:1.45,w1:2.05,ty:1.2,th:.5,extra:(e,n)=>{po(N.red(),1.12,.22,5.8)(e,n),A(e,N.red(),n-.5,.16,.02,0,1.12,.012),A(e,N.red(),.36,.12,.02,.55,.86,.013),A(e,N.red(),.12,.36,.02,.55,.86,.013),qc(2.62,-.35)(e,n)}},i,t),bus:(i,t)=>Qs({L:10,W:2.5,H:3.1,r:.5,xr:2.6,xo:2.4,y0:.36,rake:.2,nose:.05,wb:1.2,w0:1.35,w1:2.5,side:7,ww:.3,dual:1,ty:1,tw:.22,th:.5,rwh:.7,rwy:2.1,extra:(e,n)=>{A(e,N.grille(),1.5,.6,.03,0,1.1,.01),A(e,N.black(),1.4,.22,.03,0,2.78,.006),A(e,N.yellow(),.7,.12,.035,0,2.78,.008)}},i,t),coach:(i,t)=>Qs({L:10.5,W:2.5,H:3.55,r:.5,xr:2.8,xo:2.5,y0:.36,rake:.5,nose:.05,wb:1.4,w0:1.75,w1:2.95,side:6,ww:.3,dual:1,ty:1.05,tw:.24,th:.62,rwh:.8,rwy:2.5,extra:(e,n)=>{po(N.white(),1.2,.2,10)(e,n),A(e,N.grille(),1.6,.55,.03,0,1,.01)}},i,t),truck:(i,t)=>{let e=fo(i,9),n=2.5,s=We(i,{roughness:.55,clearcoat:.3,normalMap:gt(ut.corr,5,1),normalScale:new st(1.2,1.2)}),r=We(i,{roughness:.5,clearcoat:.4});A(e,s,n,2.85,6.6,0,2.38,-3.32),A(e,r,n-.06,2.75,.05,0,2.38,0);for(let o of[-.72,-.32,.32,.72])Tt(e,N.steel(),[o,1.05,.05],[o,3.7,.05],.022),A(e,N.dark(),.2,.06,.05,o+(o<0?.08:-.08),1.75,.05);A(e,N.black(),.02,2.7,.02,0,2.38,.03);for(let o of[-1.2,1.2])A(e,N.steel(),.07,2.85,.07,o,2.38,0);A(e,N.steel(),n,.08,.07,0,3.78,0);for(let o of[-1,0,1])A(e,N.amber(),.14,.05,.05,o,3.84,0);if(t===1)for(let o of[-.5,.5])A(e,N.white(),.3,2.7,.02,o,2.38,.028);return t===2&&A(e,N.trim(),n-.06,1.1,.02,0,1.6,.028),e},tanker:i=>{let t=fo(i,9),e=new Z(new ce(1.2,1.2,6.4,40),J("tank",{color:13948890,metalness:.85,roughness:.25,normalMap:gt(ut.flake,3,1)}));e.rotation.x=Math.PI/2,e.position.set(0,2.2,-3.25),t.add(e);let n=new Z(new Se(1.2,32,16),e.material);n.scale.z=.25,n.position.set(0,2.2,-.05),t.add(n);let s=new Z(new me(1.2,.05,8,40),We(i));s.position.set(0,2.2,-.05),t.add(s),A(t,We("#e8590c"),.6,.4,.03,0,1.7,.26);for(let r of[-.22,.22])Tt(t,N.steel(),[r+.7,1,.3],[r+.5,3.3,.1],.025);return t},garbage:i=>{let t=fo(i,7.5),e=We(i,{roughness:.55,clearcoat:.3});A(t,e,2.45,2.3,4.6,0,2.2,-2.8);let n=new _e;n.moveTo(-.15,.8),n.lineTo(.75,.8),n.lineTo(.75,3.35),n.lineTo(.35,3.35),n.quadraticCurveTo(-.15,2.8,-.15,1.9),n.lineTo(-.15,.8),t.add(new Z(pn(n,2.45,.05,2),e)),A(t,N.black(),1.9,.9,.1,0,1.35,.14);for(let s of[-1.05,1.05])A(t,N.yellow(),.1,1.5,.06,s,1.6,.17);return t},fire:i=>{let t=fo(i,8),e=We(i);A(t,e,2.48,2,5.3,0,2,-2.75),A(t,N.steel(),2.1,1.3,.04,0,1.9,0);for(let n=0;n<6;n++)A(t,N.dark(),2.05,.02,.05,0,1.4+n*.2,.01);for(let n of[-.35,.35])A(t,N.steel(),.07,.09,5,n,3.15,-2.6);for(let n=0;n<10;n++)A(t,N.steel(),.7,.05,.05,0,3.15,-.3-n*.5);po(N.white(),1.4,.16,5.6)(t,2.48),qc(3.05,-7)(t,2.5),t.userData.lb=[.95,2.85,.02];for(let n of[-1,1])A(t,n<0?N.lbR():N.lbB(),.26,.16,.1,n*.95,2.85,0);return t}};function ke(i,t,e,n,s,r,o,a){let c=new io(e,3),l=c.attributes.position,h=new z,u=Ue(o),f=[u()*6,u()*6,u()*6];for(let g=0;g<l.count;g++){h.fromBufferAttribute(l,g);let v=1+.13*Math.sin(h.x*7/e+f[0])*Math.sin(h.y*6/e+f[1])+.1*Math.sin(h.z*9/e+f[2]);h.multiplyScalar(v),l.setXYZ(g,h.x,h.y*(a||1),h.z)}c.computeVertexNormals();let d=new Z(c,t);d.position.set(n,s,r),i.add(d)}var fi=i=>new Zt({color:i,roughness:.95,map:gt(ut.leafC,3,3,!0),normalMap:gt(ut.leaf,3,3),normalScale:new st(1.6,1.6),envMapIntensity:.5}),cn=()=>J("bark",{color:7031862,roughness:.95,normalMap:gt(ut.bark,1,2),normalScale:new st(1.5,1.5)}),Yc={},go=new z;function $g(i){if(Yc[i])return Yc[i];let t=256,e=re(t),n=e.getContext("2d"),s=Ue(i==="n"?5:77);if(n.lineCap="round",i==="n")for(let o=0;o<5;o++){let a=24+o*50,c=o%2?1:-1;n.strokeStyle="#5b4a35",n.lineWidth=4,n.beginPath(),n.moveTo(8,a),n.quadraticCurveTo(128,a+10*c,248,a+6),n.stroke();for(let l=0;l<95;l++){let h=l/95,u=10+h*236,f=a+9*c*Math.sin(h*3),d=24*(1-h*.45)*(.8+s()*.4),g=.62+s()*.5;for(let v of[-1,1])n.strokeStyle=`rgb(${205*g},${235*g},${200*g})`,n.lineWidth=2.6,n.beginPath(),n.moveTo(u,f),n.lineTo(u+d*.55,f+v*d*.85),n.stroke()}}else{for(let o=0;o<9;o++)n.strokeStyle="#6a5338",n.lineWidth=3,n.beginPath(),n.moveTo(128,128),n.quadraticCurveTo(128+(s()-.5)*120,128+(s()-.5)*120,128+Math.cos(o*.7)*105,128+Math.sin(o*.7)*105),n.stroke();for(let o=0;o<120;o++){let a=s()*6.3,c=Math.sqrt(s())*108,l=128+Math.cos(a)*c,h=128+Math.sin(a)*c,u=15+s()*11,f=.55+s()*.55,d=a+(s()-.5)*2;n.save(),n.translate(l,h),n.rotate(d),n.fillStyle=`rgb(${232*f},${250*f},${205*f})`,n.beginPath(),n.moveTo(-u,0),n.quadraticCurveTo(-u*.2,-u*.62,u,0),n.quadraticCurveTo(-u*.2,u*.62,-u,0),n.fill(),n.strokeStyle="rgba(60,75,40,.35)",n.lineWidth=1.2,n.beginPath(),n.moveTo(-u,0),n.lineTo(u*.8,0),n.stroke(),n.restore()}}let r=new xe(e);return r.colorSpace=se,r.anisotropy=4,Yc[i]=r}var ws=(i,t)=>J("lf"+i+(t||""),{map:$g(t||"b"),color:i,alphaTest:.42,side:ee,roughness:.85,envMapIntensity:.45,vertexColors:!0});function er(i,t,e,n,s,r){let o=[],a=[],c=[],l=[],h=[],u=Ue(r),f=new z,d=new z,g=new z,v=new z,x=0,p=0,S=1e9,w=-1e9;for(let T of e)x+=T[0]/e.length,p+=T[1]/e.length,S=Math.min(S,T[1]-T[4]),w=Math.max(w,T[1]+T[4]);let M=e.map(T=>T[3]*T[4]),I=M.reduce((T,E)=>T+E,0);for(let T=0;T<n;T++){let E=0,_=u()*I;for(;_>M[E]&&E<e.length-1;)_-=M[E++];let m=e[E],y=u()*6.283,R=Math.acos(2*u()-1),P=.62+.42*Math.sqrt(u());g.set(Math.sin(R)*Math.cos(y),Math.cos(R),Math.sin(R)*Math.sin(y));let F=m[0]+g.x*m[3]*P,k=m[1]+g.y*m[4]*P,B=m[2]+g.z*m[5]*P;v.set(g.x+(u()-.5)*1.5,g.y+(u()-.5)*1.5,g.z+(u()-.5)*1.5+.35).normalize(),f.set(0,1,0).cross(v),f.lengthSq()<.01&&f.set(1,0,0),f.normalize(),d.crossVectors(v,f);let Q=u()*6.3,D=Math.cos(Q),W=Math.sin(Q),q=s*(.7+u()*.6),Y=o.length/3,ht=F-x*.6-m[0]*.4,Rt=k-p+.35*(w-S)*.5,H=B-m[2]*.4;g.set(ht,Rt,H).normalize();let et=.5+.5*Math.min(1,(P-.55)*2)*(.62+.38*(k-S)/(w-S))+(u()-.5)*.14;for(let[Mt,rt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Ut=(Mt*D-rt*W)*q,wt=(Mt*W+rt*D)*q;o.push(F+f.x*Ut+d.x*wt,k+f.y*Ut+d.y*wt,B+f.z*Ut+d.z*wt),a.push(g.x,g.y,g.z),c.push((Mt+1)/2,(rt+1)/2),l.push(et,et,et*.96)}h.push(Y,Y+1,Y+2,Y,Y+2,Y+3)}let b=new be;b.setAttribute("position",new Kt(new Float32Array(o),3)),b.setAttribute("normal",new Kt(new Float32Array(a),3)),b.setAttribute("uv",new Kt(new Float32Array(c),2)),b.setAttribute("color",new Kt(new Float32Array(l),3)),b.setIndex(h),i.add(new Z(b,t))}function Ni(i,t,e,n,s,r){let o=new z(...e),a=new z(...n).sub(o),c=new Z(new ce(r,s,a.length(),10),t);c.position.copy(o).addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new z(0,1,0),a.normalize()),i.add(c)}var xo=(i,t,e)=>J("f"+i,{color:t,roughness:e});function Zc(i,t,e,n,s){let r=J("dish",{color:15001316,roughness:.5,side:ee}),o=new Z(new Se(s*1.5,20,8,0,6.3,0,.72),r);o.rotation.set(-1.15,.5,0,"YXZ"),o.position.set(t,e-.1,n-s*.7);let a=new Pt;a.position.set(t,e,n);let c=new Z(new ce(s,s*.35,.1,22,1,!1),r);c.rotation.set(1.05,.5,0,"YXZ"),a.add(c),Tt(a,N.dark(),[0,0,.02],[.12,.13,.26],.012),lt(a,N.dark(),.035,.12,.13,.26),Tt(a,N.steel(),[0,0,0],[0,-.22,-.15],.02),i.add(a)}function Qh(i,t,e,n){let s=J("acu",{color:14869212,roughness:.55});A(i,s,.72,.48,.3,t,e,n+.17);let r=new Z(new ce(.18,.18,.02,22),N.dark());r.rotation.x=Math.PI/2,r.position.set(t-.1,e,n+.325),i.add(r);for(let o=0;o<4;o++){let a=new Z(new me(.045*(o+1),.006,5,20),s);a.position.set(t-.1,e,n+.34),i.add(a)}A(i,N.dark(),.12,.36,.01,t+.25,e,n+.323)}function Jc(i,t,e,n,s){let r=J("solp",{color:1385532,roughness:.12,metalness:.4});for(let a of[0,1.05*s]){let c=A(i,r,.95*s,.05,1.5*s,t+a,e+.5*s,n);c.rotation.x=.6;let l=A(i,N.steel(),1*s,.03,1.55*s,t+a,e+.48*s,n);l.rotation.x=.6}let o=new Z(new ce(.24*s,.24*s,2*s,18),N.white());o.rotation.z=Math.PI/2,o.position.set(t+.5*s,e+1.12*s,n-.75*s),i.add(o);for(let a of[-.3,1.3])Tt(i,N.steel(),[t+a*s,e,n-.75*s],[t+a*s,e+1*s,n-.75*s],.025)}var Dn={tree:i=>{let t=new Pt,e=Ue(i+11),n=cn();if(i%4===3)return Ni(t,n,[0,0,0],[.03,3.1,0],.13,.03),er(t,ws(8362565),[[0,1.35,0,.5,.75,.5],[0,2.2,0,.46,.8,.46],[.02,2.95,0,.27,.55,.27]],620,.17,i+3),t;let s=(e()-.5)*.25;Ni(t,n,[0,0,0],[s,1.15,0],.17,.12);for(let o=0;o<4;o++)Ni(t,n,[o*.11-.17,0,.05],[0,.35,0],.05,.08);let r=[[s,2.25,0,.85,.72,.8]];for(let o=0;o<6;o++){let a=o/6*6.283+e()*.6,c=.62+e()*.2,l=1.75+e()*.85,h=[s+Math.cos(a)*c,l,Math.sin(a)*c*.85];Ni(t,n,[s,1.05+e()*.15,0],h,.075,.025),r.push([...h,.46+e()*.18,.38+e()*.14,.45])}return er(t,ws([8366160,9612620,7182930][i%4]),r,1050,.2,i+2),t},pine:i=>{let t=new Pt,e=i>=4,n=Ue(i+40),s=cn(),r=ws(e?8824218:[6064732,6590554,5210216,7049304][i%4],"n");Ni(t,s,[0,0,0],[0,3.55,0],.13,.02);let o=[],a=[],c=[],l=[],h=[],u=15;for(let d=0;d<u;d++){let g=d/(u-1),v=.62+g*2.85,x=1.08*Math.pow(1-g,.85)+.1,p=Math.max(5,Math.round(15-g*8));for(let S=0;S<p;S++){let w=S/p*6.283+d*.7+n()*.35,M=x*(.82+n()*.3),I=.17+M*.17,b=-.1-M*.3,T=Math.cos(w),E=Math.sin(w);for(let _ of[0,1]){let m=o.length/3;for(let[y,R]of[[0,-1],[1,-1],[1,1],[0,1]]){let P=y*M,F=v+y*b+y*y*M*.1+(_?R*I*.75:-Math.abs(R)*I*.25),k=_?0:R*I;o.push(P*T-k*E,F,P*E+k*T),go.set(T*(.35+y*.5)-(_?0:R*E*.25),.62+y*.12,E*(.35+y*.5)+(_?0:R*T*.25)).normalize(),a.push(go.x,go.y,go.z),c.push(.02+y*.96,.005+S%5*.2+(R+1)/2*.185);let B=.42+y*.62+n()*.06;l.push(B,B,B)}h.push(m,m+1,m+2,m,m+2,m+3)}if(e){let _=lt(t,N.white(),.1+M*.12,T*M*.66,v+b*.6+.05,E*M*.66,.35);_.scale.x=1.5}}}let f=new be;return f.setAttribute("position",new Kt(new Float32Array(o),3)),f.setAttribute("normal",new Kt(new Float32Array(a),3)),f.setAttribute("uv",new Kt(new Float32Array(c),2)),f.setAttribute("color",new Kt(new Float32Array(l),3)),f.setIndex(h),t.add(new Z(f,r)),t},palm:i=>{let t=new Pt,e=fi(5016636),n=(i%3-1)*.25,s=[0,0,0];for(let r=0;r<6;r++){let o=[n*Math.pow((r+1)/6,2)*1.6,(r+1)*.55,0];Tt(t,cn(),s,o,.12-r*.008),s=o}for(let r=0;r<11;r++){let o=r/11*6.283+i,a=[],c=.17;for(let f=0;f<=7;f++){let d=f/7,g=d*1.5,v=Math.sin(d*1.9)*.45-d*d*.85,x=c*Math.sin(Math.PI*(.12+d*.86));a.push([g,v,x])}let l=[];for(let f=0;f<7;f++){let d=a[f],g=a[f+1];for(let v of[-1,1])l.push(d[0],d[1],0,g[0],g[1],0,g[0],g[1]-g[2]*.6,v*g[2],d[0],d[1],0,g[0],g[1]-g[2]*.6,v*g[2],d[0],d[1]-d[2]*.6,v*d[2])}let h=new be;h.setAttribute("position",new Kt(new Float32Array(l),3)),h.computeVertexNormals();let u=new Z(h,Dn._pm||(Dn._pm=new Zt({color:5214013,roughness:.7,side:ee})));u.position.set(...s),u.rotation.y=o,t.add(u)}return t},house:(i,t)=>{let e=new Pt,n=5,s=5,r=2.9,o=Ue(i*7+3),a=new Zt({color:new Xt(t.w),roughness:.94,map:gt(ut.wallC,1,1,!0),normalMap:gt(ut.plas,3,2),normalScale:new st(1.1,1.1),side:ee}),c=new Zt({color:new Xt(t.r),roughness:.78,map:gt(ut.tileC,3,2,!0),normalMap:gt(ut.tile,3,2),normalScale:new st(1.8,1.8)}),l=J("plinth",{color:10129278,roughness:.95,normalMap:gt(ut.bark,3,1),normalScale:new st(1.6,1.6)}),h=N.white(),u=J("eave",{color:6965808,roughness:.8}),f=J("shut"+i%4,{color:[3107690,8011562,4155973,3496576][i%4],roughness:.7,normalMap:gt(ut.grille,1,2),normalScale:new st(1.4,1.4)});A(e,a,n,r,s,0,r/2,-s/2),A(e,l,n+.12,.48,s+.12,0,.24,-s/2);for(let S of[-1,1])A(e,l,.2,r,.2,S*(n/2-.05),r/2,-.05);if(t.k==="tile"||t.k==="steep"){let S=t.k==="steep"?3.2:1.5,w=.5,M=Math.hypot(s/2+w,S*(1+w/(s/2))),I=Math.atan2(S,s/2);for(let y of[-1,1]){let R=new Z(new ze(n+.9,.13,M),c);R.position.set(0,r+S-Math.sin(I)*M/2+.06,-s/2+y*Math.cos(I)*M/2),R.rotation.x=y*I,e.add(R)}let b=[];for(let y of[-1,1])b.push(y*n/2,r,0,y*n/2,r,-s,y*n/2,r+S*.98,-s/2);let T=new be;T.setAttribute("position",new Kt(new Float32Array(b),3)),T.setAttribute("uv",new Kt(new Float32Array([0,0,1,0,.5,.5,0,0,1,0,.5,.5]),2)),T.computeVertexNormals(),e.add(new Z(T,a));let E=new Z(new ce(.12,.12,n+.95,12),c);E.rotation.z=Math.PI/2,E.position.set(0,r+S+.1,-s/2),e.add(E),A(e,u,n+.95,.12,.08,0,r-S*.18,.5);let _=new Z(new ce(.06,.06,n+.9,10),N.steel());_.rotation.z=Math.PI/2,_.position.set(0,r-S*.13,.58),e.add(_),Tt(e,N.steel(),[n/2+.06,r-.3,.12],[n/2+.06,.1,.12],.04);let m=J("brick",{color:10116936,roughness:.9,normalMap:gt(ut.tile,2,2)});A(e,m,.5,1.25,.5,1.35,r+S*.85,-s*.62),A(e,l,.64,.1,.64,1.35,r+S*.85+.65,-s*.62);for(let y of[-.12,.12])yt(e,m,.07,.08,.22,1.35+y,r+S*.85+.78,-s*.62);t.k==="steep"&&A(e,J("wood2",{color:6242857,roughness:.85,normalMap:gt(ut.corr,6,1)}),n+.03,r-1.5,.04,0,r-.72,.02)}else if(t.k==="dome"){A(e,a,n+.1,.4,s+.1,0,r+.15,-s/2);for(let S of[-1.2,1.2]){let w=new Z(new Se(1.05,28,16,0,6.3,0,1.6),a);w.position.set(S,r+.3,-s/2),w.scale.y=.85,e.add(w)}}else{A(e,a,n+.25,.14,s+.35,0,r+.05,-s/2+.05);for(let[S,w,M,I]of[[n+.2,.14,0,.1],[.14,s+.2,-n/2,-s/2],[.14,s+.2,n/2,-s/2]])A(e,a,S,.46,w,M,r+.33,I),A(e,c,S+.08,.08,w+.08,M,r+.6,I);Jc(e,-.9,r+.15,-2.2,1);for(let S=0;S<3;S++)Tt(e,N.dark(),[1.2+S*.35,r,-3.6],[1.2+S*.35,r+.9+o()*.3,-3.6],.018)}let d=t.lit?J("winL",{color:16767370,emissive:16762206,emissiveIntensity:1.6}):J("winD",{color:2505288,roughness:.08,metalness:.3,envMapIntensity:1.4}),g=J("curt"+(t.lit?1:0),t.lit?{color:16773324,emissive:15251560,emissiveIntensity:.9}:{color:13223094,roughness:.9}),v=(S,w,M,I)=>{A(e,h,w+.18,M+.18,.1,S,I,.02),A(e,d,w,M,.08,S,I,.045);for(let b of[-1,1])A(e,g,w*.2,M*.94,.01,S+b*w*.38,I,.09);A(e,h,.05,M,.05,S,I,.085),A(e,h,w,.045,.05,S,I+M*.18,.085),A(e,l,w+.34,.09,.26,S,I-M/2-.12,.1)};for(let S of[-1.55,1.55]){if(v(S,.98,1.1,1.7),i%2===0||t.k==="steep")for(let w of[-1,1])A(e,f,.4,1.24,.06,S+w*.79,1.7,.05);if((i+(S>0?1:0))%3!==1){A(e,J("pot",{color:11031598,roughness:.8}),.95,.15,.2,S,1.11,.2);let w=Ue(i*5+S*3),M=[],I=[];for(let T=0;T<46;T++)(T%3?M:I).push([S-.44+w()*.88,1.2+w()*.15,.14+w()*.17,0,(T%3?.05:.032)*(.8+w()*.5)]);let b=new Se(1,8,6);Ts(e,b,J("grn",{color:6064702,roughness:.9}),M),Ts(e,b,It("flw"+i%3,[14169674,15239848,15909424][i%3],.7),I)}}for(let S of[-1.4,-3.6])for(let w of[-1,1])A(e,h,.1,1.26,1.16,w*n/2,1.7,S),A(e,d,.13,1.08,.98,w*n/2,1.7,S),A(e,h,.15,1.1,.045,w*n/2,1.7,S),A(e,l,.3,.08,1.3,w*n/2,1.04,S);let x=J("door"+i%3,{color:[7028517,3104099,8007458][i%3],roughness:.5,normalMap:gt(ut.corr,.4,1)});A(e,h,1.16,2.2,.12,0,1.12,.02),A(e,x,.95,2.02,.08,0,1.06,.07);for(let S of[.62,1.5])A(e,x,.62,.68,.05,0,S,.115);A(e,d,.5,.24,.05,0,1.92,.115),lt(e,J("gold2",{color:14725194,metalness:1,roughness:.2}),.045,.36,1.06,.15);for(let S=0;S<2;S++)A(e,l,1.7-S*.3,.13,.8-S*.34,0,.065+S*.13,.4-S*.16);for(let S of[-.85,.85])Tt(e,u,[S,.1,.95],[S,2.35,.95],.055);let p=A(e,c,2.15,.1,1.25,0,2.52,.52);return p.rotation.x=.24,A(e,u,2.1,.1,.08,0,2.35,1),Zc(e,n/2-.35,t.k==="flat"?r+.8:2.62,.18,.3),i%2&&Qh(e,.95,2.42,.02),e.userData.W=n,e},apt:(i,t)=>{let e=new Pt,n=4+i%5,s=7,r=6,o=2.8,a=n*o,c=Ue(i*13+5),l=[["#e0d3bb","#b98a62"],["#d3ab92","#f0e6d6"],["#c3cdd3","#6d8492"],["#ece4cc","#a9583f"],["#c98f74","#efe2cb"],["#d8dccb","#6f8a64"]][i%6],h=(_,m,y)=>new Zt({color:new Xt(_),roughness:.93,map:gt(ut.wallC,m>1?1:.4,1,!0),normalMap:gt(ut.plas,m*1.5,y*2),normalScale:new st(.75,.75)}),u=h(l[0],2,n/2),f=h(l[1],1,n/2),d=J("roofc",{color:9144193,roughness:.92});A(e,u,s,a,r,0,a/2,-r/2),A(e,f,1.75,a-o,.22,0,o+(a-o)/2,.08);for(let _ of[-1,1])A(e,f,.3,a-o,.12,_*(s/2-.13),o+(a-o)/2,.04);for(let _=1;_<=n;_++)A(e,d,s+.08,.13,r+.08,0,_*o-.03,-r/2);for(let[_,m,y,R]of[[s+.2,.16,0,0],[.16,r,-s/2,-r/2],[.16,r,s/2,-r/2]])A(e,u,_,.7,m,y,a+.35,R),A(e,d,_+.1,.08,m+.1,y,a+.72,R);A(e,f,2,2.1,2,1.7,a+1.05,-3.8),A(e,d,2.2,.12,2.2,1.7,a+2.15,-3.8),Jc(e,-2.7,a+.35,-1.6,.95),i%2&&Jc(e,-.4,a+.35,-1.6,.95),Zc(e,2.9,a+1.1,-.1,.42),Tt(e,N.dark(),[.8,a,-3],[.8,a+2.6,-3],.03);for(let _=0;_<4;_++)Tt(e,N.dark(),[.35+_*.05,a+2.5-_*.2,-3],[1.25-_*.05,a+2.5-_*.2,-3],.014);let g=J("winL",{color:16767370,emissive:16762206,emissiveIntensity:1.6}),v=J("winD",{color:2505288,roughness:.08,metalness:.3,envMapIntensity:1.4}),x=J("slab",{color:15262938,roughness:.85}),p=N.white(),S=[J("cua",{color:14209214,roughness:.95}),J("cub",{color:12101002,roughness:.95}),J("cuc",{color:9413544,roughness:.95})],w=J("cul",{color:16773324,emissive:14196816,emissiveIntensity:.8}),M=i%3===1,I=[],b=(_,m,y,R,P)=>{A(e,p,y+.14,R+.14,.12,_,m,.02),A(e,P?g:v,y,R,.1,_,m,.045);let F=c();if(F<.75)for(let k of[-1,1])A(e,P?w:S[Math.floor(F*4)],y*(.16+c()*.12),R*.95,.01,_+k*y*.37,m,.1);A(e,p,.05,R,.04,_,m,.1)};for(let _=1;_<n;_++){let m=_*o+1.42;for(let y=0;y<3;y++){let R=-2.35+y*2.35,P=t.lit&&c()<.5;if(y===1){b(R,m+.05,.95,1.15,P),A(e,x,1.2,.07,.34,R,m-.6,.22);continue}b(R-.35,m-.02,.85,1.95*.85,P),b(R+.52,m+.12,.72,1.3,P),A(e,x,2.05,.14,1.1,R,m-1.36,.55);let F=N.dark();if(M){A(e,f,2.05,.82,.08,R,m-.9,1.06);for(let B of[-1,1])A(e,f,.08,.82,1.05,R+B*.99,m-.9,.55);A(e,x,2.1,.07,.14,R,m-.47,1.06)}else{A(e,F,2.05,.05,.05,R,m-.42,1.06),A(e,F,2.05,.03,.03,R,m-1.2,1.06);for(let B=0;B<14;B++)I.push([R-.98+B*.151,m-.82,1.06]);for(let B of[-1,1])for(let Q of[0,1])A(e,F,.03,Q?.03:.05,1,R+B*1,m-(Q?1.2:.42),.55)}let k=c();if(k<.28){Tt(e,N.steel(),[R-.9,m-.3,1.2],[R+.9,m-.3,1.2],.01);for(let B=0;B<5;B++)A(e,xo("cam"+(B+i)%5,[15328991,11876396,4157338,14725690,9071258][(B+i)%5],.95),.27,.42+c()*.3,.012,R-.68+B*.33,m-.55-c()*.05,1.2)}else if(k<.5)Qh(e,R+.45,m-1,M?1.08:.05);else if(k<.68)Zc(e,R-.75,m-.15,1.12,.32);else if(k<.86)for(let B=0;B<3;B++)yt(e,xo("pot2",11031598,.85),.1,.08,.18,R-.6+B*.5,m-1.18,.88,12),lt(e,xo("grn2",6262594,.9),.15,R-.6+B*.5,m-.98,.88);if(c()<.22){let B=A(e,J("tente"+i%3,{color:[13072174,4160106,10107444][i%3],roughness:.9,normalMap:gt(ut.corr,2,1)}),2,.05,1.15,R,m+1,.6);B.rotation.x=.35}}for(let y of[-1,1])for(let R of[-1.5,-4.2])A(e,p,.1,1.36,1.26,y*s/2,m,R),A(e,t.lit&&c()<.45?g:v,.13,1.2,1.1,y*s/2,m,R),A(e,p,.15,1.2,.05,y*s/2,m,R)}I.length&&Ts(e,new ze(.022,.8,.022),N.dark(),I);let T=[["BAKKAL","BERBER"],["FIRIN","ECZANE"],["TERZ\u0130","KASAP"],["MANAV","KIRTAS\u0130YE"],["\xC7AY OCA\u011EI","T\xDCP\xC7\xDC"]][i%5],E=["#b5342c","#1f6e8c","#2f7d4f","#d08a1e","#5a3a6a"];A(e,J("gran",{color:5986130,roughness:.5}),s+.04,.35,.1,0,.17,.03);for(let _ of[-1,1]){let m=_*2.25;A(e,N.dark(),2.3,1.95,.1,m,1.15,.02),A(e,t.lit?g:v,1.42,1.72,.08,m-.4,1.14,.055),A(e,t.lit?g:v,.66,1.78,.08,m+.75,1.1,.055);for(let D=0;D<6;D++)A(e,xo("mal"+(D+i)%5,[14195258,11876396,6262594,15328991,4157338][(D+i)%5],.8),.18,.2+D*7%3*.08,.02,m-.98+D*.23,.5,.1);A(e,N.steel(),.03,.4,.05,m+.5,1.1,.12);let y=E[(i+(_>0?2:0))%5],R=re(256,56),P=R.getContext("2d");P.fillStyle=y,P.fillRect(0,0,256,56),P.strokeStyle="rgba(255,255,255,.8)",P.lineWidth=3,P.strokeRect(5,5,246,46),P.fillStyle="#fff8e6",P.font="700 38px AK,Arial,sans-serif",P.textAlign="center",P.textBaseline="middle",P.fillText(T[_>0?1:0],128,31,232);let F=new xe(R);F.colorSpace=se;let k=new Zt({map:F,roughness:.6,emissive:t.lit?16777215:0,emissiveMap:t.lit?F:null,emissiveIntensity:.7}),B=new Z(new He(2.3,.5),k);B.position.set(m,2.42,.17),e.add(B),A(e,N.dark(),2.36,.56,.12,m,2.42,.1);let Q=A(e,J("aw"+i%3+_,{color:new Xt(y),roughness:.85,normalMap:gt(ut.corr,3,1),normalScale:new st(1.5,1.5)}),2.3,.05,1.1,m,2,.6);Q.rotation.x=.35}return A(e,N.dark(),1.15,2.2,.1,0,1.1,.03),A(e,t.lit?g:v,.95,1.95,.08,0,1.05,.07),A(e,N.steel(),.04,1.95,.05,0,1.05,.12),A(e,x,1.5,.1,.9,0,2.4,.45),A(e,d,1.4,.14,.6,0,.07,.3),e.userData.W=s,e},rock:i=>{let t=new Pt,e=new Zt({color:[9402984,10119762,8354418][i%3],roughness:.95,normalMap:gt(ut.bark,2,2),normalScale:new st(2,2),flatShading:!0});return ke(t,e,.7,0,.3,0,i+3,.75),ke(t,e,.42,.7,.16,.2,i+8,.7),t},obs:(i,t)=>{let e=new Pt,n=t.k,s=J("ocone",{color:15750671,roughness:.55,emissive:3805696,emissiveIntensity:.5}),r=J("orefl",{color:16053488,roughness:.3,emissive:7829360,emissiveIntensity:.25}),o=J("ored",{color:13637656,roughness:.35,emissive:4195332,emissiveIntensity:.4}),a=J("conc",{color:12170667,roughness:.95,map:gt(ut.plasC,1,1,!0),normalMap:gt(ut.plas,3,2),normalScale:new st(1.4,1.4)}),c=J("oyel",{color:16761856,roughness:.4});if(n==="cone"){A(e,N.black(),.42,.05,.42,0,.025,0);let h=(u,f,d)=>{let g=v=>.16-v*.17;yt(e,d,g(f),g(u),f-u,0,(u+f)/2,0,24)};h(.05,.28,s),h(.28,.42,r),h(.42,.53,s),h(.53,.63,r),h(.63,.76,s)}if(n==="drum"&&([s,r,s,r,s].forEach((h,u)=>yt(e,h,.27-u%2*.008,.27-u%2*.008,.19,0,.12+u*.19,0,28)),yt(e,N.black(),.33,.33,.05,0,.025,0,28),lt(e,N.amber(),.085,0,1.08,0)),n==="barr"){for(let h of[-.72,.72])Tt(e,N.dark(),[h,1.15,0],[h,.03,.34],.022),Tt(e,N.dark(),[h,1.15,0],[h,.03,-.34],.022);for(let h of[1,.62]){let u=re(512,64),f=u.getContext("2d");f.fillStyle="#f3f3ee",f.fillRect(0,0,512,64),f.fillStyle="#cf1717";for(let v=-1;v<9;v++)f.beginPath(),f.moveTo(v*64,64),f.lineTo(v*64+32,64),f.lineTo(v*64+64,0),f.lineTo(v*64+32,0),f.fill();let d=new xe(u);d.colorSpace=se;let g=new Z(new ze(1.9,.25,.04),[N.white(),N.white(),N.white(),N.white(),new Zt({map:d,roughness:.35}),N.white()]);g.position.set(0,h,.02),e.add(g)}for(let h of[-.8,.8])yt(e,N.black(),.03,.03,.08,h,1.17,0),lt(e,N.amber(),.085,h,1.27,0);for(let h of[-.72,.72])A(e,J("sandb",{color:12032611,roughness:.95,normalMap:gt(ut.plas,1,1)}),.36,.14,.26,h,.08,.32)}if(n==="jers"){let h=new _e;h.moveTo(-.3,0),h.lineTo(.3,0),h.lineTo(.3,.08),h.lineTo(.15,.32),h.lineTo(.085,.86),h.lineTo(-.085,.86),h.lineTo(-.15,.32),h.lineTo(-.3,.08),h.lineTo(-.3,0);let u=new Ze(h,{depth:2.9,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2});u.translate(0,0,-2.9);let f=new Z(u,a);e.add(f);for(let d=0;d<4;d++)A(e,d%2?r:o,.012,.16,.5,-.12,.62,-.5-d*.62).rotation.z=.12;A(e,o,.15,.12,.02,0,.7,.015)}if(n==="rsign"){Tt(e,N.steel(),[0,0,0],[0,2.1,0],.03);let h=(u,f,d)=>{let g=new _e;for(let x=0;x<3;x++){let p=Math.PI/2+x*2*Math.PI/3;x?g.lineTo(Math.cos(p)*u,Math.sin(p)*u):g.moveTo(Math.cos(p)*u,Math.sin(p)*u)}let v=new Z(new Ze(g,{depth:.02,bevelEnabled:!0,bevelSize:.05,bevelThickness:.005}),f);v.position.set(0,1.85,d),e.add(v)};if(i===0){h(.52,o,.03),h(.37,c,.05);let u=N.black();lt(e,u,.05,-.03,2.03,.1),Tt(e,u,[-.03,1.97,.1],[.02,1.83,.1],.035),Tt(e,u,[.02,1.83,.1],[-.07,1.68,.1],.022),Tt(e,u,[.02,1.83,.1],[.08,1.68,.1],.022),Tt(e,u,[-.02,1.95,.1],[.16,1.74,.1],.013),lt(e,u,.07,.19,1.69,.08,.6)}else{let u=yt(e,o,.42,.42,.03,0,1.85,.04,40);u.rotation.x=Math.PI/2;let f=re(128),d=f.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,128,128),d.fillStyle="#111",d.font="700 84px AK,Arial,sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText("50",64,70);let g=new xe(f);g.colorSpace=se;let v=new Z(new In(.33,36),new Zt({map:g,roughness:.4}));v.position.set(0,1.85,.062),e.add(v)}}function l(h){return h}return e},animal:(i,t)=>{let e=[{h:1.38,leg:.68,L:1.62,r:[.2,.34,.37,.4,.38,.33,.22],w:.72,nk:[.5,.12,.2,.13],hd:.5,hr:.125,c:"#f0ece2",p:"#2a2320",mz:13605771,lr:.07,hn:1,tl:.62,ta:1},{h:.82,leg:.36,L:.98,r:[.16,.27,.29,.29,.28,.25,.17],w:.86,nk:[.22,.17,.14,.09],hd:.27,hr:.075,c:"#e6dfcd",p:"#2b2523",mz:2827555,lr:.04,wl:1,tl:.12,ta:1},{h:.62,leg:.34,L:.72,r:[.08,.125,.115,.13,.15,.14,.09],w:.74,nk:[.16,.18,.085,.07],hd:.24,hr:.066,c:"#b5854c",p:"#3b2a1c",mz:2365972,lr:.034,tl:.34,ta:-1},{h:1.2,leg:.74,L:1.12,r:[.12,.2,.19,.2,.21,.19,.12],w:.7,nk:[.28,.44,.12,.075],hd:.33,hr:.075,c:"#9a6638",p:"#5a3a20",mz:2759957,lr:.04,an:1,tl:.12,ta:1},{h:.78,leg:.42,L:.86,r:[.11,.19,.2,.2,.19,.17,.1],w:.74,nk:[.2,.26,.1,.07],hd:.26,hr:.064,c:"#d8cdb9",p:"#594a3c",mz:7165770,lr:.035,hn:2,bd:1,tl:.12,ta:-1}][i%5],n=new Pt,s=(T,E)=>J(E,{color:new Xt(T),roughness:.92,normalMap:gt(ut.plas,5,5),normalScale:new st(.9,.9)}),r=s(e.p,"ad"+i),o=t.w||0,a=e.h-e.r[3]*.98,c=Le["ab"+i];if(!c){let T=re(512,256),E=T.getContext("2d"),_=Ue(i*31+7);if(E.fillStyle=e.c,E.fillRect(0,0,512,256),i===0){E.fillStyle=e.p;for(let y=0;y<9;y++){let R=_()*512,P=_()*256;E.beginPath();for(let F=0;F<=14;F++){let k=F/14*6.283,B=(26+_()*30)*(1+.25*Math.sin(k*3+y));E.lineTo(R+Math.cos(k)*B*1.25,P+Math.sin(k)*B)}E.fill()}}else{let y=E.createLinearGradient(0,0,0,256);y.addColorStop(0,"rgba(255,250,235,.45)"),y.addColorStop(.25,"rgba(255,250,235,0)"),y.addColorStop(.5,"rgba(40,22,10,.32)"),y.addColorStop(.75,"rgba(255,250,235,0)"),y.addColorStop(1,"rgba(255,250,235,.45)"),E.fillStyle=y,E.fillRect(0,0,512,256)}for(let y=0;y<2600;y++){E.strokeStyle=_()<.5?"rgba(30,18,10,.10)":"rgba(255,248,232,.12)";let R=_()*512,P=_()*256;E.beginPath(),E.moveTo(R,P),E.lineTo(R-5-_()*7,P+_()*3),E.stroke()}let m=new xe(T);m.colorSpace=se,m.wrapS=m.wrapT=ls,c=Le["ab"+i]=new Zt({map:m,roughness:.94,side:ee,normalMap:e.wl?gt(ut.leaf,3,3):gt(ut.plas,6,6),normalScale:new st(e.wl?2.4:.7,e.wl?2.4:.7)})}let l=(T,E)=>{let _=E*(T.length-1),m=Math.min(T.length-2,Math.floor(_)),y=_-m,R=y*y*(3-2*y);return T[m]+(T[m+1]-T[m])*R},h=(T,E)=>e.wl?1+.07*Math.sin(T*9+E*23)*Math.sin(E*31+T*4):1;{let T=Ss(30,34,(m,y)=>{let R=.5-.5*Math.cos(y*Math.PI),P=m*6.283-Math.PI/2,F=l(e.r,R)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*R-1),9)),.5)*h(P,R),k=Math.sin(R*3.1)*-.02+(R<.12?-.03:0);return[Math.cos(P)*F*e.w,a+k+Math.sin(P)*F,(.5-R)*e.L]},c),E=new Pt;T.rotation.y=-Math.PI/2,E.add(T),E.scale.x=-1;let _=new Pt;_.add(E),_.rotation.y=0,n.add(_),T.geometry.computeBoundingBox()}let u=(T,E,_,m,y)=>{let R=new z(...E),P=new z(..._),F=P.clone().sub(R),k=new Z(new ce(y,m,F.length(),16),T);k.position.copy(R).addScaledVector(F,.5),k.quaternion.setFromUnitVectors(new z(0,1,0),F.normalize()),n.add(k),lt(n,T,m,...E),lt(n,T,y,..._)},f=e.L*.5;[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([T,E],_)=>{let m=t.w?Math.sin(o+(_===0||_===3?0:3.14)):0,y=T*f*.74,R=E*e.r[3]*e.w*.52,P=a-e.r[3]*.35,F=e.leg*.5,k=T<0?-.05*e.h:.01,B=s(i===1?e.p:e.c,(i===1?"ad":"al")+i),Q=y+m*e.leg*.26+k*.4,D=y+m*e.leg*.42+k;lt(n,c,e.lr*2.5,y,P+.02,R).scale.set(T<0?1.25:1,1.5,.62),u(B,[y,P,R],[Q,F,R],e.lr*1.55,e.lr*.86),u(B,[Q,F,R],[D,.09*e.h,R],e.lr*.8,e.lr*.66),u(r,[D,.07*e.h,R],[D+e.lr*.4,e.lr*.55,R],e.lr*.78,e.lr*.95)});let d=[f*.78,a+e.r[5]*.35,0],g=[f*.8+e.nk[0],a+e.r[5]*.4+e.nk[1],0];{let T=Ss(20,12,(E,_)=>{let m=E*6.283,y=e.nk[2]*1.35+(e.nk[3]*1.05-e.nk[2]*1.35)*Math.pow(_,.7),R=d[0]+(g[0]-d[0])*_,P=d[1]+(g[1]-d[1])*(_*_*.35+_*.65),F=g[0]-d[0],k=g[1]-d[1],B=Math.hypot(F,k);return[R-k/B*Math.sin(m)*y,P+F/B*Math.sin(m)*y,Math.cos(m)*y*.72]},c);n.add(T)}let v=i===1?r:i===0?s(e.c,"al0"):c,x=i===0?-.62:i===2?-.18:-.42,p=new Pt;p.position.set(...g),p.rotation.z=x,n.add(p);{let T=i===0?[.7,1.05,1,.84,.76,.8,.66]:i===2?[.7,1.1,1,.66,.52,.46,.3]:[.7,1.05,.98,.78,.62,.54,.38],E=Ss(20,22,(y,R)=>{let P=.5-.5*Math.cos(R*Math.PI),F=y*6.283,k=e.hr*l(T,P)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*P-1),7)),.5);return[-e.hd*.22+P*e.hd,Math.sin(F)*k*1.12,Math.cos(F)*k*.82]},v);p.add(E);let _=J("mz"+i,{color:e.mz,roughness:.55});lt(p,_,e.hr*(i===0?.72:.36),e.hd*.71,i===0?-.01:e.hr*.14,0).scale.set(.55,.85,1);for(let y of[-1,1]){lt(p,N.black(),e.hr*.13,e.hd*.8,e.hr*.12,y*e.hr*.3);let R=lt(p,J("eye",{color:1182728,roughness:.08}),e.hr*.2,e.hd*.2,e.hr*.42,y*e.hr*.72),P=lt(p,v,e.hr*.62,-e.hd*.13,e.hr*.72,y*e.hr*(i===2?.75:1.35));P.scale.set(.4,i===2?1.2:.55,i===2?.5:1.25),i===2&&(P.position.y+=e.hr*.3)}}let S=(T,E,_,m)=>{for(let y=0;y<T.length-1;y++){let R=E+(_-E)*y/(T.length-1),P=E+(_-E)*(y+1)/(T.length-1),F=new z(...T[y]),k=new z(...T[y+1]),B=k.clone().sub(F),Q=new Z(new ce(P,R,B.length()*1.04,10),m);Q.position.copy(F).addScaledVector(B,.5),Q.quaternion.setFromUnitVectors(new z(0,1,0),B.normalize()),n.add(Q)}},w=J("hornc",{color:13615522,roughness:.45}),[M,I]=[g[0],g[1]+e.hr*.8];for(let T of[-1,1])e.hn===1&&S([[M-.03,I,T*.07],[M,I+.06,T*.17],[M+.05,I+.15,T*.2]],.026,.007,w),e.hn===2&&S([[M-.02,I,T*.03],[M-.06,I+.12,T*.05],[M-.16,I+.2,T*.08],[M-.25,I+.2,T*.1]],.02,.006,w),e.an&&(S([[M-.02,I,T*.04],[M-.1,I+.18,T*.13],[M-.1,I+.36,T*.22],[M+.02,I+.52,T*.24]],.02,.007,w),S([[M-.06,I+.1,T*.09],[M+.08,I+.2,T*.1]],.013,.005,w),S([[M-.1,I+.33,T*.2],[M-.24,I+.46,T*.24]],.012,.005,w));e.bd&&S([[g[0]+e.hd*.45,g[1]-e.hd*.28,0],[g[0]+e.hd*.4,g[1]-e.hd*.62,0]],.03,.006,v);{let T=-f*.93,E=a+e.r[1]*.55;if(e.ta>0){if(S([[T,E,0],[T-.07,E-e.tl*.4,0],[T-.06,E-e.tl,0]],e.lr*.42,e.lr*.28,i===1?c:s(e.c,"al"+i)),i===0){let _=lt(n,r,.05,T-.06,E-e.tl-.06,0);_.scale.y=2}}else S([[T,E,0],[T-e.tl*.45,E+e.tl*.3,0],[T-e.tl*.6,E+e.tl*.75,0]],e.lr*.8,e.lr*.35,c)}i===0&&lt(n,J("udd",{color:14263702,roughness:.7}),.13,-f*.42,a-e.r[2]*.92,0).scale.set(1.2,.8,.9);let b=new Pt;if(t.f){let T=new Pt;T.add(n),n.position.y=-a,T.rotation.x=t.d<0?1.45:-1.45,T.position.y=e.r[3]*e.w*.95;let E=new Pt;return E.add(T),E.rotation.y=t.d<0?Math.PI+.3:.3,b.add(E),b}return n.rotation.y=t.d<0?Math.PI-.35:.35,b.add(n),b},wc:()=>{let i=new Pt,t=J("wcw",{color:9067062,roughness:.9,normalMap:gt(ut.bark,3,1)}),e=J("wcd",{color:7029286,roughness:.9,normalMap:gt(ut.bark,1,3)});for(let h=0;h<7;h++)A(i,h%2?t:e,.21,2.2,.06,-.63+h*.21,1.15,0);for(let h of[-1,1])A(i,e,.07,2.2,1.3,h*.74,1.15,-.65);let n=A(i,J("wcr",{color:8138530,roughness:.7,normalMap:gt(ut.corr,3,1)}),1.8,.08,1.7,0,2.42,-.55);n.rotation.x=.16,A(i,J("wcf",{color:10185282,roughness:.85,normalMap:gt(ut.bark,1,3)}),.82,1.85,.05,0,1,.045);let s=new Z(new me(.09,.012,8,24),N.steel());s.position.set(0,1.62,.075),i.add(s),lt(i,N.steel(),.035,.32,1,.09);let r=re(128,64),o=r.getContext("2d");o.fillStyle="#f3e4c3",o.fillRect(0,0,128,64),o.fillStyle="#1f4e9c",o.font="700 46px AK,Arial,sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText("WC",64,34);let a=new xe(r);a.colorSpace=se;let c=new Z(new He(.44,.22),new Zt({map:a,roughness:.6}));c.position.set(0,2.08,.04),i.add(c),i.rotation.y=-.3;let l=new Pt;return l.add(i),l},part:(i,t)=>{let e=new Pt,n=t.k,s=J("chr",{color:15133164,roughness:.12,metalness:1}),r=We(t.c||"#9aa27e",{side:ee}),o=new Pt,a=.1;if(n==="bumper"){a=.075;let c=(l,h,u)=>{Tt(o,s,l,h,u),lt(o,s,u,...l),lt(o,s,u,...h)};for(let l of[-.028,.028])c([-.74,l,0],[-.1,l-.02,.03],.034),c([-.1,l-.02,.03],[.74,l+.03,0],.034),c([.74,l+.03,0],[.86,l+.03,-.12],.034),c([-.74,l,0],[-.88,l,-.05],.034);for(let l of[-.36,.36])c([l,-.08,.04],[l,.09,.04],.03);for(let l of[-.5,.5])A(o,N.dark(),.05,.05,.16,l,0,-.1);for(let l=0;l<5;l++)A(o,N.black(),.05,.004,.002,-.3+l*.13,.03,.064).rotation.z=.5}if(n==="lampL"||n==="lampR"){a=.12;let c=new Pt;c.rotation.x=-.9,c.position.y=.05,o.add(c),A(c,s,.33,.27,.05,0,0,0),A(c,N.black(),.31,.25,.07,0,0,.005);let l=J("am2",{color:14707208,emissive:16738816,emissiveIntensity:.32,roughness:.14}),h=J("rd3",{color:11603218,emissive:14685200,emissiveIntensity:.4,roughness:.14});A(c,l,.28,.1,.03,0,.062,.05),A(c,h,.28,.1,.03,0,-.062,.05),A(c,s,.29,.012,.035,0,0,.05);for(let f of[-1,0,1])Tt(c,f?N.red():N.black(),[f*.04,0,-.03],[f*.1+.05,.05,-.22],.007);let u=Ue(4);for(let f=0;f<14;f++){let d=A(o,f%2?l:h,.02+u()*.03,.006,.02+u()*.02,(u()-.5)*.9,-a+.012,(u()-.3)*.5);d.rotation.y=u()*3}}if(n==="mirror"){a=.09,lt(o,r,.12,0,0,0).scale.set(1.15,.75,.55);let l=new Z(new In(.095,28),J("mgl",{color:12571358,metalness:1,roughness:.04}));l.scale.y=.68,l.position.z=.067,o.add(l);for(let h=0;h<4;h++)A(o,N.black(),.11,.003,.002,.01,(h-1.5)*.02,.069).rotation.z=h*.8;Tt(o,s,[-.12,-.03,0],[-.25,-.08,-.03],.014)}if(n==="door"){a=.07;let c=new _e;c.moveTo(-.5,-.42),c.lineTo(.5,-.42),c.lineTo(.52,.12),c.lineTo(.3,.52),c.lineTo(-.46,.52),c.lineTo(-.5,.12),c.lineTo(-.5,-.42);let l=new ps;l.moveTo(-.42,.15),l.lineTo(.42,.15),l.lineTo(.25,.46),l.lineTo(-.4,.46),l.lineTo(-.42,.15),c.holes.push(l);let h=new Z(new Ze(c,{depth:.07,bevelEnabled:!0,bevelSize:.015,bevelThickness:.02,bevelSegments:3}),r),u=new Pt;u.add(h),u.rotation.x=-1.5,o.add(u),A(u,s,.9,.018,.01,0,.02,.098),A(u,s,.14,.028,.03,.36,-.02,.11),A(u,N.black(),.86,.008,.004,0,-.3,.093)}return o.rotation.set(t.r?t.r*.785:0,.55,t.r?t.r*.3:.03),o.position.y=t.r?.45:a,e.add(o),e},wcs:(i,t)=>{let e=new Pt,n=(t.o||0)/8,s=J("wcs1",{color:15328211,roughness:.85,normalMap:gt(ut.plas,3,2)}),r=J("wcs2",{map:(()=>{let g=re(256),v=g.getContext("2d");v.fillStyle="#cfd8d6",v.fillRect(0,0,256,256);let x=Ue(4);for(let p=0;p<8;p++)for(let S=0;S<8;S++)v.fillStyle=x()<.14?"#2f7f86":x()<.3?"#dfe8e4":"#eef3ef",v.fillRect(p*32+1,S*32+1,30,30);return gt(g,2,1,!0)})(),roughness:.18}),o=J("wcs3",{color:9410460,metalness:.7,roughness:.35}),a=J("wcs4",{color:2056074,roughness:.4}),c=.47;A(e,s,1,2.7,1.6,-1.02,1.35,-.8),A(e,s,.9,2.7,1.6,.97,1.35,-.8),A(e,s,1.05,.55,1.6,0,2.42,-.8),A(e,r,1.02,1.1,.03,-1.02,.55,.012),A(e,r,.92,1.1,.03,.97,.55,.012),A(e,r,1.02,2.15,.03,0,1.08,-1.55);for(let g of[-1,1])A(e,r,.02,2.15,1.5,g*.51,1.08,-.8);A(e,J("wcs5",{color:11092780,roughness:.6,normalMap:gt(ut.corr,5,1)}),3.3,.12,2.1,-.02,2.78,-.65);for(let g of[-1,1])A(e,o,.05,2.15,.1,g*.5,1.08,0);A(e,o,1.05,.05,.1,0,2.15,0);let l=J("porc",{color:16514040,roughness:.1});{lt(e,l,.2,0,.36,-1.05).scale.set(.95,.75,1.25),yt(e,l,.11,.14,.3,0,.15,-1.1,20),A(e,l,.4,.34,.16,0,.72,-1.42);let v=new Z(new me(.17,.03,10,30),l);v.rotation.x=Math.PI/2,v.scale.y=1.25,v.position.set(0,.5,-1.05),e.add(v)}let h=new Pt;h.position.set(-c,0,.02),h.rotation.y=-n*1.75,e.add(h),A(h,a,.93,2.08,.045,.47,1.06,0);for(let g of[.55,1.5])A(h,J("wcs6",{color:2980524,roughness:.4}),.68,.7,.055,.47,g,0);lt(h,o,.035,.85,1.02,.06);let u=It(t.d?"dolu":"bos",t.d?12986908:3054154,.4);A(h,u,.1,.045,.02,.83,1.14,.03);let f=(g,v,x,p,S,w,M,I)=>{let b=re(256,Math.round(256*x/v)),T=b.getContext("2d");T.fillStyle=w,T.fillRect(0,0,256,b.height),T.strokeStyle=M,T.lineWidth=6,T.strokeRect(7,7,242,b.height-14),T.fillStyle=M,T.font="700 "+I+"px AK,Arial,sans-serif",T.textAlign="center",T.textBaseline="middle",T.fillText(g,128,b.height/2+4,226);let E=new xe(b);E.colorSpace=se;let _=new Z(new He(v,x),new Zt({map:E,roughness:.5}));_.position.set(p,S,.03),e.add(_)};f("WC",.62,.32,0,2.43,"#1f4e9c","#ffffff",104),f("10 \u20BA",.42,.24,.98,1.6,"#f3e4c3","#3a2416",92),e.rotation.y=-.22;let d=new Pt;return d.add(e),d},pump:()=>{let i=new Pt,t=J("pmp1",{color:12727327,roughness:.35}),e=J("pmp2",{color:15983811,roughness:.4}),n=N.steel();A(i,It("pmpb",9145743,.9),1.3,.14,.8,0,.07,0),A(i,t,.78,.85,.46,0,.56,0),A(i,e,.78,.72,.46,0,1.33,0),A(i,t,.84,.16,.5,0,1.76,0),A(i,J("pmps",{color:1451036,roughness:.15,emissive:1853994,emissiveIntensity:.7}),.56,.32,.02,0,1.42,.235);let s=re(256,128),r=s.getContext("2d");r.fillStyle="#12241a",r.fillRect(0,0,256,128),r.fillStyle="#9df5a8",r.font="700 46px monospace",r.textAlign="right",r.fillText("0.00 \u20BA",240,52),r.fillText("0.00 L",240,108);let o=new xe(s);o.colorSpace=se;let a=new Z(new He(.52,.28),new Zt({map:o,roughness:.4}));a.position.set(0,1.42,.248),i.add(a);let c=new Z(new me(.34,.022,10,30,3.3),N.black());c.position.set(.42,.95,.1),c.rotation.z=-1.65,i.add(c),A(i,N.black(),.07,.24,.1,.43,1.32,.12),i.rotation.y=-.3;let l=new Pt;return l.add(i),l},man:(i,t)=>{let e=new Pt,n=!!t.f,s=J("sk"+t.sk,{color:new Xt(t.sk||"#e0ac7e").multiplyScalar(.8),roughness:.6}),r=J("st"+t.c,{color:new Xt(t.c||"#2f6fb0"),roughness:.92,normalMap:gt(ut.plas,7,7),normalScale:new st(.8,.8),side:ee}),o=J("pn"+(t.p||0),{color:new Xt(t.p||"#2c3a52"),roughness:.95,normalMap:gt(ut.plas,9,9),normalScale:new st(1.1,1.1)}),a=J("hr"+t.h,{color:new Xt(t.h||"#2e211a"),roughness:.6,normalMap:gt(ut.bark,5,1),normalScale:new st(1.3,1.3),side:ee}),c=It("sole",15328989,.8),l=It("shoe"+(n?1:0),n?11879214:2762276,.55),h=(b,T,E,_,m,y)=>{let R=new z(...E),P=new z(..._),F=P.clone().sub(R),k=new Z(new ce(y,m,F.length(),18),T);k.position.copy(R).addScaledVector(F,.5),k.quaternion.setFromUnitVectors(new z(0,1,0),F.normalize()),b.add(k),lt(b,T,m,...E),lt(b,T,y,..._)},u=(b,T)=>{let E=Math.max(0,Math.min(.9999,T))*(b.length-1),_=Math.floor(E),m=E-_,y=b[_],R=b[_+1],P=_?b[_-1]:y,F=_+2<b.length?b[_+2]:R;return .5*(2*y+(R-P)*m+(2*P-5*y+4*R-F)*m*m+(3*y-P-3*R+F)*m*m*m)},f=(b,T,E,_,m,y,R,P)=>{let F=Ss(28,P||26,(k,B)=>{let Q=k*6.2832;return[Math.cos(Q)*u(E,B),y+(R-y)*B,u(m,B)+Math.sin(Q)*u(_,B)]},T);return F.material.side=ee,b.add(F),F},d=t.w||0,g=t.sq||0,v=.92-g*.46,x=n?.92:1;for(let b of[-1,1]){let T=t.rn?1:0,E=t.w?Math.sin(d)*(T?.85:.5)*b+T*.18:0,_=t.w?Math.max(T*.2,-Math.cos(d)*b)*(T?1.5:.7):0,m,y;g?(m=[b*.17,.46,.33],y=[b*.13,.07,.06]):(m=[b*.095,v-.42*Math.cos(E),.42*Math.sin(E)+(t.cr||0)*.3+.012],y=[b*.1,m[1]-.42*Math.cos(E-_),m[2]+.42*Math.sin(E-_)-(t.cr||0)*.3-.012]),h(e,o,[b*.076,v-.02,-g*.12],m,.084*x,.064*x),h(e,o,m,[y[0],y[1]+.03,y[2]],.064*x,.052*x);let R=yt(e,o,.06,.062,.05,y[0],y[1]+.055,y[2],18),P=new Pt;P.position.set(y[0],y[1]-.03,y[2]+.055),P.rotation.x=t.w?(_-E)*.5:0,e.add(P),lt(P,l,.056,0,.022,.03,.72).scale.set(.86,.72,2.1);let k=lt(P,l,.055,0,.045,-.035,.9);lt(P,c,.058,0,-.008,.028,.3).scale.set(.92,.28,2.15)}let p=new Pt;if(p.position.set(0,v,-g*.12),p.rotation.x=(t.b||0)+g*.42,e.add(p),f(p,o,n?[.07,.17,.178,.15]:[.07,.158,.165,.158],n?[.07,.125,.128,.1]:[.07,.112,.115,.105],n?[0,-.012,-.012,0]:[0,-.008,-.004,0],-.09,.09,12),f(p,r,n?[.172,.158,.132,.142,.166,.172,.15,.052]:[.168,.16,.158,.175,.2,.208,.18,.058],n?[.122,.106,.092,.112,.128,.108,.082,.05]:[.114,.108,.106,.118,.126,.114,.086,.054],n?[-.006,0,.004,.012,.016,.004,-.008,-.008]:[-.002,.002,.004,.006,.006,0,-.008,-.008],.03,.545),!t.u){let b=new Z(new me(.062,.011,8,26),r);b.rotation.x=Math.PI/2+.18,b.position.set(0,.54,-.004),p.add(b),A(p,It("belt",3810326,.6),.001,.001,.001,0,0,0)}if(t.u){let b=J("vest",{color:15886866,roughness:.8,emissive:5906432,emissiveIntensity:.5,side:ee}),T=J("refl2",{color:15265007,roughness:.3,side:ee});f(p,b,[.176,.17,.17,.186,.21,.214,.19],[.124,.118,.116,.128,.137,.124,.096],[0,.002,.004,.006,.006,0,-.008],.07,.5);for(let E of[.17,.32]){let _=(E-.07)/.43,m=u([.176,.17,.17,.186,.21,.214,.19],_)+.012,y=u([.124,.118,.116,.128,.137,.124,.096],_)+.012;f(p,T,[m,m],[y,y],[.005,.005],E,E+.042,2)}}let S=n?.142:.172,w=n?.86:1;for(let b of[-1,1]){let T=b<0?t.l||0:t.r||0,E=b<0?t.le==null?.25:t.le:t.re==null?.25:t.re,_=(b<0?t.lo:t.ro)||.16,m=[b*S,.462,-.004],y=[m[0]+b*Math.sin(_)*.27,m[1]-Math.cos(T)*Math.cos(_)*.27,Math.sin(T)*.27],R=[y[0]+b*Math.sin(_)*.1,y[1]-Math.cos(T+E)*.235,y[2]+Math.sin(T+E)*.235],P=[m[0]+(y[0]-m[0])*.72,m[1]+(y[1]-m[1])*.72,m[2]+(y[2]-m[2])*.72];h(p,t.u?r:s,m,y,.05*w,.043*w),h(p,r,m,P,.063*w,.057*w),h(p,t.u?r:s,y,R,.042*w,.029*w);let F=t.u?It("glv",3817285,.8):s,k=new Pt,B=new z(R[0]-y[0],R[1]-y[1],R[2]-y[2]).normalize();k.position.set(...R),k.quaternion.setFromUnitVectors(new z(0,-1,0),B),p.add(k),lt(k,F,.04,0,-.035,0).scale.set(.58,1.12,1);for(let D=0;D<4;D++){let W=(D-1.5)*.018;h(k,F,[0,-.066,W],[b*-.008,-.108+Math.abs(D-1.3)*.006,W],.0105,.0085)}if(h(k,F,[0,-.03,.034],[b*-.008,-.066,.048],.0115,.0095),t.u&&b>0&&t.tool){let D=A(k,N.steel(),.02,.02,.26,0,-.085,.07)}}h(p,s,[0,.5,-.012],[0,.6,.004],n?.044:.054,n?.043:.052);let M=new Pt;M.position.set(0,.6,.004),M.rotation.set(t.hp||0,t.hy||0,0,"YXZ"),p.add(M);{let b=n?[.008,.034,.056,.068,.073,.0745,.07,.05,.004]:[.008,.046,.066,.074,.077,.078,.073,.053,.004],T=[.008,.045,.076,.089,.094,.097,.092,.068,.004],E=[.055,.045,.02,.01,.006,0,-.006,-.01,-.012],_=f(M,s,b,T,E,0,.252,34);_.material=s,s.side=ee}{let b=new Z(new Se(1,14,10),s);b.scale.set(n?.0105:.0135,.026,.016),b.position.set(0,.112,.1),b.rotation.x=-.25,M.add(b);let T=lt(M,s,n?.0125:.0155,0,.094,.107,.78);for(let _ of[-1,1]){lt(M,s,.008,_*.011,.093,.1,.8);let m=lt(M,J("eyw",{color:16052714,roughness:.18}),.0145,_*.031,.136,.082,.62);m.scale.x=1.12;let y=lt(M,J("iris",{color:4927260,roughness:.12}),.0072,_*.031,.1355,.0925);y.scale.z=.5;let R=lt(M,It("pup",525829,.08),.0038,_*.031,.1355,.0958);R.scale.z=.4;let P=new Z(new Se(.0168,16,8,0,6.3,0,1.18),s);if(P.position.set(_*.031,.1375,.0815),P.rotation.x=.42,P.scale.set(1.12,.72,1),M.add(P),n){let k=new Z(new me(.0152,.0016,6,16,2.4),N.black());k.position.set(_*.031,.1375,.0885),k.rotation.z=.37,M.add(k)}for(let k=0;k<4;k++)A(M,a,.0125,n?.0042:.0072,.006,_*(.0155+k*.0102),.1585+Math.sin(k*.9+.4)*.0042-(t.u?(3-k)*.0022:0),.0945-k*k*.0011).rotation.set(-.15,_*k*.13,_*(k<2?.16:-.22));lt(M,s,.022,_*(n?.074:.078),.122,-.004,1.25).scale.set(.38,1.25,.8),n&&lt(M,J("gold2",{color:14725194,metalness:1,roughness:.2}),.005,_*.077,.093,.002)}let E=J(n?"lipf":"lipm",{color:n?12076351:11034702,roughness:n?.3:.55});for(let[_,m,y]of[[.0635,.0045,.0935],[.0565,.0056,.0925]])lt(M,E,1,0,_,y).scale.set(n?.0215:.0235,m,.0065);if(A(M,It("mth",4857882,.8),n?.036:.041,.0015,.004,0,.0602,.0975),t.bl)for(let _ of[-1,1]){let m=lt(M,J("blush",{color:14698556,transparent:!0,opacity:.42,roughness:.8}),.021,_*.046,.098,.073);m.scale.z=.5}}if(t.u){for(let m of[-1,1]){let y=lt(M,a,1,m*.0155,.0735,.098);y.scale.set(.0185,.0075,.009),y.rotation.z=-m*.22}let b=J("capu",{color:2047331,roughness:.85,side:ee}),T=new Z(new Se(.1,28,14,0,6.3,0,1.5),b);T.scale.set(.88,.92,1.08),T.position.set(0,.168,-.006),M.add(T);let E=yt(M,b,.075,.08,.008,0,.176,.085,28);E.rotation.x=.14,E.scale.z=.92;let _=new Z(new Se(.094,24,12,0,6.3,.9,1.1),a);_.scale.set(.86,1,1.04),_.position.set(0,.14,-.018),_.rotation.x=-.32,M.add(_)}else if(t.hs!=="b"){let b=new Z(new Se(.1,34,20,0,6.3,0,1.62),a);b.scale.set(.875,.98,1.07),b.position.set(0,.156,-.014),b.rotation.x=-.52,M.add(b);let T=Ue(12);for(let E=0;E<(n?16:22);E++){let _=-1.05+E/(n?15:21)*2.1,m=Math.sin(_)*.068,y=Math.cos(_)*.076+.003,R=.202-Math.abs(_)*.017+T()*.006;h(M,a,[m*.8,.236-Math.abs(_)*.012,y*.52],[m*1.05,R-(n?.002:0),y],.0135,.0075)}for(let E of[-1,1])h(M,a,[E*.074,.175,.012],[E*.077,t.hs==="l"?.1:.118,.008],.013,.006);if(t.hs==="l"){let E=f(M,a,[.045,.075,.088,.094,.092,.086],[.018,.03,.036,.045,.062,.075],[-.085,-.082,-.074,-.062,-.045,-.028],-.13,.2,18);for(let _ of[-1,1])h(M,a,[_*.076,.18,0],[_*.09,.05,.006],.021,.02),h(M,a,[_*.09,.05,.006],[_*.084,-.1,.022],.02,.009)}}else{let b=new Z(new Se(.096,24,12,0,6.3,1.05,.62),J("stub",{color:new Xt(t.h||"#2e211a"),roughness:.95,transparent:!0,opacity:.28}));b.scale.set(.84,1,1.03),b.position.set(0,.146,-.012),b.rotation.x=-.5,M.add(b)}e.rotation.y=t.y||0;let I=new Pt;return I.add(e),I},bush:i=>{let t=new Pt,e=Ue(i+60),n=[[0,.24,0,.42,.28,.38],[.36,.17,.1,.28,.2,.28],[-.33,.16,.06,.26,.19,.26]];er(t,ws([10726754,11577189,8364118][i%3]),n,330,.115,i+9);for(let s=0;s<5;s++)Ni(t,cn(),[0,0,0],[(e()-.5)*.7,.35,(e()-.5)*.4],.018,.008);return t}},It=(i,t,e,n)=>J("f"+i,Object.assign({color:t,roughness:e??.8},n)),yt=(i,t,e,n,s,r,o,a,c)=>{let l=new Z(new ce(e,n,s,c||18),t);return l.position.set(r,o,a),i.add(l),l},lt=(i,t,e,n,s,r,o)=>{let a=new Z(new Se(e,16,12),t);return a.scale.y=o||1,a.position.set(n,s,r),i.add(a),a},we=(i,t,e,n,s,r,o,a)=>{let c=new Z(new no(e,n,a||18),t);return c.position.set(s,r,o),i.add(c),c},Ke=()=>J("stone",{color:13087887,roughness:.92,normalMap:gt(ut.tile,2,2),normalScale:new st(1,1),map:gt(ut.plasC,1,1,!0)}),hi=()=>J("greyst",{color:10130570,roughness:.95,normalMap:gt(ut.bark,1,1),normalScale:new st(1.2,1.2)}),$c=()=>It("snow",16120060,.7),_o=()=>J("water",{color:3116981,roughness:.08,metalness:.2,normalMap:gt(ut.plas,3,3),normalScale:new st(1.5,1.5),envMapIntensity:1.4}),Kc=(i,t,e)=>{A(i,J("gp"+t,{color:t,roughness:.95,normalMap:gt(ut.leaf,4,3)}),e||6,.12,4.4,0,0,-2.1)},ys=(i,t,e,n)=>{A(i,J("wood",{color:10843711,roughness:.85,normalMap:gt(ut.bark,1,1)}),.9,.38,.62,t,.25,e);let s=It("fr"+n,n,.45),r=Ue(9);for(let o=0;o<16;o++)lt(i,s,.1,t-.34+o%4*.23,.47+(o>11?.1:0),e-.2+(o>>2)%3*.2+r()*.03)},ol={garden(i,t){Kc(i,5077557,6.4);let e=Ue(5),n=fi(4160052),s=It("fl"+t.c,t.c,.5),r=It("fl2"+t.c2,t.c2||t.c,.5);for(let a=0;a<5;a++)for(let c=0;c<9;c++){let l=-2.9+c*.72+a%2*.3,h=-.35-a*.8;ke(i,n,.3,l,.3,h,c+a*9,.8);for(let u=0;u<7;u++){let f=e()*6.3,d=e()*.27;lt(i,u%3?s:r,t.t?.085:.095,l+Math.cos(f)*d,.5+e()*(t.t?.24:.12),h+Math.sin(f)*d+.05,t.t?1.5:.8)}}let o=N.white();for(let a of[-1.3,1.3])Tt(i,o,[a,0,.2],[a,2.2,.2],.05);for(let a=0;a<9;a++){let c=a/8*Math.PI,l=-Math.cos(c)*1.3,h=2.2+Math.sin(c)*.9;ke(i,n,.24,l,h,.2,a),lt(i,s,.13,l+.08,h+.1,.4),lt(i,s,.11,l-.1,h-.06,.4)}return[6.6,3.7]},orchard(i,t){Kc(i,7309890,6.4);let e=fi(t.l||5212730),n=It("of"+t.c,t.c,.4),s=Ue(t.c);for(let[r,o,a]of[[-2,-1.2,1],[.5,-2.4,.95],[2.3,-1.1,1.05]]){yt(i,cn(),.1,.17,1.3,r,.65,o),ke(i,e,.95*a,r,2,o,r*7+20),ke(i,e,.6,r+.6,1.75,o+.2,5),ke(i,e,.6,r-.6,1.8,o+.1,8);for(let c=0;c<22;c++){let l=s()*3.14,h=s()*2.2-1;lt(i,n,.12,r+Math.cos(l)*Math.cos(h)*1.12,1.95+Math.sin(h)*.85,o+Math.sin(l)*Math.cos(h)*1+.12)}}return ys(i,-.9,.1,t.c),ys(i,.2,.15,t.c),ys(i,1.2,.05,t.c),[6.6,3.3]},rows(i,t){for(let e=0;e<6;e++){let n=-e*.85,s=e*.38;A(i,It("soil",8018488),6.6,.4+s,.85,0,s/2-.05,n-.3);for(let r=0;r<11;r++)ke(i,fi(t.c),.36,-3+r*.6,s+.4,n-.25,r+e*11,.65)}return ys(i,0,.35,t.f||6270522),[6.8,3.4]},castle(i,t){let e=Ke(),n=[-2.6,2.6];A(i,hi(),7,.9,4,0,.35,-2.2),A(i,e,5.2,2.3,.7,0,1.9,-1.4);for(let r=0;r<9;r++)A(i,e,.36,.35,.72,-2.3+r*.58,3.2,-1.4);for(let r of n){yt(i,e,.85,.95,3.6,r,2.4,-1.3,24);for(let o=0;o<9;o++){let a=o/9*6.28;A(i,e,.28,.35,.28,r+Math.cos(a)*.75,4.35,-1.3+Math.sin(a)*.75)}A(i,N.black(),.14,.6,.1,r,2.9,-.42)}A(i,N.black(),1.1,1.5,.1,0,1.5,-1.03);let s=yt(i,N.black(),.55,.55,.1,0,2.25,-1.03);return s.rotation.x=Math.PI/2,Tt(i,N.steel(),[0,3,-1.4],[0,5.3,-1.4],.03),A(i,N.red(),.95,.6,.03,.5,4.95,-1.4),[7.2,5.4]},mosque(i,t){let e=It("msq",15130573,.85,{normalMap:gt(ut.plas,2,2)}),n=It("dome"+(t.c||0),t.c||6124674,.35,{metalness:.4});A(i,e,4,2.2,3.6,0,1.1,-2.2),lt(i,n,1.6,0,2.2,-2.2);for(let s of[-1.5,1.5])lt(i,n,.55,s,2.2,-.9);we(i,It("gold",14263584,.3,{metalness:.9}),.08,.5,0,4,-2.2);for(let s of t.one?[2.7]:[-2.7,2.7])yt(i,e,.2,.24,4.6,s,2.3,-1.6),yt(i,e,.34,.28,.2,s,3.6,-1.6),we(i,n,.24,1,s,5.1,-1.6);for(let s=0;s<3;s++){A(i,N.black(),.6,1.1,.06,-1.2+s*1.2,.65,-.38);let r=yt(i,N.black(),.3,.3,.06,-1.2+s*1.2,1.2,-.38);r.rotation.x=Math.PI/2}return t.turq&&we(i,It("turq",2071183,.35),.8,1.6,0,4.1,-2.2,12),[6,5.8]},tower(i,t){let e=t.white?N.white():Ke();if(t.k==="clock"){A(i,e,1.9,1.4,1.9,0,.7,-1.2),yt(i,e,.62,.72,2.4,0,2.6,-1.2,8),A(i,e,1.35,1.1,1.35,0,4.3,-1.2);let n=yt(i,N.white(),.42,.42,.08,0,4.3,-.5);n.rotation.x=Math.PI/2,A(i,N.black(),.05,.32,.04,0,4.42,-.44),A(i,N.black(),.24,.05,.04,.1,4.3,-.44),we(i,It("tg",3112308,.4),.95,1.2,0,5.4,-1.2,8);for(let s of[-.95,.95])lt(i,Ke(),.32,s,1.6,-.35)}else if(t.k==="light"){yt(i,N.white(),.65,.95,4.2,0,2.1,-1.2,24);for(let n=0;n<2;n++)yt(i,N.red(),.78-n*.12,.84-n*.12,.6,0,1.4+n*1.5,-1.2,24);yt(i,N.dark(),.95,.95,.12,0,4.25,-1.2),yt(i,N.head(),.42,.42,.7,0,4.65,-1.2),we(i,N.red(),.6,.6,0,5.3,-1.2),A(i,hi(),3.4,.4,3,0,.1,-1.4)}else{yt(i,e,1.15,1.25,4,0,2,-1.4,28);for(let n=0;n<9;n++){let s=n/9*6.28;A(i,N.black(),.24,.5,.24,Math.cos(s)*1.08,3.5,-1.4+Math.sin(s)*1.08)}yt(i,N.dark(),1.38,1.38,.12,0,4.05,-1.4,28),yt(i,e,.95,1,.7,0,4.4,-1.4,24),we(i,It("gt",4940912,.4,{metalness:.4}),1.25,1.9,0,5.7,-1.4,28)}return[4.2,6.8]},ruins(i,t){let e=t.w?It("marb",15328214,.6):Ke();A(i,e,6.2,.35,3,0,.12,-1.6),[-2.5,-1.25,0,1.25,2.5].forEach((s,r)=>{let o=[3,3,3,1.7,.9][r];yt(i,e,.26,.3,o,s,.3+o/2,-1.2,16),o===3&&A(i,e,.75,.24,.75,s,3.4,-1.2)}),A(i,e,3.4,.5,.8,-1.25,3.75,-1.2);let n=yt(i,e,.28,.28,1.6,1.9,.5,0);return n.rotation.z=1.4,A(i,e,.7,.5,.6,-.4,.45,.1).rotation.y=.5,[6.4,4.4]},gate(i){let t=Ke(),e=new _e;e.moveTo(-2.2,0),e.lineTo(-2.2,4.4),e.lineTo(2.2,4.4),e.lineTo(2.2,0),e.lineTo(.85,0),e.lineTo(.85,2.1),e.quadraticCurveTo(.8,2.8,0,3.4),e.quadraticCurveTo(-.8,2.8,-.85,2.1),e.lineTo(-.85,0),e.lineTo(-2.2,0);let n=new Ze(e,{depth:1,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});n.translate(0,0,-1.5),i.add(new Z(n,t));for(let s of[-1.5,1.5])for(let r=0;r<5;r++)A(i,r%2?t:hi(),.75,.5,.08,s,.6+r*.75,-.42);for(let s of[-2.6,2.6])yt(i,It("brk",10835516,.85,{normalMap:gt(ut.tile,2,4)}),.36,.42,5.4,s,2.7,-1.2),we(i,It("turq",2071183,.35),.4,.7,s,5.7,-1.2);return[6.4,6.2]},chimneys(i,t){let e=It("tuff",14466968,.95,{normalMap:gt(ut.bark,1,1),normalScale:new st(1.4,1.4)}),n=It("cap",6113855,.9,{normalMap:gt(ut.bark,1,1)});return(t.n===3?[[-1.7,3.6,-1],[0,4.4,-1.6],[1.8,3.2,-.8]]:[[-2.4,3,-1.2],[-.9,4.4,-2],[.9,3.4,-.9],[2.4,4,-1.9]]).forEach(([s,r,o])=>{we(i,e,.95,r*1.25,s,r*.6,o,14),we(i,n,.55,.8,s,r+.25,o,10)}),A(i,N.black(),.4,.7,.1,.9,.9,-.12),lt(i,It("bln",14826299,.5),.75,2.6,5.6,-3,1.15),lt(i,It("bln2",16761358,.5),.5,-2.7,5.2,-3.4,1.15),A(i,cn(),.3,.22,.3,2.6,4.45,-3),[6.6,6.6]},fall(i,t){let e=hi();for(let n=0;n<9;n++)ke(i,e,1.1,-3+n*.75,.9+n%3*.2,-2.6,n,1.3);for(let n=0;n<8;n++)ke(i,e,1,-2.7+n*.8,2.6+n%2*.2,-3,n+20,1.2);for(let n of[-.5,.1,.6])A(i,It("fw",15004666,.3,{transparent:!0,opacity:.92}),.55,3.5,.12,n,1.9,-1.5+n*.1);A(i,_o(),6.6,.1,2.6,0,.05,-.4);for(let n=0;n<9;n++)lt(i,$c(),.24,-.9+n*.24,.18,-1.1,.6);return ke(i,fi(4885052),.8,-2.8,3.8,-2.4,3),ke(i,fi(4160828),.8,2.7,3.7,-2.4,6),[6.8,4.8]},lake(i,t){A(i,t.salt?It("salda",15986660,.8):It("shore",12166010,.9),7,.12,4.4,0,.02,-2),A(i,t.salt?It("saldaw",3130582,.08,{normalMap:gt(ut.plas,3,3)}):_o(),6.6,.1,3.2,0,.1,-2.6);for(let a=0;a<7;a++){let c=It("hill"+a%2+(t.snow||0),t.snow?14674160:a%2?4155973:5208651);we(i,c,1.4,1.5+a%3*.6,-3+a,.8,-5,9)}let e=Dn.pine(t.snow?4:1);e.position.set(-2.7,0,-.6),e.scale.setScalar(.75),i.add(e);let n=Dn.pine(t.snow?4:2);n.position.set(2.8,0,-.9),n.scale.setScalar(.65),i.add(n);let s=new _e;s.moveTo(-.8,0),s.quadraticCurveTo(0,-.3,.8,0),s.lineTo(1,.3),s.lineTo(-1,.3);let r=new Ze(s,{depth:.5,bevelEnabled:!1}),o=new Z(r,It("boat",12863534,.6));return o.position.set(.3,.25,-2),i.add(o),t.isl&&ke(i,fi(6986312),.7,-.9,.2,-2.9,4,.3),[7,3.4]},cave(i,t){let e=hi();for(let r=0;r<10;r++)ke(i,e,1.15,-3+r*.68,.8+r%2*.3,-2.4,r,1.2);for(let r=0;r<8;r++)ke(i,e,1.05,-2.5+r*.7,2.4,-2.7,r+30,1.1);let n=lt(i,N.black(),1.25,0,.7,-1.2,1.25);n.scale.z=.35;let s=It("stl"+(t.c||0),t.c||15324070,.4,{emissive:7031324,emissiveIntensity:.8});for(let r=0;r<7;r++){let o=we(i,s,.11,.5+r%3*.25,-.75+r*.25,1.65-r%3*.08,-.72);o.rotation.x=Math.PI,we(i,s,.12,.35+r%2*.2,-.75+r*.25,.2,-.7)}for(let r of[-1.6,1.6])Tt(i,cn(),[r,0,0],[r,1.3,0],.05),lt(i,N.head(),.13,r,1.45,0);return[6.8,3.9]},mountain(i,t){let e=hi();we(i,e,3.3,5.2,.2,2.5,-3.6,9),we(i,$c(),1.55,2.4,.2,4,-3.6,9),we(i,e,1.9,2.8,-2.2,1.3,-2.6,8),we(i,$c(),.72,1.05,-2.2,2.25,-2.6,8),we(i,e,1.6,2.1,2.5,.95,-2.2,8);for(let n=0;n<4;n++){let s=Dn.pine(t.snow?4:n);s.scale.setScalar(.42),s.position.set(-2.8+n*1.8,0,-.5-n%2*.4),i.add(s)}return[7,5.4]},heads(i){let t=Ke();we(i,It("grv",11050118,.95,{normalMap:gt(ut.bark,3,3)}),3.4,3.4,0,1.6,-3.6,24);for(let[e,n]of[[-2,1],[-.65,1.15],[.75,1.05],[2.1,.95]]){lt(i,t,.5*n,e,.75,-.3,1.25),A(i,t,.16,.34,.2,e,.78,.2);for(let s of[-.17,.17])A(i,N.black(),.13,.05,.03,e+s,.93,.17);A(i,N.black(),.24,.04,.03,e,.48,.17),we(i,t,.46*n,.8,e,1.65,-.35,12)}return[6,4]},horse(i){let t=J("wood",{color:10843711,roughness:.85,normalMap:gt(ut.bark,1,1)});A(i,t,2.9,1.4,1.3,0,2.5,-1.2);for(let e of[-1.15,1.15])for(let n of[-.75,-1.65])A(i,t,.32,1.9,.32,e,.95,n);A(i,t,.75,1.9,.75,1.5,3.6,-1.2).rotation.z=-.45,A(i,t,1.25,.6,.6,2.25,4.45,-1.2).rotation.z=-.25,A(i,cn(),.2,1.6,.35,1.05,4,-1.2).rotation.z=-.45,A(i,cn(),.16,1.3,.16,-1.6,2.3,-1.2).rotation.z=.35,A(i,t,1.1,.9,1,-.3,3.55,-1.2),A(i,N.black(),.3,.35,.05,-.3,3.6,-.68);for(let e of[-1.15,1.15]){let n=yt(i,cn(),.36,.36,.2,e,.3,-.5);n.rotation.x=Math.PI/2}for(let e=0;e<8;e++)Tt(i,t,[-.2,e*.24,.1],[.3,e*.24,.1],.03);return[5.4,5.2]},tpillars(i){let t=Ke();A(i,It("dirt",11569754,.95),6.6,.12,4,0,.02,-2);for(let e=0;e<9;e++){let n=e/8*3.14;A(i,t,1,.8,.5,Math.cos(n)*2.9,.4,-1.6-Math.sin(n)*1.6).rotation.y=n}for(let[e,n,s]of[[-.8,-1.3,3.4],[.9,-1.3,3.4],[-2.4,-1.2,2.2],[2.5,-1.2,2.2]])A(i,t,.5,s,.32,e,s/2,n),A(i,t,1.35,.6,.4,e,s+.25,n);return[6.6,4.3]},stall(i,t){let e=J("wood",{color:10843711,roughness:.85,normalMap:gt(ut.bark,1,1)}),n=It("aw"+t.c,t.c,.7),s=It("fd"+t.f,t.f,.4);A(i,e,3.6,.95,1.2,0,.5,-.9),A(i,N.white(),3.75,.08,1.35,0,1,-.9);for(let a of[-1.8,1.8])for(let c of[-.3,-1.6])Tt(i,e,[a,0,c],[a,2.6,c],.05);for(let a=0;a<8;a++){let c=A(i,a%2?N.white():n,.5,.06,1.75,-1.75+a*.5,2.65,-.8);c.rotation.x=.28,A(i,a%2?N.white():n,.5,.26,.04,-1.75+a*.5,2.3,.02)}let r=t.k||"pile";if(r==="doner"){Tt(i,N.steel(),[0,1,-.8],[0,2.35,-.8],.03);let a=yt(i,s,.4,.22,1,0,1.6,-.8);a.material=It("dn",t.f,.5,{normalMap:gt(ut.corr,1,3)}),A(i,It("fire",16742944,.5,{emissive:16734736,emissiveIntensity:1.2}),.7,1,.06,0,1.6,-1.35);for(let c of[-1.2,1.2])yt(i,N.white(),.36,.3,.06,c,1.08,-.7),lt(i,s,.2,c,1.16,-.7,.5)}else if(r==="tray")for(let a of[-1.15,0,1.15]){yt(i,N.steel(),.5,.5,.07,a,1.09,-.75,28),yt(i,s,.45,.45,.1,a,1.13,-.75,28);for(let c=0;c<9;c++)lt(i,It("top"+(t.t||0),t.t||7319098,.6),.05,a+Math.cos(c*.7)*.28,1.2,-.75+Math.sin(c*.7)*.28)}else if(r==="cup")for(let a=0;a<5;a++)we(i,It("wf",14263386,.8),.15,.4,-1.3+a*.65,1.25,-.6).rotation.x=Math.PI,lt(i,a%2?N.white():s,.19,-1.3+a*.65,1.55,-.6);else for(let a=0;a<3;a++)for(let c=0;c<14;c++)lt(i,s,.13,-1.45+a*1.15+c*.37%.6,1.12+(c>8?.14:0),-1+c*.23%.5);let o=It("skin",14262899,.7);return lt(i,o,.2,.9,2,-1.5),yt(i,N.white(),.24,.28,.7,.9,1.5,-1.5),yt(i,N.white(),.21,.17,.2,.9,2.22,-1.5),[4.2,3.2]},market(i,t){return ol.stall(i,{c:t.c,f:t.f}),ys(i,-1.2,.15,t.f),ys(i,.1,.2,t.f),[4.2,3.2]},ship(i){A(i,_o(),6.8,.1,3.4,0,.04,-1.6);let t=new _e;t.moveTo(-2.5,.1),t.lineTo(2.3,.1),t.lineTo(3,1.3),t.lineTo(-2.8,1.2);let e=new Ze(t,{depth:1.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.1,bevelSegments:2});e.translate(0,0,-2.1),i.add(new Z(e,It("hull",1843750,.6))),A(i,N.red(),5,.18,1.2,-.1,.22,-1.55),A(i,N.white(),2.6,.75,.95,-.3,1.6,-1.5),A(i,N.white(),1.1,.6,.85,.5,2.25,-1.5),yt(i,N.black(),.24,.26,1.3,-.6,2.6,-1.5);for(let n of[-2,2])Tt(i,cn(),[n,1.2,-1.5],[n,3.9,-1.5],.05);for(let n=0;n<5;n++){let s=yt(i,N.glass(),.12,.12,.05,-1.2+n*.5,1.6,-1);s.rotation.x=Math.PI/2}return A(i,N.red(),.6,.38,.03,2.35,3.65,-1.5),[6.8,4.1]},cat(i){let t=N.white();yt(i,Ke(),1.5,1.6,.6,0,.3,-1),lt(i,t,.85,0,1.4,-1,1.15),lt(i,t,.62,0,2.55,-.8,.92);for(let n of[-.36,.36])we(i,t,.22,.45,n,3.15,-.85,4),lt(i,It(n<0?"eb":"ea",n<0?3120096:15771676,.15,{emissive:n<0?1400992:9067008,emissiveIntensity:.5}),.13,n*.72,2.62,-.28),yt(i,t,.16,.18,.9,n,.95,-.35);lt(i,It("nose",15241116,.5),.07,0,2.42,-.2);let e=new Z(new me(.75,.16,10,20,2.6),t);return e.position.set(.9,1.2,-1.2),i.add(e),[4,3.6]},rooster(i){yt(i,Ke(),1.4,1.5,.6,0,.3,-1);let t=It("rb",2761760,.5),e=N.red(),n=It("rn",15261896,.6);for(let s of[-.2,.25])yt(i,N.yellow(),.05,.05,.7,s,.95,-1);lt(i,t,.8,0,1.8,-1,.85),yt(i,n,.2,.42,1.1,-.65,2.6,-1).rotation.z=.35,lt(i,n,.27,-.9,3.2,-1),we(i,N.yellow(),.1,.3,-1.2,3.18,-1).rotation.z=1.57;for(let s=0;s<4;s++)lt(i,e,.12,-1.05+s*.13,3.5-Math.abs(s-1.5)*.05,-1,1.4);lt(i,e,.1,-1.05,2.95,-.95,1.5);for(let s=0;s<6;s++){let r=new Z(new me(.7+s*.08,.06,6,14,2),s%2?It("tf",2059605,.35):t);r.position.set(.55,1.6+s*.07,-1+(s-3)*.05),r.rotation.z=-.3,i.add(r)}return[4,3.9]},terraces(i){let t=It("trv",16052714,.7,{normalMap:gt(ut.plas,3,3),normalScale:new st(2,2)}),e=It("trw",7327974,.08);for(let n=0;n<5;n++)for(let s=0;s<4-(n>2?1:0);s++){let r=-2.4+s*1.6+n%2*.6,o=.3+n*.55,a=-.3-n*.8,c=.95;yt(i,t,c,c*.75,.55+o,r,o/2,a,20),yt(i,e,c*.86,c*.86,.06,r,o+.29,a,20)}return[7,3.6]},beach(i,t){A(i,It("sand",15127456,.95),7,.12,1.8,0,.02,-.5),A(i,It("sea",2074048,.08,{normalMap:gt(ut.plas,3,3)}),7,.1,3,0,.03,-2.8);for(let n=0;n<5;n++)ke(i,hi(),1,-3.2+(n>2?n*1.35:n*.7),.9,-4.1,n,1.6);for(let[n,s]of[[-1.4,15022139],[1.5,16761358]]){Tt(i,N.white(),[n,0,-.5],[n,2,-.5],.04);let r=we(i,It("um"+s,s,.7,{side:ee}),1.05,.5,n,2.05,-.5,10);r.rotation.z=.08,A(i,N.white(),.5,.12,1.3,n+.5,.3,-.3)}let e=Dn.palm(1);return e.scale.setScalar(.85),e.position.set(2.9,0,-1.2),i.add(e),[7,4.6]},house(i,t){for(let[e,n]of[[-1.7,0],[1.75,1]]){let s=It("sfw",15854816,.9),r=It("sfb",6109732,.8),o=It("sfr",10831919,.75,{normalMap:gt(ut.tile,2,1)});A(i,Ke(),2.7,1.3,2.6,e,.65,-1.7),A(i,s,3.1,2.4,2.9,e,2.5,-1.6);let a=we(i,o,2.5,1.1,e,4.2,-1.6,4);a.rotation.y=Math.PI/4;for(let c=0;c<2;c++)for(let l=0;l<4;l++)A(i,r,.5,.86,.06,e-1.1+l*.73,2+c*1.05,-.14),A(i,N.glass(),.38,.72,.08,e-1.1+l*.73,2+c*1.05,-.13);A(i,r,.8,1.2,.06,e,.6,-.38)}return[7,4.8]},bridge(i){let t=Ke(),e=new _e;e.moveTo(-3.3,0),e.lineTo(-3.3,1),e.lineTo(0,2.6),e.lineTo(3.3,1),e.lineTo(3.3,0),e.lineTo(1.7,0),e.absarc(0,0,1.7,0,Math.PI,!1),e.lineTo(-3.3,0);let n=new Ze(e,{depth:1.2,bevelEnabled:!1});n.translate(0,0,-2),i.add(new Z(n,t)),A(i,_o(),7,.08,2.6,0,.04,-.9);for(let s of[-2.6,2.6])yt(i,t,.2,.24,2.2,s,2.3,-.9);return ke(i,fi(6065982),.7,-3.1,.4,-.2,2),ke(i,hi(),.5,2.6,.1,0,2),[7,3.7]},tombs(i){let t=It("ahl",10902076,.9,{normalMap:gt(ut.tile,1,3)});Kc(i,8358474,6.6);for(let e=0;e<3;e++)for(let n=0;n<5;n++){let s=2.4-e*.2+(n*7+e)%3*.35;A(i,t,.62,s,.2,-2.6+n*1.3+e%2*.4,s/2,-.3-e*1.3),A(i,Ke(),.4,s*.6,.03,-2.6+n*1.3+e%2*.4,s*.5,-.18-e*1.3)}return[6.8,3.4]},pool(i,t){A(i,Ke(),6,.6,3.6,0,.3,-1.8),A(i,It("plw",5749193,.06),5.2,.06,2.8,0,.61,-1.8);for(let e=0;e<9;e++)lt(i,It("stm",16777215,1,{transparent:!0,opacity:.35}),.4+e%3*.16,-2+e*.5,1.1+e%3*.4,-1.8-e%2*.6);for(let e of[-2.6,2.6])yt(i,Ke(),.2,.24,2.4,e,1.4,-3.3);return A(i,Ke(),6,.4,.5,0,2.8,-3.3),[6.4,3.2]},pots(i,t){let e=J("wood",{color:10843711,roughness:.85});for(let n=0;n<3;n++){A(i,e,4.6,.1,.8,0,.5+n*1.05,-.8);for(let s=0;s<5;s++){let r=It("pt"+t.c+s%2,s%2?15921386:t.c,.2),o=-1.8+s*.9,a=.85+n*1.05;if((s+n)%3===0){let c=yt(i,r,.36,.36,.06,o,a+.05,-.75,24);c.rotation.x=1.35,lt(i,It("ptc",13187630,.3),.12,o,a+.05,-.68,.9)}else lt(i,r,.24,o,a,-.8,1.15),yt(i,r,.12,.09,.26,o,a+.33,-.8)}}for(let n of[-2.3,2.3])A(i,e,.12,3.4,.8,n,1.7,-.8);return[5,3.6]}},jh=(i,t,e,n,s,r,o,a,c,l)=>{let h=re(512,Math.round(512*n/e)),u=h.getContext("2d"),f=h.height;u.fillStyle=a,u.fillRect(0,0,512,f),u.strokeStyle=c,u.lineWidth=6,u.strokeRect(9,9,494,f-18),u.fillStyle=c;let d=f*.58;u.font="700 "+d+"px OS,AK,Georgia,serif";let g=u.measureText(t).width;g>440&&(u.font="700 "+d*440/g+"px OS,AK,Georgia,serif"),u.textAlign="center",u.textBaseline="middle",u.fillText(t,256,f*.54);let v=new xe(h);v.colorSpace=se,v.anisotropy=4;let x=new Z(new He(e,n),new Zt({map:v,roughness:.6,emissive:16777215,emissiveMap:v,emissiveIntensity:ln?.75:0}));x.position.set(s,r,o),i.add(x),A(i,J("wood3",{color:5913122,roughness:.8}),e+.12,n+.12,.06,s,r,o-.04)},ir=()=>J("wood3",{color:5913122,roughness:.8}),To=()=>J("wood4",{color:11041608,roughness:.75,normalMap:gt(ut.corr,3,1),normalScale:new st(.6,.6)});function el(i,t,e,n){let s=ir();for(let r of[-1,1])for(let o of[-1,1])Tt(i,s,[t+r*.15,0,e+o*.15],[t+r*.11,.42,e+o*.11],.018);A(i,To(),.36,.045,.36,t,.43,e),A(i,J("kilim"+(n||0),{color:[11022890,3108728,13208095][n||0],roughness:.95,normalMap:gt(ut.corr,4,1)}),.34,.04,.34,t,.465,e)}function nl(i,t,e,n){let s=Le.tgl||(Le.tgl=new Ge({color:11023119,roughness:.05,transparent:!0,opacity:.88,clearcoat:1}));yt(i,J("porc",{color:16514040,roughness:.1}),.055,.045,.012,t,e+.008,n,24),yt(i,s,.024,.02,.03,t,e+.03,n,18),yt(i,s,.019,.024,.02,t,e+.054,n,18),yt(i,s,.027,.019,.032,t,e+.08,n,18);let r=new Z(new me(.027,.002,6,20),N.white());r.rotation.x=Math.PI/2,r.position.set(t,e+.098,n),i.add(r)}function Kg(i,t,e,n,s,r){let o=J("porc",{color:16514040,roughness:.1}),a=J("yem"+r,{color:new Xt(r),roughness:.45,normalMap:gt(ut.bark,2,2),normalScale:new st(.8,.8)}),c=J("grn",{color:6064702,roughness:.9}),l=J("domt",{color:13185574,roughness:.3});if(s==="c"){let h=new Z(new Se(.105,26,12,0,6.3,1.57,1.57),o);h.position.set(t,e+.085,n),h.scale.y=.8,h.material.side=ee,i.add(h),yt(i,a,.097,.097,.006,t,e+.074,n,26);for(let u=0;u<5;u++)lt(i,u%2?c:l,.009,t+Math.cos(u*1.3)*.05,e+.079,n+Math.sin(u*1.3)*.05);yt(i,o,.13,.11,.012,t,e+.006,n,26);return}if(yt(i,o,.165,.12,.02,t,e+.01,n,32),s==="t")for(let h=0;h<6;h++){let u=A(i,a,.062,.042,.062,t-.07+h%3*.07,e+.043,n-.035+Math.floor(h/3)*.07);u.rotation.y=.4,lt(i,c,.011,t-.07+h%3*.07,e+.067,n-.035+Math.floor(h/3)*.07)}else if(s==="b"){let h=lt(i,a,.13,t,e+.028,n,.2);h.scale.x=1.15;for(let u=0;u<9;u++)lt(i,u%3?l:c,.013,t+Math.cos(u*2.4)*.07,e+.052,n+Math.sin(u*2.4)*.05)}else if(s==="p")lt(i,a,.1,t-.02,e+.025,n,.55),lt(i,J("pilav",{color:15854290,roughness:.9,normalMap:gt(ut.bark,4,4)}),.06,t+.09,e+.03,n+.02,.7),lt(i,c,.02,t,e+.085,n);else{for(let u=0;u<3;u++){let f=new Z(new ce(.021,.021,.2,14),a);f.rotation.set(0,.25,Math.PI/2),f.position.set(t-.015,e+.04,n-.05+u*.045),i.add(f)}lt(i,J("pilav",{color:15854290,roughness:.9,normalMap:gt(ut.bark,4,4)}),.045,t+.09,e+.03,n+.06,.7);for(let[u,f]of[[-.09,.09],[-.05,.11]])lt(i,l,.026,t+u,e+.032,n+f,.8);let h=lt(i,c,.016,t+.1,e+.035,n-.06,.7);h.scale.x=3}}function Ms(i,t,e,n){n=n||{};let s=ir();for(let a of[-1,1])for(let c of[-1,1])Tt(i,s,[t+a*.34,0,e+c*.34],[t+a*.32,.7,e+c*.32],.026);A(i,To(),.86,.04,.86,t,.71,e);let r=Le.ekose||(Le.ekose=(()=>{let a=re(128),c=a.getContext("2d");c.fillStyle="#f4efe2",c.fillRect(0,0,128,128),c.fillStyle="rgba(178,40,32,.55)";for(let l=0;l<8;l+=2)c.fillRect(l*16,0,16,128),c.fillRect(0,l*16,128,16);return new Zt({map:gt(a,1,1,!0),roughness:.9})})());if(A(i,r,.9,.014,.9,t,.737,e),n.cl!==0)for(let a of[-1,1])A(i,r,.9,.16,.008,t,.66,e+a*.45),A(i,r,.008,.16,.9,t+a*.45,.66,e);let o=.744;if(n.t&&(nl(i,t-.2,o,e+.16),n.t>1&&nl(i,t+.26,o,e+.18)),n.d){Kg(i,t-.02,o,e+.06,n.d,n.dc||"#a8502a");let a=J("ekmek",{color:13208133,roughness:.85});A(i,To(),.2,.05,.14,t+.28,o+.025,e-.2);for(let c=0;c<4;c++){let l=lt(i,a,.05,t+.22+c*.04,o+.07,e-.2,1);l.scale.x=.35}}yt(i,J("tuz",{color:15263972,roughness:.2}),.016,.02,.06,t+.05,o+.03,e-.3,12)}Object.assign(ol,{kahve(i,t){let e=ir(),n=To();A(i,J("tas",{color:11049862,roughness:.95,normalMap:gt(ut.tile,5,3)}),7.4,.08,4.4,0,0,-1.6);for(let a of[-3.3,0,3.3])for(let c of[.1,-3.4])A(i,e,.14,2.9,.14,a,1.45,c);for(let a of[.1,-3.4])A(i,e,7.2,.16,.16,0,2.95,a);for(let a=0;a<12;a++)A(i,e,.08,.1,4,-3.3+a*.6,3.08,-1.65);let s=[];for(let a=0;a<9;a++)s.push([-3.3+a*.83,3.25+a%2*.1,-.5-a%3*1.1,.62,.22,.7]);s.push([-3.35,2.2,.1,.28,.95,.28],[3.35,2.4,.1,.28,.75,.28]),er(i,ws(8826194),s,900,.17,5);let r=It("uzum",5909084,.35);for(let a=0;a<7;a++)for(let c=0;c<9;c++)lt(i,r,.04,-2.8+a*.95+c*7%3*.035-.03,2.82-Math.floor(c/3)*.06,-.3-a%3*.7);A(i,new Zt({color:15326400,map:gt(ut.wallC,1,1,!0),roughness:.95}),3,2.5,.2,1.7,1.25,-3.3),A(i,n,2.6,1,.6,1.7,.52,-2.5);let o=J("bakir",{color:12876346,metalness:.9,roughness:.25});yt(i,o,.2,.16,.5,1.1,1.27,-2.5,28),lt(i,o,.2,1.1,1.52,-2.5,.6),yt(i,N.white(),.1,.12,.16,1.1,1.72,-2.5,20);for(let a=0;a<6;a++)nl(i,1.6+a*.16,1.03,-2.4);Ms(i,-2,-.9,{t:2}),Ms(i,.2,-1.5,{t:1}),Ms(i,-1.2,-2.6,{});for(let[a,c,l]of[[-2.75,-.9,0],[-1.25,-.8,1],[-.5,-1.5,2],[.95,-1.4,0],[-1.9,-2.6,1],[-.45,-2.6,2]])el(i,a,c,l);for(let a=0;a<14;a++)lt(i,J("ampul",{color:16773312,emissive:16762976,emissiveIntensity:1.6}),.045,-3.2+a*.49,2.72-Math.sin(a/13*Math.PI*2)*.05-.06,.16);return jh(i,t.t||"\xC7ay Bah\xE7esi",2.6,.62,0,3.5,.2,"#2f6b45","#f3e4c3"),[7.4,4.1]},lokanta(i,t){let e=new Zt({color:15124378,map:gt(ut.wallC,1,1,!0),normalMap:gt(ut.plas,3,2),roughness:.95}),n=J("kirem",{color:11882798,roughness:.8,map:gt(ut.tileC,4,2,!0),normalMap:gt(ut.tile,4,2),normalScale:new st(1.6,1.6)}),s=J(ln?"winL":"winD",ln?{color:16767370,emissive:16762206,emissiveIntensity:1.6}:{color:2505288,roughness:.08,metalness:.3,envMapIntensity:1.4});A(i,e,6.6,3,3.6,0,1.5,-3);for(let c of[-1,1]){let l=A(i,n,7.3,.12,2.5,0,3.55,-3+c*1.05);l.rotation.x=c*.5}A(i,J("brick",{color:10116936,roughness:.9,normalMap:gt(ut.tile,2,2)}),.5,1.6,.5,2.3,4.2,-3.6);for(let c of[-2.1,2])A(i,N.white(),1.9,1.5,.1,c,1.6,-1.18),A(i,s,1.7,1.3,.1,c,1.6,-1.15),A(i,N.white(),.05,1.3,.05,c,1.6,-1.08);A(i,ir(),1,2.1,.1,0,1.05,-1.16),A(i,s,.6,.9,.05,0,1.45,-1.1);let r=J("tent2",{color:11875372,roughness:.9,normalMap:gt(ut.corr,6,1)}),o=A(i,r,6.7,.05,1.5,0,2.62,-.55);o.rotation.x=.3,A(i,J("tas",{color:11049862,roughness:.95,normalMap:gt(ut.tile,5,3)}),7.2,.08,2.6,0,0,.1),Ms(i,-2.2,.35,{d:"k",dc:"#8a4424",t:1}),Ms(i,2.1,.3,{d:"c",dc:"#d88a2a",t:1});for(let[c,l,h]of[[-2.95,.3,0],[-1.45,.35,1],[1.35,.3,2],[2.85,.3,0]])el(i,c,l,h);let a=[];for(let c of[-3.2,.75,3.3])yt(i,It("saksi",11031598,.85),.2,.15,.36,c,.2,-.75,18),a.push([c,.62,-.75,.26,.28,.26]);return er(i,ws(9417818),a,160,.12,8),jh(i,t.t||"Lokanta",3,.7,0,3.4,.25,"#b5342c","#f8e8c4"),[7.4,5.2]}});var Qg={masa(i,t){return Ms(i,0,0,t),[.75,1.15]},tabure(i,t){return el(i,0,0,t.c||0),[.35,.6]},cadir(i,t){let e=(t.p==null?8:t.p)/8,n=J("cadirb",{color:13136938,roughness:.9,side:ee,normalMap:gt(ut.plas,4,3),normalScale:new st(1.2,1.2)}),s=J("cadiri",{color:3809296,roughness:1,side:ee}),r=.12+1.42*e,o=1.35,a=2.3,c=[],l=(x,p,S)=>c.push(...x,...p,...S),h=9;for(let x of[-1,1])for(let p=0;p<h;p++)for(let S=0;S<h;S++){let w=(E,_)=>{let m=Math.sin(E*Math.PI)*Math.sin(_*Math.PI)*.09*(1.4-e);return[x*o*(1-_)-x*m,r*_-m*.6+.01,-a*E]},M=w(p/h,S/h),I=w((p+1)/h,S/h),b=w((p+1)/h,(S+1)/h),T=w(p/h,(S+1)/h);l(M,I,b),l(M,b,T)}let u=new be;u.setAttribute("position",new Kt(new Float32Array(c),3)),u.setAttribute("uv",new Kt(new Float32Array(c.length/3*2).map((x,p)=>c[Math.floor(p/2)*3+(p%2?1:2)]*.6),2)),u.computeVertexNormals(),i.add(new Z(u,n));let f=[],d=[-o,.01,-a,o,.01,-a,0,r,-a];f.push(...d,-o,.01,0,-.42,.01,.02,0,r,0,o,.01,0,.42,.01,.02,0,r,0);let g=new be;g.setAttribute("position",new Kt(new Float32Array(f),3)),g.setAttribute("uv",new Kt(new Float32Array(18),2)),g.computeVertexNormals(),i.add(new Z(g,n));let v=new be;if(v.setAttribute("position",new Kt(new Float32Array([-.42,.01,-.05,.42,.01,-.05,0,r*.985,-.05]),3)),v.computeVertexNormals(),i.add(new Z(v,s)),e>.4){Tt(i,ir(),[0,0,.03],[0,r+.12,.03],.022);for(let x of[-1,1])Tt(i,N.white(),[0,r,0],[x*1.75,0,.7],.007),Tt(i,N.steel(),[x*1.75,0,.7],[x*1.8,.14,.74],.014)}return i.rotation.y=-.5,[2.3,1.95]},odun(i){let t=cn();for(let e=0;e<11;e++){let n=e/11*6.283,s=lt(i,J("tas2",{color:9143160,roughness:.95,normalMap:gt(ut.bark,1,1)}),.11,Math.cos(n)*.46,.05,Math.sin(n)*.46,.75);s.rotation.y=e}for(let e=0;e<6;e++){let n=e/6*6.283;Ni(i,t,[Math.cos(n)*.36,.05,Math.sin(n)*.36],[Math.cos(n)*.03,.4,Math.sin(n)*.03],.055,.04)}return lt(i,It("kor",16738840,.6,{emissive:16730632,emissiveIntensity:1.6}),.2,0,.05,0,.45),[.62,.6]},demlik(i){let t=J("emaye",{color:3104646,roughness:.25});for(let n of[-1,1])Tt(i,N.dark(),[n*.5,0,0],[0,1.15,0],.016);Tt(i,N.dark(),[0,0,-.4],[0,1.15,0],.016),Tt(i,N.dark(),[0,1.1,0],[0,.82,0],.006),lt(i,t,.14,0,.62,0,.92),yt(i,t,.07,.09,.05,0,.75,0,20),lt(i,N.black(),.02,0,.79,0),Tt(i,t,[.11,.6,0],[.24,.72,0],.02);let e=new Z(new me(.11,.009,8,24,3.14),N.black());return e.position.set(0,.74,0),i.add(e),[.6,1.25]},kutuk(i){let t=new Z(new ce(.2,.22,1.3,20),cn());t.rotation.z=Math.PI/2,t.position.set(0,.2,0),i.add(t);for(let e of[-1,1]){let n=new Z(new In(.2,22),J("kesit",{color:13212258,roughness:.85}));n.rotation.y=e*Math.PI/2,n.position.set(e*.652,.2,0),i.add(n)}return[.8,.5]}};Dn.sm=(i,t)=>{let e=new Pt;return e.userData.E=Qg[t.k](e,t),e};var jg={};Dn.scene=(i,t)=>{let e=new Pt,n=ol[t.k](e,t.o||{});return jg[t.k]=n,e.userData.W=5,e.userData.S=n,e};var t0={canavar:{d:1513498,t:9314074,l:15131352},emektar:{d:2827812,t:8014376,l:14208436},sport:{d:1381655,t:10361631,l:1842464},cabrio:{d:1776154,t:9067062,l:2237221},bus:{d:3817544,t:5857900,l:13225168},van:{d:3027254,t:5002075,l:12895944},def:{d:2303273,t:7304572,l:12434098}};function t1(i,t,e,n,s,r){let o=s||-1,a=new Pt,c=new Ri;c.environment=nr,c.environmentIntensity=n?.35:.8;let l=new ci(16773336,n?.12:2.1);l.position.set(-2,5,-3),c.add(l);let h=new ci(16771532,n?.1:.55);h.position.set(1,1.5,4),c.add(h),c.add(new Di(13624063,4865072,n?.12:.5));let u=.577,f=(D,W)=>D*u*i*W,d=(D,W)=>D*u*W,g=J("chr",{color:15133164,roughness:.12,metalness:1}),v=J("ivory",{color:15327172,roughness:.35}),x=We(e,{roughness:.38}),p=new Zt({color:2892059,roughness:.62,normalMap:gt(ut.plas,14,5),normalScale:new st(2.2,2.2)}),S=new Zt({color:14273970,roughness:.95,normalMap:gt(ut.plas,10,10),normalScale:new st(1.4,1.4)}),w=re(1024,128),M=w.getContext("2d");M.fillStyle="#6b3c1e",M.fillRect(0,0,1024,128);let I=Ue(31);for(let D=0;D<150;D++){let W=I()*128,q=I()*6;M.strokeStyle=I()<.55?"rgba(38,17,7,"+(.12+I()*.3)+")":"rgba(190,120,66,"+(.08+I()*.2)+")",M.lineWidth=.6+I()*2.2,M.beginPath();for(let Y=0;Y<=1024;Y+=16)M.lineTo(Y,W+Math.sin(Y*.006+q)*7+Math.sin(Y*.021+q*2)*2.2);M.stroke()}for(let D=0;D<4;D++){let W=I()*1024,q=30+I()*70;for(let Y=9;Y>0;Y--)M.strokeStyle="rgba(40,18,8,.32)",M.beginPath(),M.ellipse(W,q,Y*4.6,Y*1.9,.05,0,7),M.stroke()}let b=new xe(w);b.colorSpace=se;let T=new Ge({map:b,roughness:.34,clearcoat:1,clearcoatRoughness:.12}),E=4.6,_=(D,W,q,Y,ht,Rt,H)=>{let et=new Z(new He(W,q),D);return et.position.set(Y,ht,Rt),et.rotation.x=H||0,a.add(et),et};{let D=new _e;D.moveTo(1.1,-.37),D.quadraticCurveTo(2,-.35,2.55,-.6),D.lineTo(1.1,-.9);let W=pn(D,1.72,.1,6);a.add(new Z(W,x)),A(a,g,.014,.012,1.25,0,-.352,-1.75).rotation.x=-.05;for(let q of[-.75,.2])Tt(a,N.black(),[q,-.36,-1.32],[q+.62,-.31,-1.3],.007);for(let q=0;q<26;q++)A(a,N.black(),.05,.004,.05,-1.05+q*.084,-.372,-1.16)}let m=a;{let D=new Pt;D.position.y=.13,m.add(D);let W=(q,Y,ht,Rt,H,et,Mt)=>{let rt=new Z(new He(Y,ht),q);return rt.position.set(Rt,H,et),rt.rotation.x=Mt||0,D.add(rt),rt};{let q=new _e;q.moveTo(1.06,-.47),q.quadraticCurveTo(1,-.405,.88,-.39),q.quadraticCurveTo(.755,-.38,.745,-.415),q.quadraticCurveTo(.74,-.448,.775,-.452),q.lineTo(1.06,-.6),D.add(new Z(pn(q,E,.02,3),p));let Y=new _e;Y.moveTo(1,-.44),Y.lineTo(.775,-.445),Y.lineTo(.755,-.6),Y.quadraticCurveTo(.75,-.66,.8,-.68),Y.lineTo(1,-.72),D.add(new Z(pn(Y,E,.01,2),x))}A(D,T,E,.062,.012,0,-.507,-.758).rotation.x=.13;for(let q of[-.472,-.543])A(D,g,E,.0055,.016,0,q,-.754).rotation.x=.13;for(let q=0;q<130;q++)A(D,v,.016,.003,.004,-2.2+q*.034,-.4,-.742);{let q=-o*.2,Y=-.507,ht=-.738,Rt=re(512,128),H=Rt.getContext("2d"),et=H.createLinearGradient(0,0,0,128);et.addColorStop(0,"#f6e8bd"),et.addColorStop(1,"#e2c27c"),H.fillStyle=et,H.fillRect(0,0,512,128),H.fillStyle="#3a2a16",H.font="700 30px AK,Arial,sans-serif",H.textAlign="center",["55","70","90","110","140","160"].forEach((wt,xt)=>H.fillText(wt,50+xt*82,44)),["88","92","96","100","104","108"].forEach((wt,xt)=>H.fillText(wt,50+xt*82,112));for(let wt=0;wt<50;wt++)H.fillRect(14+wt*10,58,2,wt%5?8:16);H.fillStyle="#c22018",H.fillRect(318,6,5,116);let Mt=new xe(Rt);Mt.colorSpace=se;let rt=new Pt;rt.position.set(q,Y,ht),rt.rotation.x=.13-.13,D.add(rt),A(rt,g,.33,.088,.02,0,0,0),A(rt,J("rface",{color:1381135,roughness:.4}),.318,.076,.024,0,0,0);let Ut=new Z(new He(.168,.036),new Zt({map:Mt,emissive:16777215,emissiveMap:Mt,emissiveIntensity:n?.75:.12,roughness:.3}));Ut.position.set(0,.014,.0135),rt.add(Ut);for(let wt=0;wt<5;wt++)A(rt,v,.027,.014,.014,-.066+wt*.033,-.022,.016);for(let wt of[-1,1]){let xt=yt(rt,g,.022,.025,.022,wt*.124,0,.022,28);xt.rotation.x=Math.PI/2;let Wt=yt(rt,v,.013,.014,.034,wt*.124,0,.022,20);Wt.rotation.x=Math.PI/2}}for(let q=0;q<4;q++){let Y=-o*.2-.11+q*.075,ht=yt(D,g,.007,.007,.03,Y,-.595,-.74,12);ht.rotation.x=Math.PI/2;let Rt=yt(D,q===3?N.black():v,.0145,.0125,.017,Y,-.595,-.718,20);Rt.rotation.x=Math.PI/2}{A(D,N.black(),.62,.003,.004,1.05,-.565,-.749),A(D,N.black(),.003,.09,.004,.74,-.61,-.748);let q=yt(D,g,.017,.017,.016,1.05,-.6,-.742,24);q.rotation.x=Math.PI/2;let Y=re(512,128),ht=Y.getContext("2d");ht.font="italic 700 92px Georgia,'Times New Roman',serif",ht.textAlign="center",ht.textBaseline="middle",ht.fillStyle="#f3f5f6",ht.strokeStyle="#4c5358",ht.lineWidth=5;let Rt=r==="tosba"?"Tosba\u011Fa":"Emektar";ht.strokeText(Rt,256,64),ht.fillText(Rt,256,64);let H=new xe(Y);H.colorSpace=se,W(new Zt({map:H,transparent:!0,metalness:.6,roughness:.25}),.2,.05,.86,-.507,-.744)}for(let q of[-o*.5,o*.95]){let Y=new Pt;Y.position.set(q,-.507,-.742),D.add(Y);let ht=new Z(new me(.036,.006,10,36),g);Y.add(ht);let Rt=yt(Y,N.black(),.034,.034,.012,0,0,-.002,30);Rt.rotation.x=Math.PI/2;for(let H=-2;H<=2;H++)A(Y,J("vfin",{color:3882819,roughness:.4,metalness:.6}),2*Math.sqrt(.00116-H*H*15e-5),.003,.01,0,H*.012,.006)}{let q=re(256),Y=q.getContext("2d");Y.translate(128,128),Y.strokeStyle=Y.fillStyle="#fffdf5",Y.lineWidth=5;for(let H of[30,62,92])Y.beginPath(),Y.arc(0,0,H,0,7),Y.stroke();for(let H=0;H<18;H++){let et=H/18*6.283;Y.beginPath(),Y.moveTo(Math.cos(et)*30,Math.sin(et)*30),Y.lineTo(Math.cos(et)*92,Math.sin(et)*92),Y.stroke(),Y.beginPath(),Y.arc(Math.cos(et)*105,Math.sin(et)*105,15,0,7),Y.stroke(),Y.beginPath(),Y.arc(Math.cos(et)*77,Math.sin(et)*77,7,0,7),Y.fill()}Y.beginPath(),Y.arc(0,0,20,0,7),Y.fill();let ht=new xe(q);ht.colorSpace=se;let Rt=W(new Zt({map:ht,transparent:!0,roughness:.95,side:ee}),.34,.24,-.62,-.383,-.87,-1.4)}lt(D,N.yellow(),.024,-.62,-.362,-.87,.85),lt(D,It("duck",16761358,.4),.016,-.62,-.33,-.862);{let q=we(D,N.amber(),.007,.016,-.62,-.331,-.844);q.rotation.x=1.57}}{let D=a;{let W=new Pt;W.position.x=o*.26*u*i*.735,D.add(W);{let Y=d(-.71,.735),ht=new _e;ht.moveTo(-.225,-.088),ht.lineTo(-.222,.045),ht.quadraticCurveTo(-.215,.094,-.16,.096),ht.lineTo(.16,.096),ht.quadraticCurveTo(.215,.094,.222,.045),ht.lineTo(.225,-.088),ht.lineTo(-.225,-.088);let Rt=new Ze(ht,{depth:.2,bevelEnabled:!0,bevelSize:.01,bevelThickness:.012,bevelSegments:4,curveSegments:14}),H=new Z(Rt,p);H.position.set(0,Y,-.735-.19),W.add(H);let et=new Z(Rt.clone(),new Zt({color:1709330,roughness:.5,normalMap:gt(ut.plas,8,8)}));et.scale.set(.93,.88,.02),et.position.set(0,Y,-.735+.024),W.add(et);let Mt=u*.735,rt=.02*Mt;for(let[Ut,wt]of[[0,7.4],[-15.5,6.2],[15.5,6.2]]){let xt=new Z(new me(wt*rt*1.02,.0042,10,56),g);xt.position.set(Ut*rt,Y,-.735+.03),W.add(xt)}for(let Ut of[-7.9,7.9])for(let wt of[6.3,-6.2]){let xt=yt(W,g,.0036,.0036,.004,Ut*rt*1,Y+wt*rt,-.705,12);xt.rotation.x=Math.PI/2}}for(let q of[-1,1])Tt(W,g,[q*.1,-.4,-.7],[q*.29,-.345,-.66],.006),lt(W,v,.014,q*.295,-.344,-.659)}}for(let D of[-1,1]){let W=A(a,x,.1,.05,1.1,D*f(1,.62),-.33,-.35);W.rotation.y=D*-.35;let q=A(a,p,.12,.2,1.1,D*f(1.04,.62),-.455,-.35);q.rotation.y=D*-.35;let Y=A(a,g,.012,.008,.9,D*f(.94,.62),-.305,-.35);Y.rotation.y=D*-.35}let y=1,R=f(.95,y),P=f(.84,.62);for(let D of[-1,1])Tt(a,x,[D*R,-.45,-y-.02],[D*P,.4,-.64],.027),Tt(a,S,[D*R*1.03,-.45,-y+.03],[D*P*1.03,.4,-.6],.03),Tt(a,N.black(),[D*R*.985,-.42,-y-.03],[D*P*.985,.37,-.66],.008);{let D=A(a,S,5,.05,.7,0,d(1.035,.62),-.45);D.rotation.x=.05,A(a,g,5,.006,.01,0,d(.985,.7),-.7);for(let W of[-1,1]){let q=new Z(new ze(.4,.016,.13),S);q.position.set(W*.34,d(.965,.66),-.66),q.rotation.x=-.3,a.add(q),Tt(a,g,[W*.14,d(.99,.68),-.7],[W*.54,d(.99,.68),-.7],.004)}}Tt(a,g,[0,.42,-.8],[0,d(.83,.8),-.8],.008),c.add(a);let F=Math.min(1e3,t),k=Math.round(F*i);Ce.setSize(k,F,!1),Ce.setClearColor(0,0);let B=new Be(60,i,.05,20);B.updateMatrixWorld(),Ce.render(c,B);let Q=re(k,F);return Q.getContext("2d").drawImage(Ce.domElement,0,0),an(a),Q}function e1(i,t,e,n,s,r){if(e==="emektar"||e==="tosba"||e==="canavar")return t1(i,t,n,s,r,e);let o=new Pt,a=t0[e]||t0.def,c=new Ri;c.environment=nr,c.environmentIntensity=s?.5:.75;let l=new ci(16773336,s?.15:1.9);l.position.set(-2,5,-4),c.add(l),c.add(new Di(13624063,4208687,s?.12:.55));let h=.577,u=(m,y)=>m*h*i*y,f=(m,y)=>m*h*y,d=new Zt({color:a.d,roughness:.82,normalMap:gt(ut.plas,10,4),normalScale:new st(1.6,1.6)}),g=e==="emektar"?new Ge({color:a.t,roughness:.35,clearcoat:.8,normalMap:gt(ut.bark,.4,4),normalScale:new st(.3,.3)}):new Zt({color:a.t,roughness:.32,metalness:e==="sport"?.2:.75}),v=new Zt({color:a.l,roughness:.95,normalMap:gt(ut.plas,8,8)}),x=e==="bus",p=4.6;if(!x){let m=We(n),y=new _e,R=e==="van"?.5:1;y.moveTo(1.1,-.36),y.lineTo(1.25,-.34),y.quadraticCurveTo(1.9,-.36,1.25+1.35*R,-.62),y.lineTo(1.1,-.9);let P=pn(y,1.75,.1,5);o.add(new Z(P,m));for(let F of[-.42,.42]){let k=A(o,m,.05,.03,1*R,F,-.345,-1.25-.5*R);k.rotation.x=-.1}}{let m=new _e;m.moveTo(1.3,-.44),m.quadraticCurveTo(1,-.36,.86,-.355),m.quadraticCurveTo(.76,-.36,.74,-.42),m.lineTo(.72,-.5),m.lineTo(.62,-.56),m.lineTo(.6,-1.4),m.lineTo(1.3,-1.4);let y=pn(m,p,.02,2);o.add(new Z(y,d))}A(o,g,p,.035,.02,0,-.475,-.722);let S=x?1.15:1;{let R=f(-.7,.76),P=new _e;P.moveTo(-.215*S,-.09),P.lineTo(-.2*S,.05),P.quadraticCurveTo(-.17*S,.1,0,.105),P.quadraticCurveTo(.17*S,.1,.2*S,.05),P.lineTo(.215*S,-.09),P.lineTo(-.215*S,-.09);let F=new Ze(P,{depth:.2,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:3}),k=new Z(F,d);k.position.set(0,R,-.76-.17),o.add(k);let B=new Z(F.clone(),new Zt({color:461067,roughness:.25}));B.scale.set(.9,.84,.02),B.position.set(0,R-.003,-.76+.045),o.add(B)}for(let m of[-1,1]){Tt(o,N.black(),[m*.1,-.47,-.7],[m*.335,-.42,-.66],.011);let y=yt(o,N.dark(),.016,.016,.05,m*.325,-.422,-.662);y.rotation.z=1.35*m}for(let m of[-.62,.36,.86,-1.05]){A(o,g,.2,.085,.02,m,-.535,-.68).rotation.x=-.9;for(let y=0;y<4;y++)A(o,N.black(),.18,.011,.024,m,-.518-y*.012,-.694+y*.017).rotation.x=-.9}for(let m=0;m<46;m++)A(o,N.black(),.028,.004,.06,-1.6+m*.071,-.392,-1.12);{let m=new Zt({color:e==="sport"?12723755:e==="emektar"?13281655:9146518,roughness:.8});for(let y=0;y<110;y++)A(o,m,.022,.004,.005,-2+y*.0365,-.43,-.735)}{let m=pn((()=>{let y=new _e;return y.moveTo(.4,-.72),y.lineTo(.7,-.6),y.lineTo(.7,-1.4),y.lineTo(.4,-1.4),y})(),.5,.02,2);m.translate(.52,0,0),o.add(new Z(m,d))}for(let m of[-.75,.2])Tt(o,N.black(),[m,-.36,-1.32],[m+.62,-.32,-1.3],.008);for(let m of[-1,1]){let y=A(o,d,.12,.1,1.1,m*u(1.02,.62),-.44,-.35);y.rotation.y=m*-.35;let R=A(o,g,.02,.02,.8,m*u(.93,.62),-.4,-.35);R.rotation.y=m*-.35}{A(o,N.trim(),.3,.075,.02,.36,-.5,-.69).rotation.x=-.35;for(let y=0;y<5;y++)A(o,y===2?N.red():N.dark(),.035,.028,.012,.26+y*.05,-.498,-.69+.014).rotation.x=-.35}A(o,g,.55,.012,.01,.95,-.64,-.6);for(let m=0;m<3;m++){let y=yt(o,N.steel(),.028,.03,.03,.27+m*.09,-.6,-.605);y.rotation.x=Math.PI/2}let w=1,M=u(.93,w),I=u(.8,.62);for(let m of[-1,1])Tt(o,v,[m*M,-.45,-w],[m*I,.4,-.62],x?.05:.038),Tt(o,d,[m*M,-.45,-w+.02],[m*u(1.25,.7),-.42,-.45],.06);{let m=A(o,v,5,.05,.7,0,f(1.03,.62),-.45);m.rotation.x=.05;for(let y of[-1,1]){let R=A(o,v,.42,.016,.16,y*.3,f(.965,.66),-.66);R.rotation.x=-.35}}if(Tt(o,N.black(),[0,.42,-.8],[0,f(.83,.8),-.8],.012),e==="emektar")for(let m of[-.5]){let y=lt(o,N.yellow(),.02,m,-.335,-.95);lt(o,It("duck",16761358,.4),.014,m,-.309,-.945);let R=we(o,N.amber(),.006,.014,m,-.31,-.93);R.rotation.x=1.57}c.add(o);let b=Math.min(900,t),T=Math.round(b*i);Ce.setSize(T,b,!1),Ce.setClearColor(0,0);let E=new Be(60,i,.05,20);E.position.set(0,0,0),E.updateMatrixWorld(),Ce.render(c,E);let _=re(T,b);return _.getContext("2d").drawImage(Ce.domElement,0,0),an(o),_}function n1(i,t,e,n){let s=new Pt,r=new Ri;r.environment=nr,r.environmentIntensity=n?.25:.8;let o=new ci(16773336,n?.2:2);o.position.set(-2,5,4),r.add(o),r.add(new Di(13624063,4208687,n?.15:.6));let a=i==="emektar"||i==="tosba"||i==="canavar",c=i==="bus",l=new Zt({color:a?1973017:1710878,roughness:.55,normalMap:gt(ut.plas,24,2),normalScale:new st(1.5,1.5)}),h=N.steel(),u=new Zt({color:a?2827812:2105894,roughness:.5});if(a){let x=new Ge({color:1380623,roughness:.28,clearcoat:.8}),p=J("chr",{color:15133164,roughness:.12,metalness:1});s.add(new Z(new me(1,.046,18,90),x));for(let _=0;_<40;_++){let m=_/40*6.283,y=new Z(new Se(.03,10,8),x);y.position.set(Math.cos(m)*.972,Math.sin(m)*.972,-.022),s.add(y)}for(let _ of[-.16,Math.PI+.16]){for(let y of[-.035,.035]){let R=A(s,p,.94,.03,.03,Math.cos(_)*.5-Math.sin(_)*y,Math.sin(_)*.5+Math.cos(_)*y,-.05);R.rotation.z=_}let m=A(s,x,.16,.12,.05,Math.cos(_)*.92,Math.sin(_)*.92,-.03);m.rotation.z=_}let S=new Z(new me(.56,.02,12,60,Math.PI*1.16),p);S.rotation.z=Math.PI-.25,S.position.z=.01,s.add(S);let w=yt(s,x,.21,.25,.13,0,0,0,44);w.rotation.x=Math.PI/2;let M=new Z(new me(.2,.016,10,48),p);M.position.z=.068,s.add(M);let I=re(128),b=I.getContext("2d");b.fillStyle="#8f1a1c",b.fillRect(0,0,128,128),b.fillStyle="#f2efe6",b.font="italic 700 92px Georgia,serif",b.textAlign="center",b.textBaseline="middle",i==="tosba"?(b.font="700 44px AK,Arial,sans-serif",b.fillText("YMY",64,68)):b.fillText("E",60,68);let T=new xe(I);T.colorSpace=se;let E=new Z(new In(.185,40),new Ge({map:T,roughness:.25,clearcoat:1}));E.position.z=.068,s.add(E)}if(!a){s.add(new Z(new me(1,a?.055:.085,16,72),l));let x=a?[.12,Math.PI-.12,-Math.PI/2]:c?[.35,Math.PI-.35,-.7,Math.PI+.7]:[.05,Math.PI-.05,-Math.PI/2];for(let p of x){let S=A(s,a?h:u,.98,a?.075:.17,.05,Math.cos(p)*.5,Math.sin(p)*.5,-.03);S.rotation.z=p}{let p=yt(s,u,a?.24:.33,a?.28:.37,.14,0,0,.02,40);p.rotation.x=Math.PI/2;let S=new Z(new me(a?.24:.33,.018,8,40),h);S.position.z=.09,s.add(S)}A(s,i==="sport"?N.red():N.white(),.05,.12,.17,0,1,.02);{let p=J("badge",{color:14212578,metalness:1,roughness:.2}),S=new _e;S.moveTo(0,.1),S.lineTo(.075,-.07),S.lineTo(.035,-.07),S.lineTo(0,.02),S.lineTo(-.035,-.07),S.lineTo(-.075,-.07),S.lineTo(0,.1);let w=new Ze(S,{depth:.02,bevelEnabled:!1}),M=new Z(w,p);if(M.position.z=.1,s.add(M),!a)for(let I of[-.56,.56]){A(s,N.black(),.2,.11,.05,I,.02,.02);for(let b=0;b<2;b++)A(s,p,.05,.02,.06,I-.045+b*.09,.02,.025)}}}let f=new Zt({color:new Xt(t),roughness:.6}),d=new Zt({color:new Xt(e),roughness:.9,normalMap:gt(ut.plas,4,4)});for(let x of[-1,1]){let p=x<0?Math.PI-.42:.42,S=Math.cos(p),w=Math.sin(p),M=-Math.sin(p)*x,I=Math.cos(p)*x,b=new Z(new Se(.17,20,14),f);b.position.set(S*1.08,w*1.08-.05,.02),b.scale.set(.95,1.25,.8),s.add(b);for(let E=0;E<4;E++){let _=(E-1.5)*.092,m=new Z(new Se(.06,12,10),f);m.scale.set(1.9,.82,1.05),m.rotation.z=p,m.position.set(S*1+M*_,w*1+I*_,.115),s.add(m)}let T=new Z(new Se(.055,12,10),f);T.scale.set(.95,2.2,.95),T.rotation.z=p-x*.9,T.position.set(S*.86,w*.86+.1,.09),s.add(T)}r.add(s),Ce.setSize(512,512,!1),Ce.setClearColor(0,0);let g=new Be(20,1,.1,40);g.position.set(0,0,7.6),g.lookAt(0,0,0),g.updateMatrixWorld(),Ce.render(r,g);let v=re(512,512);return v.getContext("2d").drawImage(Ce.domElement,0,0),an(s),v}var ui={},e0={cab(i,t,e,n,s){let r="c"+i.toFixed(2)+t+e+n+ln+s;if(ui.ck!==r)try{ui.c=e1(i,t,e,n,ln,s),ui.ck=r}catch(o){return console.error("cab",o),null}return ui.c},wheel(i,t,e){let n="w"+i+t+e+ln;if(ui.wk!==n)try{ui.w=n1(i,t,e,ln),ui.wk=n}catch(s){return console.error("wheel",s),null}return ui.w}},Fi=new Map,bs=new Map,bo=0,il=0,ln=!1;function Pn(i,t,e,n,s,r,o,a,c){let l=new Pt;if(l.scale.setScalar(1/t),l.add(i),l.rotation.y=r+(c?Math.PI:0),Yn.add(l),c){let y=i.userData.L;i.position.z=y}else i.position.z=0;let h=9,u=e*2,f=n+s,d=window.AK_HQ&&a>=180?1100:512,g=window.AK_HQ&&a>=180?1.8:1,v=Math.min(d,Math.round(a*g*u)),x=Math.min(d,Math.round(a*g*f));bn.position.set(0,Math.sin(o)*h,Math.cos(o)*h),bn.up.set(0,1,0),bn.lookAt(0,0,0);let p=1;bn.projectionMatrix.makePerspective(-e*p/h,e*p/h,s*p/h,-n*p/h,p,60),bn.projectionMatrixInverse.copy(bn.projectionMatrix).invert(),bn.near=p,bn.updateMatrixWorld(),tr.position.set(5,9,7),tr.intensity=ln?.35:2.6,jc.intensity=ln?.4:.55,Yn.environmentIntensity=ln?.42:.95;for(let[y,R,P]of[["tail",.55,2.4],["vmstop",.5,2.4],["head",1.1,4],["vmfar",.9,4],["winL",1.6,2.6],["lbR",1.1,3],["lbB",1.3,3.4],["yellow",.5,1.5]])Le[y]&&(Le[y].emissiveIntensity=ln?P:R);Ce.setSize(v,x,!1),Ce.setClearColor(0,0),Ce.render(Yn,bn);let S=re(v,x);S.getContext("2d").drawImage(Ce.domElement,0,0);let M=y=>{let R=new z(...y).applyMatrix4(i.matrixWorld).project(bn);return[R.x*e,(R.y+1)/2*f-n]},I=i.userData,b={c:S,ext:e,lo:n,hi:s,px:a*g};if(!c&&I.tl){b.tl=[M([-I.tl[0],I.tl[1],I.tl[2]]),M([I.tl[0],I.tl[1],I.tl[2]])],b.pl=M(I.pl),b.ex=M(I.ex);let y=M([I.pl[0]+.26,I.pl[1],I.pl[2]]);b.pw=Math.abs(y[0]-b.pl[0])*2}!c&&I.ta&&(b.ta=[-1,1].map(y=>M([y*I.ta[0],I.ta[1],I.ta[2]]))),I.fl&&(b.fl=[1].map(y=>{let[R,P,F]=I.fl;return[M([y*R,P,F]),M([y*R,P-.25,F]),M([y*(R+.42),P,F+.22])]})),I.lb&&(b.lb=[M([-I.lb[0],I.lb[1],I.lb[2]]),M(I.lb)]),Yn.remove(l),l.remove(i);let T=re(Math.max(8,v>>2),Math.max(8,x>>2)),E=T.getContext("2d"),_=re(v>>1,x>>1);return _.getContext("2d").drawImage(S,0,0,_.width,_.height),E.drawImage(_,0,0,T.width,T.height),b.s=T,b.m=_,b}var n0=0;function a0(i,t){i+=ln?"N":"";let e=bs.get(i);if(e)return e.t=il,e;if(bo<=0||bo<2&&performance.now()<n0)return null;bo--;let n=performance.now();try{e=t()}catch(s){return console.error("m3d",s),Zn=!0,null}{let s=performance.now();n0=s+Math.min(160,(s-n)*2.2)}if(e.t=il,bs.set(i,e),bs.size>230){let s=[...bs.entries()].sort((r,o)=>r[1].t-o[1].t);for(let r=0;r<50;r++)bs.delete(s[r][0])}return e}var i1={emektar:4.4,tosba:3.7,sedan:4.3,taxi:4.3,police:4.3,canavar:4.05,bus:10,coach:10.5,truck:9,tanker:9,garbage:7.5,fire:8,van:5,minibus:5.8,ambulance:5.8,pickup:5.2,suv:4.7,hatch:3.9,sport:4.4,cabrio:4.3},s1={emektar:2.25,canavar:1.75,bus:3.2,coach:3.7,truck:4,tanker:3.6,garbage:3.5,fire:3.4,van:2.4,minibus:2.75,ambulance:2.9,suv:2.05,pickup:1.95};function an(i){i.traverse(t=>{t.geometry&&t.geometry!==yo&&t.geometry.dispose(),t.isInstancedMesh&&t.dispose()})}function r1(i,t,e,n,s,r){let o=Jg[i];if(!o||Zn||i==="emektar"&&!Ln.img||i==="canavar"&&window.AKCAN&&Object.values(AKCAN.im).some(c=>!So(c).rdy))return null;let a="v"+i+t+(e?"f":"r")+n+"p"+(s||0)+(r?"B":"");return a0(a,()=>{let c=i+t+(s||0),l=Fi.get(c);if(!l&&(l=o(t,s),l.userData.L=i1[i]||4.5,Fi.set(c,l),Fi.size>40)){let v=Fi.keys().next().value;an(Fi.get(v)),Fi.delete(v)}let h=l.userData.W,u=l.userData.L/h,f=(s1[i]||1.75)/h,d=n*.13,g=r?.2:.13;return Pn(l,h,.68+u*Math.sin(Math.abs(d))*.98,.12,f+u*Math.sin(g)*.8+.06,d,g,r?300:130,e)})}function o1(i,t,e,n){if(Zn)return null;let s="p"+i+t+e+JSON.stringify(n||0);return a0(s,()=>{let r=i==="apt"||i==="house"?Fg(Dn[i](t,n||{})):Dn[i](t,n||{}),o=r.userData.W,a=o||1;if(i==="sm"){let h=r.userData.E,u=Pn(r,1,h[0],.15,h[1],0,.16,h[0]>1.5?220:340,!1);return an(r),u}if(i==="wcs"){let h=Pn(r,1,1.95,.2,3,0,.1,190,!1);return an(r),h}if(i==="pump"){let h=Pn(r,1,.95,.2,2,0,.1,170,!1);return an(r),h}if(i==="wc"){let h=Pn(r,1,1.3,.12,2.9,0,.08,220,!1);return an(r),h}if(i==="part"){let h=Pn(r,1,1.05,.25,1.1,0,.3,190,!1);return an(r),h}if(i==="obs"||i==="animal"){let h=Pn(r,1,n&&n.k==="jers"?.75:1.6,.35,i==="animal"?2:n.k==="rsign"?2.55:1.6,(n&&n.k==="jers",0),.16,150,!1);return an(r),h}if(i==="man"){let h=Pn(r,1,.62,.12,1.9,0,.05,270,!1);return an(r),h}if(i==="scene"){let h=r.userData.S,u=Pn(r,a,(h[0]/2+1.2)/a,.14,h[1]/a+.25,e*.3,.1,200,!1);return an(r),u}let c=i==="apt"?((4+t%5)*2.8+2)/7:i==="house"?1.3:i==="palm"?4.6:i==="pine"?4.1:i==="tree"?3.6:1.2,l=Pn(r,a,o?1.15:i==="rock"||i==="bush"?1.4:1.9,.12,c,o?e*.42:0,.06,o?180:110,!1);return an(r),l})}function a1(i,t,e,n,s,r){let o=t.ext*2*s,a=(t.lo+t.hi)*s,c=s*(i.__k||1)/t.px,l=c<.3?t.s:c<.62?t.m:t.c;i.drawImage(l,e-o/2,n-t.hi*s,o,a)}function i0(i,t,e,n,s,r){let o=Ui(i,t,e),a=re(i),c=a.getContext("2d"),l=c.createImageData(i,i),h=.5,u=-.45,f=.74;for(let d=0;d<i;d++)for(let g=0;g<i;g++){let v=o[d*i+(g+i-1)%i],x=o[d*i+(g+1)%i],p=o[(d+i-1)%i*i+g],S=o[(d+1)%i*i+g],w=(v-x)*n,M=(p-S)*n,I=Math.hypot(w,M,1),b=(w*h+M*u+f)/I-f+(o[d*i+g]-.5)*.5,T=(d*i+g)*4,E=Math.max(-1,Math.min(1,b*s));l.data[T]=l.data[T+1]=l.data[T+2]=E>0?255:0,E>0&&r&&(l.data[T]=r[0],l.data[T+1]=r[1],l.data[T+2]=r[2]),l.data[T+3]=Math.abs(E)*255}return c.putImageData(l,0,0),a}var Qc=null,s0=null,c1={ok:()=>!Zn&&!!Ce,init:Ng,cab:(...i)=>Zn?null:e0.cab(...i),wheel:(...i)=>Zn?null:e0.wheel(...i),vehicle:r1,prop:o1,put:a1,frame(i,t){bo=i,ln=!!t,il++},road(){if(Qc)return Qc;let i=i0(256,3,7,5,.3),t=i.getContext("2d"),e=Ue(8);t.lineCap="round";for(let n=0;n<5;n++){t.strokeStyle="rgba(10,10,12,.34)",t.lineWidth=1+e();let s=e()*256,r=e()*256;t.beginPath(),t.moveTo(s,r);for(let o=0;o<9;o++)s+=(e()-.5)*26,r+=e()*18,t.lineTo(s,r);t.stroke()}for(let n of[.2,.34,.6,.73]){let s=t.createLinearGradient(n*256-16,0,n*256+16,0);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(.5,"rgba(8,8,10,.17)"),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(n*256-16,0,32,256)}return Qc=i},ground(){return s0||(s0=i0(256,14,7,7,.42,[255,250,190]))},stats:()=>({spr:bs.size,mdl:Fi.size,dead:Zn})};window.AK3D=c1;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
