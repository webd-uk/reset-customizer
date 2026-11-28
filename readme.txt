=== Reset Customizer ===
Contributors: domainsupport
Donate link: https://webd.uk/product/support-us/
Tags: reset, customizer, sections, customize, section
Requires at least: 4.6
Tested up to: 7.2
Requires PHP: 7.0
Stable tag: 1.1.8
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Adds a reset button to each section in the customizer and easily backup / restore / migrate customizer settings

== Description ==
= Reset Customizer =

This plugin lets you reset a section of customizer settings without losing settings in other sections. Settings are not saved until you click "Publish" in the customizer.

Reset buttons are injected into each section of your customizer. The settings in a section are cleared and the preview window is refreshed when the reset button is pressed.

Entire sets of customizer modifications for a particular theme can be downloaded (backup as JSON data) and / or deleted.

You can then choose to restore a set of customizer modifications to the active theme. This can be useful if you want to migrate theme modifications from a child theme to a parent theme.

View active theme mods and choose to delete individual mods.

== Installation ==

Easily use this plugin to add reset buttons to the Customizer sections in your WordPress website ...

1. Install "Reset Customizer" automatically or by uploading the ZIP file.
2. Activate the plugin through the "Plugins" menu in WordPress.
3. Manage all your sets of theme modifications by going to "Dashboard - Appearance - Backup Customizer"
4. Turn off the plugin by deactivating it.

== Changelog ==

= 1.1.8 =
* Validate JSON backups before restoring them and preserve the active theme's settings if validation fails.
* Show an error when a backup download, restore, or deletion fails.
* Fix section resets for controls linked to multiple settings or settings with bracketed IDs.
* Fix widget section resets so they clear the selected sidebar in the Customizer preview.

= 1.1.7 =
* Fix a minor issue highlighted by "Plugin Check" code review and preparing for WordPress v7.0

= 1.1.6 =
* General housekeeping preparing for "Plugin Check" code review

= 1.1.5 =
* Minor security updates to translation strings

= 1.1.4 =
* General housekeeping

= 1.1.3 =
* General housekeeping

= 1.1.2 =
* Preparing for WordPress v6.0

= 1.1.1 =
* Removed all PHP short tags

= 1.1.0 =
* Preparing for WordPress v5.8

= 1.0.9 =
* General housekeeping

= 1.0.8 =
* Default values are now located via AJAX before resetting controls

= 1.0.7 =
* General housekeeping

= 1.0.6 =
* General housekeeping

= 1.0.5 =
* General housekeeping

= 1.0.4 =
* Added ability to view active theme mods
* Added ability to delete individual mods

= 1.0.3 =
* Added ability to restore entire set of theme modifications to the active theme

= 1.0.2 =
* Added ability to download entire set of theme modifications

= 1.0.1 =
* Added ability to delete entire set of theme modifications

= 1.0.0 =
* First version of the plugin

== Upgrade Notice ==

= 1.1.8 =
* Fixes backup and restore handling, section resets, and widget resets.
