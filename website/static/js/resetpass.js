document.getElementById('resetPasswordForm').addEventListener('submit', function (event) {
    event.preventDefault(); // Evitar que se envíe el formulario

    // Mostrar la ventana modal de "Correo enviado"
    var emailSentModal = new bootstrap.Modal(document.getElementById('emailSentModal'));
    emailSentModal.show();
});