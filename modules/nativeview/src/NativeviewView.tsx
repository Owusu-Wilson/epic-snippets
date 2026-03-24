import { requireNativeView } from 'expo';
import * as React from 'react';

import { NativeviewViewProps } from './Nativeview.types';

const NativeView: React.ComponentType<NativeviewViewProps> = requireNativeView('Nativeview');

export default function NativeviewView(props: NativeviewViewProps) {
  return <NativeView {...props} />;
}
