
$(function() {
	preLoad(); //페이지 로드시 필수 실행 함수

	formCheckAll();
	toggleShare();

	// extend
	$('[component="anchorMenu"]').anchorMenu();
	$('[component="tabMenu"]').tab({type : 'normal'});
	$('[component="accordionMenu"]').accordion();
	$('[component="treeMenu"]').tree();
	$('[component="dropdownMenu"]').dropdown();
	$('[role="changeBoard"]').changeBoard();

	// jqueryUi plugin
	$('[data-toggle="tooltip"]').tooltip();
	$('[component="calendar"]').datepicker();
	$('[component="datepicker"]').datepicker({
		dateFormat: 'yy-mm-dd',
		showOtherMonths: true,
		dayNamesMin: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
	});
});





/*==================================================
	페이지 로드시 필수 실행 함수
==================================================*/

var preLoad = function() {
	navGnb();
	quickMenu();
}

$.fn.extend({
	//
	changeBoard: function(){
		this.initialize = function() {
			$.each(this, function() {
				var $this = $(this);
				var $target = $this.parents('[role="changeBoardTarget"]');

				$this.on('click', function(){
					if($target.hasClass('column')){
						$this.text('리스트형 보기').removeClass('column').addClass('row');
						$target.removeClass('column').addClass('row').find('.model-info').addClass('column');
					} else {
						$this.text('바둑판형 보기').removeClass('row').addClass('column');
						$target.removeClass('row').addClass('column').find('.model-info').removeClass('column');
					}
				});
			});
		};
		return this.initialize();
	},

	// accordion
	accordion: function(options) {
		var defaults = {
			type: 'single',
			leaveOpen: false,
		};
		var settings = $.extend({}, defaults, options);

		this.initialize = function() {
			var type = settings.type;
			var leaveOpen = settings.leaveOpen;

			if (type === 'multiple') {
				//
			} else {
				//
			}
			
			$.each(this, function() {
				var $this = $(this);
				var $acc = $this.find('.accordion');
				var $item = $acc.find('.acc-item');

				$.each($item, function() {
					$(this).not('.is-disabled').find('.acc-header.link').bind('click', function(e) {
						if ($(this).closest('.acc-item').hasClass('is-active')) {
							$(this).closest('.acc-item').find('.acc-container').slideUp('fast', function(){
								$(this).closest('.acc-item').removeClass('is-active');
							});
						} else {
							$(this).closest('.acc-item').find('.acc-container').slideDown('fast', function(){
								$(this).closest('.acc-item').addClass('is-active')
							});
						}
						$(this).siblings('.subDepth').slideToggle('slow');
						// $(this).closest('.acc-item').toggleClass('is-active');
					});
				});

				if ($this.children('.accordion').length) {
					$this.find('acc-item').children('.link').bind('click', function(e) {
						$(this).siblings('.subDepth').slideToggle('slow');
						e.preventDefault();
						if (leaveOpen === false) {
							closeOther($(this));
						}
						$(this).siblings('.subDepth').toggleClass('open');
					});
					$this.find('.accordion').addClass('subDepth');
				}
			});
			return this;
		};

		var closeOther = function(obj) {
			var items = obj.parent();
			if (settings.type === 'single') {
				items.each(function() {
					$(this).siblings().removeClass('is-active');
					$(this).siblings().find('.subDepth').removeClass('open').slideUp('slow');
					if ($(this).hasClass('is-active')) {
						//$(this).slideUp('slow');
					}
				});
			} else {
				items.each(function() {
					if ($(this).hasClass('is-active')) {
						//$(this).slideUp('slow');
					}
				});
			}
		};
		return this.initialize();
	},

	//tree
	tree: function(options) {
		this.initialize = function() {
			$.each(this, function() {
				var $this = $(this);
				var $link = $this.find('.link');

				$link.on('click', function(){
					if($(this).hasClass('is-active')){
						$(this).removeClass('is-active').parents('.tree-header').siblings('.tree-container').removeClass('is-active').slideUp(100);
					} else {
						$(this).addClass('is-active').parents('.tree-header').siblings('.tree-container').addClass('is-active').slideDown(100);
					};
				});

				$.each($this, function(){
					var $this = $(this);
					var $header = $this.find('.tree-header');

					//부모
					$header.find('input[type="checkbox"]').change(function(){
						var cntParent = $(this).closest('.tree-container').closest('ul').children('li').children('.tree-header').find('label input[type="checkbox"]').length;
						var cntParentChecked = $(this).closest('.tree-container').closest('ul').children('li').children('.tree-header').find('label input[type="checkbox"]:checked').length;

						var cntAll = 		$(this).closest('ul').children('li').children('.tree-header').find('label input[type="checkbox"]').length;
						var cntChecked = 	$(this).closest('ul').children('li').children('.tree-header').find('label input[type="checkbox"]:checked').length;
						if (cntAll === cntChecked) {
							$(this).closest('.tree-container').siblings('.tree-header').find('input[type="checkbox"]').prop("checked", $(this).prop("checked"));

							if ((cntParent-1) === cntParentChecked) {
								$(this).closest('.tree-container').closest('ul').closest('.tree-container').siblings('.tree-header').find('input[type="checkbox"]').prop("checked", $(this).prop("checked"));
							}
						} else {
							$(this).parents('.tree-container').siblings('.tree-header').find('input[type="checkbox"]').prop("checked", false);
						}

						var $child = $(this).closest('.tree-header').siblings('.tree-container').find('.tree-header label input[type="checkbox"]');
						if($(this).is(':checked')){
							$child.prop("checked", $(this).prop("checked"));
							$(this).closest('.with-btn').addClass('is-checked');
							$child.closest('.with-btn').addClass('is-checked');
						} else {
							$child.prop("checked", false);
							$(this).closest('.with-btn').removeClass('is-checked');
							$child.closest('.with-btn').removeClass('is-checked');
						}
					});
				});
			});
			return this;
		};
		return this.initialize();
	},

	// tab
	tab: function(options) {
		var defaults = {
			type: null,
		}
		var o = $.extend( defaults, options );
		return this.each(function(){
			var $this = $(this);
			var $thisLI = $this.find('li');
			var $thisBtn = $thisLI.find('button');
			if ( o.type == 'normal' ){
				$thisBtn.on('click', function(e){
					var idx = $(this).parents('li').index();
					$(this).addClass('is-active').parents('li').siblings().find('button').removeClass('is-active');
					$(this).closest('.tab-menu-wrap').next('.tab-container-wrap').children('.tab-container').eq(idx).show().siblings().hide();
				});
			}
		});
	},

	// dropdown
	dropdown: function(options) {
		var defaults = {
			type: null,
		};
		var settings = $.extend({}, defaults, options);
		this.initialize = function() {
			$.each(this, function() {
				var $this = $(this);
				var $layer = $(this).next('.layer');
				var $label = $layer.find('label');
				var $close = $layer.find('[role="dropdownCloseBtn"]');
				var active = function(){
					$this.addClass('is-active');
					$layer.addClass('is-active');
					if ($layer.hasClass('dialog')) {
						dimTarget = $layer;
						createDim(dimTarget);
					}
				}
				var inactive = function(){
					$('[component="dropdownMenu"]').removeClass('is-active');
					$('[component="dropdownMenu"]').next('.layer').removeClass('is-active');
					$(document).off('click');
				}
				$this.not('disabled').on('click', function(e) {
					e.stopPropagation();
					if ($this.hasClass('is-active')) {
						inactive();
					} else {
						inactive();
						active();
					};
					$(document).on('click', function(){
						inactive();
					});
				});
				
				$label.bind('click', function(){
					var selectedVal = $(this).find('.text-value').html();
					$this.find('.text').html(selectedVal);
					inactive();
				});
				$close.bind('click', function(e){
					inactive();
				});
			});
			return this;
		};
		return this.initialize();
	},

	// anchorMenu
	anchorMenu: function() {
		$.each(this, function() {
			var $this = $(this);
			var $li = $this.find('li');
			var $btn = $this.find('a');

			$btn.on('click', function(event){
				var $thisBtn = $(this);
				var id = $(this).attr("href");
				var $target = $(id);
				var gap = 195;
				var target = $target.offset().top - gap;

				event.preventDefault();
				$('html, body').animate({scrollTop : target}, 500, function(){
					$(this).removeClass('is-active');
					$thisBtn.addClass('is-active');
				});
			});
			$.each($li, function(idx) {
				var id = $(this).find('a').attr("href");
				var $target = $(id);

				$(window).scroll(function(){
					var scrolltop = $(window).scrollTop();
	
					$.each($target, function(){
						var targetTop = Math.floor($target.offset().top) - 195;
	
						if (targetTop <= scrolltop) {
							$this.find('a').removeClass('is-active');
							$this.find('li').eq(idx).find('a').addClass('is-active');
						}
					})
				});
			});
		});
	},
});

var navGnb = function(){
	var $nav = $('header nav');
	var $gnb = $nav.find('.gnb');
	var $gnbLi = $gnb.find('li');
	var $lnbLi = $nav.find('.lnb > ul > li a');

	function hover(btn, target){
		btn.on('mouseenter', function(){
			$(this).addClass('is-hover');
			if (target != null) {
				// var idx = $(this).index();
				var idx = $(this).parents('div').parent('li').index();
				target.eq(idx).addClass('is-hover');
			}
		}).on('mouseleave', function(){
			$(this).removeClass('is-hover');
			if (target != null) {
				var idx = null;
				target.removeClass('is-hover');
			}
		});
	}
	hover($nav);
	// hover($gnbLi, $lnbLi);
	hover($lnbLi, $gnbLi);
};

var createDim = function() {
	if ($('.dim').length < 1) {
		$(dimTarget).before('<div class="dim"></div>');
	}
}

var removeDim = function() {
	$('.dim').remove();
};

var dialogOpen = function(e) {
	dimTarget = $(e);
	dimTarget.addClass('is-active');
	if(dimTarget.parents('.wrap').length == '0'){
		createDim(dimTarget);
	};
	dimTarget.find('[role="dialogCloseBtn"]').on('click', function(e){
		$(this).closest('.dialog').removeClass('is-active');
		removeDim()
	});
}

var dialogClose = function(e) {
	var dialog = $(e);
	dialog.removeClass('is-active');
	removeDim()
}

// form/체크박스 전체선택
var formCheckAll = function(){
	$.each($('.checkAllWrap'), function(){
		var $this = $(this);
		var $allBtn = $this.find('.checkAllBtn');
		var $targetChk = $this.find('.checkAllTarget label input[type="checkbox"]');
		var cntAll = $targetChk.length;

		$targetChk.change(function(){
			var cntChecked = $this.find('.checkAllTarget label input[type="checkbox"]:checked').length;
			
			if ($(this).parents().hasClass('with-btn')) {
				if($(this).is(':checked')){
					$(this).closest('.with-btn').addClass('is-checked');
				} else {
					$(this).closest('.with-btn').removeClass('is-checked');
				}
			}
			if (cntAll == cntChecked) {
				$allBtn.find('input[type="checkbox"]').prop("checked", $(this).prop("checked"));
			} else {
				$allBtn.find('input[type="checkbox"]').prop("checked", false);
			}
		});
		$allBtn.find('input[type="checkbox"]').change(function(){
			if($(this).is(':checked')){
				$targetChk.prop("checked", $(this).prop("checked"));
			} else {
				$targetChk.prop("checked", false);
			}
			if ($(this).parents().hasClass('with-btn')) {
				if($(this).is(':checked')){
					$(this).closest('.with-btn').addClass('is-checked');
					$targetChk.closest('.with-btn').addClass('is-checked');
				} else {
					$(this).closest('.with-btn').removeClass('is-checked');
					$targetChk.closest('.with-btn').removeClass('is-checked');
				}
			}
		});
	});
}

// 퀵메뉴
var quickMenu = function(){
	var $menu = $('.quick-menu');
	var $btn = $('.quick-menu').find('.btn-toggle');

	$btn.bind('click', function(){
		$menu.toggleClass('is-active');
	});
	$('.quick-menu .btn-gotop').on('click', function(){
		$('html').animate({scrollTop: 0}, 300);
	});

	var swiperQuick = new Swiper('.swiperQuick', {
		direction: "vertical",
		slidesPerView: 2,
		spaceBetween: 4,
		navigation: {
			prevEl: '.swiper-button-prev',
			nextEl: '.swiper-button-next',
		},
	});
}

// selectRepairPart
var selectRepairPart = function(){
	var $wrap = $('.repairPart');
	var $liBtn = $wrap.find('.list li button');
	var $layer = $wrap.find('.layerPart');
	var $layerBtn = $layer.find('button');
	
	$liBtn.each(function(){
		var $this = $(this);
		var $li = $this.parent('li');
		var btnTop = $li.css('top');
		var btnLeft = $li.css('left');
		var btnMgTop = $li.css('margin-top');
		var btnMgLeft = $li.css('margin-left');

		var valTop = parseInt(btnTop) + parseInt(btnMgTop);
		var valLeft = parseInt(btnLeft) + parseInt(btnMgLeft);

		var ml = ($layer.outerWidth() - $this.outerWidth()) / 2;

		$this.on('click', function(){
			console.log(btnLeft, btnMgLeft, valLeft);
			$this.addClass('is-active');
			$layer.addClass('is-active').css({
				'top' : valTop,
				'left' : valLeft,
				'margin-left' : -ml,
			});
		});
	});
	$layerBtn.on('click', function(){
		$layer.removeClass('is-active').css({
			'top' : 'initial',
			'left' : 'initial',
			'margin-left' : 'initial',
		});
		
		if($layer.find('input:checked').length){
			//레이어 닫을때 옵션을 체크하면
		} else {
			//레이어 닫을때 옵션을 체크 안하면
		}
	});
};

// 상세페이지
var viewSummaryAutoHeight = function(){
	var $obj = $('.view-summary');
	var wHgt = $(window).height();
	var oHgt = $obj.height();
	var oTop = parseInt($obj.css('top'));

	if(oHgt > wHgt){
		$obj.css({'height' : wHgt - oTop});
	}
}

// toggle/공유하기
var toggleShare = function(){
	$.each($('[component="toggleShare"]'), function(){
		var $this = $(this);
		var $btn = $this.find('.btn-toggle');
		var $list = $this.find('.share-list');
		var cntAll = $list.find('li').length;

		$btn.on('click', function(){
			if($this.hasClass('is-active')){
				$this.removeClass('is-active');
				$.each($list.find('li'), function(){
					var idx = $(this).index();
					$(this).css({'transition-duration' : ((cntAll-idx) * .2) + 's'});
				});
			} else {
				$this.addClass('is-active');
				$.each($list.find('li'), function(){
					var idx = $(this).index();
					$(this).css({'transition-duration' : ((idx+1) * .5) + 's'});
				});
			}
		})
	});
}

function counterNumber(){
	$('[data-count]').each(function(){
		var $this = $(this),
			countTo = $this.attr('data-count');

		$this.text(numberWithCommas($(this).attr('data-count')));
		
		$({countNum: 0}).animate({
			countNum: countTo 
		},
		{
			duration: 1000,
			easing: 'linear',
			step: function(){
				$this.text(numberWithCommas(Math.floor(this.countNum)));
			},
			complete: function(){
				$this.text(numberWithCommas(this.countNum));
			}
		});
		function numberWithCommas(x) {
			return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
		}
	});
}
