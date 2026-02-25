import React from "react";

/**
 *
 * EXAMPLE USAGE
 *
 * Dictionary:
 *
 * NOTE:
 * The <1></1> tag is a marker used by renderRichText to inject a React component.
 * The {link} placeholder inside it is only for clarity and documentation.
 * It is not automatically parsed — it simply shows what content is expected inside the tag.
 *
 * {
 *   "home": {
 *     "infoMessage": {
 *       "text": "Want to learn more? Visit the <1>{link}</1>.",
 *       "link": "about page"
 *     }
 *   }
 * }
 *
 *
 * Component:
 *
 * export const HomeInfoMessage = () => {
 *   const {
 *     home: { infoMessage: t },
 *   } = useDictionary("home");
 *
 *   return (
 *     <p>
 *       {renderRichText(t.text, {
 *         1: <NavLink path="/about" text={t.link} />,
 *       })}
 *     </p>
 *   );
 * };
 *
 */

export function renderRichText(
  template: string,
  components: Record<string | number, React.ReactElement>
): React.ReactNode[] {
  const tagRegex = /<(\d+)>([\s\S]*?)<\/\1>/g;

  const result: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tagRegex.exec(template)) !== null) {
    const [fullMatch, tagId] = match;
    const index = match.index;

    // Push text before this match
    if (lastIndex < index) {
      result.push(template.slice(lastIndex, index));
    }

    const component = components[tagId];
    if (React.isValidElement(component)) {
      result.push(React.cloneElement(component, { key: `comp-${tagId}` }));
    } else {
      console.warn(
        `renderRichText: no valid React element provided for tag <${tagId}>. Expected a React element, got:`,
        component
      );
    }

    lastIndex = index + fullMatch.length;
  }

  if (lastIndex < template.length) {
    result.push(template.slice(lastIndex));
  }

  return result;
}
