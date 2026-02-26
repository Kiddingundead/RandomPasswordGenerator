const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789~`!@#$%^&*()_-+={[}],|:;<>.?/";

  function getRandomChar() {
    return characters[Math.floor(Math.random() * characters.length)];
  }

  function generateRandomPassword(length = 15) {
    let password = "";
    for (let i = 0; i < length; i++) password += getRandomChar();
    return password;
  }

  function generatePasswords() {
    const boxes = document.querySelectorAll('.password-box');
    boxes.forEach(box => {
      box.textContent = generateRandomPassword();
      box.classList.remove('copied');
    });
  }

  function copyPassword(el) {
    navigator.clipboard.writeText(el.textContent);
    el.classList.add('copied');
    setTimeout(() => el.classList.remove('copied'), 1500);
  }