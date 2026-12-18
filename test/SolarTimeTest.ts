import {suite, test} from '@testdeck/mocha';
import {SolarTime} from '../lib';
import {equal} from 'assert';

@suite
class SolarTimeTest {
    @test
    test0(): void {
        const time: SolarTime = SolarTime.fromYmdHms(2023, 1, 1, 13, 5, 20);
        equal(time.getName(), '13:05:20');
        equal(time.next(-21).getName(), '13:04:59');
        equal(time.getJulianDay().getSolarTime().toString(), '2023年1月1日 13:05:20');
    }

    @test
    test1(): void {
        const time: SolarTime = SolarTime.fromYmdHms(1883, 10, 8, 23, 30, 0);
        equal(time.getTerm().getName(), '寒露');
        equal(time.getLunarHour().getEightChar().getMonth().getName(), '壬戌');
    }
}
