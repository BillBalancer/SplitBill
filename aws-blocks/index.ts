import { Scope } from '@aws-blocks/blocks';

const scope = new Scope('split-bill');

// No API, auth, or data blocks needed for a static site.
// The Hosting construct in index.cdk.ts handles everything.
