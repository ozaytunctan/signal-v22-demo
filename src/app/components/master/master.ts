import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SharedService } from '../../services/shared.service';
import { Parent } from './parent/parent';

@Component({
  imports: [Parent],
  selector: 'Master',
  styles: ``,
  template: ` <div class="w-full bg-slate-400 mt-5">
    <h2 class="text-xl">Master>Parent>Child</h2>

    <label>Value:{{ shared.value() }}</label>

    <button
      class="w-80 h-10 bg-blue-500 text-white font-bold cursor-pointer rounded-sm hover:bg-blue-300  "
      (click)="shared.incrementValue()"
    >
      Artır
    </button>

    <Parent></Parent>
  </div>`,

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Master {
  shared = inject(SharedService);
}
