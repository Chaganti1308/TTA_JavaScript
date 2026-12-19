// app.vwo.com -- viewer, editor,admin

// Viewer -- limited view
// editor -- can edit and view
// admin -- can do all the things

let isLoggedIn = true;
let userRole = 'editor';

if (isLoggedIn) {
    if (userRole === 'viewer') {
        console.log('Welcome Viewer -- read only Access');

    } else if (userRole === 'editor') {
        console.log('Welcome Editor -- Edit Access granted');

    } else if (userRole === 'admin') {
        console.log("Welcom Admin -- You've all the access");

    } else {
        console.log('No idea..!');

    }
} else {
    console.log('You are not Logged In');

}