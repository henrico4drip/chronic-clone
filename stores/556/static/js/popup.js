var popup = {};
eventNull = 0;
eventoLeave = 1;
eventoOpen = 2;
showed = false;
countLeave = 0;

popup.showPopup = function(id, showEvent, timeout) {

	var loadPopup = function(){
		if (showed === false) {
			var popupElement = $('.popup .modal[data-id='+id+']');
			popupElement = popupElement[0];
			$(popupElement).modal('show');
			showed = true;
			var url = $("#urlajax").val()+"/cliente.php?act=popupVisualizado&id="+id;
			ajax.enqueue(ajax.GET, url);	
		}
	};

	if (showEvent == eventNull || showEvent == eventoOpen) {
		if (timeout > 0) {
			setTimeout(loadPopup, timeout);
		} else {
			loadPopup();
		}
	} else if (showEvent == eventoLeave) {
		$('html').on('mouseleave', function () {
			if (countLeave == 0) {
				showed = false;
				countLeave = 1;
				if (timeout > 0) {
					setTimeout(loadPopup, timeout);
				} else {
					loadPopup();
				}

			}
		});
	}
}