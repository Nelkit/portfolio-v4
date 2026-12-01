import type { ReactNode } from 'react';

/**
 * Save bar pinned to the bottom of the viewport while its form scrolls, so the
 * Save / Publish buttons are always one click away on long forms. Place it as
 * the last child of the <form>: sticky keeps it inside the form's box.
 */
export function StickyActionBar({ children }: { children: ReactNode }) {
	return (
		<div className="sticky bottom-0 z-20 -mx-4 flex flex-wrap items-center gap-3 border-t border-ui-border bg-ui-bg/95 px-4 py-3 backdrop-blur">
			{children}
		</div>
	);
}
