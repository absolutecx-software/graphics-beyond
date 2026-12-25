jQuery(document).ready(function ($) {

    $('.video-intro').magnificPopup({

       items: {

          src: '<div class="res-video"><iframe width="800" height="450" src="https://www.youtube.com/embed/DDnV96sHxjs?autoplay=1&rel=0" frameborder="0" allowfullscreen></iframe></div>',

          type: 'inline'

      }

    });

});