declare module 'virtual:fader-props' {
  import type { PropsGroup } from '../plugins/props.ts';
  const props: Record<string, PropsGroup[]>;
  export default props;
}
