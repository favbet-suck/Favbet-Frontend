import { lazy, Suspense } from 'react';
import { BurgerMenuProvider } from './context';

const BurgerMenu = lazy(() => import('./BurgerMenu'));
const BurgerMenuWrapper = lazy(() => import('./Wrapper'));

const BurgerMenuContainer = ({ id }: { id: string }) => (
  <BurgerMenuProvider>
    <Suspense>
      <BurgerMenuWrapper>
        <BurgerMenu id={id} />
      </BurgerMenuWrapper>
    </Suspense>
  </BurgerMenuProvider>
);

export default BurgerMenuContainer;
