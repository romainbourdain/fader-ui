import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Card } from '../Card';
import { Checkbox } from '../Checkbox';
import { Field } from '../Field';
import { Radio, RadioGroup } from '../RadioGroup';
import { OptionRow } from './OptionRow';

const column = { display: 'flex', flexDirection: 'column', gap: '0.5rem' } as const;

const formats = [
  { value: 'wav', title: 'WAV, 24-bit', description: 'Lossless and large. For mixing and for the archive.' },
  { value: 'flac', title: 'FLAC', description: 'Lossless at about half the size. Opens in most players, and keeps the track names and the cover.' },
  { value: 'mp3', title: 'MP3, 320 kbps', description: 'Small. For sending a draft.' },
];

const extras = [
  { name: 'stems', title: 'Export the stems', description: 'One file per bus, beside the mix.' },
  { name: 'normalise', title: 'Normalise the level', description: 'Brings the loudest peak to −1 dB.' },
  { name: 'tail', title: 'Keep the reverb tail', description: 'Adds two seconds after the last bar.' },
];

/** Radio rows in their field: the field's label names the group. */
function Formats({
  description = true,
  invalid,
  error,
  ...group
}: { description?: boolean; invalid?: boolean; error?: string } & ComponentProps<typeof RadioGroup>) {
  return (
    <Field.Root invalid={invalid}>
      <Field.Label>Format</Field.Label>
      <RadioGroup defaultValue="flac" {...group}>
        {formats.map((format) => (
          <OptionRow.Root key={format.value}>
            <Radio value={format.value} />
            <OptionRow.Title>{format.title}</OptionRow.Title>
            {description ? <OptionRow.Description>{format.description}</OptionRow.Description> : null}
          </OptionRow.Root>
        ))}
      </RadioGroup>
      {error ? <Field.Error match>{error}</Field.Error> : null}
    </Field.Root>
  );
}

const meta = {
  title: 'Inputs/OptionRow',
  component: OptionRow.Root,
  decorators: [(Story) => <div style={{ inlineSize: '24rem' }}>{Story()}</div>],
} satisfies Meta<typeof OptionRow.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Radio rows in a group, one chosen: the lilac plate, the lilac edge and four corner brackets, on top of
 * the radio's filled dot. The radio sits on the first line of the title, also when the description wraps.
 */
export const Default: Story = { render: () => <Formats /> };

/** Nothing chosen yet: every row is at rest, with no fill and the hairline glass rim. */
export const Unselected: Story = { render: () => <Formats defaultValue={null} /> };

/** A title alone: the row is one line tall. */
export const TitleOnly: Story = { render: () => <Formats description={false} /> };

/**
 * Checkbox rows, each a field of its own and its own tab stop. Two checked rows next to each other: their
 * brackets do not touch.
 */
export const Checkboxes: Story = {
  render: () => (
    <div role="group" aria-label="Export options" style={column}>
      {extras.map((extra, index) => (
        <Field.Root key={extra.name} name={extra.name}>
          <OptionRow.Root>
            <Checkbox defaultChecked={index < 2} />
            <OptionRow.Title>{extra.title}</OptionRow.Title>
            <OptionRow.Description>{extra.description}</OptionRow.Description>
          </OptionRow.Root>
        </Field.Root>
      ))}
    </div>
  ),
};

/** An indeterminate checkbox is not checked: its row stays as at rest, with the control's dash and no brackets. */
export const Indeterminate: Story = {
  render: () => (
    <Field.Root>
      <OptionRow.Root>
        <Checkbox indeterminate />
        <OptionRow.Title>Export the stems</OptionRow.Title>
        <OptionRow.Description>Some buses are chosen.</OptionRow.Description>
      </OptionRow.Root>
    </Field.Root>
  ),
};

/**
 * Disabled rows fade as a whole; a disabled selected row keeps its plate, mark and brackets. The first row is
 * disabled itself, the second holds a disabled radio: both look the same.
 */
export const Disabled: Story = {
  render: () => (
    <Field.Root>
      <Field.Label>Format</Field.Label>
      <RadioGroup defaultValue="wav">
        <OptionRow.Root disabled>
          <Radio value="wav" />
          <OptionRow.Title>WAV, 24-bit</OptionRow.Title>
          <OptionRow.Description>Lossless and large.</OptionRow.Description>
        </OptionRow.Root>
        <OptionRow.Root>
          <Radio value="flac" disabled />
          <OptionRow.Title>FLAC</OptionRow.Title>
          <OptionRow.Description>Lossless at about half the size.</OptionRow.Description>
        </OptionRow.Root>
        <OptionRow.Root>
          <Radio value="mp3" />
          <OptionRow.Title>MP3, 320 kbps</OptionRow.Title>
          <OptionRow.Description>Small. For sending a draft.</OptionRow.Description>
        </OptionRow.Root>
      </RadioGroup>
    </Field.Root>
  ),
};

/** Read-only: the choice shows and cannot change; the rows do not react to the pointer. */
export const ReadOnly: Story = { render: () => <Formats readOnly /> };

/** In an invalid field: every row's edge takes the danger text shade, and the message sits under the group. */
export const Invalid: Story = { render: () => <Formats invalid defaultValue={null} error="Choose a format." /> };

/** An invalid row that is selected keeps its plate and its brackets; its edge is the danger shade. */
export const InvalidSelected: Story = {
  render: () => <Formats invalid defaultValue="mp3" error="MP3 cannot hold 24-bit audio." />,
};

/** The usual setting: on a glass card. */
export const OnGlass: Story = {
  render: () => (
    <Card.Root>
      <Card.Header>
        <Card.Title>Export</Card.Title>
      </Card.Header>
      <Card.Body>
        <Formats />
      </Card.Body>
    </Card.Root>
  ),
};

/** In a right-to-left container the control sits on the right, the row's leading edge. */
export const RightToLeft: Story = {
  render: () => (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Formats />
      </div>
    </DirectionProvider>
  ),
};

// Keyboard focus on the chosen radio: the two-tone ring goes round the whole row and takes the place of its brackets.
export const Focused: Story = {
  render: () => <Formats />,
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="radio"][aria-checked="true"]')?.focus();
  },
};

// Keyboard focus on a checkbox row that is not checked: the same ring round the row at rest.
export const FocusedUnchecked: Story = {
  render: () => (
    <Field.Root>
      <OptionRow.Root>
        <Checkbox />
        <OptionRow.Title>Keep the reverb tail</OptionRow.Title>
        <OptionRow.Description>Adds two seconds after the last bar.</OptionRow.Description>
      </OptionRow.Root>
    </Field.Root>
  ),
  play: ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('[role="checkbox"]')?.focus();
  },
};
