import { ChangeDetectionStrategy, Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme/theme.service';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private readonly authService = inject(AuthService);
  protected readonly themeService = inject(ThemeService);

  protected readonly userInitials = computed(() => {
    const name = this.authService.userData()?.name;
    if (!name) return '??';

    return name
      .split(' ')
      .map((n: string) => n[0])
      .join('')
      .toUpperCase();
  });

  protected readonly isLoggedIn = computed(() => !!this.authService.userData());

  logout() {
    this.authService.logout();
  }
}
