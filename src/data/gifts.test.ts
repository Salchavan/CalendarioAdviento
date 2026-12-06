import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  CALENDAR_DAYS,
  isCalendarDay,
  isSpecialDay,
} from '../logic/calendar.ts';
import { parseSpotifyUrl } from '../logic/spotify.ts';
import { GIFTS } from './gifts.ts';

describe('GIFTS', () => {
  it('has one unique gift for every day of the calendar', () => {
    const days = GIFTS.map((gift) => gift.day);

    assert.equal(GIFTS.length, CALENDAR_DAYS);
    assert.equal(new Set(days).size, CALENDAR_DAYS);
    assert.ok(days.every(isCalendarDay));
  });

  it('includes the two special days', () => {
    for (const day of [24, 31]) {
      assert.ok(isSpecialDay(day));
      assert.ok(GIFTS.some((gift) => gift.day === day));
    }
  });

  it('gives every gift readable content', () => {
    for (const gift of GIFTS) {
      assert.ok(gift.title.trim().length > 0, `day ${gift.day} needs a title`);

      if (gift.type === 'picture') {
        assert.ok(gift.src.length > 0, `day ${gift.day} needs a picture`);
        assert.ok(gift.alt.trim().length > 0, `day ${gift.day} needs alt text`);
      }

      if (gift.type === 'video') {
        assert.ok(gift.src.length > 0, `day ${gift.day} needs a video`);
        assert.ok(gift.poster.length > 0, `day ${gift.day} needs a poster`);
      }

      if (gift.type === 'poem') {
        assert.ok(gift.lines.length > 0, `day ${gift.day} needs poem lines`);
        assert.ok(
          gift.lines.every((line) => line.trim().length > 0),
          `day ${gift.day} has an empty verse`,
        );
      }

      if (gift.type === 'carousel') {
        assert.ok(gift.photos.length > 0, `day ${gift.day} needs photos`);
        assert.ok(
          gift.photos.every(
            (photo) => photo.src.length > 0 && photo.alt.trim().length > 0,
          ),
          `day ${gift.day} needs src and alt in every photo`,
        );
      }

      if (gift.type === 'text') {
        assert.ok(gift.body.length > 0, `day ${gift.day} needs text`);
        assert.ok(
          gift.body.every((paragraph) => paragraph.trim().length > 0),
          `day ${gift.day} has an empty paragraph`,
        );
      }

      if (gift.type === 'song') {
        assert.ok(
          parseSpotifyUrl(gift.url),
          `day ${gift.day} needs a full Spotify link`,
        );
      }
    }
  });
});
