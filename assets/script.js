const btn = document.getElementById("btn");
const password = document.getElementById("pass");
const txt = document.getElementById("strenght");
const passwordLenght = 16;


const charset = `abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*~?`;
btn.onclick = () => {

    let pass = "";
    for (let x = 0; x < passwordLenght; x++) {

        pass += charset[Math.floor(Math.random() * charset.length)];

    }
    const cheek = (password) => {
        let str = 0;
        if (pass.length >= 16) {
            str++;
        }
        if (/[A-Z]/.test(pass)) {
            str++;
        }
        if (/[a-z]/.test(pass)) {
            str++;
        }
        if (/[0-9]/.test(pass)) {
            str++;
        }
        if (/[!@#$%^&*~?]/.test(pass)) {
            str++;
        }

        passwordstr = [`Very Weak`, `Weak`, `Medium`, `Strong`, `Very Strong`][str - 1];

        return passwordstr;
    }

    password.textContent = pass;
    const score = cheek(password);
    txt.textContent = "Strength: " + score;

}


