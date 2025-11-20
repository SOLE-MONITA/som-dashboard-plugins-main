import { SomConfig } from '../../react-services';
import { getWzConfig } from './get-config';

export function nestedResolve() {
  const somConfig = new SomConfig();
  return getWzConfig(somConfig);
}
