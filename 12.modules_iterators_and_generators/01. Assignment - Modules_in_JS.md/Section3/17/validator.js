function isEmail(email) {
    return email.includes("@") ? true : false
}

function isStrongPassword(password) {
    return password.length >= 6 ? true : false
};

export {isEmail, isStrongPassword}
