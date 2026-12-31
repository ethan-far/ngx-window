export type HorizontalAnchor = 'left' | 'center' | 'right';
export type VerticalAnchor = 'top' | 'center' | 'bottom';

export interface Alignment {
    horizontal?: HorizontalAnchor;
    vertical?: VerticalAnchor;
}

export interface Position {
    top: number,
    left: number,
    width: number,
    height: number
}

export interface Offset {
    top: number,
    left: number
}

export type ResolvedWindowPlacementSource = 'primary' | 'adaptive';

export interface KeepOpenOptions {
    onClickOutside?: boolean;
    onIntersection?: boolean;
}

export interface VisibilityOptions {
    startOpen?: boolean;
    keepOpen?: KeepOpenOptions;
}

export interface AlignmentOptions {
    window?: Alignment;
    reference?: Alignment;
}

export interface AdaptivePlacement {
    alignment?: AlignmentOptions;
    topOffset?: number;
    leftOffset?: number;
}

export interface AdaptivePositionOptions {
    placements: AdaptivePlacement[];
    viewportPadding?: number;
}

export interface SizeToReferenceOptions {
    /** Match the window width to the reference element width. Defaults to false. */
    width?: boolean;
    /** Match the window height to the reference element height. Defaults to false. */
    height?: boolean;
}

export interface ResolvedWindowPlacement {
    offset: Offset;
    placementIndex: number;
    source: ResolvedWindowPlacementSource;
    alignment?: AlignmentOptions;
    topOffset: number;
    leftOffset: number;
    /** Whether the resolved offset was shifted into the viewport because no configured placement fit. */
    forcedVisible: boolean;
}

/** A snapshot of the best configured placement for the current window content. */
export interface WindowBestFit extends ResolvedWindowPlacement {
    /** Whether the resolved offset fits inside the viewport, including its padding. False only when the window is larger than the viewport. */
    fitsViewport: boolean;
}

export interface WindowOptions {
    visibility?: VisibilityOptions,
    alignment?: AlignmentOptions,
    adaptivePosition?: AdaptivePositionOptions
    /** Shift the window into the viewport when no configured placement fits. Defaults to false. */
    forceVisible?: boolean
    /** Size the window according to the current size of the reference element. */
    sizeToReference?: SizeToReferenceOptions;
};
