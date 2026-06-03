import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { createRichTextRenderer, type SbReactRichTextProps, type StoryblokRichTextProps } from './core/richtext';
import StoryblokComponent from './core/storyblok-component';

/**
 * Default blok renderer.
 * Module-scoped so identity is stable across renders.
 */
export function DefaultBlok({ attrs }: SbReactRichTextProps<'blok'>) {
  if (!Array.isArray(attrs?.body)) {
    return null;
  }

  return attrs.body.map((blok, index) => (
    <StoryblokComponent
      blok={blok}
      key={blok._uid || index}
    />
  ));
}

type DivProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'>;
type WrappedProps = StoryblokRichTextProps & DivProps & { wrapper?: true };
type UnwrappedProps = StoryblokRichTextProps & { wrapper: false };

export type SbRichTextProps = WrappedProps | UnwrappedProps;

export function StoryblokRichText({
  document,
  optimizeImage,
  components,
  wrapper = true,
  ...rest
}: SbRichTextProps): ReactNode {
  const render = createRichTextRenderer({
    optimizeImage,
    components: {
      blok: DefaultBlok,
      ...components,
    },
  });

  const content = render(document);

  if (!wrapper) {
    return content;
  }

  return <div {...rest}>{content}</div>;
}
