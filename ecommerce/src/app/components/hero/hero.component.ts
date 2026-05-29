import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  AfterViewInit,
  ElementRef,
  ViewChild,
  ViewEncapsulation,
  PLATFORM_ID,
  Inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HEROES } from '../../data/hero.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  encapsulation: ViewEncapsulation.None
})
export class HeroComponent implements AfterViewInit {
  heroes = HEROES;

  @ViewChild('swiper')
  swiper!: ElementRef;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    setTimeout(() => {
      const swiperEl = this.swiper.nativeElement;

      Object.assign(swiperEl, {
        autoplay: {
          delay: 4000,
          disableOnInteraction: false
        },
        loop: true,
        pagination: {
          clickable: true
        }
      });

      swiperEl.initialize();

      // força recalculo após inicializar
      setTimeout(() => {
        swiperEl.swiper.update();
      }, 100);

    }, 300); // ← aumenta o delay
  }
}