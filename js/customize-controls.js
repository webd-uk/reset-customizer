(function($) {
    function sectionSettings(section) {
        var settings = Object.create(null);
        _.each(section.controls(), function(control) {
            _.each(control.settings, function(setting) {
                if (setting) {
                    settings[setting.id] = setting;
                }
            });
        });
        return settings;
    }

    wp.customize.bind('ready', function() {
        wp.customize.section.each(function(section) {
            var sidebarPrefix = 'sidebar-widgets-';
            var isWidgetSection = section.id.indexOf(sidebarPrefix) === 0;
            var sidebarSettingId = 'sidebars_widgets[' + section.id.slice(sidebarPrefix.length) + ']';
            var $section = $(document.getElementById('sub-accordion-section-' + section.id));
            var $description = $section.find('.customize-section-description');

            if (!$description.length) {
                $description = $('<div class="description customize-section-description"></div>');
                $section.find('.customize-section-description-container').append($description);
            }

            if (!$description.parent().length ||
                (isWidgetSection ? !wp.customize(sidebarSettingId) : !Object.keys(sectionSettings(section)).length)) {
                return;
            }

            var title = $(document.getElementById('accordion-section-' + section.id))
                .children('h3').clone().children().remove().end().text();
            var $button = $('<input type="button" class="button-secondary button">')
                .attr('id', 'reset-' + section.id)
                .val(resetCustomizer.resetPrefix + title + (isWidgetSection ? '' : resetCustomizer.resetSuffix));

            $button.on('click', function() {
                if (isWidgetSection) {
                    wp.customize(sidebarSettingId).set([]);
                    wp.customize.previewer.refresh();
                    return;
                }

                var settings = sectionSettings(section);
                var settingIds = Object.keys(settings);
                if (!settingIds.length) {
                    return;
                }

                $.ajax({
                    url: ajaxurl,
                    type: 'POST',
                    dataType: 'json',
                    data: {
                        action: 'rc_get_control_defaults',
                        _ajax_nonce: resetCustomizer.nonce,
                        controls: settingIds,
                        wp_customize: 'on',
                        customize_theme: wp.customize.settings.theme.stylesheet
                    },
                    success: function(response) {
                        if (!response.success) {
                            alert(resetCustomizer.errorNotice);
                            return;
                        }

                        _.each(response.data, function(value, id) {
                            if (settings[id]) {
                                settings[id].set(value);
                            }
                        });
                        wp.customize.previewer.refresh();
                    },
                    error: function() {
                        alert(resetCustomizer.errorNotice);
                    }
                });
            });

            if ($description.text().length && !$description.find('p').length) {
                $description.append('<br /><br />');
            }
            $description.append($button);
        });
    });
})(jQuery);
