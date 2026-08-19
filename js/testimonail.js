$(document).ready(function () {

    $('.client-single').on('click', function (event) {
       event.preventDefault();

       var active = $(this).hasClass('active');

       var parent = $(this).parents('.testi-wrap');

       if (!active) {
           var activeBlock = parent.find('.client-single.active');

           var currentPos = $(this).attr('data-position');

           var newPos = activeBlock.attr('data-position');

           activeBlock.removeClass('active').removeClass(newPos).addClass('inactive').addClass(currentPos);
           activeBlock.attr('data-position', currentPos);

           $(this).addClass('active').removeClass('inactive').removeClass(currentPos).addClass(newPos);
           $(this).attr('data-position', newPos);

       }
   });
     $('.mp-large-image').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      fade: true,
      asNavFor: '.fring-business-thumb'
    });
    $('.fring-business-thumb').slick({
      slidesToShow: 5,
      slidesToScroll: 1,
      asNavFor: '.mp-large-image',
      focusOnSelect: true,
      arrows: false,
      autoplay: true,
      centerMode: true,
      responsive: [
      {
        breakpoint: 800,
        settings: {
          
          slidesToShow: 3
        }
      },
      {
        breakpoint: 480,
        settings: {
          centerMode: false,
          autoplay:true,
          slidesToShow: 3
        }
      }
      ]

    });

    $('.pp-carasoul').slick({
  slidesToShow: 4,
  slidesToScroll: 1,
  autoplaySpeed: 3500,
  autoplay: true,
  prevArrow: $('.pp-prev'),
  nextArrow: $('.pp-next'),

  responsive: [
    {
      breakpoint: 1300,
      settings: {
        
        slidesToShow: 3
      }
    },
    {
      breakpoint: 900,
      settings: {
        
        slidesToShow: 2
      }
    },
    {
      breakpoint: 480,
      settings: {
        autoplay:true,
        slidesToShow: 1
      }
    }
  ]
   
});

 $('.projects-made').slick({
  slidesToShow: 4,
  slidesToScroll: 1,
  autoplaySpeed: 2500,
  centerMode: true,
  arrows: false,
  autoplay: true,

  responsive: [
    {
      breakpoint: 1300,
      settings: {
        
        slidesToShow: 3
      }
    },
    {
      breakpoint: 900,
      settings: {
        
        slidesToShow: 2
      }
    },
    {
      breakpoint: 480,
      settings: {
        autoplay:true,
        slidesToShow: 1
      }
    }
  ]
   
});

$('.explore-mobile').slick({
  slidesToShow: 3,
  slidesToScroll: 3,
  autoplaySpeed: 2000,
  autoplay: true,

 responsive: [
    {
      breakpoint: 480,
      settings: {
        centerMode: true,
        slidesToShow: 2,
      }
    }
    ]
});


}(jQuery));
