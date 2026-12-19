const inquiryForm = document.querySelector("#inquiry-form");

if (inquiryForm) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = document.querySelector("#form-message");
    const name = inquiryForm.elements.name.value.trim();
    const email = inquiryForm.elements.email.value.trim();
    const topic = inquiryForm.elements.topic.value.trim();

    if (!name || !email || !topic) {
      message.textContent = "すべての項目を入力してください。";
      message.classList.remove("success");
      return;
    }

    if (!inquiryForm.elements.email.validity.valid) {
      message.textContent = "メールアドレスの形式をご確認ください。";
      message.classList.remove("success");
      return;
    }

    alert("送信しました。※このデモから実際に送信はされません");
    
    message.textContent = "";
    message.classList.add("success");
  });
}
