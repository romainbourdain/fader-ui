import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Rack } from './Rack';
import styles from './Rack.module.css';

describe('Rack', () => {
  // Invariant: the ears and their screws are decoration hidden from assistive technology, and
  // `ears={false}` removes them while `data-ears` follows the prop (rack spec, *Accessibility* and
  // *Narrow widths*). Breaks if `aria-hidden` is dropped from an ear (axe does not flag an empty
  // decorative span) or the attribute stops mirroring the prop; the screenshots show neither.
  it('hides the ears from assistive technology and leaves them out without `ears`', () => {
    const { getByTestId } = render(
      <>
        <Rack.Root data-testid="eared">
          <div>Module</div>
        </Rack.Root>
        <Rack.Root data-testid="plain" ears={false}>
          <div>Module</div>
        </Rack.Root>
      </>,
    );
    const eared = getByTestId('eared');
    const ears = eared.querySelectorAll(`.${styles.ear}`);
    expect(eared.hasAttribute('data-ears')).toBe(true);
    expect(ears).toHaveLength(2);
    for (const ear of ears) {
      expect(ear.getAttribute('aria-hidden')).toBe('true');
      expect(ear.querySelectorAll(`.${styles.screw}`)).toHaveLength(2);
    }

    const plain = getByTestId('plain');
    expect(plain.hasAttribute('data-ears')).toBe(false);
    expect(plain.querySelectorAll(`.${styles.ear}, .${styles.screw}`)).toHaveLength(0);
  });

  // Invariant: a cell's share is a whole number from 1 whatever `span` is given, `data-span` mirrors it,
  // and it reaches the custom property the row shares its width by without dropping the consumer's own
  // style (rack spec, *Shares and stacks*). Breaks if the clamp goes (a span of 0 is a flex-grow of 0: the
  // cell takes no share and stays at its floor; a span that is not finite is an invalid value, which drops the
  // cell's whole `flex` rule), if `data-span` stops following the share, or if the consumer's style replaces ours. The stories only pass valid spans, and no screenshot reads an attribute.
  it('gives a cell a whole share from 1, as `data-span` and to the row, and keeps its own style', () => {
    const { getByTestId } = render(
      <Rack.Row>
        <Rack.Cell data-testid="default" />
        <Rack.Cell data-testid="three" span={3} style={{ order: 2 }} />
        <Rack.Cell data-testid="zero" span={0} />
        <Rack.Cell data-testid="fraction" span={2.4} />
        <Rack.Cell data-testid="negative" span={-2} />
        <Rack.Cell data-testid="endless" span={Infinity} />
        <Rack.Cell data-testid="nan" span={Number.NaN} />
      </Rack.Row>,
    );
    const share = (id: string) => [getByTestId(id).getAttribute('data-span'), getByTestId(id).style.getPropertyValue('--_span')];
    expect(share('default')).toEqual(['1', '1']);
    expect(share('three')).toEqual(['3', '3']);
    expect(share('zero')).toEqual(['1', '1']);
    expect(share('fraction')).toEqual(['2', '2']);
    expect(share('negative')).toEqual(['1', '1']);
    expect(share('endless')).toEqual(['1', '1']);
    expect(share('nan')).toEqual(['1', '1']);
    expect(getByTestId('three').style.order).toBe('2');
  });
});
