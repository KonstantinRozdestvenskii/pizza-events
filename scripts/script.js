new WOW({
    animateClass: 'animate__animated'
}).init();

$('.open-popup-link').magnificPopup({
    type:'inline',
    midClick: true // Allow opening popup on middle mouse click. Always set it to true if you don't provide alternative source in href.
});

$('.product-image').magnificPopup({
    type: 'image'
    // other options
});


$('h1').html('Самая крутая пицца ждёт <span>Только в нашем ресторане</span>');

$('#products-title').css('color', '#000000');

$('.button:not(#no-touch)').css({
    backgroundColor: 'transparent',
    border: '1px solid rgb(255, 175, 24)',
    color: 'rgb(255, 175, 24)'
})



// Изменение placeholder поля ввода
$('#product-input').attr('placeholder', 'Имя');

// Обновление года в footer
$('.right span').text(new Date().getFullYear());

// Добавление звёздочки к каждому второму продукту
let products = $('.product');
for (let i = 0; i < products.length; i++) {
    if (i % 2 === 1) {
        let element = products.eq(i).children().eq(1);
        element.text(element.text() + '*');
    }
}


$('#choose-pizza').click(function (){
    document.getElementsByClassName('products')[0].scrollIntoView({ block: "center", behavior: "smooth" });
})

let productInput = $('#product-input');

$('.btn-add-to-card').click((e) => {
    productInput.val($(e.target).parents('.product').find('.product-title').text());
    $('.order')[0].scrollIntoView({ block: "center", behavior: "smooth" });
});



let addressInput = $('#address-input')
let phoneInput = $('#phone-input')

phoneInput.inputmask({"mask": "(999) 999-9999"}); //specifying options

$('#create-order').click(function () {
    if (!productInput.val()){
        alert('Ошибка! Выберите пиццу!');
        return;
    }
    if (!addressInput.val()){
        alert('Ошибка! Введите адрес!');
        return;
    }
    if (!phoneInput.val()){
        alert('Ошибка! Введите номер телефона!');
        return;
    }

    alert('Спасибо за заказ!')

});