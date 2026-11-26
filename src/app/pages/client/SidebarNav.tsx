import React, { useRef } from 'react';
import { Scroll } from 'folds';

import {
  Sidebar,
  SidebarContent,
  SidebarStackSeparator,
  SidebarStack,
} from '../../components/sidebar';
import {
  DirectTab,
  HomeTab,
  SpaceTabs,
  InboxTab,
  // ExploreTab,
  SettingsTab,
  UnverifiedTab,
} from './sidebar';
// import { CreateTab } from './sidebar/CreateTab';
import { ArchivedTab } from '../../features/dt-archive/ArchivedTab';

export function SidebarNav() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <Sidebar>
      <SidebarContent
        scrollable={
          <Scroll ref={scrollRef} variant="Background" size="0">
            <SidebarStack>
              <HomeTab />
              <DirectTab />
              <ArchivedTab />
            </SidebarStack>
            <SpaceTabs scrollRef={scrollRef} />
            {/* <SidebarStackSeparator />
            <SidebarStack>
              <ExploreTab />
              <CreateTab />
            </SidebarStack> */}
          </Scroll>
        }
        // DT (Req 13): sin la lupa (Buscar sale de Cinny en todos lados; también el Ctrl+K)
        sticky={
          <>
            <SidebarStackSeparator />
            <SidebarStack>
              <UnverifiedTab />
              <InboxTab />
              <SettingsTab />
            </SidebarStack>
          </>
        }
      />
    </Sidebar>
  );
}
