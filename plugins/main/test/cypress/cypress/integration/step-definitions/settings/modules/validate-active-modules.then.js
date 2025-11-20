import { clickElement, elementIsVisible, getSelector } from '../../../utils/driver';
import { SOM_MENU_PAGE as pageName, MODULES_CARDS } from '../../../utils/pages-constants';
const modulesButton = getSelector('modulesButton', pageName);
const modulesDirectoryLink = getSelector('modulesDirectoryLink', pageName);
const somMenuButton = getSelector('somMenuButton', pageName);
const somMenuLeft = getSelector('somMenuLeft', pageName);
const somMenuRight = getSelector('somMenuRight', pageName);
const somMenuSettingRight = getSelector('somMenuSettingRight', pageName);

Then('The activated modules with {} are displayed on home page', (moduleName) => {
  elementIsVisible(somMenuButton);
  clickElement(somMenuButton);
  elementIsVisible(somMenuLeft);
  elementIsVisible(somMenuRight);
  elementIsVisible(modulesButton);
  clickElement(modulesButton);
  elementIsVisible(somMenuSettingRight);
  elementIsVisible(modulesDirectoryLink);
  clickElement(modulesDirectoryLink);
  elementIsVisible(getSelector(moduleName, MODULES_CARDS));
});
