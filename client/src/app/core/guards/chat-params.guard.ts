import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router, type CanActivateFn } from '@angular/router';
import { isLang, isMood } from '../utils/chat-selection.utils';

export const chatParamsGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const router = inject(Router);
  const lang = route.paramMap.get('lang');
  const mood = route.paramMap.get('mood');

  if (isLang(lang) && isMood(mood)) return true;

  return router.createUrlTree(['/']);
};
