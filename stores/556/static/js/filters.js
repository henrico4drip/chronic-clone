// Área relacionada ao select de ordenação
function removeURLParameter(url, parameter) {
	//prefer to use l.search if you have a location/link object
	var urlparts= url.split('?');   
	if (urlparts.length>=2) {

		var prefix= parameter+'=';
		var pars= urlparts[1].split(/[&;]/g);

		//reverse iteration as may be destructive
		for (var i= pars.length; i-- > 0;) {    
			//idiom for string.startsWith
			if (pars[i].lastIndexOf(prefix, 0) !== -1) {  
				pars.splice(i, 1);
			}
		}

		url= urlparts[0]+'?'+pars.join('&');
		return url;
	} else {
		return url;
	}
}

function insertParam (key, value, nurl) {
	if (nurl == null)
		var url = window.location.href;
	else
		var url = nurl;
	var re = new RegExp("([?&])" + key + "=.*?(&|#|$)(.*)", "gi");

	if (re.test(url)) {
		if (typeof value !== 'undefined' && value !== null)
			url = url.replace(re, '$1' + key + "=" + value + '$2$3');
		else {
			var hash = url.split('#');
			url = hash[0].replace(re, '$1$3').replace(/(&|\?)$/, '');
			if (typeof hash[1] !== 'undefined' && hash[1] !== null) 
			url += '#' + hash[1];
		}
	}
	else {
		if (typeof value !== 'undefined' && value !== null) {
			var separator = url.indexOf('?') !== -1 ? '&' : '?',
			hash = url.split('#');
			url = hash[0] + separator + key + '=' + value;
			if (typeof hash[1] !== 'undefined' && hash[1] !== null) 
				url += '#' + hash[1];
		}
	}

	location.href = url;
}

function getURLParameter (name) {
	return decodeURI(
		(RegExp(name + '=' + '(.+?)(&|$)').exec(location.search)||[,null])[1]
	);
}

$(document).ready(function(){
	// Ordem e formato de exibição
	var ord = getURLParameter('ord');
	if (ord !== null)
		$('#ordertype').find('option[value="'+ord+'"]').attr('selected', 'selected');

	var list = getURLParameter('list');
	if (list !== null)
		$('#listtype').find('option[value="'+list+'"]').attr('selected', 'selected');

	$('.url-modifier').on('change', function () {
		insertParam($(this).attr('data-urlparam'), $(this).val(), null);
	});

	// Tamanho e opção nos filtros
	var tam = getURLParameter('tam');
	var opc = getURLParameter('opc');
	var forn = getURLParameter('forn');
	if (tam.length > 0) {
		if (tam.indexOf(',') === -1) {
			$(".tamanho-order[value='"+tam+"']").prop('checked', true);
		}
		else {
			var values = tam.split(',');
			for (i=0; i<values.length; i++) {
				$(".tamanho-order[value='"+values[i]+"']").prop('checked', true);
			}
		}
	}
	if (opc.length > 0) {
		if (opc.indexOf(',') === -1) {
			$(".opcao-order[value='"+opc+"']").prop('checked', true);
		}
		else {
			var values = opc.split(',');
			$(".opcao-order").each(function(i, opcao) {
				var opcoes = opcao.value.split(',');
				for (i=0; i < values.length; i++) {
					if (opcoes.indexOf(values[i]) !== -1) {
						$(opcao).prop('checked', true);
					}
				}
			});
		}
	}
	if (forn.length > 0) {
		if (forn.indexOf(',') === -1) {
			$(".forn-order[value='"+forn+"']").prop('checked', true);
		}
		else {
			var values = forn.split(',');
			for (i=0; i<values.length; i++) {
				$(".forn-order[value='"+values[i]+"']").prop('checked', true);
			}
		}
	}
	$(".tamanho-order").on("change", function() {
		var value = "";
		$(".tamanho-order").each(function() {
			if ($(this).is(':checked'))
				value += $(this).val()+",";
		});

		value = value.substring(0, value.length-1);
		url = window.location.href;
		url = removeURLParameter(url, 'minp');
		url = removeURLParameter(url, 'maxp');
		url = removeURLParameter(url, 'pag');
		insertParam($(this).attr('name'), value, url);
	});
	$(".opcao-order").on("change", function() {
		var value = "";
		$(".opcao-order").each(function() {
			if ($(this).is(':checked'))
				value += $(this).val()+",";
		});
		value = value.substring(0, value.length-1);
		url = window.location.href;
		url = removeURLParameter(url, 'minp');
		url = removeURLParameter(url, 'maxp');
		url = removeURLParameter(url, 'pag');
		insertParam($(this).attr('name'), value, url);
	});
	$(".forn-order").on("change", function() {
		var value = "";
		$(".forn-order").each(function() {
			if ($(this).is(':checked'))
				value += $(this).val()+",";
		});
		value = value.substring(0, value.length-1);
		url = window.location.href;
		url = removeURLParameter(url, 'minp');
		url = removeURLParameter(url, 'maxp');
		url = removeURLParameter(url, 'pag');
		insertParam($(this).attr('name'), value, url);
	});
});