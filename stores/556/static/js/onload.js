$(function(){
// Seleciona primeiro endereço
idend = parseInt($('#endr option:selected').val());
if (idend != 0 && $('#endr').length > 0) {
	if ($('#endr').attr('data-lastend').length > 0) {
		idend = $('#endr').attr('data-lastend');
		$('#endr option[value="'+idend+'"]').prop('selected', true);
		$('#endr').trigger('change');
	} else {
	 	$('#endr').find('option').each(function () {
			val = parseInt($(this).val());
			if (val > 0) {
				$(this).prop('selected', true);
				$('#endr').trigger('change');
				return false;
			}
		});
 	}
}
// Data de implementação: 28/05/2014 10:30:51
// Classe: modal-link
// Parâmetros: data-show="id do elemento clicado"
/* Ação: 
	Cria modal a partir de clique no elemento com a classe. O elemento clicado deve ter um id, que deve corresponder ao parâmetro data-show do modal.
*/
	$('.modal-link').on('click', function () {
		$('[data-show="'+$(this).attr('id')+'"]').css('display', 'block');
		$('[data-show="'+$(this).attr('id')+'"]').children('.timesclose').on('click', function () {
			$(this).parent('.modal').css('display', 'none');
			if($(this).attr('data-delete') == 'true')
				$(this).parent('.modal').remove();
		});
	});

// Data de implementação: 28/05/2014 17:35:45
// Elemento: a
// Classe: ajaxlink
// Parâmetros: data-ask="pergunta de confirmação" inserir parametro no elemento caso deseje gerar uma ação tipo confirm
/* Ação: 
	Chama o ajax mandando as querys strings setadas no href
*/
$(document).on('makeajaxlink', function () {
	$('.ajaxlink').each(function () {
		if ($(this).attr('data-href') == undefined) {
			$(this).attr('data-href', $(this).attr('href'));
			$(this).attr('href', 'javascript:void(0);');
		}
	});
});
$(document).trigger('makeajaxlink');
$('body').on('click', '.ajaxlink', function(){
	var link = $(this).attr('data-href') ? $(this).attr('data-href') : $(this).attr('href');
	var ask = $(this).attr('data-ask');
	var askModal = $(this).attr('data-modal');
	var template = $("#msgModalTemplate").html();
	var callback = $(this).attr('data-callback');

	if (askModal != null && askModal !== undefined) {
		var randomName = "modal"+$.now();
		var modal = "<div id=\""+randomName+"\" class=\"modal fade\"><div class=\"modal-sm modal-dialog\">"+template+"</div></div>";
		modal = modal.replace("{TemplateAjax}", link);
		modal = modal.replace("{TemplateMessage}", askModal);

		$("body").append(modal);
		$("#"+randomName).modal("show");

		return false;
	} else if(ask && !confirm(ask)) {
		return false;
	}

	X.get(link, callback);
	return false;
});
X.ajaxSubmit();

// Data de implementação: 28/05/2014 10:35:03
// Elemento: button
// ID: order, js-finalpedido
/* Ação: 
	Desativa o botão de submit do pedido, evitando do cliente fazer vários pedidos.
*/
	$("#order").on("submit", function(){
		$("#js-finalpedido").attr("disabled", "true");
		return true;
	});

// Data de implementação: 28/05/2014 09:42:38
// Elemento: select
// ID: endr
/* Ação: 
	Calcula o frete a partir do CEP ou permite criar novo endereço.
*/
	$("#endr").change(function() {
		var val = $(this).val();
		val = parseInt(val);

		if (!isNaN(val)) {
			if (val == 0) {
				$("#novoEndr").show();
				$("#existEndr").hide();
				$("#existEndr").html('');
				$("#freteloading").hide();
				$("#pedFretes").html('Endereço de entrega não informado');
				$('form#js-novoendr').find("input[type='text'], select").each(function () {
					if ($(this).attr('id') != 'endr') {
						$(this).val('');
					}
				});
			}
			else if (val > 0) {
				var urlEndr = $(this).attr('data-endr');
				var urlFrete = $(this).attr('data-frete');

				if (urlEndr) {
					urlEndr = urlEndr+'&id='+val;

					$("#freteloading").show();
					$("#pedFretes").html('');

					X.get(urlEndr);
					$("#novoEndr").hide();
					$("#existEndr").show();
				}
				if (urlFrete) {
					urlFrete = urlFrete+'&endereco='+val;

					$("#freteloading").show();
					$("#pedFretes").html('');

					X.get(urlFrete);
				}
			}
		}
	});

	$('#existEndr').find('.cep').each(function () {
		value = $(this).val();
		if (value.length > 0) {
			$('#endr').trigger('change');
		}
	});

	//carrinho loja basic
	$('#endr').trigger('change');

// Data de implementação: 28/05/2014 11:27:44
// Elemento: select
// ID: opcid
/* Ação: 
	Envia as opções para montar os tamanhos.
*/
	$(document).unbind("change").on('change', '#opcid', function(){
		var opcao = parseInt($(this).val());

		if (opcao > 0) {
			if ($(".modal").length != 0)
				var prod = $(".modal #prodid").val();
			else
				var prod = $("#prodid").val();

			var url = $("#urlajax").val();
			url = url + "/produto.php?act=opcao";
			url = url + "&produto="+prod;
			url = url + "&opcao="+opcao;
			
			if ($(".modal").length != 0){
				var qtde = parseInt($("input#qtd_"+prod).val());

				url = url + "&qtd_"+prod+"="+qtde;
				url = url + "&modal=1";
			}
			
			X.get(url);
			$(document).on('jsonSuccess', function () {
				$("#tamid").trigger('change');
			});
		}
	});
	// Enviar primeira opcao
	$("#opcid").val($("#opcid option:eq(1)").val());
	$("#opcid").trigger('change');
	// Enviar primeira opcao (modal)
	$(document).on('modalCreated', function () {
		setTimeout(function(){
			$(".modal #opcid").val($(".modal #opcid option:eq(1)").val());
			$(".modal #opcid").trigger('change')
		}, 1000);
	});

// Data de implementação: 28/05/2014 11:29:34
// Elemento: select
// ID: tamid
/* Ação: 
	Envia o tamanho para buscar estoque. Depende de input hidden com ID #prodid e da url do ajax no input hidden #urlajax
*/
	$(document).on("change", "#tamid", function(){
		if ($(".modal").length != 0) {
			var tamanho = parseInt($(".modal #tamid").val());
			var prod = $(".modal #prodid").val();
			var opcao = $(".modal #opcid").val();
		}
		else {
			var tamanho = parseInt($(this).val());
			var prod = $("#prodid").val();
			var opcao = $("#opcid").val();
		}

		if (tamanho > 0) {
			var url = $("#urlajax").val();
			url = url + "/produto.php?act=tamanho";
			url = url + "&produto="+prod;
			url = url + "&tamanho="+tamanho;
			url = url + "&opcao="+opcao;
			
			if ($(".modal").length != 0){
				var qtde = parseInt($("input#qtd_"+prod).val());
				url = url + "&qtd_"+prod+"="+qtde;
				url = url + "&modal=1";
			}
			
			X.get(url);
		}
	});

// Data de implementação: 28/05/2014 17:39:11
// ID: cartao, taxaboleto, urlajax
// Classe: tipopag
// Parâmetros: data-ajax="query string: variaveis a serem recuperadas"
/* Ação: 
	Muda a forma de pagamento na página de visualizar o pedido 
*/
$(document).on("change", ".tipopag", function(){
	var val = $(this).val();

	$("#cartao").addClass('hide').removeClass('show').hide();
	$("#cartao input[type='text']").val('');
	$("#braspag").addClass('hide').removeClass('show').hide();
	$("#braspag input[type='text']").val('');

	// Seleção do MOIP
	if (val == 4 || val == '4') {
		$("#cartao").removeClass('hide').removeClass('show').show();
		/*$("html, body").animate({
			scrollTop: $('#cartao').offset().top - $('#topbar').height()-300
		}, 1000);*/
	}
	else if (val == 7 || val == '7') {
		$("#braspag").removeClass('hide').removeClass('show').show();
		/*$("html, body").animate({
			scrollTop: $('#braspag').offset().top - $('#topbar').height()-300
		}, 1000);*/
	}

	// Seleção de pagseguro transparante
	if (val == 2 || val == '2')
		$("#pagseguro").removeClass('hide').removeClass('show').show();
	else
		$("#pagseguro").removeClass('hide').removeClass('show').hide();

	// Seleção de boleto
	if (val == 1 || val == '1') {
		$("#taxaboleto").removeClass('hide').removeClass('show').show();
		$("#boleto").removeClass('hide').removeClass('show').show();
		/*$("html, body").animate({
			scrollTop: $('#boleto').offset().top - $('#topbar').height()
		}, 1000);*/
	}
	else {
		$("#taxaboleto").removeClass('hide').removeClass('show').hide();
		$("#boleto").removeClass('hide').removeClass('show').hide();
	}

	// Seleção de depósito
	if (val == 5 || val == '5') {
		$("#deposito").removeClass('hide').removeClass('show').show();
		/*$("html, body").animate({
			scrollTop: $('#deposito').offset().top - $('#topbar').height()
		}, 1000);*/
	}
	else
		$("#deposito").removeClass('hide').removeClass('show').hide();
		
	// Setar o pgto
	if (val) {
		var ajax = $(this).attr('data-ajax');
		var url = $("#urlajax").val() + '/' + ajax + '&pgto=' + val;

		X.get(url);
	}
});

// Data de implementação: 28/05/2014 11:30:21
// Elemento: a
/* Ação: 
	Desabilita links com âncoras vazias
*/
	$('a[href="#"], a[href=""]').on('click', function () {
		return false;
	});

// Data de implementação: 28/05/2014 11:31:06
// Classe: numeric
/* Ação: 
	Força o campo a ser somente numérico
*/
	$(".numeric").on('keypress', function(e) { 
		return ( e.which!=8 && e.which!=0 && (e.which<48 || e.which>57)) ? false : true ;
	});

// Data de implementação: 29/05/2014 10:27:21
// ID: qtd_<id>
// Classe: up, down
// Parâmetros: id="id do produto ao qual a quantidade alterada se refere"
/* Ação: 
	Muda o valor da quantidade no input text setado 
*/
$(document).on('click','.up', function(){
	var id = $(this).attr('alt');
	var input = $("input#qtd_"+id);
	var val = 0;
	if (input.val()!='')
		var val = parseInt(input.val());
	input.val(val+1);
	input.attr('value', val+1);
});	
$(document).on('click','.down', function(){
	var id = $(this).attr('alt');
	var input = $("input#qtd_"+id);
	var val = 2;
	if (input.val()!='')
		var val = parseInt(input.val());
	if (val>1){
		input.val(val-1);
		input.attr('value', val-1);
	}
});

// Data de implementação: 29/05/2014 12:12:41
// Elemento: input
// Classe: tipopessoa
// Parâmetros: value="se 'fisica' ou 'juridica' "
/* Ação: 
	Mostra o form de pessoa fisica ou pessoa juridica de acordo com a escolha do radio button
*/
$(".tipopessoa").change(function(){
	var val = $(this).val();

	if (val == 'fisica') {
		$("#juridica input[type='text'], #juridica select").val("");
		$("#juridica").hide();
		$("#fisica").show();
	}
	else if (val == 'juridica') {
		$("#fisica input[type='text'], #fisica select").val("");
		$("#fisica").hide();
		$("#juridica").show();
	}
});

// Data de implementação: 29/05/2014 14:17:25
// ID: js-ie, js-isento_ie
/* Ação: 
	Habilita ou desabilita o input com o id=js-ie
tpl: 
cliente/tpl/alterar.tpl
cliente/tpl/cadastro.tpl
*/
$("#js-isento_ie").change(function(){
	var isento = $("#js-isento_ie:checked").val();
	if (isento == "S"){
		$("#js-ie").attr("disabled","true");
		$("#js-ie").val("");
	} else {
		$("#js-ie").removeAttr("disabled");
	}
});

// Data de implementação: 29/05/2014 15:00:06
// Elemento: select
// Classe: js-hidedatashow, js-datashow
/* Ação: 
	Habilita e desabilita o elemento com o class=hidedatashow

tpl:
contato/tpl/index.tpl
*/
$('select.js-datashow').on('change', function () {
	$('.js-hidedatashow').css('display', 'none');
	id = $(this).find('option:selected').attr('data-show');
	if (id !== undefined)
		$('#'+id).css('display', 'block');
});

// Data de implementação: 29/05/2014 14:55:35
// Elemento: select
// Parâmetros: data-selectedval="opção a ser setada no combo select"
/* Ação: 
	Seta a opção determinada no parametro data-selectedval
*/
$('select').each(function () {
	if ($(this).attr('data-selectedval') !== undefined && $(this).attr('data-selectedval') != '') {
		var select = $(this);
		var option = $('option[value="'+select.attr('data-selectedval')+'"]');
		
		option.attr('selected', 'selected');
		select.val(option.attr('value'));
		select.trigger('change');
	}
});

// Data de implementação: 29/05/2014 13:55:55
// Elemento: input
// ID: cep
// Classe: wsrua, wsbairro, wscidade, wssuf
// Parâmetros: value="cep a ser buscado"
/* Ação: 
	Busca o cep no web service dos correios preenchendo o endereço no formulario
*/
$(document).on("blur", ".cep, .ceporiginal", function(){
	var element = $(this);
	var cep = $(this).val();
	var endIndex = $(this).attr('data-endindex');
	var add = '';
	if (endIndex != undefined)
		add = '[data-endindex="'+endIndex+'"]';
	var u = $("#urlajax").val()+'/endereco.php?act=cep&cep='+cep;

	if (!/\d{5}[-]?\d{3}/.test(cep))
		return;

	$.ajax({
		url: u,
		type: "GET",
		dataType: "json"
	}).done(function(data) {
		if (!element.hasClass('ceporiginal')) {
			if (data["logradouro"]){
				$(add+".wsrua").val(data["logradouro"]);
				$(add+".wsbairro").val(data["bairro"]);
				$(add+".wscidade").val(data["cidade"]);
				$(add+".wsuf").val(data["estado"]);
				$(add+".wsnumero").focus();
			} else {
				$(add+".wsrua").val('');
				$(add+".wsbairro").val('');
				$(add+".wscidade").val('');
				$(add+".wsuf").val('');
			}
		}
		if (typeof Checkout != "undefined") {
			Checkout.address(true);
		}
		
		var url = $("#urlajax").val()+'/pedido.php?act=fretes';
		if (url){
			var url = url+"&cep="+cep;

			$("#freteloading").show();
			$("#pedFretes").html('');

			//alert(url);
			X.get(url);
		}
	});
});

// Data de implementação: 29/05/2014 10:27:14
// Elemento: a
// ID: bannerEbit
// Parâmetros: data-src="imagem substituta"
/* Ação: 
	Troca a imagem do banner E-bit padrão
*/
if ($("#bannerEbit").length > 0) {
	var ebitInterval = setInterval(function(){
		var el = $("#bannerEbit");
		var img = el.children('img');

		if (img.attr('src') != el.attr('data-src')) {
			img.attr('src', el.attr('data-src'));
			window.clearInterval(ebitInterval);
		}
	}, 50);
}

// Data de implementação: 29/05/2014 10:27:15
// Elemento: select
// ID: ordenacao
/* Ação: 
	Monta a url adicionando uma querystring com o valor definido na option do select escolhido no caso controla a ordenação dos produtos
*/

$("#ordenacao").change(function(){
	var ordem = $(this).val();
	var href = $(location).attr('href');
	var loc = href.split('?')
	var base = loc[0]
	var query = '';
	//If we have query parameters, let's look through them.
	if (loc[1]) {
		if (loc[1].toLowerCase().indexOf("ord=") == -1){
			href = href + '&ord=' + ordem;
			window.location = href;
		}
		else {
			//Check out each parameter individually.
			var q = loc[1].split('&');
			for (var i = 0; i < q.length; i++) {
				//Examine the parameter-value pairs.
				var item = q[i].split('='), param = item[0];
				if (i == 0) {
					query += '?';
				}
				else {
					query += '&';
				}
				query += param +'=';
				//If there was a destination in the original link, change it to our current page.
				if (param == 'ord') {
					query += ordem;
				}
				else if (item[1]) {
					query += item[1];
				}
			}
			//Set the newly modified link.
			window.location = base + query;
		}
	} else {
		if (href.indexOf("?") >= 0)
			href = href + 'ord=' + ordem;
		else
			href = href + '?ord=' + ordem;
		window.location = href;
	}
});


// Data de implementação: 31/07/2015 11:20:15
// Elemento: ul li a
// Classe: options-content
/* Ação: 
	Na tela de produto, seleciona a primeira opção disponível
*/
$(document).ready(function(){
	$('.option-content li a:first').trigger('click');
});

$( document ).on( "shown.bs.modal", ".modal", function() {
	$('.modal .option-content li a:first').trigger('click');
});


});