/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

/*
 * Turns consecutive AsciiDoc level-1 sections with the role "release-tab" into Bootstrap tabs.
 * The section title becomes the tab label. Without JavaScript, the sections are shown one after another.
 */
(function ($) {
  var $sections = $('.sect1.release-tab');
  if ($sections.length < 2) {
    return;
  }

  var $nav = $('<ul class="nav nav-tabs release-tabs" role="tablist"></ul>');
  var $content = $('<div class="tab-content release-tab-content"></div>');
  $sections.first().before($nav);
  $nav.after($content);

  $sections.each(function (index) {
    var $section = $(this);
    var $title = $section.children('h2').first();
    var id = $title.attr('id') || ('release-tab-' + index);
    var paneId = id + '-pane';
    var $pane = $('<div class="tab-pane" role="tabpanel"></div>').attr('id', paneId);
    var $link = $('<a role="tab" data-toggle="tab"></a>').attr('href', '#' + paneId).text($title.text());

    $nav.append($('<li role="presentation"></li>').append($link));
    $content.append($pane.append($section));
    if (index === 0) {
      $link.parent().addClass('active');
      $pane.addClass('active');
    }
  });

  // Shows the tab that contains the element with the given id, for example a heading linked from the table of contents.
  function showTabFor(hash) {
    if (!hash || hash.length < 2) {
      return false;
    }
    var target = document.getElementById(decodeURIComponent(hash.substring(1)));
    if (!target) {
      return false;
    }
    var $pane = $(target).closest('.release-tab-content > .tab-pane');
    if (!$pane.length) {
      return false;
    }
    $nav.find('a[href="#' + $pane.attr('id') + '"]').tab('show');
    target.scrollIntoView();
    return true;
  }

  showTabFor(window.location.hash);
  $(window).on('hashchange', function () {
    showTabFor(window.location.hash);
  });
  $(document).on('click', 'a[href^="#"]', function () {
    var hash = $(this).attr('href');
    if (hash === window.location.hash) {
      showTabFor(hash);
    }
  });
})(jQuery);
