import { Component, computed } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { CounterComponent } from '../counter/counter';
import { Counter } from '../models/counter.model';
import { localStorageSignal } from '../utils/local-storage.signal';

@Component({
  selector: 'app-dashboard',
  imports: [CounterComponent, DecimalPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  counters = localStorageSignal<Counter[]>('counters', [{
    id: 1,
    name: 'Counter A',
    count: 0,
  },
  {
    id: 2,
    name: 'Counter B',
    count: 0,
  },
  {
    id: 3,
    name: 'Counter C',
    count: 0,
  }]);

  // Computed properties for summary stats
  total = computed(() =>
    this.counters().reduce((sum, c) => sum + c.count, 0)
  );

  average = computed(() => {
    const counts = this.counters();
    return counts.length > 0 ? this.total() / counts.length : 0;
  });

  highest = computed(() => {
    const counts = this.counters().map(c => c.count);
    return counts.length > 0 ? Math.max(...counts) : 0;
  });

  lowest = computed(() => {
    const counts = this.counters().map(c => c.count);
    return counts.length > 0 ? Math.min(...counts) : 0;
  });

  increment(id: number) {
    this.counters.update(counters =>
      counters.map(c =>
        c.id === id
          ? { ...c, count: c.count + 1 }
          : c
      )
    );
  }

  decrement(id: number) {
    this.counters.update(counters =>
      counters.map(c =>
        c.id === id
          ? { ...c, count: c.count - 1 }
          : c
      )
    );
  }

  reset(id: number) {
    this.counters.update(counters =>
      counters.map(c =>
        c.id === id
          ? { ...c, count: 0 }
          : c
      )
    );
  }

  resetAll() {
    this.counters.update(counters =>
      counters.map(c => ({ ...c, count: 0 }))
    );
  }

  incrementAll() {
    this.counters.update(counters =>
      counters.map(c => ({ ...c, count: c.count + 1 }))
    );
  }
}
