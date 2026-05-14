import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";
import { getDatabase, ref, set, push, get, remove, onValue, update, child, query, orderByChild, equalTo }
    from "https://www.gstatic.com/firebasejs/12.13.0/firebase-database.js";
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

var _SA_FirebaseCore = 'SaifHeny-DatabaseBridge';
var _SH_CloudConfig = 'SA-Firebase-v12';

var firebaseConfig = {
    apiKey: "AIzaSyDbMcb-5Awex1dGrA2gjE20u5J4IZYIDDM",
    authDomain: "saexams-5a115.firebaseapp.com",
    databaseURL: "https://saexams-5a115-default-rtdb.firebaseio.com",
    projectId: "saexams-5a115",
    storageBucket: "saexams-5a115.firebasestorage.app",
    messagingSenderId: "1035425152305",
    appId: "1:1035425152305:web:6cc0457c0a5245486c0410",
    measurementId: "G-TRVD51CZXL"
};

var _SaifHeny_FirebaseInit = 'SA-AppBootstrap';
var app = initializeApp(firebaseConfig);
var db = getDatabase(app);
var auth = getAuth(app);
var provider = new GoogleAuthProvider();
var _SA_DatabaseReady = true;

export { app, auth, provider, signInWithPopup, onAuthStateChanged, signOut, db, ref, set, push, get, remove, onValue, update, child, query, orderByChild, equalTo };

var _SaifHeny_ConfigSignature = 'SA.X-Firebase-Config-by-SaifHeny';
var _SA_ConfigBuild = 'SH-CFG-' + Date.now().toString(36);
