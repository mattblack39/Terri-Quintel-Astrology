import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Planet {
    sign: string;
    degree: number;
}

export interface Chart {
    _id?: string;
    name: string;
    birthDate: string;
    birthTime: string;
    birthLocation: string;
    sunSign: string;
    moonSign: string;
    risingSign: string;
    planets: {
        sun: Planet;
        moon: Planet;
        mercury: Planet;
        venus: Planet;
        mars: Planet;
        jupiter?: Planet;
        saturn?: Planet;
        uranus?: Planet;
        neptune?: Planet;
        pluto?: Planet;
    };
}

export interface ChartsResponse {
    success: boolean;
    count: number;
    total: number;
    page: number;
    pages: number;
    data: Chart[];
}

export interface CalculateChartRequest {
    birthDate: string;
    birthTime: string;
    birthLocation: string;
}

@Injectable({
    providedIn: 'root'
})
export class ChartService {
    private apiUrl = '/api';

    constructor(private http: HttpClient) { }

    getAllCharts(): Observable<Chart[]> {
        return this.http.get<ChartsResponse>(`${this.apiUrl}/charts`).pipe(
            map(response => response.data || [])
        );
    }

    getChartById(id: string): Observable<Chart> {
        return this.http.get<{ success: boolean; data: Chart }>(`${this.apiUrl}/charts/${id}`).pipe(
            map(response => response.data)
        );
    }

    calculateChart(request: CalculateChartRequest): Observable<Chart> {
        return this.http.post<{ success: boolean; data: Chart }>(`${this.apiUrl}/charts/calculate`, request).pipe(
            map(response => response.data)
        );
    }

    initializeProject(): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/init`);
    }
}

