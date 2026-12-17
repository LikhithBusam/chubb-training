import { Directive, input } from '@angular/core';

@Directive({
  selector: '[appPolicyLink]',
  host: { '[attr.aria-label]': '"View details for " + policyName()' },
})
export class PolicyLinkDirective {
  readonly policyName = input.required<string>({ alias: 'appPolicyLink' });
}
