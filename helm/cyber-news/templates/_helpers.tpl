{{/*
Expand the name of the chart.
*/}}
{{- define "cyber-news.name" -}}
{{- default .Chart.Name .Values.nameOverride | trunc 63 | trimSuffix "-" }}
{{- end }}

{{/*
Create a default fully qualified app name.
*/}}
{{- define "cyber-news.fullname" -}}
{{- if .Values.fullnameOverride }}
{{- .Values.fullnameOverride | trunc 63 | trimSuffix "-" }}
{{- else }}
{{- $name := default .Chart.Name .Values.nameOverride }}
{{- printf "%s" $name | trunc 63 | trimSuffix "-" }}
{{- end }}
{{- end }}

{{/*
Create chart label
*/}}
{{- define "cyber-news.chart" -}}
{{- printf "%s-%s" .Chart.Name .Chart.Version | replace "+" "_" | trunc 63 | trimSuffix "-" }}
{{- end }}

{{/*
Common labels
*/}}
{{- define "cyber-news.labels" -}}
helm.sh/chart: {{ include "cyber-news.chart" . }}
app.kubernetes.io/managed-by: {{ .Release.Service }}
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end }}

{{/*
Frontend selector labels
*/}}
{{- define "cyber-news.frontend.selectorLabels" -}}
app.kubernetes.io/name: {{ include "cyber-news.name" . }}-frontend
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end }}

{{/*
Backend selector labels
*/}}
{{- define "cyber-news.backend.selectorLabels" -}}
app.kubernetes.io/name: {{ include "cyber-news.name" . }}-backend
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end }}

{{/*
Database selector labels
*/}}
{{- define "cyber-news.database.selectorLabels" -}}
app.kubernetes.io/name: {{ include "cyber-news.name" . }}-database
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end }}
