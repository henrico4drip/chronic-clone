var recaptchaGlobal = [];
var ajaxCustomer = helper.getBaseUrl() + '/ajax/checkout/cliente.php';

recaptchaGlobal.siteKeyInvisibleRecaptcha = '6LeTeLsZAAAAAFSSwLkcOf-rzeOCzqHmyZ_tgGHO';
recaptchaGlobal.retries = 0;
recaptchaGlobal.token = null;

recaptchaGlobal.sendInvisibleRecaptchaValidation = function() {
    grecaptcha.ready(function() {
        grecaptcha.execute(
            recaptchaGlobal.siteKeyInvisibleRecaptcha,
            {
                action: 'submitGlobal',
            }
        ).then(function(token) {
            recaptchaGlobal.token = token;

            var data = {
                act: 'validarRecaptchaGlobal',
                token: token,
                email: "Não logado"
            };

            ajax.enqueue(ajax.POST, ajaxCustomer, data);
        }).catch(function(error) {
            console.log(error);
            grecaptcha.reset();
            return;
        });
    });
}

recaptchaGlobal.getResponse = function(data) {
    console.log(data);
}

$(function() {
    recaptchaGlobal.sendInvisibleRecaptchaValidation();
});